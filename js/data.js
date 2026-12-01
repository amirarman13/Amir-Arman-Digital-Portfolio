/**
 * Portfolio Data Store
 * Edit personal details, academics, skills, and projects here.
 */
window.PORTFOLIO_DATA = {
  profile: {
    fullName: "Muhammad Amir Arman Bin Effendi",
    shortName: "Amir Arman",
    initials: "AA",
    avatar: "assets/profile.jpg",
    headline: "Bachelor of Computer Science (Software Development) with Honours · UTeM",
    subheadline: "Building Android mobile apps and full-stack Laravel web applications.",
    email: "armxnlee19@gmail.com",
    phone: "0179599142",
    location: "Melaka, Malaysia",
    university: "Universiti Teknikal Malaysia Melaka (UTeM)",
    faculty: "Fakulti Teknologi Maklumat dan Komunikasi (FTMK)",
    internshipStatus: "Available for Internship",
    github: "https://github.com/amirarman",
    linkedin: "https://linkedin.com/in/amirarman",
    bio: "I am pursuing a Bachelor of Computer Science (Software Development) with Honours at UTeM, focused on practical software development across Android mobile apps and full-stack Laravel web systems. I enjoy turning real problems into clean, reliable, and user-friendly applications."
  },

  academics: [
    {
      period: "2024 – 2028",
      institution: "Universiti Teknikal Malaysia Melaka (UTeM)",
      program: "Bachelor of Computer Science (Software Development) with Honours",
      status: "Current",
      gpa: "CGPA: 3.33 / 4.00",
      highlights: [
        "Workshop 1: LooksMax Gym Management System — C++ and MySQL system for member, subscription, and payment tracking",
        "Workshop 2: AI-Powered Resource Sharing for Small and Medium Enterprise (SME) — Full-stack web application built with Laravel and MySQL",
        "Mobile Application Development — Native Android development in Kotlin and Java",
        "Intelligent Systems — AI matching and intelligent tutoring system project",
        "Software Engineering & Database Systems — System design, normalization, and team Git workflows"
      ],
      courses: ["Mobile App Development", "Workshop 1: LooksMax Gym Management System", "Workshop 2: AI-Powered Resource Sharing for SME", "Database Systems", "Software Engineering", "Intelligent Systems"]
    },
    {
      period: "2023 – 2024",
      institution: "Kolej Matrikulasi Selangor",
      program: "Matriculation Programme",
      status: "Completed",
      gpa: "Pre-University",
      highlights: [
        "Learned Java programming fundamentals and problem-solving concepts",
        "Built basic IT knowledge across computer systems and core computing principles"
      ],
      courses: ["Java Programming", "Basic IT Knowledge"]
    },
    {
      period: "2018 – 2022",
      institution: "SMK Puncak Alam",
      program: "Sijil Pelajaran Malaysia (SPM)",
      status: "Completed",
      gpa: "Computer Science Elective",
      highlights: [
        "Took Computer Science as an elective subject",
        "Learned web programming fundamentals using HTML, CSS, and JavaScript"
      ],
      courses: ["Computer Science", "HTML", "CSS", "JavaScript"]
    }
  ],

  qualities: [
    {
      name: "Problem Solving",
      summary: "Breaks down bugs and feature requirements into clear, manageable steps."
    },
    {
      name: "Clean UI Attention",
      summary: "Cares about readable layouts, clear navigation, and responsive mobile and desktop views."
    },
    {
      name: "Team Collaboration",
      summary: "Experienced working in UTeM group projects using shared codebases and clear task ownership."
    },
    {
      name: "Fast Learner",
      summary: "Quickly picks up new tools and frameworks across Android Studio, Laravel Herd, and VS Code."
    },
    {
      name: "Ownership & Reliability",
      summary: "Follows through from initial planning to working, tested code before deadlines."
    },
    {
      name: "Clear Communication",
      summary: "Documents work clearly and communicates progress openly with teammates and supervisors."
    }
  ],

  projects: [
    {
      id: "notekeeper",
      title: "NoteKeeper",
      category: "mobile",
      categoryLabel: "UTeM · Android",
      year: "2026",
      role: "Android Developer",
      stack: ["Android Studio", "Kotlin / Java", "Material Design", "Local Storage"],
      summary: "A lightweight Android note-taking app for organizing lecture notes with quick search and category tags.",
      details: "Designed for students taking quick notes across multiple subjects, featuring a clean Material UI, fast search filtering, and persistent local storage.",
      outcomes: [
        "Fast 2-tap note creation flow",
        "Category filtering and keyword search",
        "Clean, distraction-free reading layout"
      ]
    },
    {
      id: "quicktasks",
      title: "QuickTasks",
      category: "mobile",
      categoryLabel: "UTeM · Android",
      year: "2026",
      role: "Android Developer",
      stack: ["Android Studio", "RecyclerView", "Java / Kotlin", "State Persistence"],
      summary: "An Android task and deadline tracker built to keep daily assignments and lab submissions organized.",
      details: "Built around simple task prioritization so users can quickly see what is due today, mark tasks complete, and clear finished items.",
      outcomes: [
        "Clear priority grouping for daily tasks",
        "Simple toggle completion and confirmation prompts",
        "Responsive layout across Android screen sizes"
      ]
    },
    {
      id: "bengkel2-workshop",
      title: "Workshop 2: AI-Powered Resource Sharing for Small and Medium Enterprise (SME)",
      category: "web",
      categoryLabel: "UTeM · Full-Stack Web",
      year: "2026",
      role: "Full-Stack Developer",
      stack: ["Laravel / PHP", "Laravel Herd", "MySQL", "Blade / CSS"],
      summary: "A web-based, AI-powered resource-sharing platform designed to utilising digital tools to drive green technology adoption, energy efficiency, and operational cost reduction.",
      details: "A UTeM Workshop 2 team project that helps small and medium enterprises share resources through a web platform with AI support. The system focuses on green technology adoption, energy efficiency, and lower operational costs, and is built with Laravel and MySQL.",
      outcomes: [
        "Resource-sharing platform aimed at small and medium enterprises",
        "AI-powered features supporting green technology adoption and energy efficiency",
        "Built as a four-member team using Laravel, MySQL, and Git collaboration"
      ]
    },
    {
      id: "its-ai-match",
      title: "Project ITS & AI Match",
      category: "web",
      categoryLabel: "UTeM · Intelligent Systems",
      year: "2026",
      role: "Developer & Designer",
      stack: ["Intelligent Systems", "Matching Logic", "Web UI", "Data Display"],
      summary: "An Intelligent Tutoring and AI matching prototype that surfaces clear match scores and learning recommendations.",
      details: "Focused on presenting recommendation results transparently so users can understand how matches are scored and take action quickly.",
      outcomes: [
        "Clear match breakdown cards",
        "Structured user flow from input to recommendation",
        "Documented system architecture"
      ]
    },
    {
      id: "looksmax-gym",
      title: "Workshop 1: LooksMax Gym Management System",
      category: "desktop",
      categoryLabel: "UTeM · Desktop & Database",
      year: "2025",
      role: "Developer",
      stack: ["C++17", "MySQL", "MySQL Connector/C++", "CMake"],
      summary: "A console-based gym management system that tracks member information, subscription plans, subscription start and end dates, and payments.",
      details: "Built for UTeM Workshop 1 to replace manual gym record keeping. It stores member and admin accounts in a MySQL database, records each subscription with its dates, payment status, and amount paid, and generates reports on income and expiring or expired memberships.",
      outcomes: [
        "Admin login with member, category, and subscription management",
        "Subscription tracking with start date, end date, plan, and payment status",
        "Reports for total income and expiring or expired members",
        "Automatic database migration and initial data seeding"
      ]
    },
    {
      id: "prev-capstone",
      title: "Student Timetable & Resource Portal",
      category: "previous",
      categoryLabel: "Previous Institution",
      year: "2024",
      role: "Student Lead",
      stack: ["HTML5", "CSS3", "JavaScript", "SQL"],
      summary: "A centralized student portal concept combining lecture schedules, announcements, and study links in one place.",
      details: "Created during pre-university studies to help classmates find schedules and course links without digging through chat history.",
      outcomes: [
        "Responsive layout for desktop and mobile",
        "Quick timetable and announcement lookup",
        "Clean semantic HTML and CSS structure"
      ]
    }
  ],

  skillsPage: {
    languages: [
      {
        id: "malay", name: "Malay", level: "Native speaker",
        points: ["Native language", "Comfortable speaking with people in everyday and formal settings"]
      },
      {
        id: "english", name: "English", level: "MUET Band 3.5",
        points: ["Good speaking skills and easy to interact with", "A grade in every English subject at UTeM"]
      },
      {
        id: "german", name: "German", level: "Grade A",
        points: ["Taken as an elective subject at UTeM", "Achieved an A"]
      }
    ],
    software: [
      {
        id: "microsoft-office", name: "Microsoft Office",
        note: "Confident with the full Office suite.",
        includes: ["Word", "Excel", "PowerPoint", "Outlook"]
      },
      {
        id: "google", name: "Google Products",
        note: "Everyday use of Google's apps for documents, mail, and collaboration.",
        includes: ["Docs", "Sheets", "Slides", "Drive", "Gmail"]
      },
      {
        id: "apple", name: "Apple Products",
        note: "Comfortable working across Apple devices and software.",
        includes: ["macOS", "iOS"]
      }
    ],
    programming: [
      { id: "cpp", name: "C++", note: "Used for the LooksMax Gym Management System." },
      { id: "java", name: "Java", note: "Used for Android apps and coursework." },
      { id: "python", name: "Python", note: "Used for scripting and lab work." }
    ],
    programmingAlso: ["Kotlin", "PHP", "Laravel", "HTML5 & CSS3", "JavaScript", "MySQL", "SQLite / Local Storage"],
    toolsAlso: ["Laravel Herd", "Git & GitHub", "Docker", "Material Design", "UI Prototyping"],
    tools: [
      { id: "vscode", name: "Visual Studio Code", note: "Code editor for day-to-day development." },
      { id: "android-studio", name: "Android Studio", note: "Used to build native Android apps." },
      { id: "xcode", name: "Xcode", note: "Apple's development environment." }
    ]
  },

  pages: [
    { title: "Home", url: "index.html" },
    { title: "About", url: "about.html" },
    { title: "Academics", url: "academics.html" },
    { title: "Skills", url: "skills.html" },
    { title: "Projects", url: "projects.html" },
    { title: "Contact", url: "contact.html" }
  ]
};
