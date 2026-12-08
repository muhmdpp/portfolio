// All site content lives here (taken from the resume).
export const profile = {
  name: 'Muhammad P P',
  short: 'MPP',
  roles: ['Forward Deployed Engineer', 'Software Engineer', 'Full Stack Developer'],
  summary:
    'I work directly with clients to turn business problems into deployed software, owning each project from the first client call to post-delivery support.',
  email: 'connect.mhdpp@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muhammadpp/',
  github: 'https://github.com/muhmdpp',
}

export const pipeline = [
  { done: true, text: 'discover requirements' },
  { done: true, text: "map the client's workflow" },
  { done: true, text: 'build full-stack + AI features' },
  { done: true, text: 'deploy to production' },
  { done: false, text: 'support & iterate' },
]

export const stats = [
  { value: '2023', label: 'Freelancing since' },
  { value: '5', label: 'Sectors delivered for' },
  { value: '100+', label: 'Beta users on Payattubook' },
  { value: '8.78', label: 'CGPA, First Class w/ Distinction' },
]

export const ticker = [
  'React', 'Node.js', 'Firebase', 'Supabase', 'Gemini API', 'ChatGPT API',
  'Claude Code', 'PostgreSQL', 'React Native', 'Tailwind CSS', 'Express.js', 'Figma',
]

export const projects = [
  {
    title: 'Payattubook',
    subtitle: 'Digital Community Ledger',
    status: 'Live · Beta',
    tone: 'mint',
    category: 'Product',
    role: 'Own product · Product design & full-stack',
    problem:
      'Panapayattu, the community-lending tradition of northern Kerala, still ran on handwritten ledgers.',
    built: 'An app that lets users record and track contributions digitally.',
    result: 'Beta launched, now used by 100+ users.',
    tags: ['Product Design', 'Full-Stack', 'PWA'],
    link: { label: 'Open app', url: 'https://pb-pwa.vercel.app/' },
  },
  {
    title: 'Tafaddal',
    subtitle: 'AI Voice Ordering Agent',
    status: 'In Development',
    tone: 'yellow',
    category: 'AI',
    role: 'Co-founder',
    problem: 'Cafeterias in Sharjah lose orders when phones ring unanswered during the lunch rush.',
    built:
      'A voice agent that takes phone orders in Gulf Arabic, Hindi and Malayalam and prints them in the kitchen.',
    result: "Runs on the restaurant's existing number and prints through its POS.",
    tags: ['Speech-to-Text', 'LLM Tool Calling', 'Text-to-Speech'],
  },
  {
    title: 'Property Management Software',
    subtitle: 'Real estate firm, Sharjah UAE',
    status: 'Delivered',
    tone: 'orange',
    category: 'Client',
    role: 'Freelance · Business management software',
    problem: "The firm's operations ran on Excel sheets.",
    built: "Custom software designed around how the client's team actually works.",
    result: 'Fully replaced their Excel-based system.',
    tags: ['Web App', 'Workflow Mapping', 'Deployment'],
  },
  {
    title: 'AI Chatbot',
    subtitle: 'Zoho Zobot + Gemini API',
    status: 'Hackathon Finalist',
    tone: 'blue',
    category: 'AI',
    role: 'Zoho Cliqtrix Hackathon 2025',
    built:
      "A chatbot on Zoho's Zobot framework that sends prompts to the Gemini API and renders structured JSON responses in real time.",
    result: 'Finalist, built in agile team sprints.',
    tags: ['Zobot', 'Gemini API', 'JSON'],
    link: { label: 'GitHub', url: 'https://github.com/muhmdpp/geminiAPI' },
  },
  {
    title: 'Spam Mail Classifier',
    subtitle: 'Machine Learning',
    status: 'Live Demo',
    tone: 'mint',
    category: 'AI',
    role: 'Personal project',
    built: 'A Naive Bayes model that classifies spam emails, deployed as a web app with real-time prediction.',
    result: '97% classification accuracy.',
    tags: ['Python', 'Naive Bayes'],
    link: { label: 'Live demo', url: 'https://email-spam-ai.onrender.com/' },
  },
  {
    title: 'Business Websites',
    subtitle: 'Education, Travel, Hospitality, Automotive, Retail',
    status: 'Shipped',
    tone: 'orange',
    category: 'Client',
    role: 'Freelance · Design, build & launch',
    built: 'Responsive business websites, deployed on Vercel, Render and Firebase with domains and hosting handled.',
    result: 'Including a travel agency landing page delivered in 10 days.',
    tags: ['React', 'Responsive', 'Vercel'],
  },
]

export const experience = [
  {
    role: 'Freelance Software Engineer',
    org: 'Client Solutions & Deployment',
    place: 'India',
    period: '2023 – Present',
    current: true,
    groups: [
      {
        title: 'Websites',
        note: 'Education, Travel, Hospitality, Automotive & Retail',
        points: [
          'Designed, built and launched responsive business websites for clients across multiple sectors, including a travel agency landing page delivered in 10 days.',
          'Deployed sites to production on Vercel, Render and Firebase, handling domains, hosting and updates.',
        ],
      },
      {
        title: 'Business Management Software',
        note: 'Custom web & mobile applications',
        points: [
          'Built custom Property Management Software for a real estate firm in Sharjah, UAE, fully replacing their Excel-based system.',
          "Mapped each client's workflow before designing, so the software fitted how their teams actually work.",
        ],
      },
      {
        title: 'End-to-End Project Ownership',
        points: [
          'Handled all client communication, from requirements discovery and scoping to demos and sign-off.',
          'Managed each project end to end: planning, timelines, development and delivery.',
          'Provided post-delivery support, including fixes, maintenance and new feature requests.',
          'Used Claude Code for AI-assisted development to speed up building, debugging and code review.',
        ],
      },
    ],
  },
  {
    role: 'SQL Developer Intern',
    org: 'Mighty InfoTech',
    place: 'Chennai, India',
    period: 'Feb 2024 – Mar 2024',
    groups: [
      {
        points: [
          'Optimised SQL queries on large datasets, improving query performance.',
          'Redesigned database schemas using normalisation to improve efficiency and data reliability.',
        ],
      },
    ],
  },
  {
    role: 'Java Programming Intern',
    org: 'CodSoft',
    place: 'Remote',
    period: 'Jan 2024 – Feb 2024',
    groups: [
      {
        points: [
          'Built Java applications applying OOP principles, the Collections Framework and exception handling.',
        ],
      },
    ],
  },
]

export const skills = [
  { group: 'Languages', items: ['Java', 'JavaScript', 'Python', 'SQL', 'C++'] },
  { group: 'Frontend', items: ['React.js', 'React Native', 'Expo', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'RESTful APIs', 'API Integration', 'Firebase'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firestore', 'Supabase'] },
  { group: 'AI', items: ['Claude Code', 'Gemini API', 'OpenAI ChatGPT API', 'Prompt Engineering', 'Structured Outputs', 'Naive Bayes'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Figma', 'Photoshop', 'Illustrator'] },
  { group: 'Client Delivery', items: ['Client Communication', 'Requirements Discovery', 'Project Management', 'Solution Design', 'Deployment', 'Post-Delivery Support'] },
]

export const education = {
  degree: 'B.E. Computer Science and Engineering',
  school: 'Dhaanish Ahmed College of Engineering (Anna University), Chennai',
  period: '2022 – 2026',
  cgpa: '8.78',
  distinction: 'First Class with Distinction',
  coursework:
    'Data structures & algorithms, OOP, database systems, operating systems, computer networks, software engineering, web technologies and machine learning.',
  honors: [
    'Outstanding Student of the Year: 2023, 2024 and 2025',
    'Student Chairman, CSI (Computer Society of India) Student Chapter (2025 – 2026)',
    'President, College Media Club (2025 – 2026)',
  ],
}

export const certifications = [
  { name: 'Supervised Machine Learning', issuer: 'Stanford Online' },
  { name: 'Programming in Java', issuer: 'NPTEL, IIT Kharagpur', note: 'Elite + Silver' },
  { name: 'Introduction to MongoDB', issuer: 'MongoDB University' },
  { name: 'Cybersecurity Essentials', issuer: 'Microsoft & LinkedIn' },
  { name: 'UI/UX Design', issuer: 'LearnTube' },
]

export const achievements = [
  { title: 'Finalist', detail: 'Zoho Cliqtrix Hackathon 2025' },
  { title: '2nd Prize, UI Design', detail: 'National-level symposium, S.A. College, Chennai' },
  { title: 'Java Gold Badge', detail: 'HackerRank' },
]
