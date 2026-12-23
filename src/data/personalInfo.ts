export const personalInfo = {
  name: 'SERALATHAN D',
  displayName: 'Seralathan D',
  shortName: 'SERALATHAN',
  title: 'Software Developer',
  positioning: 'Software Developer | Java | Spring Boot | React.js | React Native | WebSocket',
  tagline: 'Building software. Creating possibilities.',
  taglineItalic: 'Creating possibilities.',
  taglinePlain: 'Building software.',
  intro:
    'Building meaningful digital experiences through code, creativity, and problem-solving.',
  summaryParagraphs: [
    'Computer Science and Design undergraduate with hands-on full-stack experience building real-time, secure applications from API design to user-facing interfaces.',
    'Built a live bus tracking platform with role-based access, WebSocket-driven live updates, and automated offline detection.',
    'Experienced in developing REST APIs, integrating databases, building frontend interfaces, and debugging applications across frontend and backend layers.',
    'Comfortable turning operational requirements into simple and reliable user experiences. Seeking a product engineering role to build application software that connects people with real-world systems.',
  ],
  aboutPageIntro:
    'Computer Science and Design undergraduate with hands-on full-stack experience building real-time, secure applications from API design to user-facing interfaces.',
  aboutPageBody:
    'Built a live bus tracking platform with role-based access, WebSocket-driven live updates, and automated offline detection.',
  aboutBody:
    'Experienced in developing REST APIs, integrating databases, building frontend interfaces, and debugging applications across frontend and backend layers.',
  education: {
    institution: 'Erode Sengunthar Engineering College',
    university: 'Anna University',
    degree: 'B.E. Computer Science and Design',
    duration: '2023 – 2027',
    graduation: '2027',
    cgpa: '8.11/10',
    hsc: '79%',
    interests:
      'Backend development, full-stack engineering, real-time systems, system design fundamentals, and intelligent applications.',
  },
  idCardStack: ['Java', 'Spring Boot', 'React.js', 'TypeScript', 'MySQL'],
  photo: '/photo.jpg',
  phone: '+91 8838961006',
  phoneHref: 'tel:+918838961006',
  email: 'seralathan616@gmail.com',
  github: 'https://github.com/Seralathan-coder',
  linkedin: 'https://www.linkedin.com/in/seralathan-d-4907792a3/',
  leetcode: 'https://leetcode.com/u/Seralathan_20/',
  resumePath: '/Seralathan_D_Resume.pdf',
  resumeFilename: 'Seralathan_D_Resume.pdf',
  location: 'Erode, Tamil Nadu, India',
} as const

export type PersonalInfo = typeof personalInfo
