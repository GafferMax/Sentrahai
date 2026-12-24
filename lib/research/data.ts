// Architected and built by Drferdi.
// Typed static metadata for the Sentra Research Repository (/research).
// Pure TypeScript module (no @/ or next/* runtime imports) so node:test can import it directly.

export const RESEARCH_SITE_URL = 'https://sentrahai.com'
export const RESEARCH_BASE_PATH = '/research'
export const RESEARCH_ONLINE_DATE = '2026-12-24'
export const RESEARCH_ONLINE_DATE_SCHOLAR = '2026/12/24'

export const RESEARCH_AUTHOR = {
  displayName: 'Ferdi Iskandar',
  citationName: 'Iskandar, Ferdi',
  orcid: '0009-0003-3788-1307',
  orcidUrl: 'https://orcid.org/0009-0003-3788-1307',
  affiliations: [
    'Department of Clinical AI Research, Sentra Healthcare Solutions, Kediri, East Java, Indonesia',
    'Executive Office, Melinda Maternal Hospital, Kediri, East Java, Indonesia',
  ],
  citationInstitution: 'Sentra Healthcare Solutions; Melinda Maternal Hospital',
} as const

export interface ResearchPublication {
  slug: string
  breadcrumbLabel: string
  title: string
  manuscriptHeaderTitle?: string
  resourceType: 'Preprint' | 'Working paper'
  resourceSubtype: 'preprint' | 'workingpaper'
  publicationDate: string
  citationPublicationDate: string
  onlineDate: string
  citationOnlineDate: string
  version?: string
  language: 'en'
  doi: string
  doiUrl: string
  conceptDoi: string
  zenodoRecordId: string
  zenodoUrl: string
  licenseId: string
  licenseName: string
  licenseUrl: string
  accessRight: 'open'
  abstractParagraphs: string[]
  abstractText: string
  keywords: string[]
  references: string[]
  epistemicNote: string
  pdfFileName: string
  pdfPath: string
  pdfUrl: string
  canonicalPath: string
  canonicalUrl: string
  pdfSizeBytes: number
  pdfPageCount: number
  pdfMd5: string
  pdfSha256: string
  originalZenodoFileName: string
  citationKey: string
}

const possessionTranceAbstract = [
  'Possession trance, designated as Dissociative Trance Disorder in the ICD-11 and historically documented across numerous cultural settings under region-specific names, including kesurupan in the Indonesian-Javanese tradition, presents one of the more tractable puzzles at the intersection of cultural psychiatry, trauma neuroscience, and phenomenological philosophy. The phenomenon is too stereotyped to be random and too widespread to be merely pathological. The question that drives the present paper is not whether the brain is capable of generating these states — the evidence that it can is sufficient — but why it does so in specific cultural forms, and whether that specificity is itself informative about the underlying mechanism.',
  'This paper introduces the Adaptive Engram Migration Hypothesis (AEMH), a theoretical framework proposing that acute psychosocial overload triggers a structured dissociative cascade in which distress-associated memory-affect patterns — referred to here, by deliberate metaphor, as engrams — become transiently decoupled from the primary autobiographical self-network and are expressed through a secondary identity schema that is culturally pre-formed and socially sanctioned. The mechanism is proposed to be adaptive in the ecological sense: it allows intolerable psychological load to be discharged through a culturally legible channel, without requiring the primary identity to sustain the full weight of that experience.',
  "The hypothesis integrates convergent findings from Default Mode Network research, trauma-related dissociation, state-dependent memory, and cultural neuroscience. It does not claim to be validated. The term 'engram migration' is explicitly conceptual, referring to transient functional reallocation and shifting network coupling rather than any literal spatial redistribution of neural substrates. Empirical verification will require prospective, multimodal, community-embedded research designs that do not yet exist in the published literature.",
  'Testable predictions are proposed, a staged research pathway is outlined, and the ethical architecture necessary for conducting this work without reproducing colonial or psychiatric over-pathologizing is addressed in detail. Clinically, if the hypothesis is supported, the implications concern not only dissociative trance but the broader question of how cultural environments shape the neurobiology of emotional regulation under extreme stress.',
]

const ctsAbstract = [
  "Background. Diagnostic error and clinical inertia cause preventable harm in Indonesian hospitals not primarily because of knowledge gaps, but because existing decision support tools evaluate single clinical snapshots rather than evolving patient trajectories. Indonesia's physician-to-population ratio stands at 0.69 per 1,000 — the third lowest in ASEAN — and 59% of specialists are concentrated on Java, leaving clinicians at district and regional hospitals managing caseloads far beyond safe individual surveillance capacity. At the same time, the mandated national Electronic Medical Record (EMR) platform (Permenkes No. 24/2022) and its SATUSEHAT infrastructure, which adopts HL7 FHIR R4 as the data exchange standard, has for the first time created a technically feasible foundation for real-time AI-based monitoring at national scale.",
  "Hypothesis. We propose a Clinical Trajectory System (CTS): a continuous AI-driven monitoring layer that compares a patient's evolving clinical state against a verified institutional knowledge base and alerts the attending physician when divergence exceeds a predefined safety threshold. The architecture combines a multi-agent Retrieval-Augmented Generation (RAG) pipeline with high-dimensional vector embeddings, integrated into existing clinical workflows through CDS Hooks and SATUSEHAT FHIR R4 interfaces.",
  "Epistemic status. This hypothesis is currently theoretical. Individual computational components — RAG grounding, vector similarity search, multi-agent evaluation logic — are validated at Level 6 (in silico). Whether they function together in a live Indonesian clinical environment to reduce morbidity requires a randomised controlled trial. This paper presents the mechanistic rationale, specifies falsifiable predictions, and proposes a three-phase validation roadmap designed for Indonesia's current digital infrastructure capacity.",
]

const aemhAgingAbstract = [
  "Age-related neuronal attrition is well-characterized, but its interaction with high-salience autobiographical memory storage remains poorly understood. We propose the Adaptive Engram Migration Hypothesis (AEMH): when neurons constituting a high-salience memory engram approach senescence, the brain initiates a protective redistribution of that memory trace to a more structurally resilient neural substrate. This migration involves a transient lability window during which internally-generated memory signals breach conscious awareness - perceived as vivid, modality-specific sensory hallucinations. The index case is a first-person clinical observation: a cognitively intact 42-year-old male physician experienced a clear, compelling auditory hallucination of his spouse's voice in a sensory-deprived environment. Four convergent lines of evidence support the mechanistic plausibility of AEMH: engram biology, memory reconsolidation theory, the deafferentation model established by Charles Bonnet Syndrome, and predictive coding theory. The AEMH generates five testable predictions and carries direct clinical implications for the reframing of non-distressing auditory hallucinations in healthy aging adults as observable signatures of active memory-preservation rather than aberrant symptoms.",
]

// Sorted newest-first by publicationDate.
export const RESEARCH_PUBLICATIONS: readonly ResearchPublication[] = [
  {
    slug: 'adaptive-engram-migration-possession-trance',
    breadcrumbLabel: 'AEMH: Possession Trance',
    title:
      'The Adaptive Engram Migration Hypothesis: Possession Trance as a Culturally Scripted Dissociative Cascade in Neuro-Cultural Stress Responses',
    resourceType: 'Working paper',
    resourceSubtype: 'workingpaper',
    publicationDate: '2026-06-11',
    citationPublicationDate: '2026/06/11',
    onlineDate: RESEARCH_ONLINE_DATE,
    citationOnlineDate: RESEARCH_ONLINE_DATE_SCHOLAR,
    language: 'en',
    doi: '10.5281/zenodo.20646120',
    doiUrl: 'https://doi.org/10.5281/zenodo.20646120',
    conceptDoi: '10.5281/zenodo.20646119',
    zenodoRecordId: '20646120',
    zenodoUrl: 'https://zenodo.org/records/20646120',
    licenseId: 'CC-BY-4.0',
    licenseName: 'Creative Commons Attribution 4.0 International (CC BY 4.0)',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    accessRight: 'open',
    abstractParagraphs: possessionTranceAbstract,
    abstractText: possessionTranceAbstract.join(' '),
    keywords: [
      'Dissociative Trance Disorder',
      'Cultural Neuroscience',
      'Adaptive Engram Migration Hypothesis',
      'Default Mode Network',
      'Kesurupan',
      'Allostatic Load',
      'Trauma Dissociation',
      'State-Dependent Memory',
      'Cultural Idioms of Distress',
      'Possession Trance',
    ],
    references: [
      'Reinders AATS, Nijenhuis ERS, Paans AMJ, Korf J, Vaalburg W, den Boer JA. One brain, two selves. NeuroImage. 2003;20(4):2119-2125.',
      'Lanius RA, Vermetten E, Loewenstein RJ, Brand B, Schmahl C, Bremner JD, Spiegel D. Emotion modulation in PTSD: Clinical and neurobiological evidence for a dissociative subtype. Am J Psychiatry. 2010;167(6):640-647.',
      'Josselyn SA, Tonegawa S. Memory engrams: recalling the past and imagining the future. Science. 2020;367(6473):eaaw4325.',
      'Seligman R, Kirmayer LJ. Dissociative experience and cultural neuroscience: narrative, metaphor and mechanism. Cult Med Psychiatry. 2008;32(1):31-64.',
      'Suryani LK, Jensen GD. Trance and Possession in Bali: A Window on Western Multiple Personality, Possession Disorder, and Suicide. Oxford University Press; 1993.',
      'McEwen BS. Stress, adaptation, and disease: allostasis and allostatic load. Ann N Y Acad Sci. 1998;840:33-44.',
      "Buckner RL, Andrews-Hanna JR, Schacter DL. The brain's default network: anatomy, function, and relevance to disease. Ann N Y Acad Sci. 2008;1124:1-38.",
      'Kitayama S, Park J. Cultural neuroscience of the self: understanding the social grounding of the brain. Soc Cogn Affect Neurosci. 2010;5(2-3):111-129.',
      'World Health Organization. ICD-11: International Classification of Diseases, 11th Revision (6B62 Trance disorder; 6B63 Dissociative neurological symptom disorder). Geneva: WHO; 2022.',
    ],
    epistemicNote:
      'Working paper presenting a theoretical framework integrating Level 3-4 observational evidence from adjacent domains with Level 7 speculative mechanistic extension. Not peer-reviewed clinical guidance or empirical proof of mechanism.',
    pdfFileName: 'adaptive-engram-migration-possession-trance.pdf',
    pdfPath: '/research/adaptive-engram-migration-possession-trance.pdf',
    pdfUrl: `${RESEARCH_SITE_URL}/research/adaptive-engram-migration-possession-trance.pdf`,
    canonicalPath: '/research/adaptive-engram-migration-possession-trance',
    canonicalUrl: `${RESEARCH_SITE_URL}/research/adaptive-engram-migration-possession-trance`,
    pdfSizeBytes: 86469,
    pdfPageCount: 23,
    pdfMd5: '1d71e1ab0da94e64f549454ae799f528',
    pdfSha256: '2666ce69d1b8dc165398447c7c91f52309016768cf104d89cb6a4d34a7a889f8',
    originalZenodoFileName:
      'Possession Trance as a Culturally Scripted Dissociative Cascade in Neuro-Cultural Stress Responses.pdf',
    citationKey: 'iskandar2026possession',
  },
  {
    slug: 'clinical-trajectory-system-indonesian-healthcare',
    breadcrumbLabel: 'Clinical Trajectory System',
    title:
      'A Mechanistic Framework for the Clinical Trajectory System in the Context of Indonesian Healthcare Delivery',
    manuscriptHeaderTitle:
      'AI-Mediated Real-Time Diagnostic Course Correction: A Mechanistic Framework for the Clinical Trajectory System in the Context of Indonesian Healthcare Delivery',
    resourceType: 'Preprint',
    resourceSubtype: 'preprint',
    publicationDate: '2026-06-09',
    citationPublicationDate: '2026/06/09',
    onlineDate: RESEARCH_ONLINE_DATE,
    citationOnlineDate: RESEARCH_ONLINE_DATE_SCHOLAR,
    language: 'en',
    doi: '10.5281/zenodo.20604965',
    doiUrl: 'https://doi.org/10.5281/zenodo.20604965',
    conceptDoi: '10.5281/zenodo.20604964',
    zenodoRecordId: '20604965',
    zenodoUrl: 'https://zenodo.org/records/20604965',
    licenseId: 'Apache-2.0',
    licenseName: 'Apache License 2.0',
    licenseUrl: 'https://www.apache.org/licenses/LICENSE-2.0',
    accessRight: 'open',
    abstractParagraphs: ctsAbstract,
    abstractText: ctsAbstract.join(' '),
    keywords: [
      'Clinical Trajectory',
      'Diagnostic Course Correction',
      'Retrieval-Augmented Generation',
      'Clinical Decision Support',
      'Multi-Agent AI',
      'Clinical Inertia',
      'SATUSEHAT',
      'HL7 FHIR R4',
      'Patient Safety',
      'Indonesia',
    ],
    references: [
      'Konsil Kedokteran Indonesia. Registered physician data, September 2024. Jakarta: KKI; 2024. Reported in: GoodStats Data, 20 September 2024.',
      'van der Sijs H, Aarts J, Vulto A, Berg M. Overriding of drug safety alerts in computerized physician order entry. J Am Med Inform Assoc. 2006;13:138-147.',
      'Badan Perencanaan Pembangunan Nasional. Distribusi tenaga kesehatan Indonesia. Jakarta: Bappenas; 2022.',
      'Kementerian Kesehatan Republik Indonesia. Peraturan Menteri Kesehatan Nomor 24 Tahun 2022 tentang Rekam Medis. Jakarta: Kemenkes RI; 2022.',
      'Kementerian Kesehatan Republik Indonesia. Data integrasi SATUSEHAT 2024. Jakarta: Kemenkes RI; 2024.',
      'Seymour CW, Gesten F, Prescott HC, et al. Time to treatment and mortality during mandated emergency care for sepsis. N Engl J Med. 2017;376:2235-2244.',
      'Pudjiadi AH, Putri ND, Wijaya S, Alatas FS. Pediatric sepsis profile in a tertiary-care hospital in Indonesia: a 4-year retrospective study. J Trop Pediatr. 2023;69:fmad029.',
      'Mayasari D, et al. Evaluation of antibiotic use among sepsis patients in an intensive care unit: a cross-sectional study at a referral hospital in Indonesia. PubMed PMID: 30607280.',
      'National Academies of Sciences, Engineering, and Medicine. Improving diagnosis in health care. Washington, DC: National Academies Press; 2015.',
      'Carrara G, et al. Elapsed time between ICU request and actual admission of patients with SIRS/sepsis leads to increased mortality or length of stay. Crit Care. 2014;18(Suppl 1):P172.',
      'Kementerian Kesehatan Republik Indonesia. Peraturan Menteri Kesehatan Nomor 62 Tahun 2017 tentang Izin Edar Alat Kesehatan. Jakarta: Kemenkes RI; 2017.',
      'Dewan Perwakilan Rakyat Republik Indonesia. Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan. Jakarta: DPR RI; 2023.',
    ],
    epistemicNote:
      'Hypothesis preprint grounded in Level 6 (in silico) and Level 7 (theoretical/computational) evidence. Does not constitute clinical guidance, therapeutic recommendation, or proof of efficacy; Level 2 RCT validation is required prior to clinical deployment.',
    pdfFileName: 'clinical-trajectory-system-indonesian-healthcare.pdf',
    pdfPath: '/research/clinical-trajectory-system-indonesian-healthcare.pdf',
    pdfUrl: `${RESEARCH_SITE_URL}/research/clinical-trajectory-system-indonesian-healthcare.pdf`,
    canonicalPath: '/research/clinical-trajectory-system-indonesian-healthcare',
    canonicalUrl: `${RESEARCH_SITE_URL}/research/clinical-trajectory-system-indonesian-healthcare`,
    pdfSizeBytes: 186881,
    pdfPageCount: 18,
    pdfMd5: '311811c4898c0a2e990d9ffd3e20c882',
    pdfSha256: '650d364d0ef21658cbf21884fac1477267c5d24432c45c2f3ba738bd089155f1',
    originalZenodoFileName: 'AI-Mediated Real-Time Diagnostic Course Correction.pdf',
    citationKey: 'iskandar2026cts',
  },
  {
    slug: 'adaptive-engram-migration-auditory-hallucinations',
    breadcrumbLabel: 'AEMH: Auditory Hallucinations',
    title:
      'Adaptive Engram Migration as a Trigger for Transient Auditory Hallucinations in the Aging Brain: A Proposed Mechanistic Hypothesis',
    resourceType: 'Preprint',
    resourceSubtype: 'preprint',
    publicationDate: '2026-06-08',
    citationPublicationDate: '2026/06/08',
    onlineDate: RESEARCH_ONLINE_DATE,
    citationOnlineDate: RESEARCH_ONLINE_DATE_SCHOLAR,
    version: 'v1',
    language: 'en',
    doi: '10.5281/zenodo.20589509',
    doiUrl: 'https://doi.org/10.5281/zenodo.20589509',
    conceptDoi: '10.5281/zenodo.20589508',
    zenodoRecordId: '20589509',
    zenodoUrl: 'https://zenodo.org/records/20589509',
    licenseId: 'CC-BY-4.0',
    licenseName: 'Creative Commons Attribution 4.0 International (CC BY 4.0)',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    accessRight: 'open',
    abstractParagraphs: aemhAgingAbstract,
    abstractText: aemhAgingAbstract.join(' '),
    keywords: [
      'Neuroscience',
      'Auditory hallucinations',
      'Memory reconsolidation',
      'Predictive coding',
      'Aging',
      'Memory engram',
      'Adaptive neuroplasticity',
      'Engram migration',
    ],
    references: [
      'Alberini, C.M. (2011). The role of reconsolidation and the dynamic process of long-term memory formation and storage. Frontiers in Behavioral Neuroscience, 5, 12.',
      'Clark, A. (2013). Whatever next? Predictive brains, situated agents, and the future of cognitive science. Behavioral and Brain Sciences, 36(3), 181-204.',
      'Ffytche, D.H. (2005). Visual hallucination and illusion disorders: A clinical guide. Advances in Clinical Neuroscience & Rehabilitation, 4(2), 16-18.',
      'Friston, K. (2010). The free-energy principle: A unified brain theory? Nature Reviews Neuroscience, 11(2), 127-138.',
      'Liu, X., Ramirez, S., Pang, P.T., et al. (2012). Optogenetic stimulation of a hippocampal engram activates fear memory recall. Nature, 484(7394), 381-385.',
      'Morrison, J.H., & Baxter, M.G. (2012). The ageing cortical synapse: Hallmarks and implications for cognitive decline. Nature Reviews Neuroscience, 13(4), 240-250.',
      'Nader, K., Schafe, G.E., & LeDoux, J.E. (2000). Fear memories require protein synthesis in the amygdala for reconsolidation after retrieval. Nature, 406(6797), 722-726.',
      'Ramirez, S., Liu, X., Lin, P.A., et al. (2013). Creating a false memory in the hippocampus. Science, 341(6144), 387-391.',
      'West, M.J. (1993). Regionally specific loss of neurons in the aging human hippocampus. Neurobiology of Aging, 14(4), 287-293.',
    ],
    epistemicNote:
      'Hypothesis preprint grounded in a first-person autobiographical observation by the author (informed self-consent disclosed in manuscript) and convergent literature synthesis. Not peer-reviewed clinical guidance or diagnostic criteria.',
    pdfFileName: 'adaptive-engram-migration-auditory-hallucinations.pdf',
    pdfPath: '/research/adaptive-engram-migration-auditory-hallucinations.pdf',
    pdfUrl: `${RESEARCH_SITE_URL}/research/adaptive-engram-migration-auditory-hallucinations.pdf`,
    canonicalPath: '/research/adaptive-engram-migration-auditory-hallucinations',
    canonicalUrl: `${RESEARCH_SITE_URL}/research/adaptive-engram-migration-auditory-hallucinations`,
    pdfSizeBytes: 163017,
    pdfPageCount: 9,
    pdfMd5: '1b004226e12fbe040d56228489907694',
    pdfSha256: 'adfa6de1fa2ad83083b1a2d692651a92e2118b8ba0473b0387b6b9a6a2905e72',
    originalZenodoFileName: 'AEMH_Iskandar_2026.pdf',
    citationKey: 'iskandar2026aemh',
  },
] as const

const publicationBySlug = new Map(RESEARCH_PUBLICATIONS.map((pub) => [pub.slug, pub]))

export function getPublicationBySlug(slug: string): ResearchPublication | undefined {
  return publicationBySlug.get(slug)
}

export function getAdjacentPublications(slug: string): {
  prev?: ResearchPublication
  next?: ResearchPublication
} {
  const index = RESEARCH_PUBLICATIONS.findIndex((pub) => pub.slug === slug)
  if (index === -1) return {}
  return {
    prev: index > 0 ? RESEARCH_PUBLICATIONS[index - 1] : undefined,
    next:
      index < RESEARCH_PUBLICATIONS.length - 1 ? RESEARCH_PUBLICATIONS[index + 1] : undefined,
  }
}

export function buildGoogleScholarMetaTags(
  pub: ResearchPublication
): Record<string, string | string[]> {
  const tags: Record<string, string | string[]> = {
    citation_title: pub.title,
    citation_author: RESEARCH_AUTHOR.citationName,
    citation_author_institution: RESEARCH_AUTHOR.citationInstitution,
    citation_author_orcid: RESEARCH_AUTHOR.orcid,
    citation_publication_date: pub.citationPublicationDate,
    citation_online_date: pub.citationOnlineDate,
    citation_doi: pub.doi,
    citation_pdf_url: pub.pdfUrl,
    citation_abstract_html_url: pub.canonicalUrl,
    citation_public_url: pub.canonicalUrl,
    citation_publisher: 'Zenodo',
    citation_language: pub.language,
    citation_keywords: pub.keywords,
  }

  if (pub.resourceSubtype === 'workingpaper') {
    tags.citation_technical_report_institution = 'Sentra Healthcare Solutions'
    tags.citation_technical_report_number = pub.doi
  }

  return tags
}

export function formatPublicationDate(isoDate: string): string {
  const [yearStr, monthStr, dayStr] = isoDate.split('-')
  const date = new Date(Date.UTC(Number(yearStr), Number(monthStr) - 1, Number(dayStr)))
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

export function formatFileSize(bytes: number): string {
  const kb = Math.max(1, Math.round(bytes / 1024))
  return `${kb} KB`
}

export function formatApaCitation(pub: ResearchPublication): string {
  const [year] = pub.publicationDate.split('-')
  const typeLabel = pub.resourceType === 'Working paper' ? 'Working paper' : 'Preprint'
  return `Iskandar, F. (${year}). ${pub.title} [${typeLabel}]. Zenodo. ${pub.doiUrl}`
}

export function formatVancouverCitation(pub: ResearchPublication): string {
  const formattedDate = formatPublicationDate(pub.publicationDate)
  return `Iskandar F. ${pub.title}. Zenodo. ${formattedDate}. doi:${pub.doi}.`
}

export function formatBibTexCitation(pub: ResearchPublication): string {
  const [year, month] = pub.publicationDate.split('-')
  const entryType = pub.resourceSubtype === 'workingpaper' ? 'techreport' : 'misc'
  const lines = [
    `@${entryType}{${pub.citationKey},`,
    `  author       = {Iskandar, Ferdi},`,
    `  title        = {{${pub.title}}},`,
    `  year         = {${year}},`,
    `  month        = {${Number(month)}},`,
    `  publisher    = {Zenodo},`,
    ...(pub.resourceSubtype === 'workingpaper'
      ? [`  institution  = {Sentra Healthcare Solutions},`]
      : []),
    `  doi          = {${pub.doi}},`,
    `  url          = {${pub.doiUrl}},`,
    `  note         = {ORCID: ${RESEARCH_AUTHOR.orcid}; ${pub.resourceType}; ${pub.licenseId}}`,
    `}`,
  ]
  return lines.join('\n')
}
