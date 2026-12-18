import type { ProductFeature, ProductSlug, ProductValuePoint } from "@/src/types/workflow";

export const PRODUCT_KEY_FEATURES: Record<ProductSlug, ProductFeature[]> = {
  ezdocument: [
    {
      id: "feat-ezdoc-1",
      order: 1,
      title: "Centralized Document Storage",
      description: "Centralize document storage across departments.",
      visualDescription: "Multiple documents moving into a shared cloud repository.",
      sceneId: "feat-ezdoc-storage",
    },
    {
      id: "feat-ezdoc-2",
      order: 2,
      title: "Full-Text Search",
      description: "Find documents faster with full-text search.",
      visualDescription: "Animated search bar scanning and locating a document.",
      sceneId: "feat-ezdoc-search",
    },
    {
      id: "feat-ezdoc-3",
      order: 3,
      title: "Secure Document Sharing",
      description: "Secure document sharing for internal and external users.",
      visualDescription: "Document travelling through a secure sharing link with a lock.",
      sceneId: "feat-ezdoc-share",
    },
    {
      id: "feat-ezdoc-4",
      order: 4,
      title: "Role-Based Access Control",
      description: "Ensure data security with role-based access controls.",
      visualDescription: "User profiles receiving different permission levels.",
      sceneId: "feat-ezdoc-rbac",
    },
    {
      id: "feat-ezdoc-5",
      order: 5,
      title: "Expiration Alerts",
      description: "Provide advanced alerts for expiration and due dates.",
      visualDescription: "Document calendar with an approaching expiration notification.",
      sceneId: "feat-ezdoc-alerts",
    },
    {
      id: "feat-ezdoc-6",
      order: 6,
      title: "Audit Trail",
      description: "Maintain audit trails with comprehensive access tracking.",
      visualDescription: "Animated activity timeline showing document access history.",
      sceneId: "feat-ezdoc-audit",
    },
  ],

  ezbooking: [
    {
      id: "feat-ezbook-1",
      order: 1,
      title: "Web and Mobile Booking",
      description: "Book anytime, anywhere via web and mobile.",
      visualDescription: "A booking form transitioning between desktop and mobile.",
      sceneId: "feat-ezbook-webmobile",
    },
    {
      id: "feat-ezbook-2",
      order: 2,
      title: "Real-Time Vehicle Availability",
      description: "Real-time vehicle availability and scheduling visibility.",
      visualDescription: "Vehicle cards updating availability on a calendar.",
      sceneId: "feat-ezbook-availability",
    },
    {
      id: "feat-ezbook-3",
      order: 3,
      title: "Configurable Approval Workflows",
      description: "Configurable approval workflows and email alerts.",
      visualDescription: "Booking request travelling through approval stages.",
      sceneId: "feat-ezbook-workflows",
    },
    {
      id: "feat-ezbook-4",
      order: 4,
      title: "Instant Driver Notifications",
      description: "Instant driver notifications through LINE.",
      visualDescription: "Notification appearing on a driver's mobile phone.",
      sceneId: "feat-ezbook-line",
    },
    {
      id: "feat-ezbook-5",
      order: 5,
      title: "Expense Tracking",
      description: "Detailed expense tracking and usage reporting.",
      visualDescription: "Animated expense chart and vehicle usage records.",
      sceneId: "feat-ezbook-expense",
    },
    {
      id: "feat-ezbook-6",
      order: 6,
      title: "Multilingual Support",
      description: "Multilingual support: Thai, English and Japanese.",
      visualDescription: "Language selector switching between three languages.",
      sceneId: "feat-ezbook-lang",
    },
  ],

  ezapprove: [
    {
      id: "feat-ezapp-1",
      order: 1,
      title: "Document Templates",
      description: "Drag-and-drop document templates design.",
      visualDescription: "Form fields being arranged into a digital document template.",
      sceneId: "feat-ezapp-templates",
    },
    {
      id: "feat-ezapp-2",
      order: 2,
      title: "Approval Workflows",
      description: "Approval workflows and delegation management.",
      visualDescription: "Request moving between connected approval nodes.",
      sceneId: "feat-ezapp-workflows",
    },
    {
      id: "feat-ezapp-3",
      order: 3,
      title: "Approval Status Dashboard",
      description: "Approval status dashboard.",
      visualDescription: "Dashboard showing different approval statuses.",
      sceneId: "feat-ezapp-dashboard",
    },
    {
      id: "feat-ezapp-4",
      order: 4,
      title: "Authorization Routing",
      description: "Approval routing by authorization limits.",
      visualDescription: "Approval requests moving through a routing diagram.",
      sceneId: "feat-ezapp-routing",
    },
    {
      id: "feat-ezapp-5",
      order: 5,
      title: "Automated Notifications",
      description: "Automated email notifications.",
      visualDescription: "Email envelope travelling to a recipient.",
      sceneId: "feat-ezapp-notifications",
    },
    {
      id: "feat-ezapp-6",
      order: 6,
      title: "Reporting and Analytics",
      description: "Reporting and graphical analytics.",
      visualDescription: "Animated charts and reporting dashboard.",
      sceneId: "feat-ezapp-analytics",
    },
  ],

  ezhr: [
    {
      id: "feat-ezhr-1",
      order: 1,
      title: "Employee Profiles",
      description: "Manage employee profiles and key information.",
      visualDescription: "Employee profile cards being organized.",
      sceneId: "feat-ezhr-profiles",
    },
    {
      id: "feat-ezhr-2",
      order: 2,
      title: "Leave Management",
      description: "Submit and approve various leave requests with quota management.",
      visualDescription: "Leave calendar with quota indicators and an approval notification.",
      sceneId: "feat-ezhr-leave",
    },
    {
      id: "feat-ezhr-3",
      order: 3,
      title: "Travel Expense Management",
      description: "Submit travel expense claims and track status.",
      visualDescription: "Expense form with animated submission and status update.",
      sceneId: "feat-ezhr-travel",
    },
    {
      id: "feat-ezhr-4",
      order: 4,
      title: "HR Reporting",
      description: "Create FAQs and generate HR reports.",
      visualDescription: "HR report being generated from employee information.",
      sceneId: "feat-ezhr-reporting",
    },
    {
      id: "feat-ezhr-5",
      order: 5,
      title: "Leave Calendar",
      description: "View leave summaries, attendance graphs, holiday calendars and company events.",
      visualDescription: "Interactive calendar with highlighted leave days and events.",
      sceneId: "feat-ezhr-calendar",
    },
    {
      id: "feat-ezhr-6",
      order: 6,
      title: "Attendance Integration",
      description: "Integrate with attendance tracking devices and systems.",
      visualDescription: "Attendance device synchronizing employee check-in information.",
      sceneId: "feat-ezhr-attendance",
    },
  ],

  ezstock: [
    {
      id: "feat-ezstock-1",
      order: 1,
      title: "Inventory Overview",
      description: "Provide inventory overview and low-stock alerts.",
      visualDescription: "Inventory dashboard showing stock levels and warning indicators.",
      sceneId: "feat-ezstock-overview",
    },
    {
      id: "feat-ezstock-2",
      order: 2,
      title: "Stock Movement Tracking",
      description: "Record stock movements and adjust stock levels.",
      visualDescription: "Product boxes moving between warehouse locations.",
      sceneId: "feat-ezstock-movement",
    },
    {
      id: "feat-ezstock-3",
      order: 3,
      title: "Serial Number and Barcode Support",
      description: "Support serial numbers, lot tracking and barcodes.",
      visualDescription: "Barcode scanning and product identification.",
      sceneId: "feat-ezstock-barcode",
    },
    {
      id: "feat-ezstock-4",
      order: 4,
      title: "FIFO and Expiration Management",
      description: "Manage inventory based on FIFO and expiration dates.",
      visualDescription: "Warehouse products arranged by arrival date, with the oldest stock highlighted.",
      sceneId: "feat-ezstock-fifo",
    },
    {
      id: "feat-ezstock-5",
      order: 5,
      title: "Multi-Warehouse Management",
      description: "Support multi-warehouse management.",
      visualDescription: "Product boxes moving between different warehouse locations.",
      sceneId: "feat-ezstock-multiwh",
    },
    {
      id: "feat-ezstock-6",
      order: 6,
      title: "Inventory History",
      description: "Audit and track inventory history.",
      visualDescription: "Animated inventory activity timeline.",
      sceneId: "feat-ezstock-history",
    },
  ],

  "ez-etax": [
    {
      id: "feat-etax-1",
      order: 1,
      title: "Document Creation",
      description: "Create e-documents: tax invoices, receipts, debit notes and credit notes.",
      visualDescription: "Digital invoice and receipt being generated.",
      sceneId: "feat-etax-create",
    },
    {
      id: "feat-etax-2",
      order: 2,
      title: "PDF/XML Generation",
      description: "Generate PDF/XML compliant with Revenue Department standards.",
      visualDescription: "An invoice transforming into PDF and XML documents.",
      sceneId: "feat-etax-pdfxml",
    },
    {
      id: "feat-etax-3",
      order: 3,
      title: "Electronic Submission",
      description: "Enable seamless e-Tax submission to Revenue Department.",
      visualDescription: "Electronic document travelling toward a government submission portal.",
      sceneId: "feat-etax-submit",
    },
    {
      id: "feat-etax-4",
      order: 4,
      title: "Document Storage and Retrieval",
      description: "Store and quickly retrieve documents with ease.",
      visualDescription: "Documents entering a searchable archive.",
      sceneId: "feat-etax-storage",
    },
    {
      id: "feat-etax-5",
      order: 5,
      title: "Secure Access Control",
      description: "Ensure secure access with user permission controls and robust data protection.",
      visualDescription: "Protected tax document with user access permissions.",
      sceneId: "feat-etax-security",
    },
  ],

  ezlearning: [
    {
      id: "feat-ezlearn-1",
      order: 1,
      title: "Course Management",
      description: "Structured management of courses and learning content.",
      visualDescription: "Courses and lessons being organized in a learning library.",
      sceneId: "feat-ezlearn-courses",
    },
    {
      id: "feat-ezlearn-2",
      order: 2,
      title: "Learning Media",
      description: "Support for videos, PDFs and diverse learning media formats.",
      visualDescription: "Video, PDF and presentation files entering a course.",
      sceneId: "feat-ezlearn-media",
    },
    {
      id: "feat-ezlearn-3",
      order: 3,
      title: "Assessments and Quizzes",
      description: "Support for pre-tests, post-tests and online quizzes.",
      visualDescription: "Interactive quiz with a selected answer and score indicator.",
      sceneId: "feat-ezlearn-quiz",
    },
    {
      id: "feat-ezlearn-4",
      order: 4,
      title: "Learning Analytics",
      description: "Track learner progress and performance.",
      visualDescription: "Learning progress graph and student performance dashboard.",
      sceneId: "feat-ezlearn-analytics",
    },
    {
      id: "feat-ezlearn-5",
      order: 5,
      title: "Multilingual Learning",
      description: "Available in Thai and English.",
      visualDescription: "Language selector switching between Thai and English.",
      sceneId: "feat-ezlearn-lang",
    },
    {
      id: "feat-ezlearn-6",
      order: 6,
      title: "Course Sales and Payment",
      description: "Integrated course sales and payment notification capabilities.",
      visualDescription: "Course purchase and payment confirmation animation.",
      sceneId: "feat-ezlearn-sales",
    },
  ],

  ezattendance: [
    {
      id: "feat-ezatt-1",
      order: 1,
      title: "Employee Attendance Tracking",
      description: "Employee attendance tracking.",
      visualDescription: "Employee checking in through a mobile device.",
      sceneId: "feat-ezatt-tracking",
    },
    {
      id: "feat-ezatt-2",
      order: 2,
      title: "Work Location Monitoring",
      description: "Work location monitoring.",
      visualDescription: "Employee location pin appearing on a map.",
      sceneId: "feat-ezatt-monitoring",
    },
    {
      id: "feat-ezatt-3",
      order: 3,
      title: "Configurable Work Locations",
      description: "Configurable work locations and zones.",
      visualDescription: "Geofencing zones being configured around a location.",
      sceneId: "feat-ezatt-zones",
    },
    {
      id: "feat-ezatt-4",
      order: 4,
      title: "Flexible Work Schedules",
      description: "Flexible work schedule support.",
      visualDescription: "Work schedule calendar changing between different shifts.",
      sceneId: "feat-ezatt-schedules",
    },
    {
      id: "feat-ezatt-5",
      order: 5,
      title: "Role-Based Access",
      description: "Role-based access control.",
      visualDescription: "Different employee and supervisor permission levels.",
      sceneId: "feat-ezatt-rbac",
    },
    {
      id: "feat-ezatt-6",
      order: 6,
      title: "Reporting and History",
      description: "Reporting and attendance history tracking.",
      visualDescription: "Attendance records transforming into an analytics report.",
      sceneId: "feat-ezatt-reporting",
    },
  ],
};

export const PRODUCT_WHY_SECTION: Record<
  ProductSlug,
  { headline: string; overview: string; points: ProductValuePoint[] }
> = {
  ezdocument: {
    headline: "Why EZDocument",
    overview:
      "Unify multi-channel intake, structured categorization, access governance, and full lifecycle auditability in one enterprise repository.",
    points: [
      {
        title: "Cross-Departmental Continuity",
        detail:
          "Documents originating from scanners, local workstations, email, and portals remain organized under consistent enterprise folder structures.",
      },
      {
        title: "Controlled Sharing & Expiry Visibility",
        detail:
          "Role-based permissions, secure internal/external sharing, and advance expiration alerts keep sensitive files governed.",
      },
      {
        title: "Fast Retrieval with Traceability",
        detail:
          "Full-text search and comprehensive access audit trails ensure records are found quickly and every handling event is logged.",
      },
    ],
  },
  ezbooking: {
    headline: "Why EZBooking",
    overview:
      "Coordinate enterprise vehicle reservations from request submission and supervisor review to admin dispatch, LINE driver alerts, and usage tracking.",
    points: [
      {
        title: "Visible Fleet Availability",
        detail:
          "Requesters book through web or mobile with live vehicle availability visibility, reducing scheduling overlap.",
      },
      {
        title: "Structured Approval & Dispatch Handoffs",
        detail:
          "Configurable approval workflows route trips through supervisors and admins while updating stakeholders and notifying drivers via LINE.",
      },
      {
        title: "Multilingual & Expense Ready",
        detail:
          "Support for Thai, English, and Japanese paired with vehicle usage and expense reporting fits diverse enterprise teams.",
      },
    ],
  },
  ezapprove: {
    headline: "Why EZApprove",
    overview:
      "Replace paper routing with configurable digital forms, authorization-limit workflows, automated notifications, and graphical status tracking.",
    points: [
      {
        title: "Flexible Form & Route Design",
        detail:
          "Build customized request forms via drag-and-drop templates and match each document type to sequential authorization limits.",
      },
      {
        title: "Seamless Online & Delegated Approvals",
        detail:
          "Employees submit requests from anywhere while delegation management and email alerts prevent approval bottlenecks.",
      },
      {
        title: "Real-Time Status & Analytics",
        detail:
          "Monitor pending stages on the approval status dashboard and review process trends with graphical reporting.",
      },
    ],
  },
  ezhr: {
    headline: "Why EZHR",
    overview:
      "Bring employee records, self-service updates, leave quota management, travel claims, and attendance integration together for HR teams and staff.",
    points: [
      {
        title: "Centralized Employee Self-Service",
        detail:
          "Keep personnel records securely stored while enabling employees to manage personal data, leave requests, and travel expense claims online.",
      },
      {
        title: "Quota & Calendar Transparency",
        detail:
          "Quota-aware leave workflows, supervisor reviews, company holiday calendars, and team leave summaries align staffing visibility.",
      },
      {
        title: "Connected Attendance & HR Reporting",
        detail:
          "Synchronize with attendance tracking devices, publish HR FAQs, and review workforce summaries from one dashboard.",
      },
    ],
  },
  ezstock: {
    headline: "Why EZStock",
    overview:
      "Standardize warehouse receiving, issuance, multi-warehouse transfers, serial/lot traceability, and FIFO expiration picking.",
    points: [
      {
        title: "Accurate Stock Visibility & Alerts",
        detail:
          "Track product quantities across single or multiple warehouses with barcode, serial number, and lot identification alongside low-stock alerts.",
      },
      {
        title: "FIFO & Expiration Discipline",
        detail:
          "Guided issuance prioritizes earliest received stock and items approaching expiration dates to reduce warehouse waste.",
      },
      {
        title: "Auditable Warehouse History",
        detail:
          "Every goods receipt, issuance, transfer, and inventory adjustment is captured in an auditable activity history.",
      },
    ],
  },
  "ez-etax": {
    headline: "Why EZ e-Tax",
    overview:
      "Streamline compliant electronic tax invoice, e-receipt, debit note, and credit note generation, Revenue Department submission, and audit archiving.",
    points: [
      {
        title: "Revenue Department Standard Alignment",
        detail:
          "Automatically format created e-documents into compliant PDF and structured XML files ready for regulatory submission.",
      },
      {
        title: "Direct Electronic Submission",
        detail:
          "Transmit validated tax records electronically to the Revenue Department gateway within a structured workflow.",
      },
      {
        title: "Protected Audit Retrieval",
        detail:
          "Role-based permission controls and rapid archive lookup keep financial tax records secure and inspection-ready.",
      },
    ],
  },
  ezlearning: {
    headline: "Why EZLearning",
    overview:
      "Deliver structured courses, diverse media, pre/post-test assessments, learner analytics, bilingual support, and integrated course enrollment.",
    points: [
      {
        title: "Anywhere Multi-Format Learning",
        detail:
          "Combine structured lessons, training videos, PDFs, and presentations in Thai and English for self-paced enterprise learning.",
      },
      {
        title: "Measurable Comprehension & Analytics",
        detail:
          "Pair pre-tests, post-tests, and interactive quizzes with progress graphs to monitor learner completion and assessment results.",
      },
      {
        title: "End-to-End Course Operations",
        detail:
          "Manage internal learner assignments alongside integrated course sales and payment notification workflows.",
      },
    ],
  },
  ezattendance: {
    headline: "Why EZAttendance",
    overview:
      "Verify mobile and web check-ins against configurable work zones, support flexible shifts, and deliver automated supervisor monitoring and reports.",
    points: [
      {
        title: "Verified Work Zone Attendance",
        detail:
          "Mobile and web check-in/check-out events verify employee coordinates against configurable geofenced work locations.",
      },
      {
        title: "Adaptable Shift & Role Governance",
        detail:
          "Flexible work schedule support and role-based access controls fit office, field, and multi-shift teams.",
      },
      {
        title: "Real-Time Visibility & Reporting",
        detail:
          "Supervisors and HR monitor active check-ins in real time and receive automated attendance history reports by email.",
      },
    ],
  },
};

export const TOTAL_KEY_FEATURES = Object.values(PRODUCT_KEY_FEATURES).reduce(
  (sum, list) => sum + list.length,
  0
);
