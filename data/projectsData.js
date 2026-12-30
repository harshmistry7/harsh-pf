// src/data/projectsData.js
export const projectData = [
  {
    image: "/work/smapp/cover.png",
    category: "react js",
    name: "SmApp",
    slug: "smapp",
    description: "Practice management software for CA, tax and accounting firms",
    updated: "2026-12-30",
    seoTitle: "CA Practice Management Software & ERP: SmApp | Harsh Mistry",
    seoDescription:
      "SmApp is a custom practice ERP that tracks GST, advance tax, ITR and staff tasks for a tax firm in Surat. See how it works, or ask for one for your CA firm.",
    link: "",
    github: "",
    status: "Live",
    longDescription: [
      "SmApp is a custom practice management app (a small ERP) for CA, tax and accounting offices. I built it for Sandeep Mistry & Associates, a tax consultancy and accounting firm in Surat. It brings GST, Advance Tax, ITR, Accounts follow-ups and team tasks into one place, replacing scattered spreadsheets and phone calls.",
      "It is built around how an Indian tax practice works: GSTR-1/3B stages, advance tax quarters, monthly document follow-ups and task handovers with approvals. Staff open one dashboard to see what is late, and each person sees only the clients they work on.",
    ],
    sections: [
      {
        title: "The problem in a CA or tax office",
        text: [
          "Every client has several deadlines running at once: GSTR-1 and GSTR-3B each month, four advance tax instalments, an income tax return, and books that need bank statements and bills before anyone can start.",
          "When that lives in separate spreadsheets, nobody can answer simple questions quickly. Which returns are still not filed? Who has not sent their documents? Who is working on this client? SmApp answers them on the first screen.",
        ],
      },
      {
        title: "GST return tracking",
        text: [
          "Each client's GSTR-1 and GSTR-3B is marked as not started, in progress or filed for the month. The dashboard shows how many are filed and carries forward the ones missed in earlier months.",
        ],
      },
      {
        title: "Advance tax for every client on one sheet",
        text: [
          "All four instalments (15 June, 15 September, 15 December and 15 March) sit side by side for each client, coloured by paid, unpaid and overdue. Totals show how much is still due for the quarter.",
        ],
      },
      {
        title: "Document follow-ups and client files",
        text: [
          "Monthly follow-ups record which clients have been contacted and which documents have arrived. Files are saved by client, financial year, module and month, so a November purchase bill is always in the same place.",
        ],
      },
      {
        title: "Staff see only their own clients",
        text: [
          "Access is checked on the server for every request, by role, module, client and ownership. If a team member is given a task on another client, access opens for that task and closes when it is done.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I get software like this for my CA firm?",
        answer:
          "Yes. I build custom practice software as a freelance developer. It starts with how your office already works, so the modules, stages and access rules can be different from the ones shown here.",
      },
      {
        question: "Does SmApp file GST or income tax returns?",
        answer:
          "No. It tracks the work around filing: what is due, what is waiting on the client, who is doing it and what is finished. Filing still happens on the government portals.",
      },
      {
        question: "When does custom software make more sense than a ready-made product?",
        answer:
          "If a ready-made practice management product fits your office, it is usually quicker and cheaper. Custom software makes sense when your team keeps working around the product, needs its own access rules, or wants it connected to other systems such as your website.",
      },
      {
        question: "Does it work on a desktop?",
        answer: "Yes. SmApp is a web app, and it is also packaged as a desktop app with Electron.",
      },
    ],
    related: "sm-associates",
    keywords: ["CA Practice ERP", "GST", "Advance Tax", "ITR", "Task Management", "Access Control"],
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
      { src: "/work/smapp/dashboard.jpg", label: "Dashboard", alt: "SmApp dashboard showing unfiled GST returns, overdue advance tax and late tasks" },
      { src: "/work/smapp/advance-tax.jpg", label: "Advance Tax", alt: "Advance tax sheet with four quarterly instalments for each client" },
      { src: "/work/smapp/tasks.jpg", label: "Task Board", alt: "Task board for a CA office with To Do, In Progress, Review and Done columns" },
      { src: "/work/smapp/row-level-access.jpg", label: "Row-Level Access", alt: "Client record showing which staff can see GST, accounts and advance tax" },
      { src: "/work/smapp/files.jpg", label: "Client Files", alt: "Client documents organised by financial year, module and month" },
      { src: "/work/smapp/task-access.jpg", label: "Task-Based Access", alt: "Document upload task that gives a staff member temporary access" },
    ],
  },
  {
    image: "/work/sm-associates/home-scroll.png",
    category: "HTML",
    name: "SM Associates Website",
    slug: "sm-associates",
    description: "Business website for a tax consultancy and accounting firm in Surat",
    updated: "2026-12-30",
    seoTitle: "Tax & Accounting Firm Website Design: SM Associates | Harsh Mistry",
    seoDescription:
      "How I built the website for Sandeep Mistry & Associates, a tax firm in Surat: service pages, GST guides, careers, and enquiries sent straight to their app.",
    related: "smapp",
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
      { src: "/work/sm-associates/home.jpg", label: "Home", alt: "Home page of the Sandeep Mistry & Associates tax consultancy website" },
      { src: "/work/sm-associates/services.jpg", label: "Services", alt: "Services page listing accounting, taxation, auditing and GST registration" },
      { src: "/work/sm-associates/about.jpg", label: "About", alt: "About page of the Surat tax consultancy website" },
      { src: "/work/sm-associates/blog.jpg", label: "Blog", alt: "Tax saving and GST compliance guides on the website" },
      { src: "/work/sm-associates/contact.jpg", label: "Contact", alt: "Contact page with the enquiry form" },
    ],
  },
  {
    image: "/work/1.png",
    category: "next js",
    name: "Digital Business",
    slug: "digital-business",
    seoTitle: "Digital Business: Next.js Business Website | Harsh Mistry",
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
    seoTitle: "Portfolio Website Built with Next.js | Harsh Mistry",
    description: "Your Online Portfolio Showcase",
    link: "https://harsh-mistry.vercel.app",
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
    seoTitle: "Zone: Drone Operations Website | Harsh Mistry",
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
    description: "A directory for discovering AI tools",
    updated: "2026-12-30",
    seoTitle: "Transformik: AI Tools Directory Built with Next.js | Harsh Mistry",
    seoDescription:
      "Transformik is a Next.js directory where people browse AI tools, chatbots, writing assistants and coding tools by category, with reviews and a blog.",
    link: "https://www.transformik.com/",
    github: "",
    status: "Live",
    longDescription: [
      "Transformik is an AI tools directory. Visitors browse chatbots, writing assistants, coding tools and other AI products by category, read about each one, and follow new releases on the blog.",
    ],
    keywords: ["AI Tools", "Directory", "Next.js"],
    techStack: ["Next.js", "AI/ML", "Tailwind CSS", "Vercel"],
    keyFeatures: [
      {
        title: "Browse by Category",
        points: ["Groups AI tools into categories, with the latest additions listed first."],
      },
      {
        title: "AI Blog",
        points: ["Publishes articles about AI tools alongside the directory."],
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
    seoTitle: "Nexcent: React Website for Local Businesses | Harsh Mistry",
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
    seoTitle: "The Branded Sapiens: React Marketing Agency Website | Harsh Mistry",
    description: "Empowering Social Media Strategies for TBS, a Leading Marketing Agency",
    link: "",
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
    seoTitle: "Cyber Security Club ADIT: College Club Website | Harsh Mistry",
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
    seoTitle: "Graphixcy: Branding & Design Portfolio Website | Harsh Mistry",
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