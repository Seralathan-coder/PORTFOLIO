export type RepoLink = {
  label: string
  url: string
}

export type ArchitectureStep = {
  stage: string
  title: string
  detail: string
}

export type Project = {
  id: string
  slug: string
  name: string
  shortName: string
  duration: string
  tagline: string
  summary: string
  overview: string
  problem: string
  solution: string
  contributions: string[]
  keyFeatures: string[]
  technologies: string[]
  repos: RepoLink[]
  architecture: ArchitectureStep[]
  preview?: string
  description?: string
  longDescription?: string
  github?: string
  live?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'college-bus-tracking',
    slug: 'college-bus-tracking',
    name: 'College Bus Tracking System',
    shortName: 'Bus Tracking',
    duration: 'September 2026 – Present',
    tagline: 'Real-time campus transportation tracking across Admin, Driver, and Student roles.',
    summary:
      'A real-time transportation tracking platform allowing students to track college buses, drivers to share live locations, and administrators to manage routes, stops, and operations.',
    overview:
      'College Bus Tracking System is a real-time transportation tracking platform designed for colleges. It connects students, drivers, and administrators in one system so students can follow live buses on the map, drivers can broadcast GPS coordinates during active trips, and admins can coordinate routes, stops, and operational updates.',
    problem:
      'Students often wait at stops without knowing where a college bus is, whether it is delayed, or if a trip is active. Administrators also lack centralized live visibility into buses, route stops, and offline/stalled location feeds.',
    solution:
      'Built a secure full-stack tracking system powered by Spring Boot REST APIs, JWT role-based access, WebSocket (STOMP/SockJS) live updates, Leaflet maps, and a GPS processing pipeline that filters jitter, calculates ETA, detects stop arrivals, and flags inactive buses automatically.',
    contributions: [
      'Built Spring Boot REST APIs with JWT authentication and role-based access for Admin, Driver, and Student users.',
      'Developed GPS processing with Haversine distance calculations, speed calculation with jitter filtering, ETA estimation, and stop-arrival detection.',
      'Implemented live bus location updates using WebSocket (STOMP/SockJS) and Leaflet maps.',
      'Developed automatic offline detection when a bus stops sending location updates.',
      'Implemented trip management, including start, pause, resume, and end.',
      'Developed route and stop management and an admin stop-suggestion approval workflow.',
      'Documented APIs using Swagger/OpenAPI.',
      'Wrote JUnit tests for distance, ETA, and speed calculations.',
    ],
    keyFeatures: [
      'Role-based dashboards & JWT auth for Admin, Driver, and Student users',
      'Live GPS broadcasting & real-time Leaflet map streaming via WebSocket (STOMP/SockJS)',
      'Haversine distance, jitter-filtered speed, ETA estimation, and stop-arrival detection',
      'Automatic offline status detection when location updates stop',
      'Full trip lifecycle controls (start, pause, resume, end)',
      'Route/stop management with admin stop-suggestion approval workflow',
      'Swagger/OpenAPI documentation & JUnit tests for core tracking calculations',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'MySQL',
      'WebSocket',
      'React',
      'React Native',
    ],
    repos: [
      {
        label: 'GitHub — Backend',
        url: 'https://github.com/Seralathan-coder/College_Bus_tracking_System-backend',
      },
      {
        label: 'GitHub — Frontend',
        url: 'https://github.com/Seralathan-coder/College_Bus_tracking_System-frontend',
      },
    ],
    architecture: [
      {
        stage: '01',
        title: 'Driver GPS Feed',
        detail: 'Driver app broadcasts live coordinates and trip state (start / pause / resume / end).',
      },
      {
        stage: '02',
        title: 'Spring Boot Processing',
        detail: 'Security & JWT validate RBAC; Haversine distance, jitter-filtered speed, ETA & arrival checks run.',
      },
      {
        stage: '03',
        title: 'WebSocket (STOMP) & DB',
        detail: 'Live updates stream via SockJS/STOMP while routes, stops & approvals persist in MySQL; stale buses flip offline.',
      },
      {
        stage: '04',
        title: 'Student & Admin Maps',
        detail: 'React & React Native views render live positions, ETAs, and route stops on Leaflet maps.',
      },
    ],
    preview: '/projects/bus-tracking.svg',
  },
  {
    id: 'workflow-engine',
    slug: 'workflow-engine',
    name: 'Workflow Engine',
    shortName: 'Workflow Engine',
    duration: 'March 2026',
    tagline: 'Full-stack workflow automation with approvals, conditional routing, and audit logs.',
    summary:
      'A full-stack workflow automation application designed to simplify approval processes and automate task execution with conditional routing and audit logging.',
    overview:
      'Workflow Engine is a full-stack workflow automation application designed to simplify approval processes and automate task execution. It allows teams to configure workflows, route items conditionally across steps, track execution status, and maintain clear audit trails.',
    problem:
      'Manual approval chains and repetitive task routing across messages or spreadsheets are slow, error-prone, and difficult to audit when status or decisions change.',
    solution:
      'Built a structured Spring Boot, React.js, TypeScript, and MySQL platform where workflows can be created, executed through approval rules and conditional branches, monitored in real time, and recorded in audit logs.',
    contributions: [
      'Developed workflow creation and management functionality.',
      'Implemented approval processes.',
      'Created conditional routing logic.',
      'Implemented workflow execution tracking.',
      'Developed audit logging functionality.',
    ],
    keyFeatures: [
      'Create and manage multi-step workflows',
      'Structured approval processes',
      'Conditional routing logic between workflow steps',
      'Live execution tracking across stages',
      'Audit logging for workflow actions and outcomes',
    ],
    technologies: ['Spring Boot', 'React.js', 'TypeScript', 'MySQL'],
    repos: [
      {
        label: 'GitHub — Backend',
        url: 'https://github.com/Seralathan-coder/HalleyX-WorkFlow-Engine-BackEnd',
      },
      {
        label: 'GitHub — Frontend',
        url: 'https://github.com/Seralathan-coder/HalleyX-Workflow-Engine-FrontEnd',
      },
    ],
    architecture: [
      {
        stage: '01',
        title: 'Workflow Definition',
        detail: 'Users configure steps, approval stages, and conditional rules in React + TypeScript.',
      },
      {
        stage: '02',
        title: 'Spring Boot Engine',
        detail: 'REST APIs validate requests, evaluate conditions, and advance workflow states.',
      },
      {
        stage: '03',
        title: 'Execution & Approvals',
        detail: 'Approvers review routed tasks while execution progress updates dynamically.',
      },
      {
        stage: '04',
        title: 'MySQL Audit Trail',
        detail: 'Workflow definitions, execution states, and audit logs persist in MySQL.',
      },
    ],
    preview: '/projects/workflow-engine.svg',
  },
  {
    id: 'olx-clone',
    slug: 'olx-clone',
    name: 'OLX Clone Platform',
    shortName: 'OLX Clone',
    duration: 'March 2026',
    tagline: 'Full-stack classified marketplace with auth, product listings, and dynamic search.',
    summary:
      'A full-stack classified marketplace application inspired by OLX, where users can create product listings, browse available products, and search dynamically for items.',
    overview:
      'Developed a full-stack classified marketplace application inspired by OLX, where users can register and authenticate, create product listings, browse available products, and search dynamically for items stored in MySQL.',
    problem:
      'Buyers and sellers need a simple, unified web marketplace to post items clearly and find relevant listings quickly without manually digging through unorganized pages.',
    solution:
      'Created a Java and Spring Boot backend connected to MySQL with a JavaScript frontend supporting user authentication, listing creation, browsing, and responsive dynamic search.',
    contributions: [
      'Implemented user authentication.',
      'Developed product listing functionality.',
      'Implemented dynamic product search.',
      'Built backend functionality using Java and Spring Boot.',
      'Integrated MySQL for data storage.',
    ],
    keyFeatures: [
      'User authentication flow for marketplace accounts',
      'Create and browse product listings',
      'Dynamic product search filtering',
      'Java & Spring Boot REST backend',
      'Persistent product & user storage in MySQL',
    ],
    technologies: ['Java', 'Spring Boot', 'MySQL', 'JavaScript'],
    repos: [
      {
        label: 'View on GitHub',
        url: 'https://github.com/Seralathan-coder/OLX-CLONE',
      },
    ],
    architecture: [
      {
        stage: '01',
        title: 'Auth & Client UI',
        detail: 'JavaScript marketplace interface handles sign-in, listing forms, and live search input.',
      },
      {
        stage: '02',
        title: 'Spring Boot APIs',
        detail: 'Java backend processes authentication, listing creation, browsing, and search queries.',
      },
      {
        stage: '03',
        title: 'MySQL Persistence',
        detail: 'Relational tables store user accounts, product listings, and searchable item data.',
      },
    ],
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
