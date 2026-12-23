export type Experience = {
  id: string
  company: string
  role: string
  duration: string
  location?: string
  description?: string
  highlights: string[]
}

export const experiences: Experience[] = [
  {
    id: 'yaazhtech',
    company: 'YaazhTech Software Solutions',
    role: 'Full Stack Development Intern',
    duration: 'July 2026 – August 2026',
    location: 'Salem, Tamil Nadu',
    highlights: [
      'Developed Spring Boot REST APIs for an internal mail system using Java, DynamoDB, AWS S3, and JWT.',
      'Implemented inbox, sent, drafts, replies, attachments, search, pagination, and read-status features.',
      'Implemented an OTP verification flow.',
      'Validated and troubleshot 50+ REST API endpoints through Swagger UI, fixing integration failures to ensure reliable data flow.',
    ],
  },
  {
    id: 'codealpha',
    company: 'CodeAlpha',
    role: 'Backend Development Intern',
    duration: 'February 2026 – March 2026',
    highlights: [
      'Developed Java and Spring Boot applications with REST APIs and MySQL.',
      'Performed API testing, debugging, and backend integration using Postman.',
    ],
  },
]
