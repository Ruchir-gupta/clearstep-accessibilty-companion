/**
 * 80+ Term High-Stakes Plain English Dictionary
 * Covers Medical, Financial/Civic, Housing/Legal, and Education jargon.
 */

export interface JargonEntry {
  term: string;
  category: 'medical' | 'financial' | 'legal' | 'civic' | 'education';
  plainMeaning: string;
  realExample: string;
  simplerAlternative: string;
  pronunciation?: string;
}

export const JARGON_DICTIONARY: Record<string, JargonEntry> = {
  // Medical
  contraindicated: {
    term: 'contraindicated',
    category: 'medical',
    plainMeaning: 'Dangerous or unsafe for you to do or take.',
    realExample: 'Taking aspirin with this blood thinner is contraindicated because it causes internal bleeding.',
    simplerAlternative: 'unsafe to take',
    pronunciation: 'kahn-truh-IN-dih-kay-tid',
  },
  analgesic: {
    term: 'analgesic',
    category: 'medical',
    plainMeaning: 'Pain-relieving medicine.',
    realExample: 'The doctor prescribed an oral analgesic like ibuprofen to calm knee swelling.',
    simplerAlternative: 'painkiller',
  },
  subcutaneous: {
    term: 'subcutaneous',
    category: 'medical',
    plainMeaning: 'Given just under the skin with a tiny needle (not into muscle or vein).',
    realExample: 'Insulin is injected into subcutaneous fat in the stomach or thigh.',
    simplerAlternative: 'under the skin',
  },
  ambulate: {
    term: 'ambulate',
    category: 'medical',
    plainMeaning: 'Walk around or get on your feet.',
    realExample: 'You need to ambulate down the hallway 3 times daily to prevent blood clots.',
    simplerAlternative: 'walk',
  },
  hypertension: {
    term: 'hypertension',
    category: 'medical',
    plainMeaning: 'High blood pressure.',
    realExample: 'Managing hypertension helps protect your heart and kidneys from damage.',
    simplerAlternative: 'high blood pressure',
  },
  prophylactic: {
    term: 'prophylactic',
    category: 'medical',
    plainMeaning: 'Taken in advance to stop sickness before it starts.',
    realExample: 'You will take prophylactic antibiotics for 5 days after surgery to stop infections.',
    simplerAlternative: 'preventive',
  },
  edema: {
    term: 'edema',
    category: 'medical',
    plainMeaning: 'Swelling caused by fluid trapped under your skin.',
    realExample: 'Call the clinic if you see edema in both ankles or your lower legs.',
    simplerAlternative: 'swelling',
  },
  anticoagulant: {
    term: 'anticoagulant',
    category: 'medical',
    plainMeaning: 'Medicine that stops blood clots from forming.',
    realExample: 'Warfarin is an anticoagulant that keeps your blood moving freely.',
    simplerAlternative: 'blood thinner',
  },
  adverse: {
    term: 'adverse',
    category: 'medical',
    plainMeaning: 'Harmful, bad, or unexpected reaction.',
    realExample: 'Report any adverse reactions like a skin rash or dizziness right away.',
    simplerAlternative: 'harmful',
  },
  titrate: {
    term: 'titrate',
    category: 'medical',
    plainMeaning: 'Slowly adjust your dose step-by-step until it works right.',
    realExample: 'Your doctor will titrate your pill from 5mg to 10mg over two weeks.',
    simplerAlternative: 'adjust dose slowly',
  },
  fasting: {
    term: 'fasting',
    category: 'medical',
    plainMeaning: 'Having no food or sweet drinks (water is usually okay).',
    realExample: 'Fasting 8 hours before your morning blood test gives accurate sugar levels.',
    simplerAlternative: 'no food',
  },
  parenteral: {
    term: 'parenteral',
    category: 'medical',
    plainMeaning: 'Entering the body through an IV or needle instead of swallowed.',
    realExample: 'Parenteral fluids were delivered directly into the patient\'s arm vein.',
    simplerAlternative: 'by IV or shot',
  },
  prognosis: {
    term: 'prognosis',
    category: 'medical',
    plainMeaning: 'Expected health outlook or recovery timeline.',
    realExample: 'With physical therapy, your recovery prognosis is excellent.',
    simplerAlternative: 'expected outcome',
  },
  lethargy: {
    term: 'lethargy',
    category: 'medical',
    plainMeaning: 'Severe sluggishness, sleepiness, or lack of energy.',
    realExample: 'Call the nurse if the patient shows sudden lethargy and trouble waking up.',
    simplerAlternative: 'extreme tiredness',
  },
  palliative: {
    term: 'palliative',
    category: 'medical',
    plainMeaning: 'Care focused on relieving pain and keeping you comfortable.',
    realExample: 'Palliative care helps patients manage nausea and feel peaceful.',
    simplerAlternative: 'comfort care',
  },
  exacerbation: {
    term: 'exacerbation',
    category: 'medical',
    plainMeaning: 'A sudden worsening or flare-up of symptoms.',
    realExample: 'Cold air triggered an asthma exacerbation with severe wheezing.',
    simplerAlternative: 'flare-up',
  },
  dyspnea: {
    term: 'dyspnea',
    category: 'medical',
    plainMeaning: 'Difficulty breathing or shortness of breath.',
    realExample: 'Sudden dyspnea while resting requires immediate emergency attention.',
    simplerAlternative: 'shortness of breath',
  },
  nausea: {
    term: 'nausea',
    category: 'medical',
    plainMeaning: 'Feeling sick to your stomach like you might throw up.',
    realExample: 'Take the nausea tablet 30 minutes before your meals.',
    simplerAlternative: 'stomach sickness',
  },
  febrile: {
    term: 'febrile',
    category: 'medical',
    plainMeaning: 'Having a fever or hot body temperature.',
    realExample: 'A febrile infant above 101 degrees Fahrenheit should see a pediatrician.',
    simplerAlternative: 'feverish',
  },
  intravenous: {
    term: 'intravenous',
    category: 'medical',
    plainMeaning: 'Given directly into a vein through a tube.',
    realExample: 'The hospital gave intravenous saline to rehydrate the patient.',
    simplerAlternative: 'into a vein (IV)',
  },

  // Financial & Civic
  remittance: {
    term: 'remittance',
    category: 'financial',
    plainMeaning: 'Payment of money owed.',
    realExample: 'Send your monthly remittance using the enclosed bill stub.',
    simplerAlternative: 'payment',
  },
  delinquency: {
    term: 'delinquency',
    category: 'financial',
    plainMeaning: 'Being late or overdue on a required payment.',
    realExample: 'A 30-day delinquency notice was mailed after the missed water bill.',
    simplerAlternative: 'overdue bill',
  },
  attestation: {
    term: 'attestation',
    category: 'civic',
    plainMeaning: 'A formal sworn statement that something is true.',
    realExample: 'Sign the household income attestation box before submitting the assistance form.',
    simplerAlternative: 'sworn proof',
  },
  'pro-rata': {
    term: 'pro-rata',
    category: 'financial',
    plainMeaning: 'Divided proportionally based on the exact days used.',
    realExample: 'Moving in on May 15 means you only pay pro-rata rent for half the month.',
    simplerAlternative: 'proportional share',
  },
  prorated: {
    term: 'prorated',
    category: 'financial',
    plainMeaning: 'Divided fairly for part of a month or period.',
    realExample: 'Your first bill includes a prorated charge for the 10 days of active service.',
    simplerAlternative: 'partial amount',
  },
  disbursement: {
    term: 'disbursement',
    category: 'financial',
    plainMeaning: 'Paying out money or releasing grant funds.',
    realExample: 'Financial aid disbursement happens during the second week of class.',
    simplerAlternative: 'payout',
  },
  arrears: {
    term: 'arrears',
    category: 'financial',
    plainMeaning: 'Overdue unpaid debt that has piled up.',
    realExample: 'Paying $150 towards your account arrears stops disconnection of power.',
    simplerAlternative: 'past-due balance',
  },
  forbearance: {
    term: 'forbearance',
    category: 'financial',
    plainMeaning: 'A temporary pause or reduction in loan payments granted by a lender.',
    realExample: 'During hardship, student loan forbearance paused payments for 6 months.',
    simplerAlternative: 'payment pause',
  },
  moratorium: {
    term: 'moratorium',
    category: 'civic',
    plainMeaning: 'An official freeze or legal hold stopping an action.',
    realExample: 'The winter utility shutoff moratorium stops power cuts in freezing weather.',
    simplerAlternative: 'temporary freeze',
  },
  recurring: {
    term: 'recurring',
    category: 'financial',
    plainMeaning: 'Happening automatically again and again on a schedule.',
    realExample: 'Turn off the recurring subscription to avoid next month\'s charge.',
    simplerAlternative: 'repeating',
  },
  encumbrance: {
    term: 'encumbrance',
    category: 'financial',
    plainMeaning: 'A legal claim, lien, or debt tied to property.',
    realExample: 'Clear all encumbrances before transferring car ownership.',
    simplerAlternative: 'debt claim',
  },
  liquidation: {
    term: 'liquidation',
    category: 'financial',
    plainMeaning: 'Selling off assets or goods to quickly turn them into cash.',
    realExample: 'The store held a liquidation sale to pay off remaining creditors.',
    simplerAlternative: 'cash-out sale',
  },
  indemnity: {
    term: 'indemnity',
    category: 'legal',
    plainMeaning: 'Security or protection against loss, damage, or legal penalties.',
    realExample: 'Car insurance provides indemnity if you accidentally hit another vehicle.',
    simplerAlternative: 'loss protection',
  },
  garnishment: {
    term: 'garnishment',
    category: 'financial',
    plainMeaning: 'Money legally taken directly out of your paycheck to pay debts.',
    realExample: 'Wage garnishment for unpaid taxes reduced her weekly take-home pay.',
    simplerAlternative: 'paycheck deduction',
  },
  amortization: {
    term: 'amortization',
    category: 'financial',
    plainMeaning: 'Paying off a loan in regular installments over time.',
    realExample: 'Your mortgage amortization table shows how much goes to interest vs principal.',
    simplerAlternative: 'loan payoff schedule',
  },
  copay: {
    term: 'copay',
    category: 'financial',
    plainMeaning: 'The fixed fee you pay out of pocket at every doctor visit.',
    realExample: 'The primary care visit copay is $20 at the reception desk.',
    simplerAlternative: 'visit fee',
  },
  deductible: {
    term: 'deductible',
    category: 'financial',
    plainMeaning: 'The dollar amount you must pay yourself before insurance covers the rest.',
    realExample: 'After paying your $500 deductible, the insurer covers 80% of costs.',
    simplerAlternative: 'initial amount you pay',
  },
  insolvent: {
    term: 'insolvent',
    category: 'financial',
    plainMeaning: 'Unable to pay your debts as they come due.',
    realExample: 'When liabilities exceeded earnings, the company became insolvent.',
    simplerAlternative: 'unable to pay',
  },
  lien: {
    term: 'lien',
    category: 'financial',
    plainMeaning: 'A legal claim placed on your property until a debt is paid.',
    realExample: 'A tax lien on the house prevents selling it until back taxes are cleared.',
    simplerAlternative: 'debt hold on property',
  },

  // Housing & Legal
  indemnify: {
    term: 'indemnify',
    category: 'legal',
    plainMeaning: 'Promise to pay for someone else\'s loss or legal costs.',
    realExample: 'The lease says the tenant will indemnify the landlord if a visitor slips.',
    simplerAlternative: 'cover damages for',
  },
  forfeiture: {
    term: 'forfeiture',
    category: 'legal',
    plainMeaning: 'Losing your right to property or money because of breaking a rule.',
    realExample: 'Moving out early without notice results in forfeiture of your security deposit.',
    simplerAlternative: 'giving up rights to money',
  },
  stipulated: {
    term: 'stipulated',
    category: 'legal',
    plainMeaning: 'Specifically agreed upon or demanded in writing.',
    realExample: 'Pay rent on the stipulated day to avoid late fees.',
    simplerAlternative: 'stated in the contract',
  },
  arbitration: {
    term: 'arbitration',
    category: 'legal',
    plainMeaning: 'Settling a fight using a private referee instead of going to public court.',
    realExample: 'The contract requires arbitration so you cannot sue the company in court.',
    simplerAlternative: 'private dispute referee',
  },
  escrow: {
    term: 'escrow',
    category: 'legal',
    plainMeaning: 'Money held safely by a neutral third party until terms are met.',
    realExample: 'Your security deposit is kept in an escrow account until you move out.',
    simplerAlternative: 'safe holding account',
  },
  jurisdiction: {
    term: 'jurisdiction',
    category: 'legal',
    plainMeaning: 'The official court or area that has authority to make legal decisions.',
    realExample: 'Small claims court has jurisdiction for rental disputes under $5,000.',
    simplerAlternative: 'legal authority area',
  },
  covenant: {
    term: 'covenant',
    category: 'legal',
    plainMeaning: 'A formal binding promise written into a deed or lease.',
    realExample: 'The HOA covenant prohibits parking commercial trucks in the driveway.',
    simplerAlternative: 'formal rule',
  },
  liability: {
    term: 'liability',
    category: 'legal',
    plainMeaning: 'Legal responsibility for paying damages or injuries.',
    realExample: 'The landlord holds liability for fixing broken exterior stairs.',
    simplerAlternative: 'legal responsibility',
  },
  addendum: {
    term: 'addendum',
    category: 'legal',
    plainMeaning: 'An extra page or addition added to the end of an agreement.',
    realExample: 'Sign the pet addendum to register your dog in the apartment.',
    simplerAlternative: 'added page',
  },
  sublet: {
    term: 'sublet',
    category: 'legal',
    plainMeaning: 'Renting out your apartment to someone else while your name stays on the lease.',
    realExample: 'You must obtain written permission from management before you sublet for the summer.',
    simplerAlternative: 're-rent to another person',
  },
  default: {
    term: 'default',
    category: 'legal',
    plainMeaning: 'Failing to follow a contract rule, usually failing to pay on time.',
    realExample: 'Missing three payments puts your mortgage loan into default.',
    simplerAlternative: 'failure to pay',
  },
  statute: {
    term: 'statute',
    category: 'legal',
    plainMeaning: 'A formal written law passed by legislature.',
    realExample: 'The state statute gives tenants 30 days notice before rent increases.',
    simplerAlternative: 'written law',
  },
  affidavit: {
    term: 'affidavit',
    category: 'legal',
    plainMeaning: 'A written statement sworn under oath in front of a notary.',
    realExample: 'She filed an affidavit confirming her primary residence address.',
    simplerAlternative: 'sworn statement',
  },
  waiver: {
    term: 'waiver',
    category: 'legal',
    plainMeaning: 'Voluntarily giving up a known legal right.',
    realExample: 'Signing the gym waiver means you cannot sue if you twist an ankle.',
    simplerAlternative: 'giving up a right',
  },
  restitution: {
    term: 'restitution',
    category: 'legal',
    plainMeaning: 'Returning money or repairing property to make up for injury or loss.',
    realExample: 'The court ordered full restitution of $400 for the broken window.',
    simplerAlternative: 'paying back damage',
  },
  breach: {
    term: 'breach',
    category: 'legal',
    plainMeaning: 'Breaking a rule or failing to keep a contractual promise.',
    realExample: 'Keeping an unauthorized pet is a breach of section 4 of your lease.',
    simplerAlternative: 'breaking an agreement',
  },
  tenancy: {
    term: 'tenancy',
    category: 'legal',
    plainMeaning: 'The period and legal status of renting a home or property.',
    realExample: 'Your month-to-month tenancy continues until either party gives notice.',
    simplerAlternative: 'rental period',
  },
  severance: {
    term: 'severance',
    category: 'legal',
    plainMeaning: 'Separating an agreement or compensation paid upon job termination.',
    realExample: 'The severance clause explains the two weeks of pay offered after layoff.',
    simplerAlternative: 'separation pay / split',
  },
  remedy: {
    term: 'remedy',
    category: 'legal',
    plainMeaning: 'A legal cure, fix, or solution to enforce a right.',
    realExample: 'Withholding rent in an escrow account is a legal remedy for no heat.',
    simplerAlternative: 'legal fix',
  },

  // Education
  proctoring: {
    term: 'proctoring',
    category: 'education',
    plainMeaning: 'Watching and supervising students during a test to ensure honesty.',
    realExample: 'Remote proctoring uses a webcam to monitor test takers.',
    simplerAlternative: 'test supervision',
  },
  assistive: {
    term: 'assistive',
    category: 'education',
    plainMeaning: 'Tools, software, or equipment that help people with disabilities learn.',
    realExample: 'Screen readers and speech-to-text are common assistive technologies.',
    simplerAlternative: 'helping / accessibility',
  },
  discrepancy: {
    term: 'discrepancy',
    category: 'education',
    plainMeaning: 'An unexpected difference or mismatch between two numbers or scores.',
    realExample: 'The discrepancy between verbal IQ and math scores pointed to dyscalculia.',
    simplerAlternative: 'mismatch',
  },
  remediation: {
    term: 'remediation',
    category: 'education',
    plainMeaning: 'Specialized coaching or teaching to help a student catch up in a subject.',
    realExample: 'Reading remediation helped the child master phonics and spelling.',
    simplerAlternative: 'catch-up tutoring',
  },
  rubric: {
    term: 'rubric',
    category: 'education',
    plainMeaning: 'A scoring guide showing exactly what is needed for each grade.',
    realExample: 'The essay rubric gave points for organization, evidence, and grammar.',
    simplerAlternative: 'grading checklist',
  },
  pedagogical: {
    term: 'pedagogical',
    category: 'education',
    plainMeaning: 'Relating to methods and principles of teaching.',
    realExample: 'Hands-on experiments are an effective pedagogical method for science.',
    simplerAlternative: 'teaching method',
  },
  iep: {
    term: 'iep',
    category: 'education',
    plainMeaning: 'Individualized Education Plan: a legally binding school plan with learning accommodations.',
    realExample: 'His IEP guarantees 50% extra time on all statewide math and reading exams.',
    simplerAlternative: 'personalized school plan',
  },
  prerequisite: {
    term: 'prerequisite',
    category: 'education',
    plainMeaning: 'A course or requirement you must complete before starting the next one.',
    realExample: 'Algebra 1 is a mandatory prerequisite for taking high school chemistry.',
    simplerAlternative: 'required first step',
  },
  modification: {
    term: 'modification',
    category: 'education',
    plainMeaning: 'Changing the assignment or test content to match a student\'s learning level.',
    realExample: 'Curriculum modification gave the student simplified reading passages.',
    simplerAlternative: 'content adjustment',
  },
  accommodations: {
    term: 'accommodations',
    category: 'education',
    plainMeaning: 'Changes to how a student learns or takes tests without lowering expectations.',
    realExample: 'Quiet testing rooms and frequent breaks are standard accommodations.',
    simplerAlternative: 'learning supports',
  },
  diagnostic: {
    term: 'diagnostic',
    category: 'education',
    plainMeaning: 'An assessment tool used to pinpoint exact learning strengths and struggles.',
    realExample: 'The diagnostic reading test identified trouble with syllable blending.',
    simplerAlternative: 'assessment / checkup',
  },
  proficiency: {
    term: 'proficiency',
    category: 'education',
    plainMeaning: 'A high level of skill or mastery in a specific subject.',
    realExample: 'Demonstrating math proficiency requires scoring at least 80% on the final.',
    simplerAlternative: 'skill mastery',
  },
  dyslexia: {
    term: 'dyslexia',
    category: 'education',
    plainMeaning: 'A common neurodivergent learning difference affecting word reading and spelling.',
    realExample: 'Students with dyslexia excel when given audiobooks and high-legibility fonts.',
    simplerAlternative: 'reading learning difference',
  },
  dyscalculia: {
    term: 'dyscalculia',
    category: 'education',
    plainMeaning: 'A learning difference that makes arithmetic and numbers harder to process.',
    realExample: 'Allowing a calculator during exams supports students with dyscalculia.',
    simplerAlternative: 'math learning difference',
  },
  neurodivergent: {
    term: 'neurodivergent',
    category: 'education',
    plainMeaning: 'Having a brain that processes information differently (e.g. ADHD, autism, dyslexia).',
    realExample: 'Clear visual schedules reduce cognitive overload for neurodivergent learners.',
    simplerAlternative: 'differently wired brain',
  },
  percentile: {
    term: 'percentile',
    category: 'education',
    plainMeaning: 'A score ranking showing the percentage of students who scored lower than you.',
    realExample: 'Scoring in the 75th percentile means you did better than 75 out of 100 students.',
    simplerAlternative: 'rank comparison',
  },
};

/**
 * Inflection & Plural alias dictionary mapping
 */
const INFLECTION_ALIASES: Record<string, string> = {
  analgesics: 'analgesic',
  contraindications: 'contraindicated',
  contraindication: 'contraindicated',
  contraindicate: 'contraindicated',
  contraindicates: 'contraindicated',
  anticoagulants: 'anticoagulant',
  anticoagulation: 'anticoagulant',
  ambulating: 'ambulate',
  ambulates: 'ambulate',
  ambulation: 'ambulate',
  prophylactics: 'prophylactic',
  prophylaxis: 'prophylactic',
  titrates: 'titrate',
  titrated: 'titrate',
  titrating: 'titrate',
  titration: 'titrate',
  remittances: 'remittance',
  delinquencies: 'delinquency',
  delinquent: 'delinquency',
  attestations: 'attestation',
  attest: 'attestation',
  attested: 'attestation',
  disbursements: 'disbursement',
  encumbrances: 'encumbrance',
  garnishments: 'garnishment',
  garnished: 'garnishment',
  copays: 'copay',
  copayment: 'copay',
  copayments: 'copay',
  deductibles: 'deductible',
  liens: 'lien',
  forfeitures: 'forfeiture',
  forfeit: 'forfeiture',
  forfeits: 'forfeiture',
  forfeited: 'forfeiture',
  stipulate: 'stipulated',
  stipulates: 'stipulated',
  stipulating: 'stipulated',
  stipulation: 'stipulated',
  stipulations: 'stipulated',
  covenants: 'covenant',
  liabilities: 'liability',
  addendums: 'addendum',
  addenda: 'addendum',
  sublets: 'sublet',
  subletting: 'sublet',
  defaults: 'default',
  defaulted: 'default',
  statutes: 'statute',
  statutory: 'statute',
  affidavits: 'affidavit',
  waivers: 'waiver',
  breaches: 'breach',
  breached: 'breach',
  remedies: 'remedy',
  discrepancies: 'discrepancy',
  rubrics: 'rubric',
  modifications: 'modification',
  accommodating: 'accommodations',
  accommodation: 'accommodations',
  diagnostics: 'diagnostic',
  percentiles: 'percentile',
  prerequisites: 'prerequisite',
};

/**
 * Looks up a jargon entry by raw token, matching plural, inflected, and derived forms.
 */
export function lookupJargonEntry(rawWord: string): JargonEntry | undefined {
  if (!rawWord) return undefined;
  const word = rawWord.toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (!word || word.length < 3) return undefined;

  // 1. Direct match
  if (JARGON_DICTIONARY[word]) return JARGON_DICTIONARY[word];

  // 2. Curated inflection aliases
  if (INFLECTION_ALIASES[word] && JARGON_DICTIONARY[INFLECTION_ALIASES[word]]) {
    return JARGON_DICTIONARY[INFLECTION_ALIASES[word]];
  }

  // 3. Regular plural rules
  if (word.endsWith('ies')) {
    const candidate = word.slice(0, -3) + 'y';
    if (JARGON_DICTIONARY[candidate]) return JARGON_DICTIONARY[candidate];
  }
  if (word.endsWith('es')) {
    const candidate = word.slice(0, -2);
    if (JARGON_DICTIONARY[candidate]) return JARGON_DICTIONARY[candidate];
  }
  if (word.endsWith('s')) {
    const candidate = word.slice(0, -1);
    if (JARGON_DICTIONARY[candidate]) return JARGON_DICTIONARY[candidate];
  }
  if (word.endsWith('ed')) {
    const candidate1 = word.slice(0, -1);
    const candidate2 = word.slice(0, -2);
    if (JARGON_DICTIONARY[candidate1]) return JARGON_DICTIONARY[candidate1];
    if (JARGON_DICTIONARY[candidate2]) return JARGON_DICTIONARY[candidate2];
  }
  if (word.endsWith('ing')) {
    const candidate1 = word.slice(0, -3);
    const candidate2 = word.slice(0, -3) + 'e';
    if (JARGON_DICTIONARY[candidate1]) return JARGON_DICTIONARY[candidate1];
    if (JARGON_DICTIONARY[candidate2]) return JARGON_DICTIONARY[candidate2];
  }

  // 4. Stem prefix matching for long technical terms
  if (word.startsWith('contraindicat')) return JARGON_DICTIONARY['contraindicated'];
  if (word.startsWith('anticoagula')) return JARGON_DICTIONARY['anticoagulant'];
  if (word.startsWith('prophylac')) return JARGON_DICTIONARY['prophylactic'];
  if (word.startsWith('subcutan')) return JARGON_DICTIONARY['subcutaneous'];
  if (word.startsWith('parenter')) return JARGON_DICTIONARY['parenteral'];
  if (word.startsWith('accommodat')) return JARGON_DICTIONARY['accommodations'];
  if (word.startsWith('pedagog')) return JARGON_DICTIONARY['pedagogical'];
  if (word.startsWith('disburs')) return JARGON_DICTIONARY['disbursement'];
  if (word.startsWith('forfeit')) return JARGON_DICTIONARY['forfeiture'];
  if (word.startsWith('arbitrat')) return JARGON_DICTIONARY['arbitration'];
  if (word.startsWith('stipulat')) return JARGON_DICTIONARY['stipulated'];

  return undefined;
}

/**
 * Finds all jargon terms present in a block of text, supporting inflections
 */
export function detectJargonTerms(text: string): JargonEntry[] {
  if (!text) return [];
  const lower = text.toLowerCase();
  const matchedTerms: JargonEntry[] = [];
  const seen = new Set<string>();

  // Token-level inspection for inflections
  const tokens = lower.split(/[^a-z0-9-]+/).filter(t => t.length >= 3);
  for (const token of tokens) {
    const entry = lookupJargonEntry(token);
    if (entry && !seen.has(entry.term)) {
      seen.add(entry.term);
      matchedTerms.push(entry);
    }
  }

  // Regex pass for compound phrases or hyphenated keys
  for (const [key, entry] of Object.entries(JARGON_DICTIONARY)) {
    if (!seen.has(entry.term)) {
      const regex = new RegExp(`\\b${key.replace('-', '[- ]')}(?:s|es|d|ed|ing|ly)?\\b`, 'i');
      if (regex.test(lower)) {
        seen.add(entry.term);
        matchedTerms.push(entry);
      }
    }
  }

  return matchedTerms;
}
