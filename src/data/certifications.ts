export type Certification = {
  id: string
  title: string
  detail?: string
}

export const certifications: Certification[] = [
  {
    id: 'nptel-cyber-security',
    title: 'Cyber Security and Privacy – NPTEL (2025)',
  },
  {
    id: 'hackerrank-sql-advanced',
    title: 'SQL (Advanced) – HackerRank',
  },
  {
    id: 'nceaimlcp-paper',
    title: "National Conference Paper Presentation – NCEAIMLCP'25 (2025)",
  },
  {
    id: 'frontend-web-dev',
    title: 'Front End Web Developer Certification',
  },
  {
    id: 'java-concepts',
    title: 'Java Concepts Certification',
  },
]
