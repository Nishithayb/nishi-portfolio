// All the text on the site lives here. Edit this file to update your portfolio.

export const email = 'nishithayb@gmail.com'

export const resumeUrl = `${import.meta.env.BASE_URL}nishitha-y-resume.pdf`
export const resumePreviewUrl = `${import.meta.env.BASE_URL}nishitha-y-resume-preview.png`
export const portraitUrl = `${import.meta.env.BASE_URL}nishitha-portrait.jpg`

export const navigation = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Projects', '#work'],
  ['Certificates', '#certificates'],
  ['Contact', '#contact'],
]

export const projects = [
  {
    id: 'ai-job-tracker',
    name: 'AI Job Tracker',
    type: 'Python / AI / Web Application',
    number: '01',
    art: 'job-tracker',
    url: 'https://nishi-jobs-tracker.streamlit.app/',
    summary: 'An AI-powered job application tracker with dashboard and job analysis.',
    description: 'An AI-powered job application tracker that helps manage job applications, monitor hiring stages and analyze job descriptions against user skills to identify skill gaps.',
    tools: ['Python', 'Streamlit', 'SQLite', 'AI API'],
  },
  {
    id: 'odi-cricket-analysis',
    name: 'ODI Cricket Analysis',
    type: 'Data / Data Visualization',
    number: '02',
    art: 'cricket',
    summary: 'A data visualization project exploring one-day international cricket.',
    description: 'I worked with a real-time ODI cricket dataset in Python, using NumPy and Pandas to work with the data and Matplotlib to visualize it.',
    tools: ['Python', 'Plotly', 'Pandas', 'SQLAlchemy'],
  },
  {
    id: 'zoion',
    name: 'Zoion',
    type: 'Web Development / Branding Concept',
    number: '03',
    art: 'zoion',
    summary: 'A web development project for a mobile petting zoo and party service.',
    description: 'Zoion is a mobile petting zoo with small animals including rabbits, goats, ponies and pigs. It is also a party and event service where families can hire the experience and the animals come directly to their home.',
    tools: ['Web development', 'Branding'],
  },
]

export const certificates = [
  {
    id: 'be10x-agentic-engineering',
    title: 'Foundations of Generative AI and Agentic Engineering',
    issuer: 'Be10x',
    year: '2026',
    logoUrl: `${import.meta.env.BASE_URL}certificates/be10x-logo.png`,
    url: `${import.meta.env.BASE_URL}certificates/be10x-agentic-engineering-certificate.png`,
  },
  {
    id: 'trishivax-internship',
    title: 'Internship Completion Certificate',
    issuer: 'Trishivax Mectech Pvt. Ltd.',
    year: '2026',
    logoUrl: `${import.meta.env.BASE_URL}certificates/trishivax-logo.png`,
    url: `${import.meta.env.BASE_URL}certificates/tmpl-internship-completion.pdf`,
  },
  {
    id: 'internshala-web-development',
    title: 'Web Development Training',
    issuer: 'Internshala Trainings',
    year: '2022',
    logoUrl: `${import.meta.env.BASE_URL}certificates/internshala-logo.png`,
    url: `${import.meta.env.BASE_URL}certificates/web-development-training-completion.pdf`,
  },
]

export const experience = [
  {
    role: 'MERN Stack Developer',
    company: 'ParNets Software Pvt Ltd',
    dates: 'Aug 2026 – Present',
    details: [
      'Building Hotel-POS, a point-of-sale platform that manages branches, inventory, sales, orders, and payments across hotel outlets.',
      'Developing responsive React interfaces, building REST APIs with Node.js and Express, and modeling multi-branch workflows in MongoDB.',
    ],
  },
  {
    role: 'Web Application Development Intern',
    company: 'Trishivax Mectech Pvt Ltd',
    dates: 'Jan 2026 – May 2026',
    details: [
      'Built React modules and Spring Boot REST APIs for TSTPPRIME, an enterprise platform spanning HR, Finance, Projects, and Sales.',
      'Designed a MySQL schema supporting 14 user roles, implemented JWT authentication and role-based access, and set up CI/CD, Docker deployment, and centralized logging.',
    ],
  },
  {
    role: 'PKI Tokens Management — Development & Engineering',
    company: 'Bharat Electronics Limited',
    dates: 'Aug 2024 – Aug 2025',
    details: [
      'Built HTML, CSS, and JavaScript interfaces for token, certificate, and profile management, including login, password updates, and PIN unblocking.',
      'Worked with backend teams to integrate digital certificate and profile data into the interface.',
    ],
  },
]

export const skillGroups = [
  { title: 'Frontend', icon: 'code', skills: ['React.js', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Backend', icon: 'stack', skills: ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'REST APIs'] },
  { title: 'Data', icon: 'data', skills: ['MongoDB', 'MySQL', 'SQL', 'Relational schema design'] },
  { title: 'Tools & deployment', icon: 'terminal', skills: ['Git', 'Docker', 'CI/CD', 'Centralized logging'] },
  { title: 'AI tools', icon: 'spark', skills: ['GitHub Copilot', 'Claude', 'Cursor AI'] },
  { title: 'Application security', icon: 'shield', skills: ['JWT authentication', 'Role-based access control'] },
]

export const defaultPortfolio = {
  name: 'Nishitha Y',
  email,
  location: 'Bangalore, India',
  portraitUrl,
  resumeUrl,
  resumePreviewUrl,
  hero: {
    greeting: 'Hello, I’m',
    subtitle: 'Full Stack Developer',
    bio: 'I build enterprise web applications with React, Node.js, and Spring Boot, from responsive interfaces to APIs and data models.',
    primaryAction: 'View Projects',
    secondaryAction: 'Get in Touch',
  },
  aboutKicker: 'About Me',
  aboutCardTitle: 'Who I am',
  about: {
    title: 'The story so far',
    description: 'My background in full stack development and enterprise applications.',
    body: 'I’m a computer science graduate with hands-on experience across the full stack, from building React interfaces and REST APIs to designing databases and setting up deployment pipelines.',
    facts: [
      { label: 'Education', value: 'B.Tech in Computer Science · Presidency University (2019–2023)' },
      { label: 'Certification', value: 'Enterprise Web Application Development Internship · Trishivax Mectech Pvt Ltd' },
      { label: 'Languages', value: 'English, Kannada, Telugu, Hindi' },
    ],
  },
  skillsKicker: 'Skills & Stack',
  skillsTitle: 'Technologies I work with',
  skillsDescription: 'The tools I use to build, ship, and secure web applications.',
  experienceKicker: 'Career',
  experienceTitle: 'Experience',
  experienceDescription: 'Enterprise applications, point-of-sale systems, and certificate management tools.',
  projectsTitle: 'Projects',
  projectActionLabel: 'View project',
  certificatesKicker: 'Achievements',
  certificatesTitle: 'Certificates',
  certificatesDescription: 'My certifications and achievements that validate my skills and knowledge.',
  contact: {
    kicker: 'Let’s Talk',
    title: 'Get in Touch',
    description: 'Have a full stack role or project in mind? I’d love to hear from you.',
    infoTitle: 'Contact info',
    messageTitle: 'Send me an email',
    message: 'Reach out about full-stack roles or projects using React, Node.js, or Spring Boot. Open your email app or copy my address.',
    github: 'https://github.com/Nishithayb',
    linkedin: 'https://www.linkedin.com/in/nishitha-y-28b140244',
  },
  footerBackLabel: 'Back to top',
  skillGroups,
  experience,
  projects: projects.map((project) => ({
    ...project,
    imageUrl: project.art === 'job-tracker'
      ? `${import.meta.env.BASE_URL}ai-job-tracker.png`
      : project.art === 'cricket'
        ? `${import.meta.env.BASE_URL}odi-cricket-analysis.png`
        : project.art === 'zoion'
          ? `${import.meta.env.BASE_URL}zoion.png`
          : '',
  })),
  certificates,
}
