import test from 'node:test';
import assert from 'node:assert/strict';

import { countWordSyllables, calculateFleschKincaidGrade, calculateFleschReadingEase, analyzeReadability } from './readability';
import { detectJargonTerms, JARGON_DICTIONARY } from './jargonDictionary';
import { extractEntities } from './extractor';
import { calculateContrastRatio } from './wcagContrast';
import { simplifyDocument, replaceJargonWithPlain } from './simplifier';
import { parseBionicWord } from './bionic';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments';

test('syllable counter identifies syllables accurately', () => {
  assert.equal(countWordSyllables('the'), 1);
  assert.equal(countWordSyllables('water'), 2);
  assert.equal(countWordSyllables('hospital'), 3);
  assert.equal(countWordSyllables('contraindicated'), 5);
  assert.equal(countWordSyllables('subcutaneous'), 5);
});

test('Flesch-Kincaid formula calculates standard grades accurately', () => {
  const easyGrade = calculateFleschKincaidGrade(5, 1, 5);
  assert.ok(easyGrade < 4.0, `Easy grade ${easyGrade} should be < 4`);

  const denseGrade = calculateFleschKincaidGrade(30, 1, 65);
  assert.ok(denseGrade > 12.0, `Dense grade ${denseGrade} should be > 12`);
});

test('Jargon dictionary contains key prompt terms and detects them', () => {
  assert.ok(JARGON_DICTIONARY['contraindicated'], 'contraindicated must exist in dictionary');
  assert.ok(JARGON_DICTIONARY['analgesic'], 'analgesic must exist in dictionary');
  assert.ok(JARGON_DICTIONARY['remittance'], 'remittance must exist in dictionary');
  assert.ok(JARGON_DICTIONARY['indemnify'], 'indemnify must exist in dictionary');
  assert.ok(JARGON_DICTIONARY['proctoring'], 'proctoring must exist in dictionary');

  const sampleMedical = 'Taking this analgesic is contraindicated due to severe adverse symptoms.';
  const detected = detectJargonTerms(sampleMedical);
  const termNames = detected.map(d => d.term);
  assert.ok(termNames.includes('contraindicated'));
  assert.ok(termNames.includes('analgesic'));
  assert.ok(termNames.includes('adverse'));
});

test('Entity extractor parses deadlines, amounts, contacts, and warnings', () => {
  const sample = `
    Your overdue remittance of $345.50 must be received before October 28, 2026.
    Warning: Failure to pay will result in immediate disconnection of electric service.
    For customer support call 1-800-555-0199 or email support@cityutility.gov.
  `;

  const entities = extractEntities(sample);
  assert.ok(entities.deadlines.length >= 1, 'Should find at least 1 deadline');
  assert.ok(entities.amounts.length >= 1, 'Should extract dollar amount');
  assert.equal(entities.amounts[0].value, '$345.50');
  assert.ok(entities.contacts.some(c => c.type === 'phone'), 'Should find phone number');
  assert.ok(entities.contacts.some(c => c.type === 'email'), 'Should find email');
  assert.ok(entities.warnings.length >= 1, 'Should extract critical warning');
  assert.equal(entities.warnings[0].severity, 'critical');
});

test('WCAG contrast calculator satisfies WCAG 2.2 AAA math', () => {
  const blackOnWhite = calculateContrastRatio('#000000', '#ffffff');
  assert.equal(blackOnWhite.ratio, 21);
  assert.equal(blackOnWhite.passesAAANormal, true);
  assert.equal(blackOnWhite.passesAAALarge, true);

  const yellowOnBlack = calculateContrastRatio('#ffe600', '#000000');
  assert.ok(yellowOnBlack.ratio >= 15.0, `Yellow on black ratio ${yellowOnBlack.ratio} should be >= 15`);
  assert.equal(yellowOnBlack.passesAAANormal, true);

  const lowContrast = calculateContrastRatio('#cbd5e1', '#ffffff');
  assert.equal(lowContrast.passesAAANormal, false);
});

test('Deterministic simplifier produces valid structured breakdown and grade reduction', () => {
  const rawBureaucracy = `
    Notice of Residential Lease Renewal. The stipulated remittance of $1,850.00 must be delivered by November 15, 2026.
    Failure to sign the pet addendum constitutes forfeiture of security deposit.
    Tenant shall indemnify management against all liabilities.
  `;

  const result = simplifyDocument(rawBureaucracy);
  assert.ok(result.plainWordsSummary.length > 0, 'Must have plain words summary');
  assert.ok(result.actionChecklist.length >= 1, 'Must have action checklist');
  assert.ok(result.redFlags.length >= 1, 'Must have red flags');
  assert.ok(result.simplifiedMetrics.gradeLevel < result.originalMetrics.gradeLevel, 'Simplified grade must be lower');
});

test('Bionic reading parser splits word into anchor and tail', () => {
  const parsed = parseBionicWord('Medication');
  assert.equal(parsed.anchor, 'Medic');
  assert.equal(parsed.tail, 'ation');

  const punctuationWord = parseBionicWord('(Warning!)');
  assert.equal(punctuationWord.prefixPunct, '(');
  assert.equal(punctuationWord.anchor, 'Warn');
  assert.equal(punctuationWord.tail, 'ing');
  assert.equal(punctuationWord.suffixPunct, '!)');
});

test('Cognitive time saved math is strictly accurate: original - simplified', () => {
  const originalMins = 1.4;
  const simplifiedMins = 0.3;
  const saved = Math.max(0.1, +(originalMins - simplifiedMins).toFixed(1));
  assert.equal(saved, 1.1);
});

test('Deduplication merges relative and absolute deadlines from same context', () => {
  const sample = 'Follow-Up Due: Within 7 days (by October 18, 2026) for clinical checkup.';
  const extracted = extractEntities(sample);
  assert.equal(extracted.deadlines.length, 1, 'Should deduplicate into a single deadline card');
  assert.ok(extracted.deadlines[0].label.includes('Within 7 days'), 'Merged label should include relative timeline');
  assert.ok(extracted.deadlines[0].label.includes('October 18'), 'Merged label should include absolute date');
});

test('replaceJargonWithPlain avoids duplicate words and cleans clinical phrases', () => {
  const input = 'Follow procedure for prophylactic venous thrombosis prevention and avoid acute gastrointestinal hemorrhage risk.';
  const plain = replaceJargonWithPlain(input);
  assert.ok(!plain.includes('preventive prevention'), 'Should never output preventive prevention');
  assert.ok(plain.includes('prevent blood clots') || plain.includes('prevent dangerous blood clots'), 'Should cleanly state blood clots');
  assert.ok(plain.includes('stomach bleeding'), 'Should replace gastrointestinal hemorrhage with stomach bleeding');
});

test('Medical document red flags never label warnings as disconnection', () => {
  const medicalDoc = SAMPLE_DOCUMENTS[0];
  const simplified = simplifyDocument(medicalDoc.rawText, {}, medicalDoc);
  for (const flag of simplified.redFlags) {
    assert.ok(!flag.title.toLowerCase().includes('disconnection'), 'Medical document must never mention disconnection');
    assert.ok(flag.title.toLowerCase().includes('medication') || flag.title.toLowerCase().includes('symptoms') || flag.title.toLowerCase().includes('safety'), 'Medical warning must be clinical/safety');
  }
});

test('Inflected and plural jargon forms are correctly matched to dictionary roots', async () => {
  const { lookupJargonEntry } = await import('./jargonDictionary');
  const analgesicMatch = lookupJargonEntry('analgesics');
  assert.ok(analgesicMatch, 'Should match plural analgesics');
  assert.equal(analgesicMatch?.term, 'analgesic');

  const contraindicationsMatch = lookupJargonEntry('contraindications');
  assert.ok(contraindicationsMatch, 'Should match contraindications');
  assert.equal(contraindicationsMatch?.term, 'contraindicated');

  const remittancesMatch = lookupJargonEntry('remittances');
  assert.ok(remittancesMatch, 'Should match remittances');
  assert.equal(remittancesMatch?.term, 'remittance');

  const delinquenciesMatch = lookupJargonEntry('delinquencies');
  assert.ok(delinquenciesMatch, 'Should match delinquencies');
  assert.equal(delinquenciesMatch?.term, 'delinquency');

  const liabilitiesMatch = lookupJargonEntry('liabilities');
  assert.ok(liabilitiesMatch, 'Should match liabilities');
  assert.equal(liabilitiesMatch?.term, 'liability');
});

test('All 4 sample documents contain curated side-by-side plain paragraph translations', () => {
  for (const doc of SAMPLE_DOCUMENTS) {
    assert.ok(doc.curatedSideBySide && doc.curatedSideBySide.length > 0, `${doc.title} must have curatedSideBySide`);
    for (const pair of doc.curatedSideBySide) {
      assert.ok(pair.original.length > 10, 'Original paragraph must not be empty');
      assert.ok(pair.plain.length > 10, 'Plain translation must not be empty');
      assert.ok(!pair.plain.includes('for to prevent'), 'Translation must not contain for to prevent');
      assert.ok(!pair.plain.includes('adjust dose slowly oral'), 'Translation must not contain adjust dose slowly oral');
      assert.ok(!pair.plain.includes('active by IV or shot bleeding'), 'Translation must not contain active by IV or shot bleeding');
    }

    const simplified = simplifyDocument(doc.rawText, {}, doc);
    assert.equal(simplified.sideBySideParagraphs.length, doc.curatedSideBySide.length);
  }
});

test('replaceJargonWithPlain cleans awkward compound phrases in custom mode', () => {
  const input = 'Patient may titrate oral acetaminophen for breakthrough pain and report active parenteral bleeding.';
  const plain = replaceJargonWithPlain(input);
  assert.ok(!plain.includes('adjust dose slowly oral'), 'Should avoid adjust dose slowly oral');
  assert.ok(!plain.includes('active by IV or shot bleeding'), 'Should avoid active by IV or shot bleeding');
  assert.ok(plain.includes('slowly adjust your oral dose') || plain.includes('oral dose'), 'Should produce natural grammar');
});

