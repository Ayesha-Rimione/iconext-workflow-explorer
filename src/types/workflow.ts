export type ProductSlug =
  | "ezdocument"
  | "ezbooking"
  | "ezapprove"
  | "ezhr"
  | "ezstock"
  | "ez-etax"
  | "ezlearning"
  | "ezattendance";

export type StepSceneId =
  | "ezdoc-upload"
  | "ezdoc-organize"
  | "ezdoc-permissions"
  | "ezdoc-search"
  | "ezdoc-monitor"
  | "ezbook-select"
  | "ezbook-supervisor"
  | "ezbook-admin"
  | "ezbook-updates"
  | "ezbook-tracking"
  | "ezapp-forms"
  | "ezapp-configure"
  | "ezapp-submit"
  | "ezapp-email"
  | "ezapp-route"
  | "ezhr-store"
  | "ezhr-selfservice"
  | "ezhr-leave"
  | "ezhr-approve"
  | "ezhr-dashboard"
  | "ezstock-record"
  | "ezstock-movement"
  | "ezstock-levels"
  | "ezstock-fifo"
  | "ezstock-dashboard"
  | "etax-create"
  | "etax-standards"
  | "etax-submit"
  | "etax-archive"
  | "ezlearn-courses"
  | "ezlearn-upload"
  | "ezlearn-assign"
  | "ezlearn-quiz"
  | "ezlearn-progress"
  | "ezatt-checkin"
  | "ezatt-zone"
  | "ezatt-monitor"
  | "ezatt-email";

export type FeatureSceneId =
  // A. EZDocument (6)
  | "feat-ezdoc-storage"
  | "feat-ezdoc-search"
  | "feat-ezdoc-share"
  | "feat-ezdoc-rbac"
  | "feat-ezdoc-alerts"
  | "feat-ezdoc-audit"
  // B. EZBooking (6)
  | "feat-ezbook-webmobile"
  | "feat-ezbook-availability"
  | "feat-ezbook-workflows"
  | "feat-ezbook-line"
  | "feat-ezbook-expense"
  | "feat-ezbook-lang"
  // C. EZApprove (6)
  | "feat-ezapp-templates"
  | "feat-ezapp-workflows"
  | "feat-ezapp-dashboard"
  | "feat-ezapp-routing"
  | "feat-ezapp-notifications"
  | "feat-ezapp-analytics"
  // D. EZHR (6)
  | "feat-ezhr-profiles"
  | "feat-ezhr-leave"
  | "feat-ezhr-travel"
  | "feat-ezhr-reporting"
  | "feat-ezhr-calendar"
  | "feat-ezhr-attendance"
  // E. EZStock (6)
  | "feat-ezstock-overview"
  | "feat-ezstock-movement"
  | "feat-ezstock-barcode"
  | "feat-ezstock-fifo"
  | "feat-ezstock-multiwh"
  | "feat-ezstock-history"
  // F. EZ e-Tax (5)
  | "feat-etax-create"
  | "feat-etax-pdfxml"
  | "feat-etax-submit"
  | "feat-etax-storage"
  | "feat-etax-security"
  // G. EZLearning (6)
  | "feat-ezlearn-courses"
  | "feat-ezlearn-media"
  | "feat-ezlearn-quiz"
  | "feat-ezlearn-analytics"
  | "feat-ezlearn-lang"
  | "feat-ezlearn-sales"
  // H. EZAttendance (6)
  | "feat-ezatt-tracking"
  | "feat-ezatt-monitoring"
  | "feat-ezatt-zones"
  | "feat-ezatt-schedules"
  | "feat-ezatt-rbac"
  | "feat-ezatt-reporting";

export interface ProductFeature {
  id: string;
  order: number;
  title: string;
  description: string;
  visualDescription: string;
  sceneId: FeatureSceneId;
}

export interface ProductValuePoint {
  title: string;
  detail: string;
}

export interface WorkflowStep {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  actor: string | null;
  illustration: StepSceneId;
  visualFocus: string;
}

export interface WorkflowProduct {
  id: ProductSlug;
  name: string;
  category: string;
  description: string;
  summary: string;
  accent: string;
  accentSoft: string;
  route: `/workflows/${ProductSlug}`;
  sourceReference: string;
  workflowSteps: WorkflowStep[];
  keyFeatures: ProductFeature[];
  whyProduct: {
    headline: string;
    overview: string;
    points: ProductValuePoint[];
  };
}
