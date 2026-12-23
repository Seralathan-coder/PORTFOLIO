export type SkillCategory = {
  name: string
  description: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    description: 'Core programming, scripting, query, and markup languages.',
    skills: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    name: 'Backend',
    description: 'Frameworks and protocols for secure, real-time APIs and services.',
    skills: [
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'REST APIs',
      'JWT',
      'WebSocket (STOMP)',
      'Bean Validation',
      'Swagger/OpenAPI',
    ],
  },
  {
    name: 'Frontend',
    description: 'Web and mobile interface tooling for responsive user experiences.',
    skills: ['React.js', 'React Native (Expo)', 'Vite'],
  },
  {
    name: 'Databases',
    description: 'Relational and NoSQL data stores used across applications.',
    skills: ['MySQL', 'DynamoDB'],
  },
  {
    name: 'Cloud and Tools',
    description: 'Cloud infrastructure, version control, and development tools.',
    skills: [
      'AWS S3',
      'AWS EC2',
      'Git',
      'GitHub',
      'IntelliJ IDEA',
      'VS Code',
    ],
  },
  {
    name: 'Testing',
    description: 'API verification, interactive docs, and automated unit testing.',
    skills: ['Postman', 'Swagger UI', 'JUnit'],
  },
  {
    name: 'Core Concepts',
    description: 'Foundational software engineering principles and practices.',
    skills: [
      'OOP',
      'System Design Fundamentals',
      'RBAC',
      'CI/CD',
    ],
  },
]

export const floatingTechLabels = [
  'JAVA',
  'SPRING BOOT',
  'REACT.JS',
  'TYPESCRIPT',
  'MYSQL',
  'WEBSOCKET',
  'REST APIs',
]
