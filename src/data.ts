import type { ToolKey } from "@/components/tools";
import type { VisualKind } from "@/components/visuals";

// All site content. Edit here to update the page.

export const PROFILE = {
  name: "Deon Takyi-Amponsem",
  role: "Subsurface engineer",
  focus: "Machine learning on rocks, wells and reservoirs",
  location: "Accra, Ghana",
  email: "deontakyiamponsem@gmail.com",
  phone: "+233 592 763 423",
  phoneHref: "tel:+233592763423",
  github: "https://github.com/Calibre-sys",
  linkedin: "https://www.linkedin.com/in/deon-takyi-amponsem",
  x: "https://x.com/deontsys",
  cv: "/Deon-Takyi-Amponsem-CV.pdf",
  portrait: "/portrait-card.jpg",
};


export const INTERESTS = ["subsurface systems", "physics-informed ML", "causal time series"];

/* ── The new home page copy ── */

/** Rotates in the hero after "Right now I'm". Keep each one short. */
export const NOW = [
  "leading ML research at the iDPRS lab",
  "learning scientific machine learning",
  "working through the fastai course",
  "automating boring office stuff",
];


/* ── Publications ── */

export type Paper = {
  id: string;
  year: string;
  title: string;
  /** What the paper is about, in plain words. */
  plainTitle: string;
  venue: string;
  detail: string;
  doi: string;
  authors: string[];
  summary: string;
  methods: string[];
  tools: ToolKey[];
  cover?: string;
  screenshot: string;
};

export const ME_AS_AUTHOR = "Deon Yeboah Takyi-Amponsem";

export const PAPERS: Paper[] = [
  {
    id: "hfu",
    year: "2025",
    title:
      "Automated hydraulic flow unit determination using FZI-Z-score probability, K-means clustering with autoencoders, and machine learning classification: a case study of the Subei Basin, China",
    plainTitle: "Sorting rock into flow units, with no labels",
    venue: "Journal of Applied Geophysics",
    detail: "Elsevier, Vol. 240, Art. 105778",
    doi: "10.1016/j.jappgeo.2025.105778",
    authors: [
      "Stephen Adjei",
      "Deon Yeboah Takyi-Amponsem",
      "Jonathan Atuquaye Quaye",
      "Yen Adams Sokama-Neuyam",
      "John Ojuu Oleka",
      "George Kobla Asigbi",
      "Turkson Kwesi Duodu",
    ],
    summary:
      "Normally someone groups rock into flow units by hand. We let an autoencoder and K-means find the groups on their own, then trained a neural net to predict them in wells it had never seen. We tested it on five wells in China's Subei Basin.",
    methods: ["Autoencoders", "K-means", "MLP classification", "Flow zone indicator"],
    tools: ["python", "sklearn", "pandas", "numpy"],
    cover: "/media/jag-cover.jpg",
    screenshot: "/media/paper-flowunit.png",
  },
  {
    id: "injectors",
    year: "2026",
    title: "Analyzing the Effects of Water Injectors on Oil Production Using Causality Models",
    plainTitle: "Which water injectors actually help which oil wells?",
    venue: "SPE Africa Technology Conference",
    detail: "Abidjan, Paper SPE-233427-MS",
    doi: "10.2118/233427-MS",
    authors: [
      "Stephen Adjei",
      "Daniel Tettey Yohuno",
      "Kingsley Osei Bonsu",
      "Chris Owusu Asante",
      "Deon Yeboah Takyi-Amponsem",
      "Yen Adams Sokama-Neuyam",
      "Kwesi Mensah Duodu-Turkson",
      "Kwadwo Fosu Adom",
    ],
    summary:
      "You pump water into some wells to push oil out of others, but it's hard to tell which injector is helping which producer. We used causality models on the production history alone to work that out, no field tests needed.",
    methods: ["VAR", "VECM", "Granger causality", "Time series"],
    tools: ["python", "pandas", "numpy", "jupyter"],
    screenshot: "/media/paper-waterinjectors.png",
  },
];

/* ── Certifications ── */

export type Cert = {
  id: string;
  short: string;
  title: string;
  issuer: "DataCamp" | "365 Data Science";
  date: string;
  credential: string;
  length?: string;
  pdf: string;
  preview: string;
  skills: string[];
  tools: ToolKey[];
};

export const CERTS: Cert[] = [
  {
    id: "dl-intermediate",
    short: "Intermediate Deep Learning",
    title: "Intermediate Deep Learning with PyTorch",
    issuer: "DataCamp",
    date: "Nov 2025",
    credential: "#43,446,826",
    length: "4 hrs",
    pdf: "/evidence/cert-deep-learning-intermediate.pdf",
    preview: "/evidence/previews/cert-deep-learning-intermediate.jpg",
    skills: ["PyTorch", "CNNs", "RNNs", "Training loops"],
    tools: ["pytorch", "python"],
  },
  {
    id: "dl-intro",
    short: "Intro to Deep Learning",
    title: "Introduction to Deep Learning with PyTorch",
    issuer: "DataCamp",
    date: "Sep 2025",
    credential: "#41,449,299",
    length: "4 hrs",
    pdf: "/evidence/cert-deep-learning-intro.pdf",
    preview: "/evidence/previews/cert-deep-learning-intro.jpg",
    skills: ["PyTorch", "Neural networks", "Backprop"],
    tools: ["pytorch", "python"],
  },
  {
    id: "genai",
    short: "Generative AI for Business",
    title: "Generative AI for Business",
    issuer: "DataCamp",
    date: "Dec 2025",
    credential: "#45,165,130",
    length: "1 hr",
    pdf: "/evidence/cert-genai-business.pdf",
    preview: "/evidence/previews/cert-genai-business.jpg",
    skills: ["LLMs", "AI strategy"],
    tools: [],
  },
  {
    id: "arima",
    short: "ARIMA Forecasting",
    title: "ARIMA Models in Python",
    issuer: "DataCamp",
    date: "Jul 2025",
    credential: "#41,887,445",
    length: "4 hrs",
    pdf: "/evidence/cert-arima.pdf",
    preview: "/evidence/previews/cert-arima.jpg",
    skills: ["Time series", "ARIMA / SARIMA", "statsmodels"],
    tools: ["python", "pandas"],
  },
  {
    id: "langchain",
    short: "Chat Apps with LangChain",
    title: "Build Chat Applications with OpenAI and LangChain",
    issuer: "365 Data Science",
    date: "Nov 2024",
    credential: "CC-EEE76A0036",
    pdf: "/evidence/cert-langchain-openai.pdf",
    preview: "/evidence/previews/cert-langchain-openai.jpg",
    skills: ["LangChain", "OpenAI API", "RAG"],
    tools: ["langchain", "python"],
  },
  {
    id: "ml-az",
    short: "ML Algorithms A–Z",
    title: "The Machine Learning Algorithms A–Z",
    issuer: "365 Data Science",
    date: "Nov 2024",
    credential: "CC-A58BD17499",
    pdf: "/evidence/cert-ml-algorithms.pdf",
    preview: "/evidence/previews/cert-ml-algorithms.jpg",
    skills: ["Supervised", "Unsupervised", "scikit-learn"],
    tools: ["sklearn", "python"],
  },
  {
    id: "intro-ai",
    short: "Intro to AI",
    title: "Intro to AI",
    issuer: "365 Data Science",
    date: "Nov 2024",
    credential: "CC-84BCF12CBE",
    pdf: "/evidence/cert-intro-ai.pdf",
    preview: "/evidence/previews/cert-intro-ai.jpg",
    skills: ["AI foundations"],
    tools: [],
  },
];

/* ── Projects (case studies on the home page) ── */

/** A measured result, shown only where there is a real number. */
export type Outcome = { value: string; label: string };

export type Project = {
  id: string;
  name: string;
  kind: string;
  year: string;
  /** One line that says what it is. */
  tagline: string;
  built: string;
  outcome?: Outcome;
  tools: ToolKey[];
  /** Media: a screen recording, or one of the drawn visuals. */
  video?: string;
  poster?: string;
  visual?: "outreach" | "recruiter";
  /** Title shown in the window frame around the media. */
  address: string;
  links?: { label: string; href: string }[];
  private?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "reschar",
    name: "RescharAI",
    kind: "reservoir characterization software",
    year: "2025",
    tagline: "Reservoir characterization, no code needed.",
    built: "You load your well data, it groups the rock into flow units and picks out the net pay. I built it at the lab so engineers can use our models without opening Python. We've run it on field data with GNPC.",
    tools: ["python", "fastapi", "sklearn", "pytorch"],
    video: "/media/reschar-demo.mp4",
    poster: "/media/reschar-poster.jpg",
    address: "RescharAI",
    links: [{ label: "Try the demo", href: "/rescharai-demo/" }],
  },
  {
    id: "fortell",
    name: "Fortell",
    kind: "no-code ML web app",
    year: "2025",
    tagline: "Drop in a spreadsheet, get a paper back.",
    built: "It cleans your data, trains a few models and compares them, then LLM agents write it all up with citations. You can export to PDF, Word or LaTeX.",
    tools: ["python", "react", "node"],
    video: "/media/fortell-demo.mp4",
    poster: "/media/fortell-poster.jpg",
    address: "fortell.site",
    links: [{ label: "fortell.site", href: "https://www.fortell.site" }],
  },
  {
    id: "outreach",
    name: "Manpower outreach automation",
    kind: "workflow automation",
    year: "2025",
    tagline: "I swapped 900 phone calls for one script.",
    built: "Instead of calling everyone, I wrote an Apps Script that sends an email with one-click replies, logs every answer to a sheet and follows up after three days. It took two days to build.",
    outcome: { value: "455 of 880", label: "Said yes, without a single phone call" },
    tools: ["appsscript", "sheets", "javascript"],
    visual: "outreach",
    address: "outreach.gs",
    private: true,
  },
  {
    id: "recruiter",
    name: "AI recruitment agent",
    kind: "LLM agent",
    year: "2025",
    tagline: "It reads the CVs so you don't have to.",
    built: "An agent that checks each CV against the role, ranks the candidates and drafts the emails to send them.",
    tools: ["python", "appsscript", "sheets"],
    visual: "recruiter",
    address: "Shortlist",
    private: true,
  },
  {
    id: "soh",
    name: "SOH Order Management",
    kind: "operations software",
    year: "2025",
    tagline: "Order tracking for a fuel distributor.",
    built: "It makes the documents, sends the emails and keeps track of every order at SOH Energy, so nobody is chasing paperwork.",
    outcome: { value: "90%+", label: "Less time spent on each order" },
    tools: ["appsscript", "sheets", "javascript"],
    video: "/media/soh-demo.mp4",
    poster: "/media/soh-poster.jpg",
    address: "SOH Orders",
    private: true,
  },
];

/* ── Experience ── */

export const EXPERIENCE = [
  {
    when: "Sep 2024 – Present",
    logo: "/logos/knust.png",
    tools: ["python", "pytorch", "sklearn", "jupyter"] as ToolKey[],
    org: "iDPRS Research Lab",
    role: "Reservoir Characterization Lead (ML research)",
    points: [
      "Co-built an autoencoder + clustering system for hydraulic flow units, published in the Journal of Applied Geophysics",
      "Built RescharAI: unsupervised flow units and supervised net pay in one desktop app",
      "Applied unsupervised learning to real field data with GNPC",
      "Built a causal analysis tool that shows production engineers how water injectors affect producers",
    ],
  },
  {
    when: "Nov 2025 – Present",
    logo: "/logos/soh-energy.png",
    tools: ["appsscript", "sheets", "javascript"] as ToolKey[],
    org: "SOH Energy",
    role: "Business Development / Technical Associate",
    points: [
      "Built the order management system that cut processing time by 90%+",
      "Replaced a 900-contact phone campaign with an email automation: 455 of 880 converted, zero calls",
      "Built an AI agent that screens and ranks CVs and writes the candidate emails",
      "Co-built the demand forecast and feasibility model for an urban fuel station",
    ],
  },
  {
    when: "Sep 2023 – Jan 2024",
    logo: undefined as string | undefined,
    tools: [] as ToolKey[],
    org: "Tema Tank Farm & Booster Station",
    role: "Operations Intern, Chase Logistics",
    points: [
      "Tracked product to terminals, calibrated flow meters against prover tanks, and checked pumps, valves, pipelines and tanks",
    ],
  },
];

export const EDUCATION = [
  { when: "2021 – 2025", logo: "/logos/knust.png", org: "KNUST", role: "BSc Petroleum Engineering", note: "College of Engineering Excellence Award, 2021/22" },
  { when: "2018 – 2021", logo: undefined as string | undefined, org: "Mfantsipim School", role: "WASSCE, General Science", note: "" },
];

export const ACTIVITIES = [
  { logo: "/logos/spe.png", name: "SPE Africa Technology Conference 2026", detail: "Delegate, Abidjan" },
  { logo: "/logos/spe.png", name: "SPE DSEATS Africa Datathon 2025", detail: "Team DBTel, well classification with ML" },
  { logo: "/logos/spe.png", name: "SPE KNUST Chapter", detail: "Treasurer 2024/25, member since 2021" },
  { logo: "/logos/spe.png", name: "SPE Energy4me", detail: "Volunteer, STEM outreach in schools" },
  { logo: undefined as string | undefined, name: "Building Bytes Pitch Program", detail: "Participant, Kumasi" },
];

export const MOMENTS: { src: string; caption: string; alt?: string; place: string; w: number; h: number }[] = [
  { src: "/media/deon-dinner.jpg", caption: "", alt: "Deon at a dinner event, smiling at the camera", place: "", w: 667, h: 1000 },
  { src: "/media/atc-2026.jpg", caption: "SPE ATC 2026, Abidjan", place: "", w: 480, h: 640 },
  { src: "/media/buildingbytes-1.jpg", caption: "Building Bytes, Kumasi", place: "", w: 1080, h: 720 },
  { src: "/media/energy4me-1.jpg", caption: "SPE Energy4me", place: "", w: 800, h: 312 },
  { src: "/portrait-card.jpg", caption: "Accra", place: "", w: 900, h: 1200 },
  { src: "/media/buildingbytes-2.jpg", caption: "Building Bytes demo day", place: "", w: 1080, h: 720 },
  { src: "/media/energy4me-2.jpg", caption: "Energy4me school visit", place: "", w: 480, h: 319 },
];

/* ── Reading ── */

export type Book = {
  id: string;
  title: string;
  author: string;
  isbn: string;
  /** Optional local cover, e.g. "/books/chatter.jpg". Used before the online lookup. */
  cover?: string;
  tools: ToolKey[];
  tint: [string, string];
};

export const BOOKS: Book[] = [
  {
    id: "game-theory",
    title: "Introducing Game Theory: A Graphic Guide",
    author: "Ivan Pastine, Tuvana Pastine, Tom Humberstone",
    isbn: "9781785780820",
    cover: "/media/book-game-theory.jpg",
    tools: [],
    tint: ["#0f5b57", "#f5f5f4"],
  },
  {
    id: "fastai",
    title: "Deep Learning for Coders with fastai & PyTorch",
    author: "Jeremy Howard, Sylvain Gugger",
    isbn: "9781492045526",
    tools: ["pytorch", "python"],
    tint: ["#1f3b57", "#f5f5f4"],
  },
  {
    id: "tensorflow",
    title: "Deep Learning with TensorFlow",
    author: "Giancarlo Zaccone, Md. Rezaul Karim",
    isbn: "9781786469786",
    tools: ["tensorflow", "keras"],
    tint: ["#20262e", "#f3c623"],
  },
  {
    id: "chatter",
    title: "Chatter",
    author: "Ethan Kross",
    isbn: "9780525575238",
    tools: [],
    tint: ["#f3c623", "#1b1b1b"],
  },
];

export const REFERENCES = [
  { name: "Dr. Stephen Adjei", role: "Principal Investigator, iDPRS, and Lecturer, KNUST" },
  { name: "Mr. Felix Andoh", role: "Operator, Tema Tank Farm" },
];

/* ── Project collections (subpages) ──
 * Add a notebook project by adding an entry here. `repo` can point at a GitHub folder or notebook.
 */

export type CollectionId = "energy" | "other";

export const COLLECTIONS: { id: CollectionId; path: string; title: string; label: string; intro: string; note: string }[] = [
  {
    id: "energy",
    path: "/projects/energy",
    title: "ML for the subsurface",
    label: "Energy",
    intro: "Machine learning on rock, well and production data.",
    note: "Rocks, wells and fields",
  },
  {
    id: "other",
    path: "/projects/other",
    title: "Other projects",
    label: "Other",
    intro: "LLM agents, automation and whatever I'm learning right now.",
    note: "Agents, automation and experiments",
  },
];

export type Entry = {
  id: string;
  collection: CollectionId;
  title: string;
  year: string;
  summary: string;
  methods: string[];
  tools: ToolKey[];
  /** Set `download` for files in /public/work (notebooks, slides) so they save instead of opening. */
  links?: { label: string; href: string; download?: boolean }[];
  /** One small interactive visual under the text. */
  visual?: VisualKind;
};

export const ENTRIES: Entry[] = [
  {
    id: "reschar",
    collection: "energy",
    title: "RescharAI",
    year: "2025",
    summary:
      "Unsupervised models group the rock into flow units; supervised regressors with residual correction pick out the pay zones. Shipped as a desktop app, so engineers get the models without the code.",
    methods: ["Autoencoders", "K-means", "Regression with residual correction"],
    tools: ["python", "sklearn", "pytorch"],
    links: [{ label: "Interactive demo", href: "/rescharai-demo/" }],
  },
  {
    id: "hfu",
    collection: "energy",
    title: "Automated hydraulic flow units",
    year: "2025",
    summary:
      "An autoencoder learns a compact representation of core data, K-means finds the clusters with no labels, and an MLP predicts them for new wells. Published in the Journal of Applied Geophysics.",
    methods: ["Autoencoders", "K-means", "MLP classifier", "Flow zone indicator"],
    tools: ["python", "sklearn", "pandas", "numpy"],
    links: [{ label: "Paper", href: "https://doi.org/10.1016/j.jappgeo.2025.105778" }],
  },
  {
    id: "injectors",
    collection: "energy",
    title: "Causal inference on well data",
    year: "2026",
    summary:
      "Granger causality, VAR and VECM models on production time series to find which wells drive which. No physical tests needed. Presented at SPE ATC 2026.",
    methods: ["Pearson correlation", "Granger causality", "VAR", "VECM"],
    tools: ["python", "pandas", "numpy", "jupyter"],
    links: [{ label: "Paper", href: "https://doi.org/10.2118/233427-MS" }],
  },
  {
    id: "dseats",
    collection: "energy",
    title: "SPE DSEATS Africa Datathon 2025",
    year: "2025",
    summary:
      "Team DBTel. A transformer reads each well's five-year history, then XGBoost and a random forest label all 20 wells: reservoir, lift method, stability and four more.",
    methods: ["Transformer encoder", "XGBoost", "K-means", "Random forest"],
    tools: ["python", "tensorflow", "sklearn", "pandas"],
    links: [
      { label: "Notebook", href: "/work/dseats-datathon-2025.ipynb", download: true },
      { label: "Slides", href: "/work/dseats-datathon-2025-slides.pptx", download: true },
    ],
    visual: "wells",
  },
  {
    id: "arima",
    collection: "energy",
    title: "Oil production forecasting with ARIMA",
    year: "2025",
    summary: "Six years of monthly field production, made stationary, fit with ARIMA and SARIMA, and forecast a year ahead.",
    methods: ["ARIMA", "SARIMA", "ADF test", "Auto-ARIMA"],
    tools: ["python", "pandas", "numpy", "jupyter"],
    links: [{ label: "Notebook", href: "/work/arima-oil-forecast.ipynb", download: true }],
    visual: "forecast",
  },
  {
    id: "feasibility",
    collection: "energy",
    title: "Demand forecasting",
    year: "2025",
    summary:
      "Demand forecasting behind a go/no-go call on a new distribution venture at SOH Energy.",
    methods: ["Demand forecasting", "Scenario analysis", "Profitability analysis"],
    tools: ["sheets", "python"],
  },
  {
    id: "fortell",
    collection: "other",
    title: "Fortell",
    year: "2025",
    summary:
      "Spreadsheet in, paper out. Cleans the data, trains and compares six models, then LLM agents write the results up with real citations. Exports to PDF, Word or LaTeX.",
    methods: ["AutoML", "LLM agents", "Retrieval and citation"],
    tools: ["python", "react", "node"],
    links: [{ label: "fortell.site", href: "https://www.fortell.site" }],
  },
  {
    id: "fastai",
    collection: "other",
    title: "Deep learning with fastai",
    year: "2026",
    summary:
      "Working through the fastai course: image, text and tabular models, my own crocodile vs alligator vs agama classifier, then a digit classifier built from scratch with plain PyTorch.",
    methods: ["Transfer learning", "ResNet", "U-Net", "AWD-LSTM", "SGD from scratch"],
    tools: ["python", "pytorch", "jupyter"],
    links: [
      { label: "Kaggle", href: "https://www.kaggle.com/code/hunterxwolf/deep-learning" },
      { label: "Notebook", href: "/work/fastai-deep-learning.ipynb", download: true },
    ],
    visual: "digits",
  },
  {
    id: "soh",
    collection: "other",
    title: "SOH order management",
    year: "2025",
    summary:
      "End-to-end order automation for a fuel distributor: documents, emails and tracking. 90% less time per order.",
    methods: ["Workflow automation", "Document generation", "Google APIs"],
    tools: ["appsscript", "sheets", "javascript"],
  },
];
