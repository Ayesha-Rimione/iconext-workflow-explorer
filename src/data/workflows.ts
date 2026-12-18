import type { WorkflowProduct } from "@/src/types/workflow";
import { PRODUCT_KEY_FEATURES, PRODUCT_WHY_SECTION } from "@/src/data/features";

type BaseWorkflowProduct = Omit<WorkflowProduct, "keyFeatures" | "whyProduct">;

const BASE_WORKFLOW_PRODUCTS: BaseWorkflowProduct[] = [
  {
    id: "ezdocument",
    name: "EZDocument",
    category: "Document Management System",
    description: "Document Management System",
    summary:
      "Centralize multi-channel document intake, structured categorization, role-based access control, rapid retrieval, and usage monitoring.",
    accent: "#9333EA",
    accentSoft: "rgba(147, 51, 234, 0.16)",
    route: "/workflows/ezdocument",
    sourceReference: "ICONEXT Product Documentation — EZDocument",
    workflowSteps: [
      {
        id: "ezdoc-1",
        order: 1,
        title: "Upload documents from multiple channels",
        shortTitle: "Multi-Channel Upload",
        description:
          "Documents originating from scanners, local workstations, email attachments, and web portals enter the centralized EZDocument repository.",
        actor: null,
        illustration: "ezdoc-upload",
        visualFocus: "Multi-channel document files converging into central storage",
      },
      {
        id: "ezdoc-2",
        order: 2,
        title: "Systematically organize and categorize documents",
        shortTitle: "Organize & Categorize",
        description:
          "Incoming files are sorted into structured folder hierarchies and tagged by document category for consistent enterprise filing.",
        actor: null,
        illustration: "ezdoc-organize",
        visualFocus: "Automated sorting into structured folders and categories",
      },
      {
        id: "ezdoc-3",
        order: 3,
        title: "Control access through role-based permissions",
        shortTitle: "Role-Based Access",
        description:
          "Repository access is governed by role-based permission rules so users can view or handle only authorized document sets.",
        actor: null,
        illustration: "ezdoc-permissions",
        visualFocus: "Security shield and role permission matrix verification",
      },
      {
        id: "ezdoc-4",
        order: 4,
        title: "Quickly search and retrieve documents",
        shortTitle: "Search & Retrieve",
        description:
          "Authorized personnel locate and retrieve stored records rapidly using indexed search across document titles and categories.",
        actor: null,
        illustration: "ezdoc-search",
        visualFocus: "Search lens scanning indexed document cards",
      },
      {
        id: "ezdoc-5",
        order: 5,
        title: "Monitor and track document usage and activity",
        shortTitle: "Monitor Usage & Activity",
        description:
          "Document views, downloads, and handling events are recorded in an activity monitor for traceability across the lifecycle.",
        actor: null,
        illustration: "ezdoc-monitor",
        visualFocus: "Audit and activity screen logging document events",
      },
    ],
  },
  {
    id: "ezbooking",
    name: "EZBooking",
    category: "Enterprise Fleet Booking",
    description: "Car Booking System for Modern Enterprises",
    summary:
      "Coordinate corporate vehicle reservations from date and vehicle selection through supervisor approval, admin dispatch, status updates, and usage tracking.",
    accent: "#FF8500",
    accentSoft: "rgba(255, 133, 0, 0.16)",
    route: "/workflows/ezbooking",
    sourceReference: "ICONEXT Product Documentation — EZBooking",
    workflowSteps: [
      {
        id: "ezbook-1",
        order: 1,
        title: "Choose preferred date, time and vehicle",
        shortTitle: "Select Date & Vehicle",
        description:
          "Requesters select their desired trip date, departure and return schedule, and an available enterprise vehicle from the booking interface.",
        actor: null,
        illustration: "ezbook-select",
        visualFocus: "Calendar time-slot selection paired with vehicle card",
      },
      {
        id: "ezbook-2",
        order: 2,
        title: "Booking requests are reviewed and approved by supervisors",
        shortTitle: "Supervisor Approval",
        description:
          "Submitted booking requests route directly to supervisors for review and official approval before vehicle dispatch.",
        actor: "Supervisors",
        illustration: "ezbook-supervisor",
        visualFocus: "Request travelling to supervisor with approval stamp",
      },
      {
        id: "ezbook-3",
        order: 3,
        title: "Admins coordinate and confirm vehicle and driver details",
        shortTitle: "Driver & Vehicle Dispatch",
        description:
          "Once approved, administrators coordinate fleet logistics and confirm specific vehicle and assigned driver details for the trip.",
        actor: "Admins",
        illustration: "ezbook-admin",
        visualFocus: "Admin pairing confirmed vehicle and driver credentials",
      },
      {
        id: "ezbook-4",
        order: 4,
        title: "Real-time booking status updates for stakeholders",
        shortTitle: "Stakeholder Updates",
        description:
          "Requesters, drivers, and coordinators receive immediate booking status updates as reservations progress through confirmation.",
        actor: "Stakeholders",
        illustration: "ezbook-updates",
        visualFocus: "Notification signals radiating to connected stakeholders",
      },
      {
        id: "ezbook-5",
        order: 5,
        title: "Comprehensive vehicle usage and status tracking",
        shortTitle: "Vehicle Usage Tracking",
        description:
          "Enterprise teams monitor active fleet trips, vehicle availability, and recorded usage across the entire booking lifecycle.",
        actor: null,
        illustration: "ezbook-tracking",
        visualFocus: "Moving vehicle along route with live status monitor",
      },
    ],
  },
  {
    id: "ezapprove",
    name: "EZApprove",
    category: "Approval Workflow Automation",
    description: "Workflow Management System for Approval Processes",
    summary:
      "Design digital forms, map approval routes, enable online employee submissions, trigger automated email alerts, and route approvals through supervisors.",
    accent: "#D97706",
    accentSoft: "rgba(217, 119, 6, 0.16)",
    route: "/workflows/ezapprove",
    sourceReference: "ICONEXT Product Documentation — EZApprove",
    workflowSteps: [
      {
        id: "ezapp-1",
        order: 1,
        title: "Create customized online forms",
        shortTitle: "Build Online Forms",
        description:
          "Administrators assemble tailored digital request forms with the exact fields required for each internal business process.",
        actor: null,
        illustration: "ezapp-forms",
        visualFocus: "Modular digital form fields snapping into template",
      },
      {
        id: "ezapp-2",
        order: 2,
        title: "Configure approval workflows and assign approvers",
        shortTitle: "Configure Approval Flow",
        description:
          "Approval chains are defined step by step, linking each form type to its designated approvers in sequence.",
        actor: "Designated Approvers",
        illustration: "ezapp-configure",
        visualFocus: "Sequential approval nodes being linked and assigned",
      },
      {
        id: "ezapp-3",
        order: 3,
        title: "Enable employees to submit requests online",
        shortTitle: "Submit Online Request",
        description:
          "Employees complete and submit digital request forms online from anywhere without relying on paper routing.",
        actor: "Employees",
        illustration: "ezapp-submit",
        visualFocus: "Completed digital request sliding into workflow queue",
      },
      {
        id: "ezapp-4",
        order: 4,
        title: "Send automated email notifications",
        shortTitle: "Email Notifications",
        description:
          "Upon submission and stage transitions, the system dispatches automated email notifications to keep approvers informed.",
        actor: null,
        illustration: "ezapp-email",
        visualFocus: "Automated email envelopes dispatching to approver inbox",
      },
      {
        id: "ezapp-5",
        order: 5,
        title: "Route approvals through designated supervisors",
        shortTitle: "Supervisor Routing",
        description:
          "Requests progress sequentially through each designated supervisor until the documented approval sequence is complete.",
        actor: "Designated Supervisors",
        illustration: "ezapp-route",
        visualFocus: "Sequential approval handoff across supervisor checkpoints",
      },
    ],
  },
  {
    id: "ezhr",
    name: "EZHR",
    category: "Human Resources & Leave",
    description: "Employee Information and Leave Management System",
    summary:
      "Maintain secure employee profiles, empower employee self-service updates, process leave requests through supervisor approval, and surface HR insights.",
    accent: "#EAB308",
    accentSoft: "rgba(234, 179, 8, 0.16)",
    route: "/workflows/ezhr",
    sourceReference: "ICONEXT Product Documentation — EZHR",
    workflowSteps: [
      {
        id: "ezhr-1",
        order: 1,
        title: "Securely store employee information",
        shortTitle: "Store Employee Records",
        description:
          "Core personnel profiles, employment records, and organizational details are housed inside a centralized secure HR database.",
        actor: null,
        illustration: "ezhr-store",
        visualFocus: "Employee profile card entering protected HR system",
      },
      {
        id: "ezhr-2",
        order: 2,
        title: "Employees manage their data through the system",
        shortTitle: "Employee Self-Service",
        description:
          "Staff review and update their own personal information directly within the self-service portal.",
        actor: "Employees",
        illustration: "ezhr-selfservice",
        visualFocus: "Interactive employee profile fields updating cleanly",
      },
      {
        id: "ezhr-3",
        order: 3,
        title: "Submit leave and other requests for approval",
        shortTitle: "Submit Leave Requests",
        description:
          "Employees select leave dates and submit leave or HR requests electronically into the approval pipeline.",
        actor: "Employees",
        illustration: "ezhr-leave",
        visualFocus: "Leave request card with calendar dates dispatching",
      },
      {
        id: "ezhr-4",
        order: 4,
        title: "Supervisors review and approve requests",
        shortTitle: "Supervisor Review",
        description:
          "Supervisors inspect pending leave and personnel requests and record approvals promptly.",
        actor: "Supervisors",
        illustration: "ezhr-approve",
        visualFocus: "Request card arriving at supervisor review desk",
      },
      {
        id: "ezhr-5",
        order: 5,
        title: "View insights on a dashboard",
        shortTitle: "HR Insights Dashboard",
        description:
          "HR teams visualize workforce records, leave calendars, and summary insights from a unified dashboard.",
        actor: null,
        illustration: "ezhr-dashboard",
        visualFocus: "HR dashboard displaying illustrative charts and calendar",
      },
    ],
  },
  {
    id: "ezstock",
    name: "EZStock",
    category: "Warehouse & Inventory",
    description: "Stock Management System for Modern Warehouses",
    summary:
      "Register SKU details, execute receipts/issuance/transfers, track stock levels, enforce FIFO & expiry-based picking, and analyze inventory via dashboard.",
    accent: "#C84B31",
    accentSoft: "rgba(200, 75, 49, 0.16)",
    route: "/workflows/ezstock",
    sourceReference: "ICONEXT Product Documentation — EZStock",
    workflowSteps: [
      {
        id: "ezstock-1",
        order: 1,
        title: "Record product information and details",
        shortTitle: "Record Product Details",
        description:
          "Warehouse teams register product items, SKUs, and specifications so every inventory unit is tracked accurately.",
        actor: null,
        illustration: "ezstock-record",
        visualFocus: "Product boxes receiving barcode and item labels",
      },
      {
        id: "ezstock-2",
        order: 2,
        title: "Manage goods receipt, issuance and transfers",
        shortTitle: "Receipt, Issue & Transfer",
        description:
          "All inbound receipts, outbound stock issuances, and inter-location warehouse transfers are recorded systematically.",
        actor: null,
        illustration: "ezstock-movement",
        visualFocus: "Inbound and outbound movement of warehouse goods",
      },
      {
        id: "ezstock-3",
        order: 3,
        title: "Track product status and inventory levels",
        shortTitle: "Track Stock Levels",
        description:
          "Teams monitor stock quantities and current item statuses across warehouse storage shelves.",
        actor: null,
        illustration: "ezstock-levels",
        visualFocus: "Warehouse rack showing shelf inventory quantity bars",
      },
      {
        id: "ezstock-4",
        order: 4,
        title: "Recommend stock issuance based on FIFO and expiration dates",
        shortTitle: "FIFO & Expiry Guidance",
        description:
          "The system guides picking order by recommending the earliest received stock (FIFO) and prioritizing items nearing expiration.",
        actor: null,
        illustration: "ezstock-fifo",
        visualFocus: "Earliest batch moving out first with expiry markers",
      },
      {
        id: "ezstock-5",
        order: 5,
        title: "Summarize and analyze inventory data via dashboard",
        shortTitle: "Inventory Dashboard",
        description:
          "Inventory movements, stock balances, and batch analytics are consolidated in an executive warehouse dashboard.",
        actor: null,
        illustration: "ezstock-dashboard",
        visualFocus: "Warehouse summary dashboard with stock movement charts",
      },
    ],
  },
  {
    id: "ez-etax",
    name: "EZ e-Tax",
    category: "Electronic Tax Compliance",
    description: "E-Tax Invoice and E-Receipt System for Regulatory Compliance",
    summary:
      "Create electronic tax invoices and receipts, format compliant PDF/XML files, transmit to the Revenue Department, and archive for audit.",
    accent: "#6366F1",
    accentSoft: "rgba(99, 102, 241, 0.16)",
    route: "/workflows/ez-etax",
    sourceReference: "ICONEXT Product Documentation — EZ e-Tax",
    workflowSteps: [
      {
        id: "etax-1",
        order: 1,
        title: "Create e-tax invoices and e-receipts",
        shortTitle: "Create E-Tax Documents",
        description:
          "Accounting teams issue electronic tax invoices and e-receipts with structured transaction and tax line items.",
        actor: null,
        illustration: "etax-create",
        visualFocus: "Tax invoice and e-receipt document assembly",
      },
      {
        id: "etax-2",
        order: 2,
        title: "Generate documents aligned with Revenue Department standards",
        shortTitle: "PDF & XML Standards",
        description:
          "Each document is converted into compliant PDF and structured XML representations meeting Revenue Department specifications.",
        actor: null,
        illustration: "etax-standards",
        visualFocus: "Invoice transforming into signed PDF and XML files",
      },
      {
        id: "etax-3",
        order: 3,
        title: "Submit data electronically to the Revenue Department",
        shortTitle: "Electronic Submission",
        description:
          "Validated electronic tax records are transmitted directly to the Revenue Department gateway.",
        actor: null,
        illustration: "etax-submit",
        visualFocus: "Encrypted document transmission to Revenue Department",
      },
      {
        id: "etax-4",
        order: 4,
        title: "Securely store and retrieve documents for audit and review",
        shortTitle: "Audit Archive & Retrieval",
        description:
          "Submitted e-tax invoices and receipts remain securely archived for fast search, verification, and regulatory audit review.",
        actor: null,
        illustration: "etax-archive",
        visualFocus: "Secure tax vault with instant audit retrieval",
      },
    ],
  },
  {
    id: "ezlearning",
    name: "EZLearning",
    category: "Enterprise E-Learning",
    description: "E-Learning System for Anywhere Learning",
    summary:
      "Author courses and lessons, upload rich learning media, enroll learners, administer quizzes, and track learning progress.",
    accent: "#7C3AED",
    accentSoft: "rgba(124, 58, 237, 0.16)",
    route: "/workflows/ezlearning",
    sourceReference: "ICONEXT Product Documentation — EZLearning",
    workflowSteps: [
      {
        id: "ezlearn-1",
        order: 1,
        title: "Create and manage courses and lessons",
        shortTitle: "Create Courses & Lessons",
        description:
          "Instructors and training coordinators structure curriculum modules and organize lessons inside the course builder.",
        actor: null,
        illustration: "ezlearn-courses",
        visualFocus: "Course syllabus and lesson blocks being organized",
      },
      {
        id: "ezlearn-2",
        order: 2,
        title: "Upload videos and learning materials",
        shortTitle: "Upload Learning Media",
        description:
          "Training videos, PDF guides, and reference materials are uploaded directly into each course module.",
        actor: null,
        illustration: "ezlearn-upload",
        visualFocus: "Video player and PDF documents streaming into lesson",
      },
      {
        id: "ezlearn-3",
        order: 3,
        title: "Assign learners to courses",
        shortTitle: "Assign Learners",
        description:
          "Employees and learner groups are enrolled into assigned training courses for self-paced completion.",
        actor: "Learners",
        illustration: "ezlearn-assign",
        visualFocus: "Learner profile cards linking into course screen",
      },
      {
        id: "ezlearn-4",
        order: 4,
        title: "Develop quizzes and assess learner performance",
        shortTitle: "Quizzes & Assessment",
        description:
          "Learners complete interactive quizzes so the platform can evaluate comprehension and performance.",
        actor: "Learners",
        illustration: "ezlearn-quiz",
        visualFocus: "Interactive quiz choices and assessment evaluation",
      },
      {
        id: "ezlearn-5",
        order: 5,
        title: "Track learning progress and results",
        shortTitle: "Track Progress & Results",
        description:
          "Course completion rates and assessment outcomes are tracked on a unified learning progress view.",
        actor: null,
        illustration: "ezlearn-progress",
        visualFocus: "Animated learning progress chart and completion ring",
      },
    ],
  },
  {
    id: "ezattendance",
    name: "EZAttendance",
    category: "Smart Workforce Attendance",
    description: "Smart Attendance System for Modern Workforce",
    summary:
      "Capture mobile/web check-in and check-out events, verify work zone location, enable supervisor/HR monitoring, and send automated email reports.",
    accent: "#15803D",
    accentSoft: "rgba(21, 128, 61, 0.18)",
    route: "/workflows/ezattendance",
    sourceReference: "ICONEXT Product Documentation — EZAttendance",
    workflowSteps: [
      {
        id: "ezatt-1",
        order: 1,
        title: "Mobile/web check-in and check-out tracking",
        shortTitle: "Mobile & Web Check-In",
        description:
          "Employees record shift start and end times effortlessly using mobile devices or web browsers.",
        actor: null,
        illustration: "ezatt-checkin",
        visualFocus: "Mobile attendance tap with active timestamp clock",
      },
      {
        id: "ezatt-2",
        order: 2,
        title: "Location and work zone verification",
        shortTitle: "Work Zone Verification",
        description:
          "Check-in coordinates are validated against designated office or field work zones via geofence verification.",
        actor: null,
        illustration: "ezatt-zone",
        visualFocus: "Location pin pulsing inside verified geofence boundary",
      },
      {
        id: "ezatt-3",
        order: 3,
        title: "Real-time monitoring by supervisors and HR",
        shortTitle: "Supervisor & HR Monitoring",
        description:
          "Supervisors and HR personnel monitor team attendance logs and verified check-in statuses as shifts begin.",
        actor: "Supervisors and HR",
        illustration: "ezatt-monitor",
        visualFocus: "HR and supervisor attendance monitoring console",
      },
      {
        id: "ezatt-4",
        order: 4,
        title: "Automated email reporting",
        shortTitle: "Automated Email Reports",
        description:
          "Attendance summaries are compiled and delivered automatically via scheduled email reports.",
        actor: null,
        illustration: "ezatt-email",
        visualFocus: "Compiled attendance report dispatching via email",
      },
    ],
  },
];

export const WORKFLOW_PRODUCTS: WorkflowProduct[] = BASE_WORKFLOW_PRODUCTS.map(
  (product) => ({
    ...product,
    keyFeatures: PRODUCT_KEY_FEATURES[product.id],
    whyProduct: PRODUCT_WHY_SECTION[product.id],
  })
);

export const TOTAL_DOCUMENTED_STEPS = WORKFLOW_PRODUCTS.reduce(
  (sum, product) => sum + product.workflowSteps.length,
  0
);

export function getProductBySlug(slug: string): WorkflowProduct | undefined {
  return WORKFLOW_PRODUCTS.find((p) => p.id === slug);
}
