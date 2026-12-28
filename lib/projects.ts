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
  description: string
  brandColor: string
  textColor?: string // For links on white, when brandColor is too light to read
  logo: string
  gallery: string[]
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
    description: "work in progress!",
    brandColor: "#6f4fff",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kintai-icon-500-violet-sLqLQkP3AiFOYTCatBZoeqpK9zjVey.png",
    gallery: [],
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
    description: "I gave a team of AI agents one month to find an edge in DeFi. They checked 13.4 million positions, and I funded nothing. I turned the results into a free, open-source tool that tells AI agents how similar money ideas did when tested.",
    brandColor: "#EE3F2A",
    logo: "/images/slop-or-real-logo.png",
    gallery: [
      "/images/slop-or-real-main.png",
      "/images/slop-or-real-count.png"
    ],
    caseStudyBlurb: "Gave AI agents one month to find an edge in DeFi. They checked 13.4 million positions and found nothing worth funding. Turned the results into a free, open-source tool that stress-tests money ideas.",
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
    description: "GLIQUID is a next-generation decentralized exchange built for seamless token swaps and liquidity provision. The platform combines cutting-edge AMM technology with an intuitive user interface, enabling users to trade with minimal slippage and maximum efficiency across multiple blockchain networks.",
    brandColor: "#5EEAD4",
    logo: "/images/logo.png",
    gallery: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1Dise%C3%B1o%20sin%20t%C3%ADtulo-ce9gECUYlQGmnKr2aDB0btXs2Twp3c.mp4",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2Dise%C3%B1o%20sin%20t%C3%ADtulo%20%281%29-kWJeJR9G23KCdkst3Q5gb8Mj071KBC.mp4",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3Dise%C3%B1o%20sin%20t%C3%ADtulo%20%285%29-AJV5B4D3xzkOA27BdZTCYeGaPEbWAK.mp4"
    ],
    caseStudyBlurb: "In a highly technical market, we bet on speed and simplicity. GLIQUID automated the most frustrating parts of trading in one clear interface and returned around 90% of its fees to users. It grew organically to 5,000 users and $375M in trading volume in six months.",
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
    description: "Tierra Labs revolutionizes decentralized finance by combining social features with DeFi primitives. Users can follow top traders, share strategies, and participate in community-driven investment DAOs, all while maintaining full custody of their assets through smart contract integration.",
    brandColor: "#818CF8",
    logo: "/images/logo1.jpeg",
    gallery: [
      "/images/tierra-mobile-1.png",
      "/images/tierra-mobile-2.png",
      "/images/tierra-mobile-3.png",
      "/images/tierra-mobile-4.png",
      "/images/tierra-laptop-1.png",
      "/images/tierra-laptop-2.png",
      "/images/tierra-laptop-3.png"
    ],
    caseStudyBlurb: "We stopped a social investing app with a 1,200-user waitlist because the unit economics did not work. We pivoted to an AI support agent (RAG) for blockchain projects, and Berachain gave us a $150,000 token grant.",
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
    description: "I built the funding case for a Spanish music distributor from scratch and got a formal offer from its Australian partner.",
    brandColor: "#000000",
    logo: "/images/distronow-logo.png",
    gallery: [],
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
    description: "AI job engine that finds tech roles in Europe, scores them against a candidate's profile, and prepares each application. It helped me land my current job.",
    brandColor: "#7C95A7",
    logo: "/images/northgoing-logo.png",
    gallery: [],
    caseStudyBlurb: "AI job engine that finds tech roles in Europe, scores them against a candidate's profile, and prepares each application. It helped me land my current job.",
    caseStudyStats: [
      { value: "11.7K", label: "Roles on the Map" },
      { value: "1.6K", label: "Companies" },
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
    description: "Marketplace for MBA students to trade courses. 50 of 160 classmates signed up in 72 hours.",
    brandColor: "#224ba0",
    logo: "/images/esade-electives-logo.png",
    gallery: [],
    caseStudyBlurb: "Marketplace for MBA students to trade courses. 50 of 160 classmates signed up in 72 hours.",
    caseStudyStats: [
      { value: "50/160", label: "Classmates in 72 Hours" },
      { value: "203", label: "Listings Posted" },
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
    description: "A vibrant fusion of Brazilian funk and global sounds, Baile Das Piranhas captures the energy and spirit of street parties with infectious rhythms and bold production. Featuring collaborations with artists across multiple continents, this album pushes the boundaries of contemporary Latin music.",
    brandColor: "#FFC400",
    textColor: "#946200",
    logo: "/images/05shawty-logo.png",
    gallery: [
      "/images/baile-das-piranhas-main.jpg",
      "/images/baile-das-piranhas-back.jpg"
    ],
    caseStudyBlurb: "Produced for artists in Spain's urban scene, such as Kaydy Cain and MDA. Made 'Baile Das Piranhas', a 9-track album with Brabo Dinovo and 12 guest artists, released by the label Honey Money. Reached around 200,000 streams across my full catalog, played club sets, and was a guest at a producer workshop in Madrid.",
    caseStudyStats: [
      { value: "~200k", label: "Streams (Full Catalog)" },
      { value: "12", label: "Guest Artists (Album)" },
      { value: "2", label: "Live Shows" },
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
    description: "Equilibre Finance is a ve(3,3) decentralized exchange designed to provide deep liquidity and sustainable yields. The protocol incentivizes long-term liquidity provision through its innovative tokenomics model, creating a balanced ecosystem for traders and liquidity providers alike.",
    brandColor: "#D946EF",
    logo: "/images/equilibrelogo.jpg",
    gallery: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cursorful-video-1769447478333%20%28online-video-cutter.com%29-sVkQU6qlpNrvLNKLcgoFjrD6ee7PAx.mp4"
    ],
    caseStudyBlurb: "After a hack ended our previous project, we built an exchange to fix mercenary capital, the money that leaves as soon as the rewards stop. We signed 15 partners one by one before launch, and became the #1 exchange on KAVA with nearly $50M in deposits within two weeks.",
    caseStudyStats: [
      { value: "~$50M", label: "Peak TVL" },
      { value: "$330k", label: "Protocol Revenue" },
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
    description: "Hermes Defi offers a comprehensive suite of decentralized financial tools including swapping, staking, and yield farming. Built on Harmony blockchain, Hermes provides users with fast, low-cost transactions while maintaining the security and transparency of decentralized infrastructure.",
    brandColor: "#FBBF24",
    logo: "/images/hermeslogo.jpg",
    gallery: [
      "/images/hermes-3.jpeg",
      "/images/hermes-1.jpeg"
    ],
    caseStudyBlurb: "I started it alone during the COVID lockdowns. A $55,000 pre-sale sold out in under 12 hours. We then raised $550,000 from investors including M6 and the Harmony Foundation, and grew to 17 people across 8 countries.",
    caseStudyStats: [
      { value: "$550K", label: "Private Round" },
      { value: "17", label: "Person Global Team" },
      { value: "$200k", label: "Project Revenue" },
    ],
    caseStudySlug: "hermes-defi",
  }
]
