/**
 * Sample project data for PERT diagram demonstration
 * This represents a typical software development project
 */
export const sampleProjectData = {
  tasks: [
    {
      id: "T1",
      name: "Project kick-off and stakeholder alignment",
      phase: "Project Management",
      description: "Hold the initial project kick-off meeting with Overland stakeholders to align expectations, constraints, and communication channels.",
      dependsOn: [],
      optimistic: 8,      // 1 day
      mostLikely: 16,     // 2 days
      pessimistic: 24     // 3 days
    },
    {
      id: "T2",
      name: "Scope definition and MVP agreement",
      phase: "Project Management",
      description: "Define and document the MVP scope, out-of-scope items, and high-level roadmap for future phases based on stakeholder input.",
      dependsOn: ["T1"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T3",
      name: "Project planning and schedule baseline",
      phase: "Project Management",
      description: "Build the project plan, milestones, and baseline schedule including phases, timelines, and resource loading.",
      dependsOn: ["T2"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T4",
      name: "Backlog setup and ongoing refinement",
      phase: "Project Management",
      description: "Create and maintain the product backlog with structured epics, user stories, and acceptance criteria, and run regular refinement.",
      dependsOn: ["T2"],
      optimistic: 24,     // 3 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T5",
      name: "Risk and issue management",
      phase: "Project Management",
      description: "Identify, log, and track project risks and issues, define mitigation actions, and keep the risk register updated.",
      dependsOn: ["T1"],
      optimistic: 4,      // 0.5 days
      mostLikely: 8,      // 1 day
      pessimistic: 16     // 2 days
    },
    {
      id: "T6",
      name: "Status reporting and client reviews",
      phase: "Project Management",
      description: "Prepare and deliver regular status reports, conduct review meetings, and track decisions and action items with Overland.",
      dependsOn: ["T1"],
      optimistic: 4,      // 0.5 days
      mostLikely: 8,      // 1 day
      pessimistic: 16     // 2 days
    },
    {
      id: "T7",
      name: "Change control management",
      phase: "Project Management",
      description: "Define and operate the change control process, evaluating impact of scope or requirement changes and updating the plan.",
      dependsOn: ["T2"],
      optimistic: 4,      // 0.5 days
      mostLikely: 8,      // 1 day
      pessimistic: 16     // 2 days
    },
    {
      id: "T8",
      name: "Coordination with external partners",
      phase: "Project Management",
      description: "Coordinate with Apple/Google accounts, SMS provider, social media agency, and any third-party vendors needed for the project.",
      dependsOn: ["T1"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T9",
      name: "Define business goals and success metrics",
      phase: "Discovery",
      description: "Clarify Overland's mobile-first business goals, adoption targets, and initial success metrics for the MVP.",
      dependsOn: ["T1"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T10",
      name: "Stakeholder interviews and workflow mapping",
      phase: "Discovery",
      description: "Interview reps, buyers, and admins to map current workflows and pain points for field listing creation and cattle purchasing.",
      dependsOn: ["T1"],
      optimistic: 24,     // 3 days
      mostLikely: 40,     // 5 days
      pessimistic: 64     // 8 days
    },
    {
      id: "T11",
      name: "MVP vs future-phase definition",
      phase: "Discovery",
      description: "Consolidate findings into a clear separation between MVP features and future-phase enhancements (bidding, payments, full auth, chat, etc.).",
      dependsOn: ["T9", "T10"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T12",
      name: "Define personas and key use cases",
      phase: "Discovery",
      description: "Document primary personas (reps, buyers, admins) and write their key use cases and scenarios including field/offline usage.",
      dependsOn: ["T10"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T13",
      name: "Notification strategy for email, SMS, and push",
      phase: "Discovery",
      description: "Define when and why to use email, SMS, and push notifications, including segmentation rules for Dairy/Beef and opt-in preferences.",
      dependsOn: ["T11"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T14",
      name: "Initial technical architecture draft",
      phase: "Discovery",
      description: "Draft the high-level technical architecture, selecting AWS services and major integration points with website and existing tools.",
      dependsOn: ["T11"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T15",
      name: "Design core UX flows",
      phase: "Design",
      description: "Design UX flows for onboarding, profile, preferences, home split view, lot browsing, lot details, and contact options.",
      dependsOn: ["T11", "T12"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T16",
      name: "Design UX for lot creation and offline behavior",
      phase: "Design",
      description: "Design UX flows for lot creation, editing, preview, offline drafts, pending sync states, and lot lifecycle transitions.",
      dependsOn: ["T11", "T12"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T17",
      name: "Design UX for market reports and upcoming sales",
      phase: "Design",
      description: "Design UX flows for viewing market reports and upcoming sales, including navigation to external live auction pages.",
      dependsOn: ["T11", "T12"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T18",
      name: "Design UX for notification settings",
      phase: "Design",
      description: "Design the UX for managing push and SMS notification preferences and reflecting system permission states.",
      dependsOn: ["T13"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T19",
      name: "Create low-fidelity wireframes",
      phase: "Design",
      description: "Produce low-fidelity wireframes for all key screens and flows, and review them internally with product and engineering.",
      dependsOn: ["T15", "T16", "T17", "T18"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T20",
      name: "Create high-fidelity core UI",
      phase: "Design",
      description: "Design high-fidelity UI for the home/dashboard, split view, listings, lot details, lot creation, reports, and upcoming sales.",
      dependsOn: ["T19"],
      optimistic: 48,     // 6 days
      mostLikely: 64,     // 8 days
      pessimistic: 88     // 11 days
    },
    {
      id: "T21",
      name: "Build UI design system",
      phase: "Design",
      description: "Create the UI design system including colors, typography, components, iconography, and reusable interaction patterns.",
      dependsOn: ["T19"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T22",
      name: "Design review and sign-off",
      phase: "Design",
      description: "Conduct final UI/UX walkthrough with Overland, incorporate final feedback, and obtain formal design sign-off.",
      dependsOn: ["T20", "T21"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T23",
      name: "Detailed backend architecture design",
      phase: "Architecture & Infrastructure",
      description: "Design detailed backend architecture, service boundaries, frameworks, and error-handling patterns based on the technical draft.",
      dependsOn: ["T14", "T22"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T24",
      name: "Database design in PostgreSQL",
      phase: "Architecture & Infrastructure",
      description: "Model the relational schema for users, roles, preferences, lots, media, reports, upcoming sales, device tokens, offers, and audit logs.",
      dependsOn: ["T23"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T25",
      name: "API contract definition",
      phase: "Architecture & Infrastructure",
      description: "Define REST API contracts for core entities and operations, including OpenAPI specifications and shared data models.",
      dependsOn: ["T24"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T26",
      name: "AWS infrastructure setup",
      phase: "Architecture & Infrastructure",
      description: "Provision AWS infrastructure (VPC, ECS Fargate, RDS, S3, CloudFront, SES, SMS integration skeleton) for dev/stage/prod.",
      dependsOn: ["T23"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T27",
      name: "Backend CI/CD pipeline setup",
      phase: "Architecture & Infrastructure",
      description: "Configure CI/CD pipelines for backend services including build, automated tests, and deployments to environments.",
      dependsOn: ["T26"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T28",
      name: "Observability baseline",
      phase: "Architecture & Infrastructure",
      description: "Configure logging, metrics, dashboards, and alerts for core backend services using AWS-native tools.",
      dependsOn: ["T26"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T29",
      name: "Implement user and role management",
      phase: "Backend Development",
      description: "Implement backend endpoints for user identification, profile persistence, and role management (basic, rep, admin).",
      dependsOn: ["T24", "T25", "T27"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T30",
      name: "Implement preference management",
      phase: "Backend Development",
      description: "Implement storage and APIs for user preferences including Dairy/Beef/Equipment/All and notification flags.",
      dependsOn: ["T24", "T25", "T27"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T31",
      name: "Implement lot management",
      phase: "Backend Development",
      description: "Implement APIs for creating, editing, and managing lot lifecycle (Pending, Active, Inactive, Sold) with buyer tracking.",
      dependsOn: ["T24", "T25", "T27"],
      optimistic: 48,     // 6 days
      mostLikely: 56,     // 7 days
      pessimistic: 80     // 10 days
    },
    {
      id: "T32",
      name: "Implement media handling",
      phase: "Backend Development",
      description: "Implement pre-signed URL generation, media reference storage, and EXIF stripping pipeline for lot media.",
      dependsOn: ["T24", "T25", "T26", "T27"],
      optimistic: 40,     // 5 days
      mostLikely: 48,     // 6 days
      pessimistic: 64     // 8 days
    },
    {
      id: "T33",
      name: "Implement listings and search APIs",
      phase: "Backend Development",
      description: "Implement listing and filtering endpoints for browsing lots, prefiltered by user preferences.",
      dependsOn: ["T29", "T30", "T31"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T34",
      name: "Implement offer and contact endpoints",
      phase: "Backend Development",
      description: "Implement backend endpoints for 'Make an offer' submissions and routing them to reps/managers.",
      dependsOn: ["T29", "T31"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T35",
      name: "Implement market reports and upcoming sales backend",
      phase: "Backend Development",
      description: "Implement backend CRUD operations for market reports and upcoming sales, including association with segments.",
      dependsOn: ["T24", "T25", "T27"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T36",
      name: "Email provider and transactional integration",
      phase: "Notifications & Integration",
      description: "Select and configure the email provider and implement transactional email flows such as 'lot sold'.",
      dependsOn: ["T14", "T26", "T29", "T35"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T37",
      name: "SMS provider integration and CSV export",
      phase: "Notifications & Integration",
      description: "Align with Overland's SMS provider, define CSV format, and implement basic CSV export of user base with preferences.",
      dependsOn: ["T14", "T26", "T29"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T38",
      name: "Push notification foundation",
      phase: "Notifications & Integration",
      description: "Configure Apple/Google push setup, implement device token management APIs, and define basic push payload structure.",
      dependsOn: ["T14", "T26", "T29", "T30"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T39",
      name: "Implement personalized push notification logic",
      phase: "Notifications & Integration",
      description: "Implement event-driven logic to send personalized push notifications for new active lots and reports based on preferences.",
      dependsOn: ["T38", "T33", "T35"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T40",
      name: "Admin web app setup",
      phase: "Admin Web Development",
      description: "Set up the admin web project, authentication model, and basic layout framework.",
      dependsOn: ["T25", "T27"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T41",
      name: "Implement admin user management UI",
      phase: "Admin Web Development",
      description: "Implement admin web screens to view users, search/filter, and change roles (basic/rep/admin).",
      dependsOn: ["T40", "T29"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T42",
      name: "Implement CSV export UI",
      phase: "Admin Web Development",
      description: "Implement an admin UI flow to trigger and download CSV exports of user data for SMS campaigns.",
      dependsOn: ["T40", "T37"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T43",
      name: "Implement content management for reports and sales",
      phase: "Admin Web Development",
      description: "Implement admin UI for creating and updating market reports and upcoming sales entries.",
      dependsOn: ["T40", "T35"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T44",
      name: "Mobile project setup and navigation",
      phase: "Mobile Development",
      description: "Initialize the React Native project, configure navigation (stack/tabs), and set base styling/theme.",
      dependsOn: ["T22"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T45",
      name: "Mobile API abstraction and mock data layer",
      phase: "Mobile Development",
      description: "Implement a typed API client interface and mock data layer based on API contracts to allow parallel development.",
      dependsOn: ["T25", "T44"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T46",
      name: "Implement core mobile screens",
      phase: "Mobile Development",
      description: "Implement onboarding, profile, preferences, home, split view, list, and detail screens using mock APIs initially.",
      dependsOn: ["T20", "T44", "T45"],
      optimistic: 56,     // 7 days
      mostLikely: 64,     // 8 days
      pessimistic: 88     // 11 days
    },
    {
      id: "T47",
      name: "Implement lot creation and offline flows on mobile",
      phase: "Mobile Development",
      description: "Implement lot creation, draft saving, offline publish, pending-sync visualization, and background sync logic.",
      dependsOn: ["T20", "T44", "T45"],
      optimistic: 56,     // 7 days
      mostLikely: 64,     // 8 days
      pessimistic: 88     // 11 days
    },
    {
      id: "T48",
      name: "Implement offers and contact flows on mobile",
      phase: "Mobile Development",
      description: "Implement 'Call now' and 'Make an offer' UI flows and interaction from lot details.",
      dependsOn: ["T20", "T44", "T45"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T49",
      name: "Implement mobile screens for reports and upcoming sales",
      phase: "Mobile Development",
      description: "Implement screens for browsing market reports and upcoming sales, including navigation to external links.",
      dependsOn: ["T20", "T44", "T45"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T50",
      name: "Implement mobile push notification handling",
      phase: "Mobile Development",
      description: "Implement push permission requests, device token registration, and basic handling of incoming notifications.",
      dependsOn: ["T38", "T44", "T45"],
      optimistic: 40,     // 5 days
      mostLikely: 48,     // 6 days
      pessimistic: 64     // 8 days
    },
    {
      id: "T51",
      name: "Implement settings and notification preferences UI",
      phase: "Mobile Development",
      description: "Implement settings screens where users manage notification preferences and see permission status.",
      dependsOn: ["T20", "T44", "T45", "T50"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T52",
      name: "Define test strategy and QA plan",
      phase: "QA & Testing",
      description: "Define overall test strategy, levels, environments, and metrics for backend, mobile, and admin tools.",
      dependsOn: ["T11", "T14"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T53",
      name: "Design detailed test cases",
      phase: "QA & Testing",
      description: "Create detailed test cases for core flows, offline behavior, media, personalized push, and SMS export.",
      dependsOn: ["T52", "T22"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T54",
      name: "Execute iterative and regression testing",
      phase: "QA & Testing",
      description: "Run iterative test cycles and full regression across iOS and Android for all implemented features.",
      dependsOn: ["T33", "T39", "T41", "T49", "T50", "T51"],
      optimistic: 64,     // 8 days
      mostLikely: 80,     // 10 days
      pessimistic: 112    // 14 days
    },
    {
      id: "T55",
      name: "Support user acceptance testing",
      phase: "QA & Testing",
      description: "Support UAT with Overland, capture feedback, and help validate acceptance criteria.",
      dependsOn: ["T54"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    },
    {
      id: "T56",
      name: "Environment readiness for production",
      phase: "Deployment & Handover",
      description: "Ensure dev, staging, and production environments are configured and stable, including data seeding.",
      dependsOn: ["T26", "T27", "T28", "T54"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T57",
      name: "App Store and Play Store preparation",
      phase: "Deployment & Handover",
      description: "Prepare app metadata, descriptions, keywords, and screenshots for Apple App Store and Google Play.",
      dependsOn: ["T22", "T49", "T51"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T58",
      name: "Production provider setup",
      phase: "Deployment & Handover",
      description: "Finalize production configuration for email, SMS, and push providers and validate production-like flows.",
      dependsOn: ["T36", "T37", "T38", "T39", "T54"],
      optimistic: 24,     // 3 days
      mostLikely: 32,     // 4 days
      pessimistic: 48     // 6 days
    },
    {
      id: "T59",
      name: "Go-live and production monitoring",
      phase: "Deployment & Handover",
      description: "Execute go-live, monitor production stability, and address any critical issues post-launch.",
      dependsOn: ["T56", "T57", "T58", "T55"],
      optimistic: 16,     // 2 days
      mostLikely: 24,     // 3 days
      pessimistic: 40     // 5 days
    },
    {
      id: "T60",
      name: "Documentation and knowledge transfer",
      phase: "Deployment & Handover",
      description: "Finalize technical, operational, and admin documentation and run handover sessions with Overland.",
      dependsOn: ["T59"],
      optimistic: 32,     // 4 days
      mostLikely: 40,     // 5 days
      pessimistic: 56     // 7 days
    }
  ]
};

/**
 * Example of the expected JSON structure:
 * 
 * {
 *   "tasks": [
 *     {
 *       "id": "T1",          // Unique identifier for the task
 *       "name": "Task Name", // Display name of the task
 *       "phase": "Planning", // Project phase: Planning, Design, Development, Testing, Deployment
 *       "description": "",   // Detailed description of the task
 *       "dependsOn": [],     // Array of task IDs that must complete before this task
 *       "duration": 5        // Optional: Duration in days (will be estimated if not provided)
 *     }
 *   ]
 * }
 */

