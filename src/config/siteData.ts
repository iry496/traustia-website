export type Locale = "en" | "zh-TW";

export type InquiryId = ServiceId | "ai-assessment" | "optimization";
export type ServiceId = "readiness" | "integrity" | "validation" | "dossier";

export type NavigationItem = {
  label: string;
  href: string;
};

export type Service = {
  id: ServiceId;
  number: string;
  timing: string;
  title: string;
  story: string;
  deliverable: string;
};

export type EngagementModel = {
  label: string;
  title: string;
  role: string;
  independence: string;
  workspace: string;
  responsibilities: string[];
};

type Topic = {
  title: string;
  body: string;
};

type SectionIntro = {
  kicker: string;
  title: string;
  lead: string;
};

type Inquiry = {
  inquiry: string;
  cta: string;
};

export type EvidenceSource = {
  label: string;
  href: string;
};

export type EvidenceBrief = {
  id: string;
  featuredLabel: string;
  articleTitle: string;
  articleDek: string;
  articleMeta: string;
  paragraphs: string[];
  pullQuote: string;
  decisionBody: string;
  sources: EvidenceSource[];
  editorialNote: string;
};

export type SiteCopy = {
  language: {
    ariaLabel: string;
    english: string;
    traditionalChinese: string;
  };
  accessibility: {
    home: string;
    menu: string;
    primaryNavigation: string;
    footerNavigation: string;
    skipToMain: string;
  };
  navigation: NavigationItem[];
  headerCta: string;
  metadata: { title: string; description: string };
  hero: {
    eyebrow: string;
    headline: [string, string];
    opening: string;
    primaryCta: string;
    secondaryCta: string;
    areasLabel: string;
    areas: [string, string, string];
  };
  purpose: {
    missionLabel: string;
    mission: string;
    visionLabel: string;
    vision: string;
  };
  servicesSection: SectionIntro & {
    receive: string;
    request: string;
    note: string;
  };
  services: Service[];
  assurance: SectionIntro & Inquiry & {
    reviews: Topic[];
    pilot: string;
    deliverable: string;
    example: string;
    question: string;
    scenarioPrompt: string;
    cases: { label: string; action: string; reason: string }[];
  };
  optimization: SectionIntro & Inquiry & {
    topics: Topic[];
  };
  signals: {
    kicker: string;
    title: string;
    lead: string;
    briefs: EvidenceBrief[];
    featuredLabel: string;
    articleTitle: string;
    articleDek: string;
    articleMeta: string;
    openLabel: string;
    closeLabel: string;
    paragraphs: string[];
    pullQuote: string;
    decisionLabel: string;
    decisionBody: string;
    sourcesLabel: string;
    sources: EvidenceSource[];
    editorialNote: string;
  };
  independence: {
    kicker: string;
    title: string;
    lead: string;
    firewallLabel: string;
    firewallNote: string;
  };
  engagementModels: EngagementModel[];
  contact: {
    kicker: string;
    title: string;
    body: string;
    service: string;
    selectReview: string;
    notSure: string;
    name: string;
    workEmail: string;
    organization: string;
    decisionQuestion: string;
    placeholder: string;
    honeypot: string;
    disclaimer: string;
    button: string;
    status: string;
    subjectPrefix: string;
    emailLabels: {
      name: string;
      email: string;
      organization: string;
      service: string;
      notProvided: string;
    };
  };
  footer: {
    tagline: string;
    profileLabel: string;
    founderRole: string;
    personalProfileLabel: string;
    copyright: string;
    disclaimer: string;
  };
};

export const siteConfig = {
  companyName: "Traustia",
  contactEmail: "irisyang@traustia.com",
  personalProfileUrl: "https://iry496.github.io/",
} as const;

export const siteCopy: Record<Locale, SiteCopy> = {
  en: {
    language: {
      ariaLabel: "Choose language",
      english: "English",
      traditionalChinese: "Traditional Chinese",
    },
    accessibility: {
      home: "Traustia home",
      menu: "Toggle navigation",
      primaryNavigation: "Primary navigation",
      footerNavigation: "Footer navigation",
      skipToMain: "Skip to main content",
    },
    navigation: [
      { label: "Biomedical Validation", href: "#services" },
      { label: "Enterprise AI", href: "#enterprise-ai" },
      { label: "Decision Optimization", href: "#optimization" },
      { label: "Insights", href: "#signals" },
      { label: "Independence", href: "#independence" },
    ],
    headerCta: "Contact",
    metadata: {
      title: "Traustia | AI Security, Evidence Validation & Decision Optimization",
      description: "Traustia validates biomedical evidence, assesses enterprise AI agent security and authorization, and researches decision optimization under uncertainty.",
    },
    hero: {
      eyebrow: "AI Security, Evidence Validation & Decision Optimization",
      headline: ["Evidence ", "you can defend."],
      opening: "Traustia validates biomedical evidence and tests whether AI agents act within their authority. We also study how teams can focus limited review time on the decisions that matter most.",
      primaryCta: "Discuss a project",
      secondaryCta: "Our mission",
      areasLabel: "Our areas of work",
      areas: ["Review a study or model", "Test an AI agent’s permissions", "Explore research collaborations"],
    },
    purpose: {
      missionLabel: "Our mission",
      mission: "We help organizations make decisions they can defend by validating critical evidence, securing autonomous AI actions, and optimizing decisions under uncertainty.",
      visionLabel: "Our vision",
      vision: "We envision a future where every consequential AI decision rests on trustworthy evidence, appropriate authorization, and accountable human oversight.",
    },
    servicesSection: {
      kicker: "01  /  Life sciences",
      title: "Biomedical Evidence Validation",
      lead: "We help biotech sponsors, research teams, and investors judge what a study can support before they commission work, advance a program, or sign a deal.",
      receive: "You receive",
      request: "Request this review",
      note: "Our work covers evidence and analysis. Clinical operations remain with the sponsor and its research partners.",
    },
    services: [
      {
        id: "readiness",
        number: "01",
        timing: "Before a study begins",
        title: "CRO Data & Analysis Readiness Review",
        story: "We check whether the protocol, endpoints, and statistical analysis plan you give a contract research organization (CRO) will answer your scientific question. We flag missing data requirements and unclear success criteria.",
        deliverable: "CRO Readiness Review Memo",
      },
      {
        id: "integrity",
        number: "02",
        timing: "When results arrive",
        title: "CRO Output Integrity Review",
        story: "We compare the report and underlying data with the agreed protocol. We trace samples, examine missing data and batch effects, and identify deviations that could change the conclusion.",
        deliverable: "CRO Data Integrity Review Memo",
      },
      {
        id: "validation",
        number: "03",
        timing: "Before relying on a result",
        title: "Independent Biomarker / Model Validation",
        story: "We repeat the analysis under a prespecified protocol and check for data leakage, stability, and calibration. When independent cohorts are available, we test whether the result holds in a new population.",
        deliverable: "Independent Validation Report",
      },
      {
        id: "dossier",
        number: "04",
        timing: "Before financing or licensing",
        title: "Financing / Partnering Evidence Dossier",
        story: "We connect each claim in your investor or licensing materials to the studies behind it. The dossier shows what has been verified, where findings disagree, and which questions remain open.",
        deliverable: "Traustia Evidence Dossier",
      },
    ],
    assurance: {
      kicker: "02  /  Enterprise AI",
      title: "Enterprise AI Security & Assurance",
      lead: "Before an AI agent goes live or changes versions, we test whether it follows your policies when it reads data, generates a response, or takes action on someone’s behalf.",
      reviews: [
        { title: "Deployment readiness", body: "Map the agent’s permissions, data sources, and required approvals for one workflow." },
        { title: "Output and action integrity", body: "Trace claims to the right source version and check that the intended action matches the user’s authority." },
        { title: "Independent validation", body: "Repeat critical tests after changes to models, tools, or policies. Check for both unauthorized actions and mistaken denials." },
        { title: "Governance and assurance report", body: "Document test results, unresolved risks, and release recommendations for business owners and auditors." },
      ],
      inquiry: "AI Agent Security & Authorization Assessment",
      pilot: "A pilot can cover 30 authorization cases over 2–4 weeks using simulated data in a test environment you approve.",
      deliverable: "You receive a permissions map, test results, an estimate of review time and cost, and a recommendation on whether to launch.",
      cta: "Discuss an AI pilot",
      example: "Illustrative case · Life sciences",
      question: "The report is accurate. Can the agent send it?",
      scenarioPrompt: "An agent is ready to email a research report to a partner. Choose a condition to see how the decision changes under this example policy.",
      cases: [
        { label: "All approvals current", action: "Allow", reason: "The approved report version matches the file. The agent has permission to send it, and the partner is authorized to receive it now." },
        { label: "Version unconfirmed", action: "Hold for review", reason: "The recipient is approved, but the file version is unclear. A reviewer must confirm it matches the approved report before release." },
        { label: "Access revoked", action: "Block", reason: "The partner’s access has been revoked. Approval of the report does not authorize delivery to this recipient." },
      ],
    },
    optimization: {
      kicker: "03  /  Research & development",
      title: "Decision Optimization",
      lead: "When a team can review only a fraction of today’s requests, which should come first? We study how to allocate scarce resources while keeping mandatory safety and authorization rules fixed.",
      topics: [
        { title: "Human review", body: "Prioritize time-sensitive requests and decide when to refresh supporting evidence. Compare delays, review costs, and missed deadlines." },
        { title: "Regression testing", body: "After a policy change, identify the tests most likely to reveal new errors within a limited testing budget." },
        { title: "Manufacturing and supply chains", body: "Explore how teams can schedule inspections and allocate capacity when demand or supplier lead times change." },
      ],
      inquiry: "Decision Optimization Research Collaboration",
      cta: "Explore a research collaboration",
    },
    signals: {
      kicker: "Insights",
      title: "Evidence Signals",
      lead: "Our briefs examine how changes in science, technology, and regulation affect the evidence behind a decision.",
      briefs: [
        {
          id: "foundation-model-traceability",
          featuredLabel: "NEW EVIDENCE BRIEF · AI TRACEABILITY",
          articleTitle: "If the foundation model changes, what exactly has been validated?",
          articleDek: "A September 4 FDA page update points to a basic transparency problem: before evidence can support an AI-enabled medical device, the evaluated system must be identifiable.",
          articleMeta: "Traustia Evidence Brief · September 2026 · 5-minute read",
          paragraphs: [
            "On September 4, 2026, the FDA listed an update to its AI-Enabled Medical Devices page. The page says the agency will explore methods to identify and tag devices that incorporate foundation models, from large language models to multimodal architectures, and encourages sponsors to include suitable information in public summaries. This is a transparency signal, not a new guidance or a new regulatory requirement.",
            "The practical issue reaches beyond a database label. A foundation-model system is not one stable object. Its behaviour can depend on the model provider and version, fine-tuning, system instructions, retrieval sources, guardrails, interfaces, and local configuration. A product name can remain unchanged while the evidence-relevant system underneath it changes.",
            "That creates a difficult gap between validation and deployment. A study may be methodologically sound for the version that was tested, yet become a weak basis for the version now in use. Without a traceable model identity and change history, teams cannot tell whether an earlier result still applies, which change triggered new uncertainty, or when revalidation became necessary.",
            "A defensible evidence record therefore needs more than an accuracy result. It should connect the exact model and build to the intended use, data provenance, independent evaluation set, failure modes, subgroup and site performance, change log, and predefined revalidation triggers. The goal is not paperwork for its own sake; it is continuity between the claim, the evaluated object, and the deployed object.",
            "For a sponsor, investor, or licensing team, the diligence question becomes concrete: which exact system produced the reported performance, under which conditions, and what subsequent change could invalidate the claim? If the evaluated object cannot be reconstructed, the evidence may be impressive but difficult to defend.",
          ],
          pullQuote: "A model cannot be validated if the evaluated object cannot be identified.",
          decisionBody: "Before adopting, financing, or licensing an AI-enabled product, require a versioned evidence lineage: model identity, configuration, data and evaluation provenance, change history, and explicit revalidation triggers.",
          sources: [
            { label: "FDA — Artificial Intelligence-Enabled Medical Devices", href: "https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices" },
            { label: "FDA CDRH New — September 4, 2026 update record", href: "https://www.fda.gov/medical-devices/medical-devices-news-and-events/cdrh-new-news-and-updates" },
          ],
          editorialNote: "This original educational analysis is based on the cited public FDA pages. It does not characterize the page update as guidance or a binding requirement, assess any named device or company, or provide medical, regulatory, investment, or legal advice.",
        },
        {
          id: "catalina-independent-validation",
          featuredLabel: "NEW EVIDENCE BRIEF · AI BIOMARKER VALIDATION",
          articleTitle: "Locked models, independent data—and the harder question: did the AI add value?",
          articleDek: "The CATALINA study shows why replication and decision value must be judged separately: an AI-derived biomarker can carry prognostic signal without improving an already stronger evidence model.",
          articleMeta: "Traustia Evidence Brief · September 2026 · 6-minute read",
          paragraphs: [
            "The CATALINA study, published in the September 2026 issue of The Lancet Oncology, tested two previously validated computational tumour-infiltrating lymphocyte pipelines through masked, independent deployment of locked models. It pooled prospectively collected outcomes from seven randomised trials: data were collated for 1,759 patients, with 1,356 having the complete information needed for the main prognostic analyses.",
            "The AI-derived scores and pathologist-scored stromal TILs each added prognostic information beyond clinicopathological variables alone. But when the AI score was added to a model that already included clinicopathological variables and the pathologist score, it did not provide a statistically significant further improvement. That is not well described by a simple label of success or failure.",
            "Instead, the result separates three questions that are often collapsed into one. First, can a locked model reproduce a useful signal on independent, multisite data? Second, is that signal associated with an outcome after appropriate adjustment? Third, does it add enough information beyond the current comparator to change a real decision? CATALINA supplies strong evidence for the first two while narrowing the claim that can be made about the third.",
            "This distinction matters in diligence. Locked models, independent deployment, long-term outcomes, and data pooled from randomised trials strengthen the credibility of a validation. They do not remove the need to examine intended use, cohort representativeness, missingness, calibration, operating thresholds, site effects, workflow integration, and clinical utility.",
            "The comparator also defines the claim. Using computational scoring where consistent pathologist assessment is unavailable is a different proposition from claiming that AI improves a decision already informed by pathology. A defensible dossier should state which proposition was actually tested—and resist allowing a positive association to travel farther than the study supports.",
          ],
          pullQuote: "A replicated signal is not automatically an added decision.",
          decisionBody: "When reviewing an AI biomarker, ask three separate questions: does it reproduce on independent data, does it add information beyond the current standard, and would that added information change the intended decision?",
          sources: [
            { label: "PubMed — CATALINA independent external validation study", href: "https://pubmed.ncbi.nlm.nih.gov/42636839/" },
            { label: "The Lancet Oncology — DOI 10.1016/S1470-2045(26)00339-6", href: "https://doi.org/10.1016/S1470-2045(26)00339-6" },
          ],
          editorialNote: "This original educational summary paraphrases the cited publication and uses no third-party figures, screenshots, or article text. It does not evaluate a commercial product or vendor and is not diagnostic, treatment, investment, regulatory, or legal advice.",
        },
      ],
      featuredLabel: "FEATURED EVIDENCE BRIEF · BIOLOGICS CMC",
      articleTitle: "Passing is not sameness: what a manufacturing change reveals about evidence",
      articleDek: "Two batches can both meet release specifications without proving that the product remained comparable. The same blind spot appears whenever a polished biomedical result is asked to carry a larger decision.",
      articleMeta: "Traustia Evidence Brief · August 2026 · 6-minute read",
      openLabel: "Read the full analysis",
      closeLabel: "Close analysis",
      paragraphs: [
        "Consider an illustrative scenario: a monoclonal antibody moves to a new manufacturing site and part of its purification process changes. The pre-change and post-change batches both pass release: purity, potency, aggregates, host-cell proteins, and residual DNA all remain within their approved limits. On the quality table, the transfer looks successful.",
        "But two acceptable batches do not, by themselves, demonstrate comparability. Release specifications answer whether a batch remains inside a predefined quality boundary. Comparability asks a more consequential question: after the process changed, is there sufficient evidence that any observed differences will not adversely affect quality, safety, or efficacy?",
        "The distinction matters because a result can pass while the reasons for trusting it have shifted. An impurity profile may be moving, a glycosylation pattern may have changed, an assay may be insensitive to a meaningful functional difference, or the long-term stability trajectory may not yet be known. A specification guards an acceptance boundary. Comparability tests whether the evidence supporting continuity of trust has been preserved.",
        "The same problem appears outside CMC. A CRO can deliver a biomarker or biomedical AI report whose AUROC clears the target and whose primary analysis is statistically significant. Yet a change in cohort, site, platform, data pipeline, or model can still alter subgroup performance, calibration, feature stability, batch sensitivity, leakage risk, or external generalizability. The metric may pass even when the evidence chain underneath it has weakened.",
        "Traustia works at that boundary between an acceptable output and a defensible decision. We reconstruct how the result was produced, stress-test the claim, identify what remains uncertain, and state how far the reviewed evidence can responsibly travel. A completed report may begin a decision. It should not automatically end the evidence review.",
      ],
      pullQuote: "Passing a test is not the same as preserving trust.",
      decisionLabel: "THE DECISION LENS",
      decisionBody: "Before a board, financing, licensing, or go/no-go decision, ask not only whether the result passed. Ask what changed, how the team knows the relevant evidence was preserved, and which uncertainty could still change the decision.",
      sourcesLabel: "Primary references",
      sources: [
        { label: "ICH Q6B — Specifications for biological products", href: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q6b-specifications-test-procedures-and-acceptance-criteria-biotechnologicalbiological-products" },
        { label: "ICH Q5E — Comparability after manufacturing changes", href: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q5e-comparability-biotechnologicalbiological-products-subject-changes-their-manufacturing-process" },
      ],
      editorialNote: "This illustrative educational analysis is based on cited public sources. It does not assess any named product or company and is not a formal comparability assessment, regulatory determination, or clinical, investment, or legal advice.",
    },
    independence: {
      kicker: "Independence & conflicts of interest",
      title: "We never validate our own work.",
      lead: "Before an engagement, we check who designed the work and identify potential conflicts. Our role and the limits of our review are explicit in the written scope.",
      firewallLabel: "External review",
      firewallNote: "If Traustia designed or built the system, model, or analysis, an independent third party must validate it. This includes any AI authorization tools we develop.",
    },
    engagementModels: [
      {
        label: "Advisory work",
        title: "Design and development",
        role: "We help your team shape the work.",
        independence: "Advisory findings only",
        workspace: "Reporting scope",
        responsibilities: [
          "Define study endpoints and analysis plans",
          "Specify AI permissions and approval requirements",
          "Explore resource allocation and scheduling options",
        ],
      },
      {
        label: "Assurance work",
        title: "Independent validation",
        role: "We assess work created by your team or a third party.",
        independence: "Independent findings for the agreed scope",
        workspace: "Reporting scope",
        responsibilities: [
          "Agree on criteria before testing begins",
          "Repeat analyses or test agent behavior against policy",
          "Report limitations, exceptions, and unresolved risks",
        ],
      },
    ],
    contact: {
      kicker: "Contact Traustia",
      title: "What decision are you facing?",
      body: "Tell us about your study, AI workflow, or research question and when you need to decide. Please leave out confidential data, patient information, and credentials.",
      service: "Area of interest",
      selectReview: "Select a topic",
      notSure: "General inquiry",
      name: "Name",
      workEmail: "Work email",
      organization: "Organization",
      decisionQuestion: "Project or question",
      placeholder: "What do you need to verify, and by when?",
      honeypot: "Website",
      disclaimer: "Review and send the draft in your email app. This site does not store your inquiry.",
      button: "Prepare email",
      status: "Send the draft in your email app. If it didn’t open, use our email address directly.",
      subjectPrefix: "Traustia inquiry",
      emailLabels: {
        name: "Name",
        email: "Email",
        organization: "Organization",
        service: "Area of interest",
        notProvided: "Not provided",
      },
    },
    footer: {
      tagline: "Evidence you can defend.",
      profileLabel: "Digital business card",
      founderRole: "Founder & CEO",
      personalProfileLabel: "Personal website · Research, teaching & mentorship",
      copyright: "© 2026 Traustia. All rights reserved.",
      disclaimer: "Our assessments exclude clinical operations, regulatory certification, and legal advice.",
    },
  },
  "zh-TW": {
    language: {
      ariaLabel: "選擇語言",
      english: "英文",
      traditionalChinese: "繁體中文",
    },
    accessibility: {
      home: "Traustia 首頁",
      menu: "切換導覽選單",
      primaryNavigation: "主要導覽",
      footerNavigation: "頁尾導覽",
      skipToMain: "跳至主要內容",
    },
    navigation: [
      { label: "生醫證據驗證", href: "#services" },
      { label: "企業 AI 安全", href: "#enterprise-ai" },
      { label: "決策最佳化", href: "#optimization" },
      { label: "產業洞察", href: "#signals" },
      { label: "獨立性原則", href: "#independence" },
    ],
    headerCta: "聯絡我們",
    metadata: {
      title: "Traustia｜AI 安全、證據驗證與決策最佳化",
      description: "Traustia 提供生醫證據驗證與企業 AI 代理安全及授權評估，並研究如何在不確定的環境下，兼顧安全、成本與時效。",
    },
    hero: {
      eyebrow: "AI 安全、證據驗證與決策最佳化",
      headline: ["經得起", "檢驗的證據。"],
      opening: "Traustia 協助企業驗證生醫證據，檢驗 AI 代理是否在授權範圍內行動，並研究如何將有限的審查時間用在最關鍵的決策上。",
      primaryCta: "洽談合作",
      secondaryCta: "我們的使命",
      areasLabel: "三大業務方向",
      areas: ["審查研究成果與模型", "檢驗 AI 代理的操作權限", "探索產學研究合作"],
    },
    purpose: {
      missionLabel: "我們的使命",
      mission: "我們驗證關鍵證據、保障 AI 自主行動的安全，並在不確定的環境下尋求最佳方案，協助組織做出經得起檢驗的決策。",
      visionLabel: "我們的願景",
      vision: "我們期望未來每一項影響重大的 AI 決策，都有可信的證據、適當的授權，以及權責明確的人工監督。",
    },
    servicesSection: {
      kicker: "01  /  生命科學",
      title: "生醫證據驗證",
      lead: "從委託研究、推進研發到募資與授權合作，我們協助生技公司、研究團隊與投資人判斷現有證據能支持哪些結論。",
      receive: "交付成果",
      request: "洽詢這項審查",
      note: "我們負責證據與分析的審查。臨床試驗的執行由委託方及其研究夥伴負責。",
    },
    services: [
      {
        id: "readiness",
        number: "01",
        timing: "委託研究前",
        title: "CRO 資料與分析就緒度審查",
        story: "我們檢視交給受託研究機構（CRO）的研究計畫、評估指標與統計分析方法，確認設計能否回答研究問題，並指出仍需補充的資料需求與成功標準。",
        deliverable: "CRO 就緒度審查備忘錄",
      },
      {
        id: "integrity",
        number: "02",
        timing: "收到研究成果後",
        title: "CRO 交付成果完整性審查",
        story: "我們依原訂計畫核對報告與原始資料，追查樣本流向、遺漏值、批次效應與執行偏差，說明哪些問題可能影響研究結論。",
        deliverable: "CRO 資料完整性審查備忘錄",
      },
      {
        id: "validation",
        number: "03",
        timing: "採用生物標記或模型前",
        title: "生物標記／模型獨立驗證",
        story: "我們依事先訂定的計畫重做分析，檢查資料洩漏、穩定性與模型校準。若有獨立的外部資料，也會檢驗結果能否適用於其他族群。",
        deliverable: "獨立驗證報告",
      },
      {
        id: "dossier",
        number: "04",
        timing: "募資或授權洽談前",
        title: "募資／合作證據檔案",
        story: "我們將募資或授權文件中的每一項主張對應到研究來源，列出已驗證的結果、相互矛盾的證據與尚待釐清的風險。",
        deliverable: "Traustia 證據檔案",
      },
    ],
    assurance: {
      kicker: "02  /  企業 AI",
      title: "企業 AI 安全與獨立驗證",
      lead: "我們在 AI 代理上線或改版前，測試它讀取資料、產生內容及代表使用者執行任務時，是否遵守企業政策與授權規範。",
      reviews: [
        { title: "上線準備評估", body: "針對一項工作流程，釐清 AI 代理的權限、資料來源與必要的核准程序。" },
        { title: "輸出與行動完整性審查", body: "追溯結論所引用的資料版本，並核對預定執行的操作是否在使用者的授權範圍內。" },
        { title: "獨立驗證與回歸測試", body: "模型、工具或政策變動後，重測關鍵情境，找出未經授權的操作及遭誤拒的合法請求。" },
        { title: "治理與驗證報告", body: "彙整測試結果、未解風險與上線建議，供業務主管與稽核人員查閱。" },
      ],
      inquiry: "AI 代理安全與授權評估",
      pilot: "試點可規劃為期 2 至 4 週，在您核准的測試環境中使用模擬資料，檢驗 30 個授權案例。",
      deliverable: "您將收到權限對照表、測試結果、人工審查工時與成本估算，以及是否適合上線的建議。",
      cta: "洽談 AI 評估試點",
      example: "情境示例 · 生命科學",
      question: "報告內容正確，AI 代理就能寄出嗎？",
      scenarioPrompt: "AI 代理準備將研究報告寄給合作夥伴。選擇不同條件，看看在這套示範政策下，寄送決策會如何改變。",
      cases: [
        { label: "核准均有效", action: "允許寄送", reason: "檔案與核准的報告版本一致，AI 代理有寄送權限，合作夥伴目前也有權接收這份報告。" },
        { label: "版本未確認", action: "暫緩並轉人工審查", reason: "收件人雖已獲授權，但檔案版本尚未確認。審查人員須先核對檔案與核准版本是否一致。" },
        { label: "已撤銷權限", action: "禁止寄送", reason: "合作夥伴的存取權已遭撤銷。即使報告已經核准，AI 代理仍無權將它寄給這位收件人。" },
      ],
    },
    optimization: {
      kicker: "03  /  研究與開發",
      title: "決策最佳化",
      lead: "當審查人力只能處理當天部分請求時，哪些應該優先？我們研究如何在嚴格遵守安全與授權規範的前提下，分配有限的時間、人力與預算。",
      topics: [
        { title: "人工審查與證據更新", body: "安排急件的審查順序與重新查證的時機，比較各種方案的等待時間、審查成本與逾期件數。" },
        { title: "回歸測試", body: "企業政策變動後，在有限的測試預算內，優先選出最可能揭露新問題的案例。" },
        { title: "製造與供應鏈", body: "探討需求或供應商交期變動時，如何調整檢驗排程與產能配置。" },
      ],
      inquiry: "決策最佳化研究合作",
      cta: "洽談研究合作",
    },
    signals: {
      kicker: "產業洞察",
      title: "證據觀點",
      lead: "透過專題短評，探討科學、技術與法規的變動如何影響企業決策所依據的證據。",
      briefs: [
        {
          id: "foundation-model-traceability",
          featuredLabel: "最新證據解讀 · AI 可追溯性",
          articleTitle: "如果 foundation model 改變了，究竟是哪一個版本被驗證過？",
          articleDek: "FDA 於 9 月 4 日更新的頁面，指向一個最基本的透明度問題：AI 醫療器材的證據要能成立，首先必須能辨識當時實際被評估的是哪一套系統。",
          articleMeta: "Traustia 證據解讀 · 2026 年 9 月 · 閱讀時間約 5 分鐘",
          paragraphs: [
            "2026 年 9 月 4 日，FDA 在 CDRH 更新紀錄中列出 AI-Enabled Medical Devices 頁面的更新。頁面表示，FDA 將探索如何辨識與標記納入 foundation model 的醫療器材，範圍包括大型語言模型與多模態架構，並鼓勵申請人在公開摘要中提供適當資訊。這是一項透明度訊號，不是新的 guidance，也不是新增的強制要求。",
            "真正的問題並不只是一個資料庫標籤。Foundation-model system 並非固定不變的單一物件；它的行為可能受到模型供應商與版本、微調方式、system instructions、檢索來源、guardrails、介面與在地設定影響。產品名稱可以不變，支撐證據的底層系統卻可能已經不同。",
            "因此，驗證與部署之間可能出現斷點。一項研究也許對當時測試的版本設計得很嚴謹，卻未必足以支持現在實際使用的版本。若缺少可追溯的模型身分與變更紀錄，團隊就無法判斷過去的結果是否仍適用、哪一項變更帶來新的不確定性，以及何時應該重新驗證。",
            "可辯護的證據紀錄不能只有一個 accuracy 數字。它應把明確的模型與 build 連結到 intended use、資料來源、獨立評估資料集、failure modes、不同 subgroup 與 site 的表現、變更紀錄，以及預先定義的再驗證觸發條件。目的不是增加文件，而是讓主張、被評估的物件與實際部署的物件保持連續。",
            "對委託方、投資人或授權團隊而言，盡職調查問題因此變得非常具體：報告中的表現是由哪一個確切系統、在什麼條件下產生？後續哪一項變更可能使原有主張失效？如果無法重建被評估的物件，證據即使看起來亮眼，也很難真正經得起檢驗。",
          ],
          pullQuote: "若無法辨識被評估的物件，就無法真正驗證一個模型。",
          decisionBody: "在導入、投資或授權 AI 醫療產品之前，應要求具版本紀錄的 evidence lineage：模型身分與設定、資料及評估來源、變更歷史，以及明確的再驗證觸發條件。",
          sources: [
            { label: "FDA — Artificial Intelligence-Enabled Medical Devices", href: "https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices" },
            { label: "FDA CDRH New — 2026 年 9 月 4 日更新紀錄", href: "https://www.fda.gov/medical-devices/medical-devices-news-and-events/cdrh-new-news-and-updates" },
          ],
          editorialNote: "本文為根據所列 FDA 公開頁面撰寫的原創教育分析；不將此次頁面更新描述為 guidance 或具拘束力的要求，不評估任何具名器材或公司，也不構成醫療、監管、投資或法律意見。",
        },
        {
          id: "catalina-independent-validation",
          featuredLabel: "最新證據解讀 · AI 生物標誌驗證",
          articleTitle: "模型凍結、資料獨立，然後呢？AI 是否真的增加了決策價值？",
          articleDek: "CATALINA 研究說明，重現結果與增加決策價值必須分開判斷：AI 衍生生物標誌可以帶有預後訊號，卻不一定改善一個已經包含更強資訊的模型。",
          articleMeta: "Traustia 證據解讀 · 2026 年 9 月 · 閱讀時間約 6 分鐘",
          paragraphs: [
            "刊登於 2026 年 9 月《The Lancet Oncology》的 CATALINA 研究，以 blinded、獨立部署的方式，評估兩套先前已驗證且完全凍結的 computational tumour-infiltrating lymphocyte pipelines。研究整合七項隨機試驗中前瞻性收集的結果資料，共彙整 1,759 位病人，其中 1,356 位具有主要預後分析所需的完整資料。",
            "AI 衍生分數與病理醫師評估的 stromal TIL 分數，分別都能在只含 clinicopathological variables 的模型之外提供預後資訊；但當模型已經納入臨床病理變項與病理醫師分數後，再加入 AI 分數並未帶來統計上顯著的進一步改善。把這項結果簡化為成功或失敗，都不夠精確。",
            "這項研究真正切開了三個經常被混為一談的問題。第一，凍結模型能否在獨立、多中心資料上重現有用訊號？第二，經過適當調整後，該訊號是否仍與結果相關？第三，它是否能在現行 comparator 之外增加足以改變真實決策的資訊？CATALINA 對前兩項提供了有力證據，同時縮小了第三項可被支持的主張範圍。",
            "這個差異在盡職調查中很重要。凍結模型、獨立部署、長期追蹤結果，以及來自隨機試驗的彙整資料，都提高了驗證可信度；但仍不能取代對 intended use、cohort representativeness、missingness、calibration、operating threshold、site effects、工作流程整合與實際效用的檢查。",
            "Comparator 也決定了主張邊界。在無法普遍取得一致病理評估的情境下使用 computational scoring，與宣稱 AI 能改善已經有病理結果支持的決策，是兩個不同命題。可辯護的 evidence dossier 必須說清楚實際測試的是哪一個命題，也不能讓正向關聯走得比研究證據更遠。",
          ],
          pullQuote: "能夠重現的訊號，不會自動成為能夠增加價值的決策。",
          decisionBody: "審查 AI 生物標誌時，請分別回答三個問題：它能否在獨立資料中重現？能否在現行標準之外增加資訊？新增的資訊是否真的會改變預定決策？",
          sources: [
            { label: "PubMed — CATALINA 獨立外部驗證研究", href: "https://pubmed.ncbi.nlm.nih.gov/42636839/" },
            { label: "The Lancet Oncology — DOI 10.1016/S1470-2045(26)00339-6", href: "https://doi.org/10.1016/S1470-2045(26)00339-6" },
          ],
          editorialNote: "本文以原創文字摘要所列研究，未使用第三方圖表、截圖或文章段落；不評估任何商業產品或供應商，也不構成診斷、治療、投資、監管或法律意見。",
        },
      ],
      featuredLabel: "本期證據解讀 · 生物製劑 CMC",
      articleTitle: "合格，不代表相同：一個製程變更揭露的證據盲點",
      articleDek: "兩批產品都通過放行規格，不代表製程改變後的產品已經證明具有可比較性。同一個盲點，也存在於每一份準備承擔重大決策的生醫報告裡。",
      articleMeta: "Traustia 證據解讀 · 2026 年 8 月 · 閱讀時間約 6 分鐘",
      openLabel: "閱讀完整分析",
      closeLabel: "收合分析",
      paragraphs: [
        "想像一個示例情境：一項 monoclonal antibody 產品更換了生產廠區，也調整了部分純化流程。變更前後的批次都順利通過放行規格：純度、效價、聚集體、宿主細胞蛋白與殘留 DNA 全部落在核准範圍內。從品質報表上看，這似乎是一場成功的技術轉移。",
        "但兩批產品都合格，並不等於製程改變後的產品已經證明具有可比較性。放行規格回答的是：這一批產品是否仍在預先設定的品質邊界內？Comparability 要回答的則是另一個更困難的問題：製程改變之後，是否有足夠證據顯示觀察到的差異不會對品質、安全性或療效造成不利影響？",
        "這個差別之所以重要，是因為結果可以通過，支撐信任的理由卻可能已經改變。雜質分布可能正在偏移，glycosylation pattern 可能發生變化，分析方法可能無法辨識具有意義的功能差異，長期穩定性軌跡也可能尚未建立。規格守住的是最低可接受邊界；comparability 檢查的，則是改變發生後，原本值得相信的理由是否仍然成立。",
        "同樣的問題也存在於 CMC 之外。CRO 交付的 biomarker 或 biomedical AI 報告可能達到預定的 AUROC，主要分析也具有統計顯著性；但當 cohort、site、platform、資料流程或模型發生改變時，subgroup performance、calibration、feature stability、batch sensitivity、leakage risk 與 external generalizability 都可能隨之改變。數字通過了門檻，並不代表數字背後的證據鏈仍然完整。",
        "Traustia 工作的位置，正是在『可接受的輸出』與『經得起檢驗的決策』之間。我們重建結果產生的路徑，壓力測試主張，辨識尚未解決的不確定性，並清楚說明現有證據究竟能支持多大的決策。一份完成的報告可以是決策的起點，卻不應自動成為證據審查的終點。",
      ],
      pullQuote: "通過測試，不代表信任已經被保留下來。",
      decisionLabel: "決策視角",
      decisionBody: "在董事會、募資、授權或資產 go/no-go 之前，不要只問結果是否通過。還要問：什麼發生了改變？團隊如何知道重要證據仍被保留？哪一項尚未解決的不確定性，仍可能改變決策？",
      sourcesLabel: "主要參考來源",
      sources: [
        { label: "ICH Q6B — 生物製劑規格與允收標準", href: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q6b-specifications-test-procedures-and-acceptance-criteria-biotechnologicalbiological-products" },
        { label: "ICH Q5E — 製程變更後的可比較性", href: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q5e-comparability-biotechnologicalbiological-products-subject-changes-their-manufacturing-process" },
      ],
      editorialNote: "本文為以所列公開來源為基礎的示例性教育分析，不針對任何具名產品或公司，也不構成正式 comparability assessment、監管判定、臨床、投資或法律意見。",
    },
    independence: {
      kicker: "獨立性與利益衝突",
      title: "我們不為自己開發的成果做獨立驗證。",
      lead: "合作前，我們會確認原始設計與開發者，釐清潛在利益衝突，並在書面約定中載明 Traustia 的角色與審查範圍。",
      firewallLabel: "外部驗證",
      firewallNote: "凡由 Traustia 設計或開發的系統、模型及分析方法，均須由獨立第三方驗證。我們自行開發的 AI 授權工具也適用此原則。",
    },
    engagementModels: [
      {
        label: "顧問服務",
        title: "設計與開發",
        role: "我們協助您的團隊規劃與執行專案。",
        independence: "僅提供顧問意見",
        workspace: "報告性質",
        responsibilities: [
          "制定研究指標與分析計畫",
          "定義 AI 操作權限與核准條件",
          "探討資源分配與排程方案",
        ],
      },
      {
        label: "驗證服務",
        title: "獨立驗證",
        role: "我們評估由您的團隊或第三方開發的成果。",
        independence: "針對約定範圍提出獨立驗證結果",
        workspace: "報告性質",
        responsibilities: [
          "測試前確認驗證標準",
          "重做分析或依企業政策測試 AI 代理行為",
          "記錄適用限制、例外情況與未解風險",
        ],
      },
    ],
    contact: {
      kicker: "聯絡 Traustia",
      title: "您正面臨什麼決策？",
      body: "請簡述您的研究、AI 工作流程或合作構想，以及預計做出決定的時間。請勿提供機密資料、病患資訊或登入憑證。",
      service: "洽詢項目",
      selectReview: "選擇洽詢主題",
      notSure: "一般洽詢",
      name: "姓名",
      workEmail: "工作電子郵件",
      organization: "機構",
      decisionQuestion: "專案或問題",
      placeholder: "您希望在何時之前確認哪些事項？",
      honeypot: "網站",
      disclaimer: "請在您的電子郵件程式中確認並寄出草稿。本網站不會儲存洽詢內容。",
      button: "建立郵件草稿",
      status: "請在電子郵件程式中寄出草稿。若程式未開啟，請直接來信。",
      subjectPrefix: "Traustia 合作洽詢",
      emailLabels: {
        name: "姓名",
        email: "電子郵件",
        organization: "機構",
        service: "洽詢項目",
        notProvided: "未提供",
      },
    },
    footer: {
      tagline: "經得起檢驗的證據。",
      profileLabel: "創辦人名片",
      founderRole: "創辦人暨執行長",
      personalProfileLabel: "個人網站 · 研究、教學與科研指導",
      copyright: "© 2026 Traustia。保留所有權利。",
      disclaimer: "我們的評估範圍不包括臨床試驗執行、法規認證與法律意見。",
    },
  },
};
