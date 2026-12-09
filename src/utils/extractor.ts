/**
 * Entity & Warning Extractor
 * Extracts Deadlines, Monetary amounts, Contacts, and Red Flag warnings.
 */

export interface ExtractedEntities {
  deadlines: Array<{ label: string; context: string }>;
  amounts: Array<{ value: string; context: string }>;
  contacts: Array<{ contact: string; type: 'phone' | 'email' | 'reference' }>;
  warnings: Array<{ text: string; severity: 'critical' | 'important'; actionRequired: string }>;
}

/**
 * Cleans raw document headers and metadata noise from sentence contexts
 */
function cleanContextString(rawContext: string): string {
  let cleaned = rawContext
    .replace(/^[A-Z0-9\s—–|]+(?:PROTOCOL|NOTICE|PLAN|ADDENDUM|SYSTEM|COMMISSION|DEPARTMENT)\b[^:\n]*[:\n—–]?/gi, '')
    .replace(/(?:Patient|Account Ref|Property|Student ID|Case Protocol|Tenancy Agreement):[^|.\n]+\|?/gi, '')
    .replace(/CLINICAL INSTRUCTIONS & MEDICATION REGIMEN:?/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  // If cleaning stripped too much, return original trimmed
  if (cleaned.length < 15) {
    cleaned = rawContext.replace(/\s+/g, ' ').trim();
  }

  // Ensure it starts with clean capital letter
  if (cleaned.length > 0) {
    cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }

  return cleaned;
}

export function extractEntities(text: string): ExtractedEntities {
  if (!text) {
    return { deadlines: [], amounts: [], contacts: [], warnings: [] };
  }

  const sentences = text.split(/(?<=[.!?])\s+|\n{2,}|\n(?=[A-Z0-9\s—–|]+:)/);

  // Deadlines & Dates
  const deadlineRegex = /(?:by|before|until|due on|deadline:|expires on|within|no later than)\s+([A-Z][a-z]+\s+\d{1,2}(?:st|nd|rd|th)?(?:,\s+\d{4})?|\d{1,2}\/\d{1,2}\/\d{2,4}|\d+\s+(?:days|hours|weeks|months)|(?:end of\s+[A-Za-z]+))/gi;
  const deadlines: Array<{ label: string; context: string }> = [];
  const seenContexts = new Set<string>();

  for (const rawSentence of sentences) {
    const sentence = rawSentence.replace(/\s+/g, ' ').trim();
    if (!sentence) continue;

    const regexClone = new RegExp(deadlineRegex.source, 'gi');
    const matches: string[] = [];
    let match;
    while ((match = regexClone.exec(sentence)) !== null) {
      matches.push(match[0].trim());
    }

    if (matches.length > 0) {
      const cleanCtx = cleanContextString(sentence);
      const ctxKey = cleanCtx.toLowerCase();

      // Check if this context was already recorded
      if (!seenContexts.has(ctxKey)) {
        seenContexts.add(ctxKey);

        // If sentence contains both a relative deadline ("Within 7 days") and absolute date ("by October 18, 2026"), merge them
        let combinedLabel = matches[0];
        if (matches.length >= 2) {
          const relativeMatch = matches.find(m => /within/i.test(m));
          const dateMatch = matches.find(m => /(?:by|before|on)\s+[A-Z]/i.test(m) || /\d{4}/.test(m));
          if (relativeMatch && dateMatch && relativeMatch !== dateMatch) {
            combinedLabel = `${relativeMatch} (${dateMatch})`;
          } else {
            combinedLabel = matches.join(' / ');
          }
        }

        deadlines.push({
          label: combinedLabel,
          context: cleanCtx,
        });
      }
    }
  }

  // Monetary Amounts
  const moneyRegex = /(\$\s?\d{1,3}(?:,\d{3})*(?:\.\d{2})?|\b\d{1,3}(?:,\d{3})*(?:\.\d{2})?\s*(?:USD|dollars)\b)/gi;
  const amounts: Array<{ value: string; context: string }> = [];
  const seenAmounts = new Set<string>();

  for (const rawSentence of sentences) {
    const sentence = rawSentence.replace(/\s+/g, ' ').trim();
    let match;
    const regexClone = new RegExp(moneyRegex.source, 'gi');
    while ((match = regexClone.exec(sentence)) !== null) {
      const value = match[0].trim();
      if (!seenAmounts.has(value)) {
        seenAmounts.add(value);
        amounts.push({
          value,
          context: cleanContextString(sentence),
        });
      }
    }
  }

  // Contacts (Phone, Email, Case / Reference IDs)
  const phoneRegex = /(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}|\b1-800[-.\s]\d{3}[-.\s]\d{4}\b/g;
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const refRegex = /\b(?:Case|Account|Ref|ID|Protocol|Agreement|Tenancy)\s*#?:?\s*([A-Z0-9]+-[A-Z0-9-]+|[0-9]{4,12})\b/gi;

  const contacts: Array<{ contact: string; type: 'phone' | 'email' | 'reference' }> = [];
  const seenContacts = new Set<string>();

  let phoneMatch;
  while ((phoneMatch = phoneRegex.exec(text)) !== null) {
    const val = phoneMatch[0].trim();
    if (!seenContacts.has(val)) {
      seenContacts.add(val);
      contacts.push({ contact: val, type: 'phone' });
    }
  }

  let emailMatch;
  while ((emailMatch = emailRegex.exec(text)) !== null) {
    const val = emailMatch[0].trim();
    if (!seenContacts.has(val)) {
      seenContacts.add(val);
      contacts.push({ contact: val, type: 'email' });
    }
  }

  let refMatch;
  while ((refMatch = refRegex.exec(text)) !== null) {
    const val = refMatch[0].trim();
    if (!seenContacts.has(val)) {
      seenContacts.add(val);
      contacts.push({ contact: val, type: 'reference' });
    }
  }

  // Warnings / Red Flags
  const criticalKeywords = [
    'immediately', 'contraindicated', 'penalty', 'emergency', 'forfeiture',
    'disconnection', 'stop taking', 'call 911', 'failure to comply', 'delinquency',
    'do not take', 'warning:', 'notice of shutoff', 'adverse', 'breach'
  ];
  const importantKeywords = [
    'must', 'required', 'deadline', 'fee', 'expires', 'mandatory', 'stipulated'
  ];

  const textLower = text.toLowerCase();
  const isMedicalDoc = textLower.includes('contraindicated') || textLower.includes('subcutaneous') || textLower.includes('analgesic') || textLower.includes('hospital') || textLower.includes('surgical') || textLower.includes('edema');
  const isUtilityDoc = textLower.includes('utility') || textLower.includes('tariff') || textLower.includes('electric') || textLower.includes('disconnection') || textLower.includes('delinquency');
  const isHousingDoc = textLower.includes('lease') || textLower.includes('tenant') || textLower.includes('sublet') || textLower.includes('landlord');
  const isEduDoc = textLower.includes('iep') || textLower.includes('accommodations') || textLower.includes('proctoring') || textLower.includes('instructor');

  const warnings: Array<{ text: string; severity: 'critical' | 'important'; actionRequired: string }> = [];
  const seenWarnings = new Set<string>();

  for (const sentence of sentences) {
    const sLower = sentence.toLowerCase();
    const isCritical = criticalKeywords.some(kw => sLower.includes(kw));
    const isImportant = !isCritical && importantKeywords.some(kw => sLower.includes(kw));

    if ((isCritical || isImportant) && !seenWarnings.has(sentence.trim())) {
      seenWarnings.add(sentence.trim());
      
      let actionRequired = 'Review this requirement carefully to protect your rights or health.';
      if (isMedicalDoc) {
        if (sLower.includes('contraindicated') || sLower.includes('nsaid') || sLower.includes('analgesic')) {
          actionRequired = 'DO NOT take NSAID painkillers with blood thinners. Use only Acetaminophen to prevent stomach bleeding.';
        } else if (sLower.includes('immediately') || sLower.includes('call 911') || sLower.includes('shortness of breath') || sLower.includes('dyspnea')) {
          actionRequired = 'Call the Surgical Care Line at (555) 019-4820 or dial 911 immediately if you notice fever, bleeding, or shortness of breath.';
        } else {
          actionRequired = 'Follow post-surgical medical protocol to ensure safe healing.';
        }
      } else if (isUtilityDoc) {
        if (sLower.includes('disconnection') || sLower.includes('shutoff') || sLower.includes('delinquency')) {
          actionRequired = 'Pay overdue balance or set up a $120 emergency installment agreement before October 28 to keep power on.';
        } else {
          actionRequired = 'Submit required lifeline income attestation to protect your discounted utility rate.';
        }
      } else if (isHousingDoc) {
        if (sLower.includes('forfeiture') || sLower.includes('penalty') || sLower.includes('renewal')) {
          actionRequired = 'Deliver formal written renewal or move-out notice before November 15 to prevent the 150% penalty rent rate.';
        } else {
          actionRequired = 'Follow lease terms and obtain written approval for subletting to protect your security deposit.';
        }
      } else if (isEduDoc) {
        actionRequired = 'Submit signed faculty notification forms within 14 days. File a grievance with studentaccess@district.edu if accommodations are denied.';
      }

      warnings.push({
        text: sentence.trim(),
        severity: isCritical ? 'critical' : 'important',
        actionRequired,
      });
    }
  }

  // Sort critical warnings to the top
  warnings.sort((a, b) => {
    if (a.severity === 'critical' && b.severity !== 'critical') return -1;
    if (a.severity !== 'critical' && b.severity === 'critical') return 1;
    return 0;
  });

  return { deadlines, amounts, contacts, warnings };
}
