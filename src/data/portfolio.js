
import profileImage from '../assets/profile.jpg'
import resumeFile from '../assets/resume.pdf'
import smartServicesImage from '../assets/SS.png'

/** All portfolio content. Replace the null values and "To be added" text with real details. Nothing here is invented. */

export const profile = {
  img: profileImage,
  name: 'Jetmal Singh',
  headline: 'Full-Stack Developer | AI Engineer',
  intro: 'I build full-stack web applications and bring AI into real software. I am a Software Engineering student who learns by shipping practical projects.',
  education: '3rd-year Software Engineering student, University of Sindh, Jamshoro',
  email: 'jetmalsing.dev@gmail.com',
  github: 'https://github.com/Jetmal15',
  linkedin: 'https://www.linkedin.com/in/jetmal-singh-93b736312?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  cv: resumeFile,
}

export const nav = [
  ['About', '#about'],
  ['Education', '#education'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Resume', '#resume'],
  ['Contact', '#contact'],
]

export const about = [
  'I am a Software Engineering student who enjoys turning problems into working software. I work across the stack, from React interfaces to Node.js and Python back ends.',
  'My interest in Artificial Intelligence started with machine learning in Python and now extends to Generative AI and AI agents. I like adding AI to applications where it saves people real effort.',
  'I keep learning by building: each project teaches me something new about design, data, and how users actually work with software.',
]

export const objective =
  'To grow as a full-stack developer and AI engineer by building intelligent web applications, and to join a team where I can contribute to real products and keep learning.'

export const education = [
  {
    title: 'BS Software Engineering',
    place: 'University of Sindh, Jamshoro',
    period: 'Currently in 3rd year. Dates to be added.',
  },
]

export const skills = [
  {
    group: 'Programming Languages',
    items: ['Python', 'JavaScript'],
  },
  {
    group: 'Frontend Development',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    group: 'Backend Development',
    items: ['Node.js', 'Express.js'],
  },
  {
    group: 'Databases',
    items: ['SQL', 'MySQL', 'MongoDB'],
  },
  {
    group: 'Data Science and Machine Learning',
    items: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Scikit-learn',
      'Machine Learning',
    ],
  },
  {
    group: 'AI and Generative AI (areas of interest)',
    items: ['Generative AI', 'AI Agents'],
  },
  {
    group: 'Developer Tools',
    items: ['Git', 'GitHub'],
  },
]

export const projects = [
  {
    id: 'ai-smart-services',
    name: 'AI Smart Services',
    description:
      'A university complaint management system. Students submit complaints, departments handle them, and administrators monitor everything. AI suggests a category and priority, and people decide.',
    tech: ['React', 'Tailwind CSS', 'Appwrite'],
    features: [
      'Role-based areas for students, department staff, and administrators',
      'Complaint submission with attachments, status history, and tracking',
      'AI-assisted analysis with a rule-based fallback',
      'In-app notifications and an administrator dashboard with reports',
    ],
    github: 'https://github.com/Jetmal15/ai-smartServices',
    demo: 'https://ai-smart-services.vercel.app/',
    image: smartServicesImage,
  },
  {
  id: 'heart-disease-prediction',
  name: 'Heart Disease Prediction',
  description:
    'A machine learning application that predicts heart disease risk from patient data and shows the results visually.',
  tech: ['Python', 'Flask', 'Scikit-learn', 'React'],
  features: [
    'Model prediction from user input',
    'Visualization of results',
    'Interactive prediction dashboard',
    'Risk assessment results',
  ],
  github: 'https://github.com/Jetmal15',
  demo: 'https://example.com',
  image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format&fit=crop',
},
  {
  id: 'cat-dog-classification',
  name: 'Cat and Dog Classification',
  description:
    'An image classification application that uses deep learning to identify whether an uploaded image contains a cat or a dog.',
  tech: ['TensorFlow', 'Python', 'FastAPI', 'React'],
  features: [
    'Upload images for classification',
    'Predict whether the image contains a cat or dog',
    'Display prediction results',
    'Deep learning model integration',
  ],
  github: 'https://github.com/Jetmal15',
  demo: 'https://example.com',
  image:
    'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=1200&auto=format&fit=crop',
},
]

export const caseStudy = {
  project: 'AI Smart Services',

  overview:
    'A web application for handling complaints and service requests inside a university, with separate areas for students, department staff, and administrators.',

  problem:
    'Complaints about campus services are hard to track when they arrive through different channels. Students do not know what happened to a complaint, and departments lack one place to manage their work.',

  solution:
    'One system where a student submits a complaint, it is routed to the right department from its category, staff update its status with remarks, and the student follows the progress. AI gives staff a summary and a suggested priority, but never changes anything on its own.',

  stack: [
    'React',
    'Tailwind CSS',
    'Appwrite (authentication, database, storage, functions)',
  ],

  process: [
    'Built the application in phases: design system, authentication, roles, database, complaints, tracking, department tools, AI analysis, notifications, and the administrator dashboard.',
    'Wrote automated tests for each phase and ran a final security and integration review.',
  ],

  workflow: [
    'Student submits',
    'Server routes by category',
    'Staff review and update',
    'Student is notified',
    'Administrator monitors',
  ],

  screenshots: [
    {
      title: 'Application Dashboard',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Complaint Management Analytics',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  challenges: [
    [
      'Keeping data private between roles',
      'Sensitive actions run on the server, which checks the signed-in user and role on every call, instead of trusting the browser.',
    ],
    [
      'AI services can fail',
      'A rule-based fallback produces an analysis when the AI provider is unavailable, so a complaint is always saved.',
    ],
    [
      'Duplicate notifications',
      'Each notification gets an identifier based on the event, so the same event cannot notify the same person twice.',
    ],
  ],

  outcomes:
    'A working complaint workflow for all three roles, covered by automated tests. Measured results from real use are to be added.',
}

export const experience = [
  {
    title: 'PITP MUET Data Science Training',
    org: 'PITP, MUET',
    period: 'Dates to be added',
    note: 'Details to be added.',
  },
  {
    title: 'Full-Stack Web Development Internship',
    org: 'Organization to be added',
    period: 'Dates to be added',
    note: 'Details to be added.',
  },
  {
    title: 'Internship',
    org: 'CodePro Software House',
    period: 'Dates to be added',
    note: 'Details to be added.',
  },
]

export const certifications = [
  {
    title: 'Data Science Training',
    issuer: 'PITP, MUET',
    url: null,
  },
  {
    title: 'Course or workshop to be added',
    issuer: 'Issuer to be added',
    url: null,
  },
]

export const achievements = []
