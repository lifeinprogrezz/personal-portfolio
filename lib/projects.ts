export interface ProjectStat {
  value: string
  label: string
}

export interface Project {
  id: string
  category: "experience" | "project"
  title: string
  location: string
  year: string
  productType: string
  brandColor: string
  textColor?: string // For links on white, when brandColor is too light to read
  logo: string
  caseStudyBlurb: string
  caseStudyStats: ProjectStat[]
  caseStudySlug: string
  hasFullCaseStudy?: boolean
  link?: string
  linkIsPost?: boolean
}

export const projects: Project[] = [
  {
    id: "kintai",
    category: "experience",
    title: "Kintai",
    location: "PRODUCT OWNER",
    year: "2026",
    productType: "Working-Capital Credit Line",
    brandColor: "#6f4fff",
    logo: "/images/kintai-logo.png",
    caseStudyBlurb: "work in progress!",
    caseStudyStats: [],
    caseStudySlug: "kintai",
    hasFullCaseStudy: false,
  },
  {
    id: "slop-or-real",
    category: "project",
    title: "Slop or real?",
    location: "BUILDER",
    year: "2026",
    productType: "Open-Source AI Tool",
    brandColor: "#EE3F2A",
    logo: "/images/slop-or-real-logo.png",
    caseStudyBlurb: "Gave AI agents one job: find an edge in DeFi. They did not find one. Turned what they learned into a free, open-source tool that stress-tests money ideas.",
    caseStudyStats: [
      { value: "13.4M", label: "Positions Checked" },
      { value: "32", label: "Days of Research" },
      { value: "0", label: "Strategies Funded" },
    ],
    caseStudySlug: "slop-or-real",
    hasFullCaseStudy: false,
    link: "https://slop-or-real.vercel.app",
  },
  {
    id: "gliquid",
    category: "experience",
    title: "GLIQUID",
    location: "FOUNDER & CEO",
    year: "2025",
    productType: "Decentralized Exchange",
    brandColor: "#5EEAD4",
    logo: "/images/logo.png",
    caseStudyBlurb: "In a highly technical market, we bet on speed and simplicity. GLIQUID automated the most frustrating parts of trading in one clear interface and returned around 90% of its fees to users. All of its growth was organic, in six months.",
    caseStudyStats: [
      { value: "$375M", label: "Trading Volume" },
      { value: "~$600k", label: "Fees Generated" },
      { value: "5,000+", label: "Unique Wallets" },
    ],
    caseStudySlug: "gliquid",
  },
  {
    id: "tierra-labs",
    category: "experience",
    title: "Tierra Labs",
    location: "FOUNDER & CEO",
    year: "2024",
    productType: "Social DeFi App",
    brandColor: "#818CF8",
    logo: "/images/logo1.jpeg",
    caseStudyBlurb: "We stopped a social investing app with a 1,200-user waitlist because the unit economics did not work. We pivoted to an AI support agent (RAG) for blockchain projects, and Berachain backed it.",
    caseStudyStats: [
      { value: "$150k", label: "Token Grant (Berachain)" },
      { value: "2,000+", label: "Community Members" },
      { value: "$50k", label: "Collectible Sales" },
    ],
    caseStudySlug: "tierra-labs",
  },
  {
    id: "distronow",
    category: "project",
    title: "DistroNow",
    location: "STRATEGIC ADVISOR",
    year: "2026",
    productType: "Music Distribution",
    brandColor: "#000000",
    logo: "/images/distronow-logo.png",
    caseStudyBlurb: "I built the funding case for a Spanish music distributor from scratch and got a formal offer from its Australian partner.",
    caseStudyStats: [
    ],
    caseStudySlug: "distronow",
    hasFullCaseStudy: false,
    link: "https://www.distronow.com",
  },
  {
    id: "northgoing",
    category: "project",
    title: "Northgoing",
    location: "BUILDER",
    year: "2026",
    productType: "AI Job Engine",
    brandColor: "#B9C4CD",
    logo: "/images/northgoing-logo.png",
    caseStudyBlurb: "AI job engine that automates company job boards (ATS) across Europe, scores each role against a candidate's profile, and prepares the application.",
    caseStudyStats: [
      { value: "1", label: "Job Landed (Mine)" },
      { value: "1,100+", label: "ATS Boards Automated" },
      { value: "11.7K", label: "Roles on the Map" },
    ],
    caseStudySlug: "northgoing",
    hasFullCaseStudy: false,
    link: "https://northgoing.com",
  },
  {
    id: "esade-electives",
    category: "project",
    title: "Electives Board",
    location: "BUILDER",
    year: "2026",
    productType: "Student Marketplace",
    brandColor: "#224ba0",
    logo: "/images/esade-electives-logo.png",
    caseStudyBlurb: "Marketplace for MBA students to trade courses. I tested the idea in the class WhatsApp group and launched it there with two messages.",
    caseStudyStats: [
      { value: "50/160", label: "Sign-Ups in 72h" },
      { value: "4", label: "Days to Build" },
    ],
    caseStudySlug: "esade-electives",
    hasFullCaseStudy: false,
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7462561706305712129/",
    linkIsPost: true,
  },
  {
    id: "baile-das-piranhas",
    category: "project",
    title: "05shawty",
    location: "MUSIC PRODUCER",
    year: "2022",
    productType: "Music Production",
    brandColor: "#8B5CF6",
    textColor: "#7C3AED",
    logo: "/images/05shawty-logo.png",
    caseStudyBlurb: "Produced for artists in Spain's urban scene, such as Kaydy Cain and MDA, played club sets, and was a guest at a producer workshop in Madrid. My biggest project is 'Baile Das Piranhas', an album with Brabo Dinovo released by the label Honey Money.",
    caseStudyStats: [
      { value: "~200k", label: "Streams (Full Catalog)" },
      { value: "12", label: "Guest Artists (Album)" },
    ],
    caseStudySlug: "baile-das-piranhas",
  },
  {
    id: "equilibre-finance",
    category: "experience",
    title: "Equilibre Labs",
    location: "FOUNDER & CEO",
    year: "2022",
    productType: "Decentralized Exchange",
    brandColor: "#D946EF",
    logo: "/images/equilibrelogo.jpg",
    caseStudyBlurb: "After a hack ended our previous project, we built an exchange to fix mercenary capital. We signed 15 partners one by one before launch, and became the #1 exchange on KAVA within two weeks.",
    caseStudyStats: [
      { value: "~$50M", label: "Peak TVL" },
      { value: "$330k", label: "Revenue Generated" },
      { value: "$200k", label: "KAVA Grant" },
    ],
    caseStudySlug: "equilibre-finance",
  },
  {
    id: "hermes-defi",
    category: "experience",
    title: "Hermes Protocol",
    location: "FOUNDER & CEO",
    year: "2021",
    productType: "DeFi Suite",
    brandColor: "#FBBF24",
    logo: "/images/hermeslogo.jpg",
    caseStudyBlurb: "I started it alone during the COVID lockdowns. A $55,000 pre-sale sold out in under 12 hours. Investors such as M6 and the Harmony Foundation joined later, and the team grew across 8 countries.",
    caseStudyStats: [
      { value: "$550K", label: "Private Round" },
      { value: "17", label: "Person Global Team" },
      { value: "$200k", label: "Project Revenue" },
    ],
    caseStudySlug: "hermes-defi",
  }
]
