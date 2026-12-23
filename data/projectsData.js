// src/data/projectsData.js
export const projectData = [
  {
    image: "/work/smapp/cover.png",
    category: "react js",
    name: "SmApp",
    slug: "smapp",
    description: "Practice Management App for a Tax & Accounting Firm",
    link: "",
    github: "",
    status: "Live",
    longDescription: [
      "SmApp is the in-house practice app for Sandeep Mistry & Associates. It brings GST, Advance Tax, ITR, Accounts follow-ups and team tasks into one place, replacing scattered spreadsheets and phone calls.",
      "It is built around how an Indian tax practice works: GSTR-1/3B stages, advance tax quarters, monthly document follow-ups and task handovers with approvals. Staff open one dashboard to see what is late, and each person sees only the clients they work on.",
    ],
    keywords: ["ERP", "GST", "Advance Tax", "ITR", "Task Management", "Access Control"],
    techStack: ["React", "Vite", "Tailwind CSS", "TanStack Query", "Node.js", "Express", "MongoDB", "AWS S3", "Electron"],
    keyFeatures: [
      {
        title: "Needs-Attention Dashboard",
        points: [
          "Lists unfiled GST returns, overdue advance tax, clients not contacted and late tasks together.",
        ],
      },
      {
        title: "Advance Tax Tracking",
        points: ["Shows every client's four quarters in one colour-coded sheet, with paid and overdue totals."],
      },
      {
        title: "Task Board",
        points: ["Moves work through To Do, In Progress, Review and Done, with checklists and approvals."],
      },
      {
        title: "Row-Level Access Control",
        points: [
          "Checks role, module, row scope and ownership on the server.",
          "Opens access when a task is assigned and ends it when the task is done.",
        ],
      },
    ],
    keyIntegrations: [
      {
        title: "AWS S3",
        points: ["Stores documents in a folder per client, financial year, module and month."],
      },
    ],
    video: "/work/smapp/smapp-demo.mp4",
    videoPoster: "/work/smapp/video-poster.jpg",
    screenshots: [
      { src: "/work/smapp/dashboard.jpg", label: "Dashboard" },
      { src: "/work/smapp/advance-tax.jpg", label: "Advance Tax" },
      { src: "/work/smapp/tasks.jpg", label: "Task Board" },
      { src: "/work/smapp/row-level-access.jpg", label: "Row-Level Access" },
      { src: "/work/smapp/files.jpg", label: "Client Files" },
      { src: "/work/smapp/task-access.jpg", label: "Task-Based Access" },
    ],
  },
  {
    image: "/work/sm-associates/home-scroll.png",
    category: "HTML",
    name: "SM Associates Website",
    slug: "sm-associates",
    description: "Business Website for a Tax & Accounting Firm in Surat",
    link: "https://smassociates.info/",
    github: "",
    status: "Live",
    longDescription: [
      "The public website of Sandeep Mistry & Associates, a tax consultancy and accounting firm in Surat. It presents the firm's accounting, taxation, auditing, GST and LIC services, with guides on tax saving and GST compliance.",
      "The site connects to SmApp, the firm's internal app: contact enquiries and job applications submitted on the website go to the SmApp backend.",
    ],
    keywords: ["Business Website", "Tax Consultancy", "GST", "SEO", "Lead Generation"],
    techStack: ["HTML", "Tailwind CSS", "JavaScript", "Swiper"],
    keyFeatures: [
      {
        title: "Service Pages",
        points: ["Gives accounting, taxation, auditing, GST registration and LIC services a page each."],
      },
      {
        title: "Enquiry Form",
        points: ["Validates contact requests and sends them to the firm's backend."],
      },
      {
        title: "Careers Page",
        points: ["Lists open jobs and accepts applications with a resume upload."],
      },
      {
        title: "SEO Foundations",
        points: ["Includes structured data, a sitemap, canonical URLs and social sharing tags."],
      },
    ],
    keyIntegrations: [
      {
        title: "SmApp API",
        points: ["Handles job listings, applications, resume uploads and website enquiries."],
      },
    ],
    screenshots: [
      { src: "/work/sm-associates/home.jpg", label: "Home" },
      { src: "/work/sm-associates/services.jpg", label: "Services" },
      { src: "/work/sm-associates/about.jpg", label: "About" },
      { src: "/work/sm-associates/blog.jpg", label: "Blog" },
      { src: "/work/sm-associates/contact.jpg", label: "Contact" },
    ],
  },
  {
    image: "/work/1.png",
    category: "next js",
    name: "Digital Business",
    slug: "digital-business",
    description: "Your One-Stop Solution for Digital Transformation",
    link: "https://digital-buisness.vercel.app/",
    github: "https://github.com/harshmistry7/Digital-Buisness.git",
    status: "Live",
    longDescription: [
      "Digital Business is a modern full-stack web application built with Next.js, designed to help companies establish and strengthen their digital presence.",
      "The platform provides a comprehensive suite of tools for digital transformation, including analytics dashboards, content management, and customer engagement features.",
    ],
    keywords: ["Next.js", "Digital Transformation", "Business"],
    techStack: ["Next.js", "Tailwind CSS", "Vercel"],
    keyFeatures: [
      {
        title: "Modern UI",
        points: ["Clean and responsive interface built with Tailwind CSS."],
      },
      {
        title: "Performance Optimized",
        points: ["Server-side rendering and static generation for fast load times."],
      },
    ],
    keyIntegrations: [],
    screenshots: [],
  },
  {
    image: "/work/4.png",
    category: "next js",
    name: "Portfolio Website",
    slug: "portfolio-website",
    description: "Your Online Portfolio Showcase",
    link: "https://www.harshmistry.tech",
    github: "",
    status: "Live",
    longDescription: [
      "A personal portfolio website built with Next.js and Tailwind CSS to showcase projects, skills, and professional experience.",
    ],
    keywords: ["Portfolio", "Next.js", "Personal Brand"],
    techStack: ["Next.js", "Tailwind CSS", "Vercel"],
    keyFeatures: [
      {
        title: "Responsive Design",
        points: ["Fully responsive across all screen sizes."],
      },
      {
        title: "Dark Mode",
        points: ["Supports light and dark themes."],
      },
    ],
    keyIntegrations: [],
    screenshots: [],
  },
  {
    image: "/work/5.png",
    category: "HTML",
    name: "Zone",
    slug: "zone",
    description: "A Platform for Streamlining Drone Operations",
    link: "https://harshmistry7.github.io/Zone/",
    github: "https://github.com/harshmistry7/Zone.git",
    status: "Completed",
    longDescription: [
      "Zone is a web platform designed to simplify and streamline drone operations for businesses and hobbyists.",
      "The platform provides tools for flight planning, compliance checking, and operational management.",
    ],
    keywords: ["Drone", "Operations", "HTML", "CSS"],
    techStack: ["HTML", "CSS", "JavaScript"],
    keyFeatures: [
      {
        title: "Flight Planning",
        points: ["Interactive map-based flight path planning."],
      },
      {
        title: "Compliance Tools",
        points: ["Built-in checks for airspace regulations."],
      },
    ],
    keyIntegrations: [],
    screenshots: [],
  },
  {
    image: "/work/7.png",
    category: "next js",
    name: "Transformik",
    slug: "transformik",
    description: "AI-Powered Solutions for Business Transformation",
    link: "https://www.transformik.com/",
    github: "",
    status: "Live",
    longDescription: [
      "Transformik is an AI-powered platform that helps businesses automate workflows, gain insights from data, and accelerate digital transformation.",
    ],
    keywords: ["AI", "Business", "Automation", "Next.js"],
    techStack: ["Next.js", "AI/ML", "Tailwind CSS", "Vercel"],
    keyFeatures: [
      {
        title: "AI Automation",
        points: ["Automates repetitive business workflows using AI."],
      },
      {
        title: "Data Insights",
        points: ["Provides actionable insights from business data."],
      },
    ],
    keyIntegrations: [],
    screenshots: [],
  },
  {
    image: "/work/8.png",
    category: "react js",
    name: "Nexcent",
    slug: "nexcent",
    description: "Empowering Local Businesses with Smart Digital Growth",
    link: "",
    github: "",
    status: "Completed",
    longDescription: [
      "Nexcent is a React-based platform designed to help local businesses grow their digital footprint through smart tools and integrations.",
    ],
    keywords: ["React", "Local Business", "Digital Growth"],
    techStack: ["React", "CSS", "JavaScript"],
    keyFeatures: [
      {
        title: "Business Dashboard",
        points: ["Centralized dashboard for managing digital assets."],
      },
    ],
    keyIntegrations: [],
    screenshots: [],
  },
  {
    image: "/work/2.png",
    category: "react js",
    name: "The Branded Sapiens",
    slug: "the-branded-sapiens",
    description: "Empowering Social Media Strategies for TBS, a Leading Marketing Agency",
    link: "https://www.thebrandedsapiens.com/",
    github: "https://github.com/harshmistry7/TBS.git",
    status: "Live",
    longDescription: [
      "The Branded Sapiens is a marketing agency website built with React, showcasing the agency's services, portfolio, and social media strategy offerings.",
    ],
    keywords: ["React", "Marketing", "Social Media", "Agency"],
    techStack: ["React", "CSS", "JavaScript"],
    keyFeatures: [
      {
        title: "Service Showcase",
        points: ["Highlights the agency's key services and offerings."],
      },
      {
        title: "Portfolio Gallery",
        points: ["Displays past client work with rich visuals."],
      },
    ],
    keyIntegrations: [],
    screenshots: [],
  },
  {
    image: "/work/3.png",
    category: "HTML",
    name: "Cyber Security Club ADIT",
    slug: "cyber-security-club-adit",
    description: "Your One-Stop Shop for Cybersecurity Resources",
    link: "https://harshmistry7.github.io/cscadit/",
    github: "https://github.com/harshmistry7/cscadit.git",
    status: "Completed",
    longDescription: [
      "A static website for the Cyber Security Club at ADIT college, providing resources, event listings, and information about cybersecurity topics.",
    ],
    keywords: ["Cybersecurity", "HTML", "College Club"],
    techStack: ["HTML", "CSS", "JavaScript"],
    keyFeatures: [
      {
        title: "Resource Hub",
        points: ["Curated cybersecurity learning resources and tools."],
      },
      {
        title: "Event Listings",
        points: ["Displays upcoming club events and workshops."],
      },
    ],
    keyIntegrations: [],
    screenshots: [],
  },
  {
    image: "/work/6.png",
    category: "HTML",
    name: "Graphixcy",
    slug: "graphixcy",
    description: "Your Visual Identity Architect",
    link: "https://harshmistry7.github.io/resume/",
    github: "https://github.com/harshmistry7/resume.git",
    status: "Completed",
    longDescription: [
      "Graphixcy is a visual identity and branding showcase built with HTML and CSS, demonstrating design capabilities and creative direction.",
    ],
    keywords: ["Design", "Branding", "HTML", "CSS"],
    techStack: ["HTML", "CSS", "JavaScript"],
    keyFeatures: [
      {
        title: "Brand Showcase",
        points: ["Displays visual identity work including logos and typography."],
      },
    ],
    keyIntegrations: [],
    screenshots: [],
  },
];