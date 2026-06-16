import { TimelineItem, Achievement, Award, GalleryItem, Quote, ImpactMetric } from './types';

export const personalityData = {
  name: "Ratan Tata",
  title: "Ratan Tata | Visionary Leader & Philanthropist",
  description: "Explore the life, legacy, and profound impact of Ratan Tata, the visionary industrialist who transformed the Tata Group into a global powerhouse and uplifted millions.",
  type: "profile",
  url: "https://ratantata-biography.example.com",
  image: "/images/Image2.jpeg",
  keywords: [
    "Ratan Tata",
    "Ratan Tata Biography",
    "Tata Group",
    "Indian Business Leader",
    "Philanthropist",
    "Indian Industrialist",
    "Tata Trusts Impact"
  ],
  faqs: [
    { question: "Who was Ratan Tata?", answer: "Ratan Naval Tata was an Indian industrialist, philanthropist, and former chairman of Tata Sons." },
    { question: "What is Ratan Tata's legacy?", answer: "He is known for expanding the Tata Group globally and his massive philanthropic works through Tata Trusts." }
  ],
  citations: [
    "https://en.wikipedia.org/wiki/Ratan_Tata",
    "https://www.tata.com/about-us/tata-group-leadership/ratan-tata"
  ],
  authoritativeSources: [
    "https://en.wikipedia.org/wiki/Ratan_Tata"
  ],
  sections: {
    hero: {
      title: "Ratan Tata | Visionary Leader",
      description: "A legacy of integrity and compassion. Explore the life of Ratan Tata."
    },
    biography: {
      title: "Biography of Ratan Tata | Early Life & Education",
      description: "Detailed biography of Ratan Naval Tata, from his early childhood to his impactful leadership."
    },
    career: {
      title: "Career & Achievements | Ratan Tata",
      description: "Explore the historic global acquisitions, innovations, and corporate triumphs of Ratan Tata."
    },
    gallery: {
      title: "Gallery | Ratan Tata in Pictures",
      description: "Visual journey through the life, awards, and candid moments of Ratan Tata."
    },
    quotes: {
      title: "Quotes & Wisdom | Ratan Tata",
      description: "Inspiring quotes and philosophical insights from the legendary industrialist."
    },
    legacy: {
      title: "Legacy & Philanthropy | Ratan Tata",
      description: "The profound societal impact and massive philanthropic contributions of Ratan Tata."
    },
    contact: {
      title: "Tributes | Honor Ratan Tata's Legacy",
      description: "Leave a tribute message and read global testaments to the life of Ratan Tata."
    }
  }
};

export const introParagraphs = [
  "Ratan Naval Tata (December 28, 1937 – October 9, 2024) was an Indian industrialist, philanthropist, and former chairman of Tata Sons. He led the Tata Group from 1991 to 2012, and served as interim chairman from October 2016 through February 2017, guiding it from a largely domestic conglomerate into a global powerhouse with operations in over 100 countries.",
  "Under his stewardship, the Tata Group's revenues grew over forty-fold, and profits multiplied by over fifty times. His leadership was marked by a series of bold, historic global acquisitions—including Tetley, Corus, and Jaguar Land Rover—which redefined Indian industry's capabilities on the worldwide stage.",
  "But Ratan Tata's defining quality was never just business acumen; it was his unwavering adherence to ethics and compassion. He lived by the philosophy that businesses must contribute to the upliftment of society. Serving as the head of the Tata Trusts, which control over 66% of Tata Sons, Ratan Tata channelled billions into healthcare, education, nutrition, and rural development, elevating the lives of millions across India."
];

export const timelineData: TimelineItem[] = [
  {
    year: 1937,
    title: "Birth of a Visionary",
    description: "Born into the illustrious Tata family in Mumbai.",
    content: "Ratan Tata was born on December 28, 1937, in Bombay (now Mumbai) during the British Raj. He was the son of Naval Tata and Sooni Tata. Raised by his grandmother, Lady Navajbai Tata, following his parents' separation, he grew up with a deep moral compass, learning humility, integrity, and social duty.",
    category: "Early Life"
  },
  {
    year: 1962,
    title: "Joined the Tata Group",
    description: "Began his career on the shop floor of Tata Steel.",
    content: "After graduating from Cornell University with a degree in Architecture and Structural Engineering, Ratan Tata turned down a job offer from IBM to return to India and join the family business. He started on the blast furnace floor at Tata Steel in Jamshedpur, shoveling limestone and working alongside blue-collar laborers, which cemented his understanding of working-class conditions.",
    category: "Leadership"
  },
  {
    year: 1971,
    title: "Director of Nelco",
    description: "Revitalized National Radio and Electronics (Nelco).",
    content: "Ratan Tata was appointed Director-in-Charge of Nelco, a struggling consumer electronics branch of the Tata Group. Through modern business practices and a focus on high-technology products, he successfully spearheaded a turn-around, establishing his leadership credentials within the broader collective.",
    category: "Leadership"
  },
  {
    year: 1991,
    title: "Appointed Chairman of Tata Sons",
    description: "Succeeded J.R.D. Tata as the fifth Group Chairman.",
    content: "In 1991, J.R.D. Tata stepped down as Chairman of Tata Sons and named Ratan Tata as his successor. This period coincided with India's economic liberalization. Facing resistance from powerful satraps within the group, Ratan Tata instituted rigid retirement ages, restructured the group, and set the stage for radical business modernizations.",
    category: "Leadership"
  },
  {
    year: 2000,
    title: "Acquisition of Tetley",
    description: "Tata Tea acquired the British tea giant Tetley.",
    content: "Marking India's first major international corporate acquisition, Tata Tea purchased the iconic British brand Tetley for £271 million. This bold transaction heralded Ratan Tata's vision of expanding Indian brands into global households.",
    category: "Acquisition"
  },
  {
    year: 2007,
    title: "Corus Steel Venture",
    description: "Acquisition of Anglo-Dutch steel manufacturer Corus.",
    content: "Under Ratan Tata's guidance, Tata Steel acquired Corus for $12.1 billion, making Tata Steel the fifth-largest steelmaking entity in the world. It was an ambitious play that proved India's readiness to participate at the absolute highest levels of global manufacturing.",
    category: "Acquisition"
  },
  {
    year: 2008,
    title: "Jaguar Land Rover Acquisition",
    description: "Tata Motors acquired Jaguar and Land Rover from Ford.",
    content: "In one of the most celebrated corporate turnarounds in automotive history, Tata Motors acquired the iconic British marques Jaguar and Land Rover for $2.3 billion. When Ford was struggling to make them profitable, Ratan Tata integrated them into Tata Motors, injected capital, respected their British heritage, and transformed them into highly lucrative luxury lines.",
    category: "Acquisition"
  },
  {
    year: 2012,
    title: "Retirement as Chairman",
    description: "Stepped down on his 75th birthday, passing the baton.",
    content: "After 21 highly successful years, Ratan Tata retired as Chairman of Tata Sons on December 28, 2012. He was named Chairman Emeritus, allowing him to step away from daily corporate operations to focus heavily on philanthropy and mentoring young startups.",
    category: "Legacy"
  },
  {
    year: 2016,
    title: "Interim Chairman Return",
    description: "Stepped in to guide the group during a leadership transition.",
    content: "Responding to institutional instability, Ratan Tata returned as interim chairman of Tata Sons from October 2016 to February 2017. He successfully navigated the transition, ensured group solidarity, and facilitated the smooth appointment of N. Chandrasekaran as the new Chairman.",
    category: "Leadership"
  },
  {
    year: 2021,
    title: "Homecoming of Air India",
    description: "Acquired Air India, returning the airline to its founders.",
    content: "Air India, originally founded as Tata Airlines by J.R.D. Tata in 1932 before being nationalized, was re-acquired by the Tata Group for ₹18,000 crore. Ratan Tata shared a nostalgic, heartwarming message welcoming Air India back, symbolizing a deep emotional and commercial homecoming.",
    category: "Legacy"
  },
  {
    year: 2024,
    title: "Passing of a Legend",
    description: "Passed away on October 9, 2024, leaving an eternal legacy.",
    content: "Ratan Tata passed away peacefully at breach candy hospital in Mumbai on October 9, 2024, at the age of 86. He was accorded a full state funeral by the Indian Government, with leaders, international figures, and millions of ordinary citizens mourning the loss of a soul who stood as the high-water mark of ethical leadership.",
    category: "Legacy"
  }
];

export const achievementsData: Achievement[] = [
  {
    id: "global-expansion",
    title: "Global Footprint Expansion",
    subtitle: "Acquiring British Giants",
    category: "Global Expansion",
    description: "Transcended local geographies by acquiring global icons like Tetley Tea, Corus Steel, and Jaguar Land Rover.",
    longDescription: "Before Ratan Tata took command, the Tata Group was primarily an Indian-centric assembly of diverse companies. Ratan Tata recognized that global integration was the key to resilience. By acquiring Tetley in 2000, Corus in 2007, and Jaguar Land Rover in 2008, he proved that Indian enterprises could successfully run prestigious global assets. Today, Tata Group operates in over 100 countries across six continents, with over 60% of its revenue generated from international operations.",
    impactMetric: "Revenues grew 40-fold under his term",
    imagePlaceholderColor: "from-navy-800 to-navy-950",
    tags: ["M&A", "Global Strategy", "Corporate Integration"]
  },
  {
    id: "tata-nano",
    title: "The Tata Nano Project",
    subtitle: "Democratizing Mobility",
    category: "Innovation",
    description: "A visionary challenge to produce the world's most affordable car, keeping families safe from rain and traffic hazards.",
    longDescription: "Ratan Tata conceived the ideas of the Tata Nano after seeing a family of four riding on a scooter on a wet, slippery road. He was moved by the dangerous conditions children were exposed to on Indian roads. He challenged engineers to produce a car costing ₹1 lakh ($2,500). While the car faced strategic and political marketing challenges, the Nano was a marvel of minimalist frugality, securing hundreds of global patents and redefining low-cost engineering paradigms.",
    impactMetric: "World's most affordable pass car",
    imagePlaceholderColor: "from-gold-800 to-navy-950",
    tags: ["Frugal Engineering", "Social Vision", "Automotive Design"]
  },
  {
    id: "tech-services",
    title: "Scaling TCS & Tech Growth",
    subtitle: "The Software Revolution",
    category: "Innovation",
    description: "Nurtured Tata Consultancy Services into a world-leader in IT counsel, anchoring India's position as a computing superpower.",
    longDescription: "Ratan Tata foresaw the transformative influence of the computing revolution. Under his guidance, Tata Consultancy Services went public in 2004. He aggressively supported its growth into a top-three global IT services brand. TCS has since become the financial cornerstone of Tata Group, driving billions in profitability and providing high-quality technical employment to over 600,000 professionals.",
    impactMetric: "$100B+ Market Cap reached",
    imagePlaceholderColor: "from-navy-900 to-navy-700",
    tags: ["IT Consulting", "Digital Pivot", "TCS IPO"]
  },
  {
    id: "air-india",
    title: "Air India Reclamation",
    subtitle: "A Historic Flight Home",
    category: "National Legacy",
    description: "Brought Air India back into the original family that chartered Indian civil aviation, fulfilling a lifetime sentimental circle.",
    longDescription: "Tata Airlines, established by J.R.D. Tata, was the pride of Indian aviation before its forced nationalization in 1953. For decades, the Tata Group dreamt of restoring the airline to its former glory. In 2021, under Ratan Tata's spiritual banner, the conglomerate won the bid to acquire the national carrier. His emotional tribute—posing with a vintage picture of J.R.D—re-established Tata’s deep national role of nation-building.",
    impactMetric: "100% ownership returned to Tata Group",
    imagePlaceholderColor: "from-navy-950 to-gold-950",
    tags: ["Aviation", "Emotional Connection", "Historic Bids"]
  },
  {
    id: "startup-investor",
    title: "Pioneering Startup Investments",
    subtitle: "Nurturing Tomorrow's Visionaries",
    category: "Investments",
    description: "Acted as a crucial early-stage angel investor, backing major Indian startups like Paytm, Ola, and Urban Company.",
    longDescription: "Post his active retirement in 2012, Ratan Tata became fascinated with the energy and creativity of India's startup ecosystem. Instead of resting on his laurels, he established a private investment portfolio (RNT Associates) to mentor young entrepreneurs. He backed disruptive setups including Ola, Paytm, Urban Company, Snapdeal, Lenskart, and FirstCry. His backing was valued not just for capital, but as a stamp of unparalleled moral authority and institutional trust.",
    impactMetric: "30+ Disruptive Startups Backed",
    imagePlaceholderColor: "from-gold-900 to-navy-900",
    tags: ["Angel Investing", "Mentorship", "Disruption"]
  }
];

export const awardsData: Award[] = [
  {
    year: "2000",
    name: "Padma Bhushan",
    organization: "Government of India",
    description: "Third-highest civilian honor in India, awarded for distinguished service of high order in the field of trade and industry."
  },
  {
    year: "2008",
    name: "Padma Vibhushan",
    organization: "Government of India",
    description: "Second-highest civilian honor, celebrating exceptional and distinguished service toward nation-building, social ethics, and industrial leadership."
  },
  {
    year: "2014",
    name: "Honorary Knight Commander (KBE)",
    organization: "British Empire (Her Majesty Queen Elizabeth II)",
    description: "Awarded for his incredible contributions to bilateral relations, investment in British industries, and extensive global philanthropy."
  },
  {
    year: "2023",
    name: "Order of Australia (AO)",
    organization: "Australian Government",
    description: "Appointed as an honorary Officer in the General Division of the Order of Australia for prominent service to the Australia-India bilateral relationship, trade, and philanthropic contributions."
  }
];

export const quotesData: Quote[] = [
  {
    id: "quote-1",
    text: "I don't believe in taking right decisions. I take decisions and then make them right.",
    context: "On decision-making, resilience, and personal accountability in the face of widespread skepticism.",
    year: "2007"
  },
  {
    id: "quote-2",
    text: "The biggest risk is not taking any risk.",
    context: "From his address on institutional transformation and global courage at Cornell University.",
    year: "2011"
  },
  {
    id: "quote-3",
    text: "Take the stones people throw at you and use them to build a monument.",
    context: "Reflecting on the severe corporate opposition and media criticism he endured during his early chairmanship years.",
    year: "1994"
  },
  {
    id: "quote-4",
    text: "If you want to walk fast, walk alone. But if you want to walk far, walk together.",
    context: "His foundational philosophy on corporate social responsibility and collaborative wealth creation.",
    year: "2012"
  },
  {
    id: "quote-5",
    text: "Ups and downs in life are very important to keep us going, because a straight line, even in an ECG, means we are not alive.",
    context: "A heartwarming message given to college students on resilience, psychological stamina, and finding joy in struggles.",
    year: "2019"
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Scholar at Cornell",
    category: "Early Years",
    imageUrl: "/images/image 1.jpg",
    description: "A young, stylish Ratan Tata during his days studying Architecture at Cornell University, USA.",
    date: "1959"
  },
  {
    id: "gal-2",
    title: "An Unbreakable Bond",
    category: "Tata Leadership",
    imageUrl: "/images/Image2.jpeg",
    description: "Ratan Tata sharing a lighthearted moment with his legendary mentor and predecessor, J.R.D. Tata.",
    date: "1991"
  },
  {
    id: "gal-3",
    title: "Reclaiming Jaguar Land Rover",
    category: "Global Expansion",
    imageUrl: "/images/image 3.avif",
    description: "Ratan Tata shaking hands with Ford executives, finalizing the historic acquisition and securing the future of JLR.",
    date: "2008"
  },
  {
    id: "gal-4",
    title: "Sustaining Global Alliances",
    category: "Global Expansion",
    imageUrl: "/images/image 4.avif",
    description: "Ratan Tata (Image 10) representing India's emerging industrial capability in discussions with global manufacturing stalwarts.",
    date: "2008"
  },
  {
    id: "gal-5",
    title: "The Philanthropic Mission",
    category: "Philanthropy",
    imageUrl: "/images/image 6.jpeg",
    description: "Ratan Tata (Image 7) walking with quiet humility, visiting remote operations and rural developmental partners.",
    date: "2013"
  },
  {
    id: "gal-6",
    title: "Accepting the Padma Vibhushan",
    category: "Awards & Recognition",
    imageUrl: "/images/image 7.webp",
    description: "Presented with India's second-highest civilian honor by President Pratibha Patil for ethical leadership and nation-building.",
    date: "2008"
  },
  {
    id: "gal-7",
    title: "A Heart for Animals",
    category: "Philanthropy",
    imageUrl: "/images/image8.webp",
    description: "Interacting with rescue cats and stray dogs inside Bombay House. Ratan Tata oversaw extensive sanctuaries for animals.",
    date: "2023"
  },
  {
    id: "gal-8",
    title: "Inspiring the Next Generation",
    category: "Public Appearances",
    imageUrl: "/images/image 10.jpeg",
    description: "Ratan Tata (Image 12) sitting humbly on a desk edge at Harvard Business School, engaging directly with eager young minds.",
    date: "2004"
  }
];

export const impactMetrics: ImpactMetric[] = [
  {
    id: "millions-benefited",
    label: "Millions Benefited",
    value: 150,
    suffix: "M+",
    description: "Individuals positively touched through clean drinking water, nutrition, and livelihood support in rural India.",
    iconName: "Users"
  },
  {
    id: "educational-initiatives",
    label: "Educational Support",
    value: 450,
    suffix: "K+",
    description: "Scholarships distributed, university wings funded (like Cornell's Tata Scholarship Fund), and primary rural schools built.",
    iconName: "GraduationCap"
  },
  {
    id: "healthcare-projects",
    label: "Specialized Healthcare",
    value: 200,
    suffix: "M+",
    description: "Allocated to cancer diagnostics, Tata Memorial Hospital upgrades, and state-of-the-art diagnostics centers.",
    iconName: "HeartPulse"
  },
  {
    id: "rural-development",
    label: "Rural Upliftment Projects",
    value: 5000,
    suffix: "+",
    description: "Villages outfitted with deep groundwater recharge structures, safe electricity grids, and sustainable self-help groups.",
    iconName: "MapPin"
  }
];

export const seoKeywords = [
  "Ratan Tata",
  "Ratan Tata Biography",
  "Tata Group",
  "Indian Business Leader",
  "Philanthropist",
  "Padma Vibhushan",
  "Indian Industrialist",
  "Tribute to Ratan Tata",
  "Jaguar Land Rover Acquisition",
  "Tata Trusts Impact",
  "Tata Nano Project"
];
