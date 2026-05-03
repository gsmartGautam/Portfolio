import { Experience, Project, Education, Achievement, Hobby } from "@/types";

export const experiences: Experience[] = [
  {
    company: "Celigo",
    role: "Software Development Engineer - 1",
    duration: "Feb 2025 - Present",
    description: [
      "Developed and optimized high-throughput REST APIs using Node.js and Java, reducing P95 latency by 75% for services handling millions of daily requests.",
      "Improved distributed services to eliminate recurring failures, reducing production defects by 95%.",
      "Built fault-tolerant key-value service components using caching, retries, and graceful degradation, reducing setup effort by 98%.",
      "Automated 16+ CI/CD pipelines using AWS SDK, improving deployment consistency, removing production bottlenecks, and reducing on-call effort by 1-2 days per release cycle.",
      "Implemented canary deployments, enabling safer production releases for customer-facing services.",
      "Managed DevOps workflows, including CI/CD pipelines, test automation, and Jenkins integration for streamlined deployments."
    ],
    logo: "",
    color: "#0F766E",
    backgroundImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
  },
  {
    company: "Celigo",
    role: "Software Engineering Intern",
    duration: "Aug 2024 - Jan 2025",
    description: [
      "Designed and implemented microservice components with REST APIs and automated tests, increasing test coverage from 9% to 92%.",
      "Developed and deployed 3 fault-tolerant microservices with optimized indexing and query logic, improving response times by 30%.",
      "Built 9 RESTful APIs for customer and product data processing, improving throughput by 25% with 80%+ test coverage."
    ],
    logo: "",
    color: "#2563EB",
    backgroundImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
  }
];

export const projects: Project[] = [
  {
    title: "Movie Ticket Booking System",
    tech: ["Java", "OOP", "Design Patterns", "REST APIs", "Concurrency"],
    description:
      "A scalable ticket booking system focused on clean design and transactional consistency.",
    details: [
      "Designed a scalable ticket booking system using OOP principles and design patterns (Factory, Strategy).",
      "Implemented concurrent seat reservation handling with transactional consistency to prevent double booking.",
      "Built RESTful APIs for movie listing, seat selection, and booking workflows."
    ],
    link: "https://github.com/gautamrana",
    color: "#F59E0B"
  },
  {
    title: "BeautyShop Application",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    description:
      "A full-stack e-commerce platform for product discovery, cart handling, and order workflows.",
    details: [
      "Built a full-stack e-commerce platform serving 1,000+ users with product, cart, and order management.",
      "Developed authentication and admin workflows to manage 100+ products and orders.",
      "Improved maintainability with modular backend routes and reusable frontend components."
    ],
    link: "https://github.com/gautamrana",
    color: "#10B981"
  }
];

export const skills: Record<string, string[]> = {
  "Programming Languages": [
    "C++",
    "JavaScript",
    "TypeScript",
    "Java",
    "Python",
    "SQL"
  ],
  Frameworks: [
    "Node.js",
    "Express.js",
    "REST APIs",
    "FastAPI",
    "JWT",
    "React.js",
    "Spring Boot",
    "Hibernate",
    "Spring Security"
  ],
  "Database / Cloud": [
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Redis",
    "AWS",
    "Azure",
    "Docker",
    "Kubernetes",
    "AWS SDK",
    "CI/CD",
    "Monitoring & Logging"
  ],
  "Core Concepts": [
    "Data Structures and Algorithms",
    "OOPS",
    "OS",
    "DBMS",
    "Networking",
    "Low Level Design (LLD)",
    "High Level Design (HLD)",
    "System Design",
    "Distributed Systems",
    "Scalable Systems",
    "Performance Optimization",
    "Microservices Architecture",
    "API Design"
  ],
  "Tools & Technologies": [
    "Git",
    "GitHub",
    "Cursor",
    "Jenkins"
  ],
  Frontend: [
    "Redux",
    "HTML",
    "CSS"
  ],
  Testing: [
    "Unit Testing",
    "Integration Testing",
    "JUnit",
    "Jest",
    "React Testing Library"
  ]
};

export const education: Education = {
  institution: "National Institute of Technology, Jamshedpur",
  degree: "B.Tech in Electrical and Electronics Engineering",
  duration: "Dec 2020 - May 2024",
  gpa: "CGPA: 8.68/10",
  courses: [
    "Data Structures and Algorithms",
    "Object Oriented Programming",
    "Operating Systems",
    "DBMS",
    "System Design",
    "Computer Networks",
    "Software Engineering"
  ]
};

export const hobbies: Hobby[] = [
  { 
    name: "Chess", 
    icon: "♟️", 
    color: "#F59E0B",
    description: "Strategizing moves on the 64 squares. Intra-IIT Gold Medalist."
  },
  { 
    name: "Playing Cricket", 
    icon: "🏏", 
    color: "#EC4899",
    description: "Love to compete and win games of cricket"
  },
  { 
    name: "Sketching", 
    icon: "✏️", 
    color: "#8B5CF6",
    description: "Capturing expressions through charcoal and graphite portraits."
  },
  { 
    name: "Reading", 
    icon: "📚", 
    color: "#10B981",
    description: "Exploring new worlds through fiction and tech blogs."
  },
  { 
    name: "Creative Writing", 
    icon: "✒️", 
    color: "#3B82F6",
    description: "Weaving thoughts into stories and poetry."
  },
  { 
    name: "Competitive Coding", 
    icon: "💻", 
    color: "#EF4444",
    description: "Solving complex algorithmic problems against the clock."
  }
];

export const contactInfo = {
  name: "Gautam Rana",
  email: "gautamrana.dev9@gmail.com",
  phone: "+91 7488252951",
  linkedin: "https://www.linkedin.com",
  github: "https://github.com/gsmartGautam",
  leetcode: "https://leetcode.com",
  codechef: "https://www.codechef.com",
  geeksforgeeks: "https://www.geeksforgeeks.org"
};

export const achievements: Achievement[] = [
  {
    title: "LeetCode Rating",
    description:
      "Achieved 1800+ rating on LeetCode with strong Data Structures and Algorithms expertise.",
    color: "#EAB308"
  },
  {
    title: "Problem Solving",
    description:
      "Solved 1500+ problems across LeetCode, CodeChef, and GeeksforGeeks; ranked in the top 1% in multiple contests.",
    color: "#3B82F6"
  },
  {
    title: "TechGig Code Gladiators 2024",
    description: "Rank 41/150,000+ (Top 0.03%).",
    color: "#10B981"
  },
  {
    title: "Production Engineering Impact",
    description:
      "Contributed to deployment automation and reliability improvements that reduced operational overhead in production systems.",
    color: "#F97316"
  }
];

