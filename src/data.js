export const NAV_LINKS = ["About", "Experience", "Projects", "Skills", "Education", "Contact"];

export const SKILLS = {
  Android: ["Kotlin","Java","Android SDK","Jetpack Compose","XML UI","MVVM","Clean Architecture","Coroutines","Kotlin Flow","Paging 3","Room","DataStore","Android Lifecycle"],
  Architecture: ["Modularization","Repository Pattern","SOLID Principles","Dagger-Hilt","Koin","Dagger","Scalable System Design"],
  Networking: ["RESTful APIs","Retrofit","Ktor Client","WebSockets","JSON Serialization"],
  Backend: ["Ktor Framework","Spring Boot","Spring Security","PostgreSQL","MySQL","Exposed ORM","Hibernate/JPA","JWT Authentication"],
  Integrations: ["Firebase Messaging","Firebase Analytics","Stripe SDK","Google Pay","Apple Pay","Twilio","ExoPlayer"],
  Tools: ["Android Studio","IntelliJ IDEA","Git","GitHub","CI/CD","Agile/Scrum","SDLC","Google Play Store"],
};

export const EXPERIENCE = [
  {
    role: "Senior Android Developer", company: "Three Pillars",
    period: "Oct 2025 – Dec 2026", type: "Onsite", color: "#00FFC8",
    points: [
      "Led architectural redesign of NewsHunt, a global news aggregation platform, implementing modular Clean Architecture.",
      "Reduced application startup time by ~30% through performance profiling, lazy initialization, and thread optimization.",
      "Increased crash-free rate to 99%+ by improving coroutine lifecycle management and structured error handling.",
      "Implemented scalable content feed using Paging 3 for high-volume dynamic data loading.",
      "Integrated ExoPlayer for media streaming while optimizing memory consumption and playback stability.",
    ],
  },
  {
    role: "Android Developer", company: "Chaara App",
    period: "Jan 2023 – Present", type: "Remote", color: "#A78BFA", badge: "Current",
    points: [
      "Architected cross-platform apps using Kotlin Multiplatform, reducing business logic duplication by ~40%.",
      "Designed shared domain and data layers to increase development efficiency and maintain code consistency.",
      "Improved API response handling and UI responsiveness by optimizing Retrofit with Coroutines and Flow.",
      "Implemented QR-based workflows and real-time push notifications using Firebase Cloud Messaging.",
    ],
  },
  {
    role: "Android Developer", company: "Spectrum",
    period: "Jan 2022 – Aug 2023", type: "Onsite", color: "#FB923C",
    points: [
      "Developed and maintained production Android applications using Kotlin and Java.",
      "Refactored legacy codebase into MVVM and Clean Architecture, reducing technical debt significantly.",
      "Reduced ANR incidents and improved UI responsiveness through optimized threading and memory management.",
      "Delivered stable production releases under tight deadlines following Agile methodologies.",
    ],
  },
  {
    role: "Android Developer & Instructor", company: "Xteam",
    period: "2020 – 2021", type: "Hybrid", color: "#F472B6",
    points: [
      "Developed enterprise-grade Android applications while mentoring junior developers on Kotlin and MVVM.",
      "Designed and delivered structured technical training programs to elevate team-level Android expertise.",
      "Conducted code reviews and implemented best practices to improve maintainability and scalability.",
    ],
  },
];

export const PROJECTS = [
  {
    name: "WaDii", platform: "Android, iOS & Web", type: "Automotive Service Marketplace",
    desc: "Built Kotlin Multiplatform features for a marketplace that connects drivers with workshops. On the web client, I worked on workshop quote submission and the order details customers use to review spare-parts quotes.",
    tags: ["Kotlin","KMP","Compose Multiplatform","iOS","Web"],
    color: "#38BDF8", icon: "🚗", highlight: true,
    links: [{ label: "Public web source", url: "https://github.com/CoderEslam/WaDii-KMP-Web" }],
  },
  {
    name: "TeacherOnline", platform: "Android, iOS, Web & Backend", type: "Education Operations",
    desc: "Built shared mobile screens and role-based navigation for an Arabic-first education platform. My work includes right-to-left layouts, attendance, teacher schedules, student exam results, and Spring Boot APIs for scheduling and role-based access.",
    tags: ["Kotlin","KMP","Compose Multiplatform","iOS","Web","Spring Boot","MySQL"],
    color: "#4ADE80", icon: "📚", highlight: true,
  },
  {
    name: "Beauty AI", platform: "Android, iOS, Web & Backend", type: "Beauty Marketplace · In Development",
    desc: "Developing a Kotlin Multiplatform and Spring Boot platform for beauty discovery, shopping, and appointment booking. My work includes role-specific dashboards, provider booking flows, and the AI assistant experience.",
    tags: ["Kotlin","KMP","Compose Multiplatform","iOS","Web","Spring Boot"],
    color: "#F472B6", icon: "✨", highlight: true,
  },
  {
    name: "NewsHunt", platform: "Android", type: "Global News Aggregation",
    desc: "Scalable news platform with personalized feeds, short reels, and live streaming. Improved startup by 30% and crash-free rate to 99%+.",
    tags: ["Kotlin","Jetpack Compose","Paging 3","ExoPlayer","Dagger-Hilt","Firebase"],
    color: "#00FFC8", icon: "📰", highlight: true,
    links: [{ label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.ngen.newshunt" }],
  },
  {
    name: "Embolsamiento de Ceuta", platform: "Android & iOS", type: "Government Border Management",
    desc: "Official Spanish government app managing border crossing between Spain and Morocco, used by thousands of public-sector users.",
    tags: ["Kotlin","SwiftUI","Jetpack Compose","QR Code","Firebase"],
    color: "#F87171", icon: "🏛️",
    links: [
      { label: "Android", url: "https://play.google.com/store/apps/details?id=com.chaaraapp.fronteraamgevicesa" },
      { label: "iOS", url: "https://apps.apple.com/us/app/embolsamiento-de-ceuta/id6475221643" },
    ],
  },
  {
    name: "Rovle (User App)", platform: "Android & iOS", type: "E-Commerce & Subscription",
    desc: "Subscription coffee marketplace — buy from Spanish roasters and schedule monthly home deliveries. Stripe, Google Pay, Apple Pay integrated.",
    tags: ["Kotlin","SwiftUI","Jetpack Compose","Stripe","Apple Pay","Room"],
    color: "#FBBF24", icon: "☕",
    links: [
      { label: "Android", url: "https://play.google.com/store/apps/details?id=com.rovle.rovleuser" },
      { label: "iOS", url: "https://apps.apple.com/us/app/rovle-app/id6737510816" },
    ],
  },
  {
    name: "Rovle Waiter", platform: "Android & iOS", type: "Staff Operations App",
    desc: "Operational app for roaster staff — QR scanning, workflow management, offers handling, and push notifications.",
    tags: ["Kotlin","XML","Hilt","Retrofit","SwiftUI","Coroutines"],
    color: "#D4A96A", icon: "🧑‍🍳",
    links: [
      { label: "Android", url: "https://play.google.com/store/apps/details?id=com.chaaraapp.rovleworker" },
      { label: "iOS", url: "https://apps.apple.com/us/app/rovle-camarero/id6739962860" },
    ],
  },
  {
    name: "Motoaxi", platform: "Android + Backend", type: "Ride-Hailing with Negotiation",
    desc: "Real-time ride-sharing where drivers and users negotiate prices via WebSockets. Full Android client + Ktor backend built end-to-end.",
    tags: ["Kotlin","WebSockets","Ktor","PostgreSQL","JWT","Stripe"],
    color: "#A78BFA", icon: "🏍️",
  },
  {
    name: "Henna App", platform: "Android & iOS", type: "Wedding Planning Marketplace",
    desc: "Comprehensive wedding vendor marketplace — listings, category filtering, Firebase real-time booking, and user dashboards.",
    tags: ["Kotlin","Jetpack Compose","KMP","Firebase","Hilt"],
    color: "#F472B6", icon: "💍",
    links: [{ label: "Android", url: "https://play.google.com/store/apps/details?id=com.chaaraapp.henna" }],
  },
  {
    name: "Restaurant (KMP)", platform: "Android & iOS", type: "Food Ordering App",
    desc: "Cross-platform food ordering with shared KMP business logic. Dine-in, takeaway, and delivery flows with Google Maps and Apple Maps.",
    tags: ["KMP","Jetpack Compose","SwiftUI","Koin","Ktor Client"],
    color: "#34D399", icon: "🍽️",
  },
  {
    name: "E-Commerce Marketplace", platform: "Android", type: "Multi-Vendor Marketplace",
    desc: "Multi-vendor marketplace with real-time chat, PayPal payments, seller dashboards, QR generation, and product media uploads.",
    tags: ["Kotlin","Java","Room","Firebase","PayPal SDK","Retrofit"],
    color: "#C084FC", icon: "🛒",
    links: [{ label: "GitHub", url: "https://github.com/CoderEslam/MarktInHomeV3" }],
  },
];

export const STATS = [
  { n: "7+", label: "Years Experience" },
  { n: "99%+", label: "Crash-Free Rate" },
  { n: "40%", label: "Code Reuse via KMP" },
  { n: "30%", label: "Startup Time Reduced" },
];
