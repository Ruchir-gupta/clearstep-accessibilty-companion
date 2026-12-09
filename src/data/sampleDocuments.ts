/**
 * Pre-loaded Realistic High-Stakes Documents
 * Authentic real-world bureaucratic, medical, legal, and academic texts with curated Plain-English translations.
 */

export interface SampleDocument {
  id: string;
  category: 'medical' | 'financial' | 'legal' | 'civic' | 'education';
  title: string;
  badge: string;
  iconName: string;
  summaryPitch: string;
  rawText: string;
  curatedPlainBullets?: string[];
  curatedDeadlines?: Array<{ label: string; context: string }>;
  curatedChecklist?: Array<{ text: string; detail?: string; priority?: 'high' | 'normal' }>;
  curatedRedFlags?: Array<{ title: string; warningText: string; severity: 'critical' | 'important'; actionAdvice: string }>;
  curatedSideBySide?: Array<{ original: string; plain: string }>;
}

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    id: 'doc-medical',
    category: 'medical',
    title: 'Hospital Discharge & Post-Op Medication Protocol',
    badge: 'Clinical Care Plan',
    iconName: 'Activity',
    summaryPitch: 'Post-surgical discharge plan with strict anticoagulant timing, wound warnings, and prohibited analgesic combinations.',
    curatedPlainBullets: [
      'Inject 40mg of Enoxaparin (blood thinner) under your skin once a day at 9:00 AM to prevent dangerous blood clots after keyhole surgery.',
      'Walk around for at least 10 minutes, 3 times a day, to keep your blood moving and reduce leg swelling.',
      'DO NOT take Aspirin, Ibuprofen, or Naproxen with this blood thinner — combining them causes serious stomach bleeding risk.',
      'For breakthrough pain, you may slowly adjust oral Tylenol (Acetaminophen 500mg) every 6 hours, never exceeding 4 pills per day.',
      'Call the clinic at (555) 019-4820 or dial 911 immediately if you get short of breath, swelling in one calf, or a fever over 101.4°F.',
    ],
    curatedDeadlines: [
      {
        label: 'Within 7 days (by October 18, 2026)',
        context: 'Mandatory post-operative wound assessment and doctor check-up appointment.',
      },
    ],
    curatedChecklist: [
      {
        text: 'Schedule your post-op wound assessment with the clinic before October 18, 2026.',
        detail: 'Call Surgical Care Line at (555) 019-4820 to book your follow-up.',
        priority: 'high',
      },
      {
        text: 'Take prescribed 40mg Enoxaparin shot under the skin daily at 9:00 AM.',
        detail: 'Rotate injection sites around your abdomen as demonstrated by the nursing team.',
        priority: 'high',
      },
      {
        text: 'Walk around for 10 minutes at least 3 times every day to stop blood clots.',
        detail: 'Gentle hallway walking; rest immediately if you feel lightheaded.',
        priority: 'normal',
      },
      {
        text: 'Avoid all Aspirin, Ibuprofen, and Naproxen (use Acetaminophen for pain).',
        detail: 'Combining NSAIDs with blood thinners causes severe internal stomach bleeding.',
        priority: 'high',
      },
      {
        text: 'Keep your surgical incision clean and completely dry (no baths or pools).',
        detail: 'Sponge bathe until your doctor inspects the incision at follow-up.',
        priority: 'normal',
      },
    ],
    curatedRedFlags: [
      {
        title: 'CRITICAL MEDICATION INTERACTION WARNING',
        warningText: 'Taking over-the-counter NSAID painkillers (Aspirin, Ibuprofen, Naproxen) with blood thinners causes acute stomach bleeding.',
        severity: 'critical',
        actionAdvice: 'DO NOT take any NSAID painkillers. Use only Acetaminophen (Tylenol) for pain, and never exceed 2,000mg per 24 hours.',
      },
      {
        title: 'URGENT POST-OPERATIVE SYMPTOMS WARNING',
        warningText: 'Sudden shortness of breath, one-sided calf swelling/pain, persistent fever above 101.4°F, or active bleeding from the wound.',
        severity: 'critical',
        actionAdvice: 'Call the Surgical Care Line at (555) 019-4820 or call 911 immediately. Do not wait for symptoms to resolve on their own.',
      },
    ],
    curatedSideBySide: [
      {
        original: `MEMORIAL REGIONAL HEALTH SYSTEM — SURGICAL DISCHARGE PROTOCOL\nPatient: Jane Doe | Case Protocol: MRH-8842-DIS | Follow-Up Due: Within 7 days (by October 18, 2026)`,
        plain: `HOSPITAL SURGICAL DISCHARGE PLAN\nPatient: Jane Doe | Case: MRH-8842-DIS | Doctor Check-Up: Within 7 days (by October 18, 2026)`,
      },
      {
        original: `CLINICAL INSTRUCTIONS & MEDICATION REGIMEN:\nFollowing your laparoscopic procedure, patient is prescribed subcutaneous Enoxaparin 40mg once daily at 09:00 hours for prophylactic venous thrombosis prevention. Patient must ambulate for 10 minutes at least three times daily to reduce edema and promote pulmonary circulation.`,
        plain: `HOW TO TAKE YOUR MEDICINE & MOVE:\nAfter your keyhole surgery, you must inject 40mg of Enoxaparin (blood thinner) under your skin once every morning at 9:00 AM to prevent dangerous blood clots. You must also walk around for at least 10 minutes, 3 times a day, to keep blood moving and reduce swelling in your legs.`,
      },
      {
        original: `CRITICAL DRUG INTERACTION CONTRAINDICATION:\nAdministration of over-the-counter NSAID analgesics, including Aspirin, Ibuprofen, and Naproxen, is strictly contraindicated with your anticoagulant therapy due to acute gastrointestinal hemorrhage risk. For breakthrough pain, patient is authorized to titrate oral Acetaminophen 500mg every 6 hours, not to exceed 2,000mg per 24-hour cycle.`,
        plain: `DANGEROUS DRUG WARNING:\nDO NOT take common painkillers like Aspirin, Ibuprofen (Advil/Motrin), or Naproxen (Aleve) while taking this blood thinner. Taking them together causes a serious risk of internal stomach bleeding. If you have extra pain, you may take 500mg of Acetaminophen (Tylenol) every 6 hours, but never take more than 4 pills (2,000mg) in 24 hours.`,
      },
      {
        original: `URGENT POST-OPERATIVE WARNING SIGNS:\nPatient must immediately report adverse symptoms. Call the Surgical Care Line at (555) 019-4820 or dial 911 if experiencing sudden dyspnea, calf tenderness with asymmetrical edema, persistent febrile temperature above 101.4°F, or active parenteral bleeding. Schedule your mandatory post-operative wound assessment appointment before October 18, 2026. Keep incision sterile and dry; submerging in baths or pools is strictly prohibited.`,
        plain: `EMERGENCY WARNING SIGNS & APPOINTMENT:\nCall the clinic at (555) 019-4820 or dial 911 right away if you get sudden trouble breathing, pain or swelling in one calf, a fever over 101.4°F, or active bleeding from your wound. Book your required wound check-up appointment before October 18, 2026. Keep your incision clean and dry—do not soak in baths or swim in pools.`,
      },
    ],
    rawText: `MEMORIAL REGIONAL HEALTH SYSTEM — SURGICAL DISCHARGE PROTOCOL
Patient: Jane Doe | Case Protocol: MRH-8842-DIS | Follow-Up Due: Within 7 days (by October 18, 2026)

CLINICAL INSTRUCTIONS & MEDICATION REGIMEN:
Following your laparoscopic procedure, patient is prescribed subcutaneous Enoxaparin 40mg once daily at 09:00 hours for prophylactic venous thrombosis prevention. Patient must ambulate for 10 minutes at least three times daily to reduce edema and promote pulmonary circulation. 

CRITICAL DRUG INTERACTION CONTRAINDICATION:
Administration of over-the-counter NSAID analgesics, including Aspirin, Ibuprofen, and Naproxen, is strictly contraindicated with your anticoagulant therapy due to acute gastrointestinal hemorrhage risk. For breakthrough pain, patient is authorized to titrate oral Acetaminophen 500mg every 6 hours, not to exceed 2,000mg per 24-hour cycle. 

URGENT POST-OPERATIVE WARNING SIGNS:
Patient must immediately report adverse symptoms. Call the Surgical Care Line at (555) 019-4820 or dial 911 if experiencing sudden dyspnea, calf tenderness with asymmetrical edema, persistent febrile temperature above 101.4°F, or active parenteral bleeding. Schedule your mandatory post-operative wound assessment appointment before October 18, 2026. Keep incision sterile and dry; submerging in baths or pools is strictly prohibited.`,
  },
  {
    id: 'doc-financial',
    category: 'financial',
    title: 'Municipal Utility & Assistance Renewal Notice',
    badge: 'Government / Civic',
    iconName: 'Building2',
    summaryPitch: 'Official notice demanding overdue payment, income attestation proof, and deadline to prevent immediate electric shutoff.',
    curatedPlainBullets: [
      'Your electric utility account is delinquent with an overdue balance of $482.75.',
      'To prevent power shutoff, you must pay in full or start an approved $120.00 emergency hardship installment plan before October 28, 2026.',
      'Submit your annual income proof (W-2, SSI disbursement statement, or SNAP benefits card) to keep your subsidized discounted rate.',
      'The winter shutoff freeze ends on November 15, 2026; late filings result in losing your rate discounts and paying a $75.00 reconnection fee.',
      'Contact the Consumer Assistance Bureau at 1-800-555-0199 or email lifelinesupport@metropower.gov before October 28, 2026.',
    ],
    curatedDeadlines: [
      {
        label: 'October 28, 2026',
        context: 'Final deadline to pay $482.75 or set up a $120 hardship plan to prevent electric shutoff.',
      },
      {
        label: 'November 15, 2026',
        context: 'Winter utility shutoff moratorium protection expires.',
      },
    ],
    curatedChecklist: [
      {
        text: 'Pay $482.75 or submit a $120.00 hardship payment before October 28, 2026.',
        detail: 'Contact 1-800-555-0199 to confirm payment receipt and stop shutoff orders.',
        priority: 'high',
      },
      {
        text: 'Enclose proof of income (W-2, SSI letter, or SNAP card) for lifeline tariff renewal.',
        detail: 'Ensures your subsidized lower electricity rate remains active.',
        priority: 'high',
      },
      {
        text: 'Submit medical disability waiver if anyone in household relies on powered medical gear.',
        detail: 'Protects against disconnection even if payments are delayed.',
        priority: 'normal',
      },
    ],
    curatedRedFlags: [
      {
        title: 'URGENT ELECTRIC SERVICE DISCONNECTION WARNING',
        warningText: 'Unless payment or a hardship agreement is received before October 28, 2026, electric power will be shut off without further notice.',
        severity: 'critical',
        actionAdvice: 'Call 1-800-555-0199 today to set up the $120 installment agreement and request an emergency disconnection hold.',
      },
      {
        title: 'FINANCIAL PENALTY & SUBSIDY FORFEITURE RISK',
        warningText: 'Late filings result in permanent loss of lifeline tariff rate discounts and an immediate $75.00 reconnection fee.',
        severity: 'important',
        actionAdvice: 'Submit income documents and payment plan attestation before October 28 to preserve discount status.',
      },
    ],
    curatedSideBySide: [
      {
        original: `METROPOLITAN WATER & POWER COMMISSION — DIVISION OF LOW-INCOME LIFELINE TARIFFS\nAccount Ref: DWP-90241-C | Urgent Notice Date: October 10, 2026 | Mandated Deadline: October 28, 2026`,
        plain: `METROPOLITAN ELECTRIC & WATER — DISCOUNTED RATES OFFICE\nAccount: DWP-90241-C | Notice Date: October 10, 2026 | Final Deadline: October 28, 2026`,
      },
      {
        original: `FINAL DELINQUENCY & DISCONNECTION WARNING:\nNotice of account delinquency regarding unpaid balance in arrears of $482.75 for electric service. Unless full remittance or a certified hardship installment agreement of $120.00 is remitted before October 28, 2026, electric power disconnection will occur without further notice. A mandatory $75.00 reconnection fee will be assessed.`,
        plain: `FINAL SHUTOFF WARNING:\nYour electric bill has an overdue balance of $482.75. To stop your electricity from being shut off, you must pay in full or make an approved $120.00 emergency hardship payment before October 28, 2026. If your power is turned off, you will have to pay an extra $75.00 reconnection fee to get it back on.`,
      },
      {
        original: `LIFELINE TARIFF RENEWAL & INCOME ATTESTATION:\nTo maintain your subsidized utility rate and qualify for seasonal weatherization disbursement, you must complete the annual municipal eligibility attestation. Enclose a copy of your prior year W-2, Supplemental Security Income disbursement statement, or SNAP benefits card. If applying mid-cycle, charges will be calculated on a pro-rata basis.`,
        plain: `HOW TO KEEP YOUR DISCOUNTED RATE:\nTo keep your lower electricity discount rate and qualify for winter heating help, you must complete your yearly income verification form. Include a copy of your W-2 tax form, your SSI benefits letter, or your SNAP food assistance card. If you apply partway through the month, you only pay for the days of service you used.`,
      },
      {
        original: `MANDATORY DEADLINES & SUPPORT ASSISTANCE:\nThe winter service termination moratorium expires on November 15, 2026. To establish an interest-free payment plan or submit an emergency medical disability waiver, call the Consumer Assistance Bureau at 1-800-555-0199 or email lifelinesupport@metropower.gov prior to the October 28, 2026 deadline. Late filings result in immediate forfeiture of subsidy discounts.`,
        plain: `CRITICAL DATES & HOW TO GET HELP:\nThe winter freeze that protects you from power shutoffs ends on November 15, 2026. To set up an interest-free payment plan or submit a medical protection form (if someone uses medical devices), call 1-800-555-0199 or email lifelinesupport@metropower.gov before October 28, 2026. Applying late means permanently losing your discounted rate.`,
      },
    ],
    rawText: `METROPOLITAN WATER & POWER COMMISSION — DIVISION OF LOW-INCOME LIFELINE TARIFFS
Account Ref: DWP-90241-C | Urgent Notice Date: October 10, 2026 | Mandated Deadline: October 28, 2026

FINAL DELINQUENCY & DISCONNECTION WARNING:
Notice of account delinquency regarding unpaid balance in arrears of $482.75 for electric service. Unless full remittance or a certified hardship installment agreement of $120.00 is remitted before October 28, 2026, electric power disconnection will occur without further notice. A mandatory $75.00 reconnection fee will be assessed.

LIFELINE TARIFF RENEWAL & INCOME ATTESTATION:
To maintain your subsidized utility rate and qualify for seasonal weatherization disbursement, you must complete the annual municipal eligibility attestation. Enclose a copy of your prior year W-2, Supplemental Security Income disbursement statement, or SNAP benefits card. If applying mid-cycle, charges will be calculated on a pro-rata basis. 

MANDATORY DEADLINES & SUPPORT ASSISTANCE:
The winter service termination moratorium expires on November 15, 2026. To establish an interest-free payment plan or submit an emergency medical disability waiver, call the Consumer Assistance Bureau at 1-800-555-0199 or email lifelinesupport@metropower.gov prior to the October 28, 2026 deadline. Late filings result in immediate forfeiture of subsidy discounts.`,
  },
  {
    id: 'doc-legal',
    category: 'legal',
    title: 'Residential Lease Renewal & Deposit Addendum',
    badge: 'Housing Rights',
    iconName: 'Home',
    summaryPitch: 'Apartment lease renewal with hidden automatic extension clauses, security deposit forfeiture traps, and mandatory notice windows.',
    curatedPlainBullets: [
      'Your lease ends on December 31, 2026, and monthly rent will increase to $2,150.00 plus a mandatory $85.00 building amenity fee.',
      'You must deliver formal written notice to renew or vacate no later than November 15, 2026.',
      'WARNING: Missing the November 15 deadline triggers an automatic 6-month extension at a 150% penalty rate of $3,225.00 per month.',
      'Moving out before your lease ends or subletting without written approval results in total loss of your $2,000.00 security deposit.',
      'Disputes over $500 must go to binding private arbitration; pet owners must sign an addendum and pay a non-refundable $350.00 fee.',
    ],
    curatedDeadlines: [
      {
        label: 'November 15, 2026',
        context: 'Mandatory deadline to give written notice of whether you are renewing or moving out.',
      },
      {
        label: 'December 31, 2026',
        context: 'Current lease term expires; new rent rate begins January 1.',
      },
    ],
    curatedChecklist: [
      {
        text: 'Send written notice to renew or vacate before November 15, 2026.',
        detail: 'Deliver via certified mail or email with delivery confirmation to (555) 018-9944.',
        priority: 'high',
      },
      {
        text: 'Budget for the $2,150.00 rent plus $85.00 amenity fee starting January 1.',
        detail: 'Total monthly payment will be $2,235.00.',
        priority: 'normal',
      },
      {
        text: 'Sign pet addendum and pay $350.00 fee if keeping a pet in the unit.',
        detail: 'Prevents breach of lease notices and unauthorized animal fees.',
        priority: 'normal',
      },
    ],
    curatedRedFlags: [
      {
        title: 'AUTOMATIC PENALTY RENT ESCALATION RISK',
        warningText: 'Failure to deliver written notice by November 15, 2026 automatically renews lease at 150% penalty rate of $3,225.00 per month.',
        severity: 'critical',
        actionAdvice: 'Write and submit your move-out or renewal decision in writing before November 15 to avoid thousands in penalty fees.',
      },
      {
        title: 'SECURITY DEPOSIT FORFEITURE TRAP',
        warningText: 'Early termination or unauthorized subletting causes complete forfeiture of your $2,000.00 deposit held in escrow.',
        severity: 'critical',
        actionAdvice: 'Always obtain written consent from landlord before subletting or moving out early.',
      },
    ],
    curatedSideBySide: [
      {
        original: `HARBOR POINT RESIDENTIAL PROPERTIES LLC — RESIDENTIAL LEASE ADDENDUM\nProperty: Unit 404, Bayfront Towers | Tenancy Agreement: LSE-2026-404 | Notice Deadline: November 15, 2026`,
        plain: `HARBOR POINT APARTMENTS — LEASE RENEWAL NOTICE\nApartment: Unit 404, Bayfront Towers | Lease: LSE-2026-404 | Decision Deadline: November 15, 2026`,
      },
      {
        original: `LEASE EXTENSION & RENT ESCALATION TERMS:\nNotice is hereby given that the tenancy stipulated in the lease agreement dated December 1, 2025 shall expire on December 31, 2026. The stipulated monthly rent for any subsequent twelve-month tenancy term shall increase to $2,150.00 per month, plus a recurring monthly building amenity charge of $85.00.`,
        plain: `RENT INCREASE & LEASE END DATE:\nYour current apartment lease ends on December 31, 2026. If you sign for another year, your rent will go up to $2,150.00 each month, plus an extra $85.00 monthly building fee, for a total of $2,235.00 per month starting January 1.`,
      },
      {
        original: `MANDATORY WRITTEN NOTICE & FORFEITURE PENALTY:\nTenant must deliver formal written notice of election to renew or vacate no later than November 15, 2026. Failure to deliver timely written notice constitutes automatic renewal for a six-month holdover term at a 150% penalty rate of $3,225.00 per month. Unauthorized early lease termination or unauthorized sublet of the demised premises shall result in total forfeiture of the $2,000.00 security deposit held in escrow.`,
        plain: `DEADLINE TO DECIDE & PENALTIES:\nYou must tell management in writing whether you want to renew or move out by November 15, 2026. If you miss this deadline, your lease automatically extends for 6 months at a penalty rate of $3,225.00 per month (50% higher than normal rent). Moving out early or subletting without written approval means losing your entire $2,000.00 security deposit.`,
      },
      {
        original: `INDEMNIFICATION & MANDATORY ARBITRATION COVENANT:\nTenant shall indemnify and hold harmless landlord against all liabilities, property damage, and attorney fee obligations arising from tenant negligence. All disputed claims exceeding $500.00 are subject to binding private arbitration under the jurisdiction of the county board of realtors, waiving rights to trial by jury. Pet owners must sign the pet addendum and pay a non-refundable $350.00 fee. For questions, contact management at (555) 018-9944.`,
        plain: `LEGAL RULES & DISPUTES:\nYou are responsible for any damages or injuries caused by tenant accidents. Any legal disagreement over $500 must go to a private referee (arbitration) instead of a public court trial with a jury. If you have a pet, you must sign a pet agreement and pay a one-time $350.00 non-refundable fee. To ask questions, call management at (555) 018-9944.`,
      },
    ],
    rawText: `HARBOR POINT RESIDENTIAL PROPERTIES LLC — RESIDENTIAL LEASE ADDENDUM
Property: Unit 404, Bayfront Towers | Tenancy Agreement: LSE-2026-404 | Notice Deadline: November 15, 2026

LEASE EXTENSION & RENT ESCALATION TERMS:
Notice is hereby given that the tenancy stipulated in the lease agreement dated December 1, 2025 shall expire on December 31, 2026. The stipulated monthly rent for any subsequent twelve-month tenancy term shall increase to $2,150.00 per month, plus a recurring monthly building amenity charge of $85.00. 

MANDATORY WRITTEN NOTICE & FORFEITURE PENALTY:
Tenant must deliver formal written notice of election to renew or vacate no later than November 15, 2026. Failure to deliver timely written notice constitutes automatic renewal for a six-month holdover term at a 150% penalty rate of $3,225.00 per month. Unauthorized early lease termination or unauthorized sublet of the demised premises shall result in total forfeiture of the $2,000.00 security deposit held in escrow.

INDEMNIFICATION & MANDATORY ARBITRATION COVENANT:
Tenant shall indemnify and hold harmless landlord against all liabilities, property damage, and attorney fee obligations arising from tenant negligence. All disputed claims exceeding $500.00 are subject to binding private arbitration under the jurisdiction of the county board of realtors, waiving rights to trial by jury. Pet owners must sign the pet addendum and pay a non-refundable $350.00 fee. For questions, contact management at (555) 018-9944.`,
  },
  {
    id: 'doc-education',
    category: 'education',
    title: 'Student Exam Accommodation & IEP Summary',
    badge: 'Academic Rights',
    iconName: 'GraduationCap',
    summaryPitch: 'Legally binding individualized education plan (IEP) detailing testing modifications, assistive tech rights, and deadline appeals.',
    curatedPlainBullets: [
      'This official IEP guarantees legally binding accommodations for dyslexia, processing differences, and executive function.',
      'You receive 100% extended time (double time) on all timed quizzes, midterm exams, and standardized assessments.',
      'You are entitled to a quiet, low-distraction testing room with reduced auditory and visual stimuli.',
      'You are legally permitted to use screen readers, high-contrast screen overlays, and math formula rubric sheets.',
      'You must give the signed notification form to each teacher within 14 days; call (555) 014-3320 immediately if any teacher refuses.',
    ],
    curatedDeadlines: [
      {
        label: 'Within 14 days of semester start',
        context: 'Deadline to submit signed Faculty Notification Forms to all instructors.',
      },
      {
        label: 'November 30, 2026',
        context: 'Annual official IEP accommodation mandate review meeting.',
      },
    ],
    curatedChecklist: [
      {
        text: 'Submit signed Faculty Notification Form to each instructor within 14 days.',
        detail: 'Ensure every teacher signs and returns an acknowledgment copy.',
        priority: 'high',
      },
      {
        text: 'Request double time and quiet testing room with proctoring center 3 days before exams.',
        detail: 'Schedule early so testing center reserves assistive software and quiet booth.',
        priority: 'normal',
      },
      {
        text: 'Report any instructor non-compliance to Disability Resources at (555) 014-3320.',
        detail: 'Accommodations are federal law (IDEA & Section 504); refusal is a violation.',
        priority: 'high',
      },
    ],
    curatedRedFlags: [
      {
        title: 'ACCOMMODATION ENFORCEMENT & SUBMISSION DEADLINE',
        warningText: 'Failure to submit faculty forms within 14 days can delay testing room bookings and extra exam time rights.',
        severity: 'important',
        actionAdvice: 'Submit signed accommodation forms to instructors during the first week of classes to ensure immediate testing support.',
      },
      {
        title: 'INSTRUCTOR NON-COMPLIANCE GRIEVANCE RIGHT',
        warningText: 'Instructors may not modify, restrict, or deny stipulated IEP accommodations without formal administrative review.',
        severity: 'important',
        actionAdvice: 'If a teacher refuses extra time or assistive tech, file an immediate grievance with studentaccess@district.edu.',
      },
    ],
    curatedSideBySide: [
      {
        original: `DEPARTMENT OF SPECIAL EDUCATION & STUDENT ACCESS — INDIVIDUALIZED EDUCATION PLAN (IEP)\nStudent ID: IEP-7719-ACC | Academic Year: 2026–2027 | Accommodation Mandate Review: November 30, 2026`,
        plain: `SPECIAL EDUCATION & STUDENT ACCESS — INDIVIDUALIZED EDUCATION PLAN (IEP)\nStudent ID: IEP-7719-ACC | School Year: 2026–2027 | Annual Plan Review: November 30, 2026`,
      },
      {
        original: `DIAGNOSTIC SUMMARY & LEARNING PROFILE:\nNeuropsychological evaluation identifies a specific learning disability in reading (dyslexia) alongside executive function discrepancy and processing speed variations in the 18th percentile. In accordance with Section 504 and IDEA statutes, student requires explicit pedagogical accommodations and structured remediation.`,
        plain: `LEARNING PROFILE & RIGHTS:\nTesting shows the student has dyslexia (a learning difference in reading) along with differences in organizing tasks and slower processing speed (18th percentile). Under federal disability laws (Section 504 and IDEA), the school is legally required to give this student classroom learning accommodations and catch-up tutoring.`,
      },
      {
        original: `STANDARDIZED TESTING & EXAM PROCTORING MANDATES:\nAll course instructors and exam proctors must implement the following accommodations without exception:\n1. 100% extended time (double time) for all timed quizzes, midterm examinations, and standardized assessments.\n2. Low-distraction testing environment with reduced auditory and visual stimuli.\n3. Permitted use of assistive reading technologies, including text-to-speech screen readers and high-contrast color overlays.\n4. Calculation aids and formula rubric sheets permitted for multi-step mathematics examinations.`,
        plain: `TESTING SUPPORTS GUARANTEED BY LAW:\nAll teachers and test proctors must follow these 4 rules on every quiz and exam:\n1. Double time (100% extra time) on all timed tests and quizzes.\n2. A quiet testing room with less noise and fewer visual distractions.\n3. Full permission to use screen readers (text-to-speech) and high-contrast color screen overlays.\n4. Permission to use a calculator and math formula reference sheets during math exams.`,
      },
      {
        original: `STUDENT & PARENT ACTION STEPS:\nStudent must submit the signed Faculty Notification Form to each instructor within 14 days of semester commencement. If an instructor refuses or fails to honor any stipulated modification, file an immediate grievance with the Disability Resource Coordinator at (555) 014-3320 or email studentaccess@district.edu. The annual IEP review meeting is scheduled for November 30, 2026.`,
        plain: `STEPS YOU MUST TAKE & WHO TO CONTACT:\nGive your signed accommodation form to each teacher within 14 days of starting classes. If any teacher refuses to give you your extra time or allowed tools, contact the Disability Office right away at (555) 014-3320 or email studentaccess@district.edu to file a complaint. Your annual IEP review meeting will be held on November 30, 2026.`,
      },
    ],
    rawText: `DEPARTMENT OF SPECIAL EDUCATION & STUDENT ACCESS — INDIVIDUALIZED EDUCATION PLAN (IEP)
Student ID: IEP-7719-ACC | Academic Year: 2026–2027 | Accommodation Mandate Review: November 30, 2026

DIAGNOSTIC SUMMARY & LEARNING PROFILE:
Neuropsychological evaluation identifies a specific learning disability in reading (dyslexia) alongside executive function discrepancy and processing speed variations in the 18th percentile. In accordance with Section 504 and IDEA statutes, student requires explicit pedagogical accommodations and structured remediation.

STANDARDIZED TESTING & EXAM PROCTORING MANDATES:
All course instructors and exam proctors must implement the following accommodations without exception:
1. 100% extended time (double time) for all timed quizzes, midterm examinations, and standardized assessments.
2. Low-distraction testing environment with reduced auditory and visual stimuli.
3. Permitted use of assistive reading technologies, including text-to-speech screen readers and high-contrast color overlays.
4. Calculation aids and formula rubric sheets permitted for multi-step mathematics examinations.

STUDENT & PARENT ACTION STEPS:
Student must submit the signed Faculty Notification Form to each instructor within 14 days of semester commencement. If an instructor refuses or fails to honor any stipulated modification, file an immediate grievance with the Disability Resource Coordinator at (555) 014-3320 or email studentaccess@district.edu. The annual IEP review meeting is scheduled for November 30, 2026.`,
  },
];
