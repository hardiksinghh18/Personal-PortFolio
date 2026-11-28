import uncold from '../images/projectThumbnail/uncold.webp'
import synckro from '../images/projectThumbnail/synckro.webp'
import bloggify from '../images/projectThumbnail/bloggify.webp'
import nodePulse from '../images/projectThumbnail/nodePulse.webp'
import coincurt from '../images/projectThumbnail/coincurt.webp'
import huly from '../images/projectThumbnail/hulyIoClone.webp'
import hstore from '../images/projectThumbnail/hstore.webp'
import portfolio from '../images/projectThumbnail/portfolio.webp'
import netflix from '../images/projectThumbnail/netflix.webp'
// import findCa from '../images/projectThumbnail/findCa.png'
import textUtils from '../images/projectThumbnail/textUtils.webp'
import todoApp from '../images/projectThumbnail/todoApp.webp'
import calculator from '../images/projectThumbnail/calculator.webp'
import weather from '../images/projectThumbnail/weather.webp'
import batchSystem from '../images/projectThumbnail/batchSystem.webp'
import usabilityHub from '../images/projectThumbnail/usabilityHub.webp'
import zwigato from '../images/projectThumbnail/zwigato.webp'

export const allProjects = [
    {
        id: 18,
        slug: "uncold",
        title: "UnCold",
        img: uncold,
        desc: "UnCold is an AI-powered cold outreach platform that parses job descriptions and resumes to craft tailored cold emails, LinkedIn DMs, and Wellfound notes—dispatched directly from your personal Gmail with real-time open and reply tracking.",
        tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Node.js", "Express", "Supabase", "Gemini AI", "Gmail OAuth 2.0"],
        link: "https://uncold.vercel.app/",
        github: "https://github.com/hardiksinghh18/uncold-frontend",
        caseStudy: {
            category: "AI Outreach & Career Tech",
            status: "Live",
            tagline: "An AI-powered cold outreach platform that parses job descriptions and resumes to craft tailored cold emails, LinkedIn DMs, and Wellfound notes—dispatched directly from your personal Gmail with real-time open and reply tracking.",
            liveLabel: "Try It",
            techStack: [
                "Next.js 16 (App Router)",
                "React 19",
                "TypeScript",
                "Tailwind CSS",
                "Redux Toolkit (RTK Query)",
                "Node.js",
                "Express",
                "Supabase (PostgreSQL & Auth)",
                "Google Gemini API",
                "Gmail OAuth 2.0",
                "Lucide Icons",
                "Vercel"
            ],
            highlights: [
                "Real-time SSE token-streaming outreach generator supporting Cold Emails, LinkedIn/Twitter DMs, and Wellfound Short Notes with customizable tone presets",
                "In-memory PDF resume parser (with native multimodal Gemini PDF fallback) and full multi-bullet work experience management",
                "Deterministic JD intelligence extractor and experience-bullet ranker capturing location, compensation, remote policy, and matched skills to surface the strongest proof points per role",
                "Direct Gmail OAuth 2.0 sending with embedded 1x1 open-tracking pixels and automated Gmail thread reply synchronization",
                "Workspace Dashboard and searchable Outreach History with company/recruiter grouping, backed by RTK Query caching and tag-based invalidation"
            ],
            contributions: [
                {
                    title: "Architected the full-stack platform",
                    detail: "Pairing a Next.js App Router frontend with a serverless Express API on Vercel and an isolated PostgreSQL schema (uncold) on Supabase."
                },
                {
                    title: "Engineered the AI & JD-matching pipeline",
                    detail: "Combining deterministic regex/skill extraction, JD-ranked experience bullet selection, and real-time SSE streaming with multi-model failover."
                },
                {
                    title: "Implemented end-to-end security & Gmail integration",
                    detail: "Featuring AES-256-GCM OAuth token encryption, HMAC-signed OAuth state, SSRF protection for company lookups, and rate-limited endpoints."
                }
            ],
            challenges: [
                {
                    title: "Serverless PDF parsing",
                    detail: "Overcoming pdfjs-dist worker/DOMMatrix limitations in Vercel's Node.js serverless environment by building a seamless multimodal Gemini PDF fallback."
                },
                {
                    title: "Preventing AI hallucinations & stale state",
                    detail: "Sanitizing bracketed link placeholders in streamed chunks, keeping only verified candidate URLs, and resetting extracted JD metadata cleanly across generations."
                },
                {
                    title: "Fast tab navigation & API efficiency",
                    detail: "Eliminating duplicate server-side auth roundtrips, adding route loading skeletons, and centralizing client data fetching with RTK Query caching."
                }
            ],
            statusDelivery: [
                {
                    label: "Status",
                    value: "Active Production Platform",
                    subtext: "uncold.vercel.app & uncold-backend.vercel.app"
                },
                {
                    label: "Architecture",
                    value: "Decoupled Full-Stack",
                    subtext: "Next.js Frontend + Serverless Express Backend + Supabase PostgreSQL"
                },
                {
                    label: "Observed Performance",
                    value: "Sub-second Tab Transitions",
                    subtext: "RTK Query caching & ~10ms initial metadata TTFB via SSE streaming"
                }
            ],
            roadmap: [
                "Add one-click in-thread AI follow-up generation for opened emails with no reply.",
                "Build a Kanban-style application pipeline (Sent → Replied → Interview → Offer) in Outreach History.",
                "Ship a Chrome Side Panel extension to auto-read job descriptions directly from LinkedIn, Wellfound, and Greenhouse tabs."
            ]
        }
    },
    {
        id: 1,
        slug: "synckro",
        title: "SyncKro",
        img: synckro,
        desc: "An AI-powered mentorship and peer-learning platform that pairs mentors and mentees using vector-embedding hybrid matching, structured learning roadmaps with live check-ins, and real-time 1:1 messaging.",
        tech: ["React 19", "TypeScript", "Tailwind CSS", "MUI", "Redux Toolkit", "Node.js", "Express", "PostgreSQL (pgvector)", "Socket.IO", "Gemini AI"],
        link: "https://synckro.vercel.app/",
        github: "https://github.com/hardiksinghh18/mentorship-frontend",
        caseStudy: {
            category: "AI Mentorship & EdTech",
            status: "Live (Beta)",
            tagline: "An AI-powered mentorship and peer-learning platform that pairs mentors and mentees using vector-embedding hybrid matching, structured learning roadmaps with live check-ins, and real-time 1:1 messaging.",
            liveLabel: "Try It",
            techStack: [
                "React 19",
                "TypeScript",
                "Tailwind CSS",
                "Material UI (MUI)",
                "Redux Toolkit (RTK Query)",
                "React Router v7",
                "Node.js",
                "Express",
                "PostgreSQL (pgvector)",
                "Sequelize",
                "Socket.IO",
                "Google Gemini Embeddings",
                "Google OAuth 2.0",
                "JWT",
                "Vercel"
            ],
            highlights: [
                "Hybrid AI Matching Engine combining 3072-dimensional Google Gemini profile embeddings (gemini-embedding-001 via PostgreSQL pgvector cosine distance), skill overlap (Jaccard/coverage scoring), and experience-gap heuristics across both Mentorship (vertical) and Peer (horizontal) modes",
                "Interactive Learning Roadmaps where mentors publish multi-module syllabi with targeted skills, curated resources, scheduled live session links, cohort capacity limits, enrollment approvals, and per-module completion tracking",
                "Real-Time 1:1 Messaging powered by WebSocket-based Socket.IO for instant delivery alongside PostgreSQL persistence for conversation history",
                "Discovery & Workspace Dashboard featuring multi-criteria filtering (role, skills, minimum experience, connection status), compatibility score badges with dynamic match insights, and active learning/teaching progress cards",
                "Dual Authentication & Session Security supporting email/password (bcryptjs) and Google OAuth 2.0 (google-auth-library) with HTTP-only JWT access/refresh cookie sessions"
            ],
            contributions: [
                {
                    title: "Architected the full-stack platform",
                    detail: "Built a React + TypeScript + Redux Toolkit frontend paired with a decoupled Express + Sequelize + PostgreSQL (pgvector) backend deployed on Vercel."
                },
                {
                    title: "Engineered the semantic & heuristic matching pipeline",
                    detail: "Pre-computed 3072-dim Gemini profile embeddings on profile updates and fused pgvector similarity with skill and experience scoring in fetchMatches."
                },
                {
                    title: "Built the Roadmaps & real-time collaboration suite",
                    detail: "Implemented transactional course/module creation, cohort enrollment workflows, milestone progress tracking, and Socket.IO WebSocket chat."
                }
            ],
            challenges: [
                {
                    title: "Low-latency AI matching without runtime bottlenecks",
                    detail: "Moved Gemini embedding generation to profile setup/update (profileController) and queried pre-computed vector(3072) columns directly in PostgreSQL (<=> operator, top-100 candidate pre-filter), backed by a 10-minute in-memory TTL cache (matchesCache / usersCache) with automatic invalidation on connection changes."
                },
                {
                    title: "Serverless PostgreSQL connectivity",
                    detail: "Configured Sequelize connection pooling (max: 2) with SSL and forced IPv4 DNS resolution (family: 4) in config/db.js to avoid IPv6 and connection-limit issues in serverless environments."
                },
                {
                    title: "Client-side responsiveness & state synchronization",
                    detail: "Centralized data fetching in RTK Query (apiSlice) with tag-based cache invalidation (User, Matches, Profile, Requests, Courses, Enrollments) and optimistic UI updates across Discover, Dashboard, and Roadmap views."
                }
            ],
            statusDelivery: [
                {
                    label: "Status",
                    value: "Live Beta",
                    subtext: "mentorship-matching-mu.vercel.app"
                },
                {
                    label: "Architecture",
                    value: "Decoupled Full-Stack + WebSockets",
                    subtext: "React SPA Frontend + Express/Socket.IO Backend + PostgreSQL (pgvector)"
                },
                {
                    label: "Observed Performance",
                    value: "10-Min Dual TTL Caching",
                    subtext: "RTK Query + server-side TTL caching with single-query pgvector top-100 retrieval"
                }
            ],
            roadmap: [
                "Add automated AI-assisted roadmap/syllabus generation from a mentor's target skills and bio.",
                "Expand real-time collaboration with unread message counts, typing indicators, and in-app session reminders for scheduled module check-ins.",
                "Add mentor analytics and cohort completion certificates for finished roadmaps."
            ]
        }
    },
    {
        id: 2,
        slug: "bloggify",
        title: "Bloggify",
        img: bloggify,
        desc: "A full-stack MERN blogging and social publishing platform featuring a rich-text editor, time-decay trending discovery, threaded comments, Google OAuth, and a role-based admin moderation dashboard with automated user notifications.",
        tech: ['React 18', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'MUI v7', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Google OAuth 2.0', 'Cloudinary'],
        link: "https://thebloggify.vercel.app/",
        github: "https://github.com/hardiksinghh18/bloggify-mern-blog",
        caseStudy: {
            category: "Full-Stack Publishing & Social Blogging",
            status: "Live",
            tagline: "A full-stack MERN blogging and social publishing platform featuring a rich-text editor, time-decay trending discovery, threaded comments, Google OAuth, and a role-based admin moderation dashboard with automated user notifications.",
            liveLabel: "Try It",
            techStack: [
                "React 18",
                "TypeScript",
                "Redux Toolkit (RTK Query)",
                "Tailwind CSS",
                "Material UI (MUI v7)",
                "React Router v6",
                "React Quill",
                "Zod",
                "Node.js",
                "Express",
                "MongoDB & Mongoose",
                "JWT (HttpOnly Cookies)",
                "Google OAuth 2.0",
                "Cloudinary",
                "Multer",
                "Vercel"
            ],
            highlights: [
                "Rich-text blog creation and editing powered by React Quill, with cover image uploads to Cloudinary and strict Zod schema validation (title/summary bounds, 200-word minimum content check, and 2MB JPEG/PNG/WEBP image checks)",
                "Time-decay trending feed built with a MongoDB Aggregation Pipeline, weighting views, likes, and top-level comments against post age ((views*1 + likes*3 + comments*2) / sqrt(ageDays + 1))",
                "Dual authentication supporting email/password (bcryptjs + accessToken/refreshToken JWT cookies with automatic renewal) and one-tap Google OAuth 2.0 (@react-oauth/google + google-auth-library)",
                "Social interaction suite including nested comment threads with author-like badges, post likes/dislikes, saved bookmarks, follower/following graphs, and an in-app notification center",
                "Role-based Admin Moderation Dashboard (AdminDashboard.tsx) with platform stats, user role promotion/demotion, cascading user deletion, and blog/comment removal with structured moderation reasons",
                "Built-in article Text-to-Speech (AudioPlayer), route loading skeletons (BlogLoadingSkeleton), and centralized RTK Query caching with granular tag-based invalidation"
            ],
            contributions: [
                {
                    title: "Architected the full-stack MERN platform",
                    detail: "Paired a React + TypeScript + RTK Query frontend (client/) with an Express REST API (backend/) and MongoDB schemas (Register, Blog, Comment, Notification) configured for @vercel/node."
                },
                {
                    title: "Engineered the discovery, engagement & moderation backend",
                    detail: "Implemented MongoDB aggregation for trending posts, collision-free slug and username generation via Mongoose pre('validate') hooks, nested comments, and event-driven notifications."
                },
                {
                    title: "Implemented authentication, validation & media pipelines",
                    detail: "Combined httpOnly JWT access/refresh token rotation (verifyuser), Google ID token verification, verifyadmin RBAC middleware, Zod client validation, and Multer-to-Cloudinary image uploads."
                }
            ],
            challenges: [
                {
                    title: "Seamless cross-origin session persistence",
                    detail: "Managed httpOnly, secure, sameSite: 'None' access and refresh cookies with transparent server-side accessToken renewal inside verifyuser middleware when an access token expires."
                },
                {
                    title: "Collision-free slugs & usernames",
                    detail: "Generated unique URL slugs for blog posts and unique @username handles across both email signups and Google OAuth registrations using iterative Mongoose pre('validate') checks."
                },
                {
                    title: "Serverless-compatible media uploads",
                    detail: "Staged multipart/form-data uploads in /tmp/uploads/ via Multer, restoring file extensions for Cloudinary auto resource ingestion and cleaning up temporary files on failure."
                }
            ],
            statusDelivery: [
                {
                    label: "Status",
                    value: "Live Production App",
                    subtext: "thebloggify.vercel.app (Vercel @vercel/node)"
                },
                {
                    label: "Architecture",
                    value: "Decoupled MERN + RTK Query",
                    subtext: "React + TypeScript Frontend + Express/MongoDB REST API + Cloudinary"
                },
                {
                    label: "Key Modules",
                    value: "Core Publishing & Admin",
                    subtext: "backend/index.js, blogsApiSlice.ts, AdminDashboard.tsx, formValidation.js"
                }
            ],
            roadmap: [
                "Add server-side full-text search and category/tag filtering to /blogs.",
                "Upgrade in-app notifications from query refetches to real-time delivery via WebSockets or Server-Sent Events (SSE).",
                "Complete the TypeScript migration across the remaining .js pages and components in client/src/."
            ]
        }
    },
    {
        id: 3,
        slug: "nodejs-visualizer",
        title: "Node.js Visualizer (NodePulse)",
        img: nodePulse,
        desc: "An interactive, 100% client-side execution visualizer that parses JavaScript and HTML/CSS in the browser to animate the Node.js Event Loop, libuv thread pool, V8 memory/closures, and the browser pixel-rendering pipeline step by step.",
        tech: ['React 19', 'Vite 7', 'Tailwind CSS v4', 'Monaco Editor', 'Acorn (AST)', 'Lucide React'],
        link: "https://nodejs-visualiser.vercel.app/",
        github: "https://github.com/hardiksinghh18/node.js-visualiser",
        caseStudy: {
            category: "Developer Tools & Runtime Education",
            status: "Live",
            tagline: "An interactive, 100% client-side execution visualizer that parses JavaScript and HTML/CSS in the browser to animate the Node.js Event Loop, libuv thread pool, V8 memory/closures, and the browser pixel-rendering pipeline step by step.",
            liveLabel: "Try It",
            techStack: [
                "React 19",
                "Vite 7",
                "Tailwind CSS v4",
                "Monaco Editor",
                "Acorn (AST Parser)",
                "acorn-walk",
                "react-resizable-panels",
                "Lucide React",
                "JavaScript (ES2022)"
            ],
            highlights: [
                "Four interactive visualization modes (Analysis, Concurrent, JS Execution, and Browser Render) synced to URL query parameters (?tab=...) with tailored sample presets",
                "Custom Acorn AST simulation engine (parser.js, simulator.js) modeling synchronous execution, process.nextTick, Promises, timers, setImmediate, and 4-thread libuv I/O offloading (fs, http, fetch, axios)",
                "Lexical Environment & Closure Interpreter (interpreter.js) tracking var hoisting, let/const Temporal Dead Zone (<uninitialized (TDZ)>), and nested closure chains inside ExecutionContexts",
                "Simulated multi-request concurrency (generateMultiRequestTimeline, 1–10 concurrent requests) demonstrating how Node.js handles parallel I/O on a single Call Stack",
                "Browser Critical Rendering Path mode (browserSimulator.js) animating HTML/CSSOM parsing, Style/Layout/Paint/Composite stages (RenderPipeline), live DomViewer/CssomViewer, and RenderPreview",
                "IDE-grade resizable workspace combining Monaco Editor active-line highlighting, frame-by-frame playback controls (Play/Pause, step forward/back, speed, reset), chronological StepLog, and focus/maximize modal views for any panel"
            ],
            contributions: [
                {
                    title: "Built the client-side AST parsing & timeline engines",
                    detail: "Separated static/recursive code analysis (parseCode, generateTimeline, Interpreter, generateBrowserTimeline) from UI rendering so every execution step produces an immutable state snapshot without a backend."
                },
                {
                    title: "Engineered the 5-phase Event Loop & 4-thread libuv simulator",
                    detail: "Ordered Microtasks, Timers, I/O Poll, Check (setImmediate), and Close phases with microtask draining between phases and thread-pool slot tracking (Thread 0–Thread 3)."
                },
                {
                    title: "Designed the multi-mode React 19 dashboard",
                    detail: "Integrated @monaco-editor/react line decorations, react-resizable-panels split layouts, theme toggling, and URL-persisted mode switching in App.jsx and useVisualizerState.js."
                }
            ],
            challenges: [
                {
                    title: "Deterministic step-by-step playback",
                    detail: "Pre-computed full chronological snapshot arrays (callStack, microtaskQueue, macrotaskQueue, webApis, libuvOps, executionContexts, consoleOutputs) so users can scrub, step backward, or change playback speed instantaneously without re-executing code."
                },
                {
                    title: "Separating top-level vs. deferred callbacks",
                    detail: "Filtered AST CallExpression nodes with isInsideAsyncCallback in parser.js so callbacks inside setTimeout, fs.*, process.nextTick, or .then() are deferred to their proper Event Loop phase rather than executed eagerly."
                },
                {
                    title: "Accurate scope & TDZ modeling",
                    detail: "Implemented an Environment chain in interpreter.js that distinguishes var (undefined), let/const (<uninitialized> TDZ errors), const reassignment checks, and parent lexical references for closures."
                }
            ],
            statusDelivery: [
                {
                    label: "Status",
                    value: "Live Client-Side SPA",
                    subtext: "nodejs-visualiser.vercel.app (AGPL-3.0)"
                },
                {
                    label: "Architecture",
                    value: "Pure Browser SPA",
                    subtext: "Vite + React 19 + Acorn AST Engine with Zero Backend Dependencies"
                },
                {
                    label: "Key Modules",
                    value: "AST & Timeline Engines",
                    subtext: "parser.js, simulator.js, interpreter.js, browserSimulator.js, App.jsx"
                }
            ],
            roadmap: [
                "Expand Interpreter and parseCode support for async/await syntax desugaring and try/catch error-propagation frames on the Call Stack.",
                "Replace the regex-based HTML/CSS mock parser in browserSimulator.js with a full AST-driven HTML/CSS parser for nested layouts and specificity visualization.",
                "Add automated unit tests for parser.js, simulator.js, and interpreter.js timeline outputs."
            ]
        }
    },
    {
        id: 3,
        title: "Coincurt",
        img: coincurt,
        desc: "Coincurt is a cryptocurrency dashboard providing real-time data on coins, exchanges, and announcements. It features an admin panel for managing updates, user profiles, and notifications, ensuring a seamless and secure user experience.",
        tech: ["Reactjs", "Nodejs", "Expressjs", "Appwrite", "Tailwind CSS"],
        link: "https://coincurt-v1.vercel.app/",
        github: "https://github.com/iamrajsingh/coincurt-v1"
    },
    {
        id: 4,
        title: "Huly.io Clone",
        img: huly,
        desc: "A high-fidelity frontend clone of Huly.io, demonstrating advanced frontend capabilities including complex layouts, smooth animations with Framer Motion and GSAP, and a modern tech stack with Next.js 14 and TypeScript.",
        tech: ["Next.js 14", "TypeScript", "GSAP", "Framer Motion", "Tailwind CSS", "Radix UI"],
        link: "https://huly-io-clone.vercel.app/",
        github: "https://github.com/hardiksinghh18/huly.io-clone"
    },
    {
        id: 5,
        title: "E-Commerce - hstore",
        img: hstore,
        desc: "This is an E-Commerce Website which is based on Reactjs.It has multiple functionalities like User authentication,User Login,Add to Cart,Filtering products,Browsing Each Product etc.",
        tech: ['HTML', 'CSS', 'Reactjs', 'React Context API', 'Firebase'],
        link: "https://ecommerce-hstore.web.app",
        github: "https://github.com/hardiksinghh18/E-commerce-hstore"
    },
    {
        id: 6,
        title: "Portfolio",
        img: portfolio,
        desc: "This is my Portfolio website which is completely based on Reactjs. It displays all the required information about me which includes my skills,projects,services etc.",
        tech: ['HTML', 'CSS', 'Reactjs'],
        link: "https://hardiksingh.vercel.app/",
        github: "https://github.com/hardiksinghh18/Personal-PortFolio"
    },
    {
        id: 7,
        title: "Netflix Clone",
        img: netflix,
        desc: "This is a Netflix frontend Clone which is made with Reactjs. It displays trending movies , movies by category.Users can also see the details of the movies and watch their trailers which is fetched from youtube api. Will add more functionalities to this.",
        tech: ['HTML', 'CSS', 'Reactjs', 'Firebase'],
        link: "https://netflix-clone-f3502.web.app",
        github: "https://github.com/hardiksinghh18/netflix-clone-react"
    },
    {
        id: 8,
        title: "NewsPedia",
        img: null,
        desc: "This is a website based on Reactjs which is used to display latest news across the globe . Users can browse through multiple news categories via the navbar and they can go through a particular news in detail by clicking the read more button .",
        tech: ['HTML', 'CSS', 'Reactjs'],
        link: "",
        github: "https://github.com/hardiksinghh18/newsApp"
    },
    // {
    //     id: 9,
    //     title: "Find Ur CA",
    //     img: findCa,
    //     desc: "This is a sample project in which a user can search any specific name and the website fetches details of that specific CA.",
    //     tech: ['HTML', 'CSS', 'Reactjs', 'Tailwind'],
    //     link: "https://findyourca-b1f0b.web.app/",
    //     github: "https://github.com/hardiksinghh18/ca-finder"
    // },
    {
        id: 10,
        title: "Text-Utils",
        img: textUtils,
        desc: "This is a very basic Reactjs webapp that can be used to convert a given input text into upper case,lower case,copy and clear text.Main aim of building this was to get started through Reactjs.",
        tech: ['HTML', 'CSS', 'Reactjs'],
        link: "https://text-utils-5331c.web.app",
        github: "https://github.com/hardiksinghh18/Text-utils"
    },
    {
        id: 11,
        title: "To-do-list",
        img: todoApp,
        desc: "This is a webapp made by using javascript.Users can add a particular task and save it.Saved tasks can also be edited and you can also delete it when it is no longer needed.",
        tech: ['HTML', 'CSS', 'Javascript'],
        link: "https://hardiksinghh18.github.io/ToDo-List/",
        github: "https://github.com/hardiksinghh18/ToDo-List"
    },
    {
        id: 12,
        title: "Calculator",
        img: calculator,
        desc: "This is a very basic calculator made using Javascript. It takes an input value and evaluates and displays the result.",
        tech: ['HTML', 'CSS', 'Javascript'],
        link: "https://hardiksinghh18.github.io/calculator/",
        github: "https://github.com/hardiksinghh18/calculator"
    },
    {
        id: 13,
        title: "Weather App",
        img: weather,
        desc: "This app is based on Javascript . It uses weather api to fetch the weather updates and then displays all the required information",
        tech: ['HTML', 'CSS', 'Bootstrap', 'Javascript'],
        link: "https://weather-app-eight-opal-20.vercel.app/",
        github: "https://github.com/hardiksinghh18/kraftshala-assignment"
    },
    // {
    //     id: 14,
    //     title: "Contest Finder",
    //     img: null,
    //     desc: "This app is based on Javascript. The users can see all the available contest in the form of cards.They can also visit the page of that contest by clicking the visit now button. ",
    //     tech: ['HTML', 'CSS', 'Bootsrap', 'Javascript'],
    //     link: "https://hardiksinghh18.github.io/contest-app/",
    //     github: 'https://github.com/hardiksinghh18/contest-app'
    // },
    {
        id: 15,
        title: "Batch System Frontend Assignment",
        img: batchSystem,
        desc: "The Batch System Assignment is a responsive web application for managing and organizing batches. It includes features for creating, editing, and deleting batches, tracking participants, and handling assignments efficiently.",
        tech: ["Reactjs", "TailwindCSS"],
        link: "https://batch-system-assignment-hazel.vercel.app/",
        github: "https://github.com/hardiksinghh18/batch-system-assignment"
    },
    {
        id: 16,
        title: "Usability hub clone",
        img: usabilityHub,
        desc: "This is a frontent clone of a website called Usability Hub.The Project is made using CSS.My main aim was to sharpen my css skills.",
        tech: ['HTML', 'CSS'],
        link: "https://hardiksinghh18.github.io/Usability-Hub/",
        github: 'https://github.com/hardiksinghh18/Usability-Hub'
    },
    {
        id: 17,
        title: "Zwigato",
        img: zwigato,
        desc: "This is an app that uses CSS.I made this app to get command on my css skills.",
        tech: ['HTML', 'CSS'],
        link: "https://hardiksinghh18.github.io/Zwigato/",
        github: "https://github.com/hardiksinghh18/Zwigato"
    }
];