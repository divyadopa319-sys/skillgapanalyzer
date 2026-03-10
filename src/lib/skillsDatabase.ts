// Comprehensive skills database for extraction and matching

export const TECHNICAL_SKILLS: Record<string, string[]> = {
  "Programming Languages": [
    "javascript", "typescript", "python", "java", "c++", "c#", "ruby", "go", "golang",
    "rust", "swift", "kotlin", "php", "scala", "r", "matlab", "perl", "dart", "lua",
    "objective-c", "shell", "bash", "powershell", "sql", "html", "css", "sass", "less"
  ],
  "Frontend": [
    "react", "reactjs", "react.js", "angular", "angularjs", "vue", "vuejs", "vue.js",
    "svelte", "next.js", "nextjs", "nuxt", "gatsby", "remix", "astro",
    "tailwind", "tailwindcss", "bootstrap", "material-ui", "mui", "chakra-ui",
    "styled-components", "emotion", "redux", "zustand", "mobx", "recoil",
    "webpack", "vite", "rollup", "parcel", "esbuild", "babel",
    "jest", "cypress", "playwright", "vitest", "storybook",
    "responsive design", "spa", "pwa", "ssr", "ssg", "web components"
  ],
  "Backend": [
    "node.js", "nodejs", "express", "expressjs", "fastapi", "django", "flask",
    "spring", "spring boot", "rails", "ruby on rails", "asp.net", ".net", "laravel",
    "nest.js", "nestjs", "koa", "hapi", "fastify",
    "rest", "restful", "graphql", "grpc", "websocket", "microservices",
    "api", "oauth", "jwt", "authentication", "authorization"
  ],
  "Database": [
    "postgresql", "postgres", "mysql", "mongodb", "redis", "elasticsearch",
    "dynamodb", "cassandra", "sqlite", "oracle", "sql server", "mariadb",
    "firebase", "firestore", "supabase", "prisma", "sequelize", "typeorm",
    "mongoose", "knex", "drizzle"
  ],
  "Cloud & DevOps": [
    "aws", "amazon web services", "azure", "gcp", "google cloud",
    "docker", "kubernetes", "k8s", "terraform", "ansible", "jenkins",
    "github actions", "gitlab ci", "ci/cd", "circleci",
    "nginx", "apache", "linux", "ubuntu", "centos",
    "s3", "ec2", "lambda", "cloudformation", "ecs", "eks",
    "heroku", "vercel", "netlify", "digitalocean", "cloudflare"
  ],
  "Data & ML": [
    "machine learning", "deep learning", "neural networks", "nlp",
    "natural language processing", "computer vision", "tensorflow",
    "pytorch", "keras", "scikit-learn", "pandas", "numpy", "scipy",
    "data science", "data analysis", "data engineering", "etl",
    "spark", "hadoop", "airflow", "kafka", "data pipeline",
    "tableau", "power bi", "looker", "jupyter", "statistics"
  ],
  "Mobile": [
    "react native", "flutter", "ios", "android", "swift", "kotlin",
    "xamarin", "ionic", "cordova", "expo", "mobile development"
  ],
  "Tools & Practices": [
    "git", "github", "gitlab", "bitbucket", "jira", "confluence",
    "agile", "scrum", "kanban", "tdd", "bdd", "pair programming",
    "code review", "design patterns", "solid", "dry", "clean code",
    "figma", "sketch", "adobe xd"
  ]
};

export const SOFT_SKILLS = [
  "leadership", "communication", "teamwork", "collaboration",
  "problem solving", "problem-solving", "critical thinking",
  "time management", "adaptability", "creativity", "innovation",
  "mentoring", "coaching", "presentation", "negotiation",
  "decision making", "decision-making", "strategic thinking",
  "conflict resolution", "emotional intelligence", "empathy",
  "attention to detail", "self-motivated", "proactive",
  "analytical", "organizational", "interpersonal"
];

export const EXPERIENCE_PATTERNS = [
  /(\d+)\+?\s*years?\s*(?:of\s+)?(?:experience|exp)/gi,
  /(?:experience|exp)\s*:?\s*(\d+)\+?\s*years?/gi,
  /(?:senior|lead|principal|staff|junior|mid|entry)/gi
];

export const COURSE_RECOMMENDATIONS: Record<string, { title: string; platform: string; url: string }[]> = {
  "react": [
    { title: "React - The Complete Guide", platform: "Udemy", url: "https://www.udemy.com/course/react-the-complete-guide/" },
    { title: "Advanced React Patterns", platform: "Coursera", url: "https://www.coursera.org/learn/react" }
  ],
  "python": [
    { title: "Python for Everybody", platform: "Coursera", url: "https://www.coursera.org/specializations/python" },
    { title: "Complete Python Bootcamp", platform: "Udemy", url: "https://www.udemy.com/course/complete-python-bootcamp/" }
  ],
  "typescript": [
    { title: "Understanding TypeScript", platform: "Udemy", url: "https://www.udemy.com/course/understanding-typescript/" },
  ],
  "docker": [
    { title: "Docker & Kubernetes", platform: "Udemy", url: "https://www.udemy.com/course/docker-and-kubernetes/" },
  ],
  "kubernetes": [
    { title: "Kubernetes for Developers", platform: "Coursera", url: "https://www.coursera.org/learn/kubernetes" },
  ],
  "aws": [
    { title: "AWS Certified Solutions Architect", platform: "Coursera", url: "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect" },
    { title: "Ultimate AWS Certified Developer", platform: "Udemy", url: "https://www.udemy.com/course/aws-certified-developer-associate/" }
  ],
  "machine learning": [
    { title: "Machine Learning by Stanford", platform: "Coursera", url: "https://www.coursera.org/learn/machine-learning" },
  ],
  "sql": [
    { title: "The Complete SQL Bootcamp", platform: "Udemy", url: "https://www.udemy.com/course/the-complete-sql-bootcamp/" },
  ],
  "graphql": [
    { title: "GraphQL with React", platform: "Udemy", url: "https://www.udemy.com/course/graphql-with-react-course/" },
  ],
  "node.js": [
    { title: "The Complete Node.js Developer Course", platform: "Udemy", url: "https://www.udemy.com/course/the-complete-nodejs-developer-course/" },
  ],
  "default": [
    { title: "Search on Coursera", platform: "Coursera", url: "https://www.coursera.org/search" },
    { title: "Search on Udemy", platform: "Udemy", url: "https://www.udemy.com/courses/search/" }
  ]
};
