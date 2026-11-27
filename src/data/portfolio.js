/** All portfolio content. Replace the null values and "To be added" text with real details. Nothing here is invented. */
export const profile = {
  name: 'Jetmal Singh',
  headline: 'Full-Stack Developer | AI Engineer',
  intro: 'I build full-stack web applications and bring AI into real software. I am a Software Engineering student who learns by shipping practical projects.',
  education: '3rd-year Software Engineering student, University of Sindh, Jamshoro',
  email: null, // e.g. 'name@example.com'
  github: null, // e.g. 'https://github.com/username'
  linkedin: null, // e.g. 'https://www.linkedin.com/in/username'
  cv: null, // e.g. '/assets/Jetmal-Singh-CV.pdf' (put the PDF in public/assets first)
}

export const nav = [
  ['About', '#about'], ['Education', '#education'], ['Skills', '#skills'], ['Projects', '#projects'],
  ['Experience', '#experience'], ['Resume', '#resume'], ['Contact', '#contact'],
]

export const about = [
  'I am a Software Engineering student who enjoys turning problems into working software. I work across the stack, from React interfaces to Node.js and Python back ends.',
  'My interest in Artificial Intelligence started with machine learning in Python and now extends to Generative AI and AI agents. I like adding AI to applications where it saves people real effort.',
  'I keep learning by building: each project teaches me something new about design, data, and how users actually work with software.',
]

export const objective = 'To grow as a full-stack developer and AI engineer by building intelligent web applications, and to join a team where I can contribute to real products and keep learning.'

export const education = [
  { title: 'BS Software Engineering', place: 'University of Sindh, Jamshoro', period: 'Currently in 3rd year. Dates to be added.' },
]

export const skills = [
  { group: 'Programming Languages', items: ['Python', 'JavaScript'] },
  { group: 'Frontend Development', items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { group: 'Backend Development', items: ['Node.js', 'Express.js'] },
  { group: 'Databases', items: ['SQL', 'MySQL', 'MongoDB'] },
  { group: 'Data Science and Machine Learning', items: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'Machine Learning'] },
  { group: 'AI and Generative AI (areas of interest)', items: ['Generative AI', 'AI Agents'] },
  { group: 'Developer Tools', items: ['Git', 'GitHub'] },
]

export const projects = [
  {
    id: 'ai-smart-services',
    name: 'AI Smart Services',
    description: 'A university complaint management system. Students submit complaints, departments handle them, and administrators monitor everything. AI suggests a category and priority, and people decide.',
    tech: ['React', 'Tailwind CSS', 'Appwrite'],
    features: ['Role-based areas for students, department staff, and administrators', 'Complaint submission with attachments, status history, and tracking', 'AI-assisted analysis with a rule-based fallback', 'In-app notifications and an administrator dashboard with reports'],
    github: null, demo: null, image: null,
  },
  {
    id: 'heart-disease-prediction',
    name: 'Heart Disease Prediction',
    description: 'A machine learning application that predicts heart disease risk from patient data and shows the results visually.',
    tech: ['Python', 'Flask', 'Scikit-learn', 'React'],
    features: ['Model prediction from user input', 'Visualization of results'],
    github: null, demo: null, image: null,
  },
  {
    id: 'cat-dog-classification',
    name: 'Cat and Dog Classification',
    description: 'An image classification application that tells whether an uploaded picture shows a cat or a dog.',
    tech: ['TensorFlow', 'Python', 'FastAPI', 'React'],
    features: ['Image upload and prediction'],
    github: null, demo: null, image: null,
  },
]

export const caseStudy = {
  project: 'AI Smart Services',
  overview: 'A web application for handling complaints and service requests inside a university, with separate areas for students, department staff, and administrators.',
  problem: 'Complaints about campus services are hard to track when they arrive through different channels. Students do not know what happened to a complaint, and departments lack one place to manage their work.',
  solution: 'One system where a student submits a complaint, it is routed to the right department from its category, staff update its status with remarks, and the student follows the progress. AI gives staff a summary and a suggested priority, but never changes anything on its own.',
  stack: ['React', 'Tailwind CSS', 'Appwrite (authentication, database, storage, functions)'],
  process: ['Built the application in phases: design system, authentication, roles, database, complaints, tracking, department tools, AI analysis, notifications, and the administrator dashboard.', 'Wrote automated tests for each phase and ran a final security and integration review.'],
  workflow: ['Student submits', 'Server routes by category', 'Staff review and update', 'Student is notified', 'Administrator monitors'],
  challenges: [
    ['Keeping data private between roles', 'Sensitive actions run on the server, which checks the signed-in user and role on every call, instead of trusting the browser.'],
    ['AI services can fail', 'A rule-based fallback produces an analysis when the AI provider is unavailable, so a complaint is always saved.'],
    ['Duplicate notifications', 'Each notification gets an identifier based on the event, so the same event cannot notify the same person twice.'],
  ],
  outcomes: 'A working complaint workflow for all three roles, covered by automated tests. Measured results from real use are to be added.',
}

export const experience = [
  { title: 'PITP MUET Data Science Training', org: 'PITP, MUET', period: 'Dates to be added', note: 'Details to be added.' },
  { title: 'Full-Stack Web Development Internship', org: 'Organization to be added', period: 'Dates to be added', note: 'Details to be added.' },
  { title: 'Internship', org: 'CodePro Software House', period: 'Dates to be added', note: 'Details to be added.' },
]

export const certifications = [
  { title: 'Data Science Training', issuer: 'PITP, MUET', url: null },
  { title: 'Course or workshop to be added', issuer: 'Issuer to be added', url: null },
]

export const achievements = []
