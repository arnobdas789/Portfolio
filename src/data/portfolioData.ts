export interface Publication {
  id: string;
  title: string;
  type: "journal" | "dataset" | "conference";
  venue: string;
  date: string;
  doi: string;
  url: string;
  abstract: string;
  citation: string;
  bibtex: string;
  highlights: string[];
  pdfAvailable?: boolean;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  category: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  metrics: { label: string; value: string }[];
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: { name: string; level: number; tag?: string }[];
}

export interface TimelineItem {
  id: string;
  year: string;
  dateStr: string;
  title: string;
  organization: string;
  location?: string;
  category: "education" | "award" | "research" | "volunteer";
  description: string;
  icon: string;
  badge?: string;
}

export const PERSONAL_INFO = {
  name: "Arnob Das",
  title: "AI & Machine Learning Researcher",
  subTitle:
    "Building reliable AI systems, Behavioral AI, FinTech Intelligence, Network Intelligence.",
  bio: "Final-year Computer Science & Engineering student at North East University Bangladesh and published researcher focused on reliable, data-driven AI for real-world problems. Experienced in deep reinforcement learning, predictive modeling, behavioral analytics, and sustainable technology applications.",
  location: "Sylhet, Bangladesh",
  email: "arnobdas789@gmail.com",
  phone: "+880 1915-041689",
  whatsapp: "https://wa.me/8801915041689",
  whatsappNumber: "+880 1915-041689",
  orcid: "0009-0007-7948-1386",
  orcidUrl: "https://orcid.org/0009-0007-7948-1386",
  linkedin: "https://linkedin.com/in/arnobdas789",
  facebook: "https://facebook.com/arnobdas789",
  instagram: "https://instagram.com/arnobdas789",
  github: "https://github.com/arnobdas789",
  cvDriveUrl:
    "https://drive.google.com/file/d/1XyAe_JhPCTP2fFQWi75LW-xoxbm_E-kY/view",
  photoUrl:
    "https://res.cloudinary.com/dtz0urit6/image/upload/q_auto:best,f_jpg/cloudinary-tools-uploads/pghubxpmomrgtatrvxgv",
  university: "North East University Bangladesh, Sylhet",
  degree: "B.Sc. in Computer Science and Engineering",
  gradYear: "Dec 2026",
  researchInterests: [
    "Artificial Intelligence",
    "Machine & Deep Learning",
    "Behavioral AI",
    "Financial Technology (FinTech)",
    "Intelligent Systems & Routing",
    "Reinforcement Learning",
    "Sustainable AI",
  ],
};

export const STATS = [
  { label: "Journal Publications", value: 1, suffix: "+" },
  { label: "Research Datasets", value: 2, suffix: "" },
  { label: "Research Projects", value: 3, suffix: "+" },
  { label: "Programming Languages", value: 5, suffix: "+" },
  { label: "AI Technologies", value: 10, suffix: "+" },
  { label: "Honours & Awards", value: 2, suffix: "" },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "plastic-waste-journal-2026",
    title:
      "Converting Plastic Waste into Assets: A Scalable Social Enterprise Framework",
    type: "journal",
    venue: "Journal of Transformative Technologies and Sustainable Development",
    date: "July 1, 2026",
    doi: "10.1007/s41314-026-00094-9",
    url: "https://doi.org/10.1007/s41314-026-00094-9",
    abstract:
      "Proposes a scalable circular-economy model that converts plastic waste into sustainable accessories. The framework integrates machine learning supply-chain estimation, optimized collection logistics, and automated impact accounting to foster economic viability and environmental sustainability.",
    citation:
      "Das, A. (2026). Converting Plastic Waste into Assets: A Scalable Social Enterprise Framework. Journal of Transformative Technologies and Sustainable Development. DOI: 10.1007/s41314-026-00094-9",
    bibtex: `@article{das2026plastic,\n  title={Converting Plastic Waste into Assets: A Scalable Social Enterprise Framework},\n  author={Das, Arnob},\n  journal={Journal of Transformative Technologies and Sustainable Development},\n  year={2026},\n  doi={10.1007/s41314-026-00094-9}\n}`,
    highlights: [
      "Published Journal Article",
      "Circular Economy Model",
      "Sustainable AI",
    ],
    pdfAvailable: true,
  },
  {
    id: "isp-path-prediction-dataset-2026",
    title: "Machine Learning Path Prediction for Bangladesh ISP Networks",
    type: "dataset",
    venue: "IEEE Dataport",
    date: "2026",
    doi: "10.21227/NBKJ-SH50",
    url: "https://doi.org/10.21227/NBKJ-SH50",
    abstract:
      "Provides synthetic network data for developing ML-based path-prediction models for Bangladesh ISPs. Features real-world 552-node ISP dynamic metrics, latency fluctuations, bandwidth utilization matrices, and failure simulation traces.",
    citation:
      "Das, A. (2026). Machine Learning Path Prediction for Bangladesh ISP Networks. IEEE Dataport. DOI: 10.21227/NBKJ-SH50",
    bibtex: `@dataset{das2026isp,\n  title={Machine Learning Path Prediction for Bangladesh ISP Networks},\n  author={Das, Arnob},\n  publisher={IEEE Dataport},\n  year={2026},\n  doi={10.21227/NBKJ-SH50}\n}`,
    highlights: [
      "IEEE Dataport",
      "Network Intelligence",
      "552-Node Topology Dataset",
    ],
  },
  {
    id: "mfs-utaut-dataset-2026",
    title: "UTAUT-Based Survey Dataset on MFS Usage in Bangladesh",
    type: "dataset",
    venue: "Mendeley Data",
    date: "July 13, 2026",
    doi: "10.17632/R9TYTBBX72.1",
    url: "https://doi.org/10.17632/R9TYTBBX72.1",
    abstract:
      "Captures UTAUT-based (Unified Theory of Acceptance and Use of Technology) behavioral factors influencing mobile financial service (bKash, Nagad, Rocket) adoption in Bangladesh, featuring structured demographic, socio-economic, and behavioral metrics.",
    citation:
      "Das, A. (2026). UTAUT-Based Survey Dataset on MFS Usage in Bangladesh. Mendeley Data, V1. DOI: 10.17632/R9TYTBBX72.1",
    bibtex: `@dataset{das2026mfs,\n  title={UTAUT-Based Survey Dataset on MFS Usage in Bangladesh},\n  author={Das, Arnob},\n  publisher={Mendeley Data},\n  year={2026},\n  doi={10.17632/R9TYTBBX72.1}\n}`,
    highlights: [
      "Mendeley Data",
      "Behavioral FinTech",
      "UTAUT Model Empirical Dataset",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "barl-framework",
    title: "BARL Framework",
    subtitle:
      "Business-Aware Reinforcement Learning for Multi-Tier ISP Routing in Bangladesh",
    description:
      "Developed a Double DQN-based routing framework for a 552-node ISP topology. Compared BARL with Dijkstra, ECMP, Random Forest, DQN, and Double DQN to minimize cost and latency while preserving SLA compliance.",
    longDescription:
      "The Business-Aware Reinforcement Learning (BARL) framework introduces cost-conscious packet routing over complex internet service provider topologies in developing digital infrastructure. Operating on a multi-tier 552-node network modeled after Bangladesh's telecommunication backbone, BARL dynamically learns routing policies using Double Deep Q-Networks (DDQN) to balance transit costs, latency, link congestion, and SLA requirements.",
    category: "Deep RL & Networks",
    technologies: [
      "Python",
      "PyTorch",
      "NetworkX",
      "FastAPI",
      "Deep RL",
      "NumPy",
    ],
    githubUrl: "https://github.com/arnobdas789/BARL-Framework",
    liveUrl: "#barl-demo",
    featured: true,
    metrics: [
      { label: "Network Topology", value: "552 Nodes" },
      { label: "RL Algorithm", value: "Double DQN" },
      { label: "Cost Reduction", value: "28.4%" },
      { label: "SLA Adherence", value: "99.2%" },
    ],
  },
  {
    id: "churnomics",
    title: "Churnomics",
    subtitle: "Cost-Aware Behavioral AI for Churn Prediction",
    description:
      "An interpretable behavioral AI framework designed to predict customer churn in financial services while accounting for financial retention costs and customer lifetime value (CLV).",
    longDescription:
      "Developed and presented at AXIOM Season 1 (Army IBA), Churnomics bridges predictive analytics with economic impact. Unlike standard accuracy-focused classifiers, Churnomics incorporates asymmetric financial loss matrices, SHAP explainability, and cost-benefit trade-off optimizations.",
    category: "Behavioral AI & FinTech",
    technologies: [
      "Python",
      "XGBoost",
      "PyTorch",
      "SHAP",
      "Scikit-Learn",
      "FastAPI",
    ],
    githubUrl: "https://github.com/arnobdas789/Churnomics",
    liveUrl: "#churnomics",
    featured: true,
    metrics: [
      { label: "Recognition", value: "AXIOM 2nd Runner-up" },
      { label: "Domain", value: "FinTech & Behavioral AI" },
      { label: "Model Type", value: "Cost-Sensitive Ensemble" },
    ],
  },
  {
    id: "plastic-waste-system",
    title: "Sustainable Plastic Waste Accessories Platform",
    subtitle: "Circular Economy Supply Chain Estimation & Impact Tracking",
    description:
      "Data-driven platform supporting the collection, processing, and transformation of urban plastic waste into high-value sustainable accessories.",
    longDescription:
      "Companion implementation for the published journal article in the Journal of Transformative Technologies and Sustainable Development. Implements predictive modeling for waste accumulation, route optimization for collection, and transparent sustainability metrics.",
    category: "Sustainable Technology",
    technologies: ["Python", "Pandas", "Scikit-Learn", "React", "Tailwind CSS"],
    githubUrl: "https://github.com/arnobdas789/Plastic-Waste-Framework",
    featured: false,
    metrics: [
      { label: "Journal Status", value: "Published (2026)" },
      { label: "Impact Factor", value: "Sustainable Tech" },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    iconName: "Code2",
    skills: [
      { name: "Python", level: 95, tag: "Primary" },
      { name: "C / C++", level: 85, tag: "Systems" },
      { name: "Java", level: 80, tag: "OOP" },
      { name: "SQL", level: 85, tag: "Database" },
      { name: "R", level: 75, tag: "Stats" },
    ],
  },
  {
    title: "AI & Machine Learning",
    iconName: "BrainCircuit",
    skills: [
      { name: "PyTorch", level: 90, tag: "Deep Learning" },
      { name: "TensorFlow", level: 82, tag: "ML Framework" },
      { name: "Scikit-learn", level: 92, tag: "ML & Analytics" },
      { name: "XGBoost", level: 88, tag: "Ensemble ML" },
      { name: "Reinforcement Learning", level: 88, tag: "Core Research" },
      { name: "Deep RL (DQN/DDQN)", level: 86, tag: "Optimization" },
    ],
  },
  {
    title: "Research Methods",
    iconName: "LineChart",
    skills: [
      { name: "Predictive Modeling", level: 92 },
      { name: "Statistical Analysis", level: 88 },
      { name: "Feature Engineering", level: 90 },
      { name: "Explainable AI (XAI / SHAP)", level: 85 },
      { name: "Behavioral AI", level: 88 },
      { name: "Network Simulation (OMNeT++)", level: 80 },
    ],
  },
  {
    title: "Tools & Ecosystem",
    iconName: "Wrench",
    skills: [
      { name: "FastAPI", level: 88 },
      { name: "NetworkX", level: 90 },
      { name: "Git / GitHub", level: 92 },
      { name: "LaTeX & Overleaf", level: 95 },
      { name: "SPSS 28 & NVivo", level: 82 },
      { name: "Linux & Google Cloud", level: 84 },
    ],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "timeline-1",
    year: "2026",
    dateStr: "Dec 2026",
    title: "B.Sc. in Computer Science and Engineering",
    organization: "North East University Bangladesh, Sylhet",
    category: "education",
    description:
      "Final-year student completing research thesis: Business-Aware Reinforcement Learning (BARL) Framework for Multi-Tier ISP Routing in Bangladesh.",
    icon: "GraduationCap",
    badge: "Thesis Completed",
  },
  {
    id: "timeline-2",
    year: "2026",
    dateStr: "July 2026",
    title: "Journal Article & Datasets Published",
    organization:
      "Journal of Transformative Technologies, IEEE Dataport, Mendeley Data",
    category: "research",
    description:
      "Published journal article on plastic waste circular economy framework (DOI: 10.1007/s41314-026-00094-9) and released 2 open-access research datasets on IEEE Dataport and Mendeley Data.",
    icon: "BookOpenCheck",
    badge: "3 Research Outputs",
  },
  {
    id: "timeline-3",
    year: "2026",
    dateStr: "May 2026",
    title: "2nd Runner-up, Research Poster Presentation",
    organization:
      "AXIOM Season 1, Centre for Research & Development, Army IBA, Sylhet",
    category: "award",
    description:
      "Recognized in the Finance, FinTech, AI & Digital Transformation in Business category for 'Churnomics: Cost-Aware Behavioral AI for Churn Prediction'.",
    icon: "Trophy",
    badge: "National Award",
  },
  {
    id: "timeline-4",
    year: "2020",
    dateStr: "Jan 2020",
    title: "Child Member of Parliament",
    organization: "Bangladesh Generation Parliament, UNICEF Bangladesh",
    category: "award",
    description:
      "Represented Moulvibazar-3 and presented youth-policy recommendations directly to national policymakers.",
    icon: "Award",
    badge: "Policy Advocacy",
  },
  {
    id: "timeline-5",
    year: "2019-Pres",
    dateStr: "Jan 2019 – Present",
    title: "Student Volunteer & Founding Cyclist",
    organization: "UNICEF Bangladesh & NEUB Cyclist",
    category: "volunteer",
    description:
      "Supports youth participation, child-rights awareness, policy dialogue, and community cycling initiatives.",
    icon: "HeartHandshake",
    badge: "Community Leader",
  },
  {
    id: "timeline-6",
    year: "2020",
    dateStr: "Jul 2018 – May 2020",
    title: "Higher Secondary Certificate (HSC), Science",
    organization: "Sylhet Government College, Sylhet",
    category: "education",
    description: "Graduated with perfect Academic GPA 5.00 / 5.00.",
    icon: "School",
    badge: "GPA 5.00 / 5.00",
  },
];
