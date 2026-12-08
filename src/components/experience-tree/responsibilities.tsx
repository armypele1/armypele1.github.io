import { ReactNode } from "react";

export interface Highlight {
  title: string;
  /** One-line takeaway shown while the highlight is collapsed */
  short: string;
  content: ReactNode;
}

export const highlightKey = (companyName: string, title: string) =>
  `${companyName}:${title}`;

const em = "text-primary";

export const circadacareHighlights: Highlight[] = [
  {
    title: "Unified Web & Mobile App",
    short: "Built from scratch; shipped to iOS and Android with live updates",
    content: (
      <>
        Built a <strong className={em}>unified web and mobile app from the ground up</strong>{" "}
        (React 19, Capacitor, TanStack), with role-based views for families,
        carers and admins, SSO and push notifications. Shipped to the App Store
        and Google Play through a CI/CD pipeline with over-the-air live updates.
      </>
    ),
  },
  {
    title: "Device Security & PKI",
    short: "Per-device certificates and mTLS across the IoT fleet",
    content: (
      <>
        Designed and implemented <strong className={em}>per-device certificates and mTLS</strong> for
        the IoT fleet, with in-field enrolment and rotation, KMS-backed firmware
        signing, and an HSM-backed, air-gapped factory provisioning tool.
        Supports EN 18031 and UK PSTI compliance.
      </>
    ),
  },
  {
    title: "Data Modelling & Access Control",
    short: "Hierarchical RBAC from organisations down to family members",
    content: (
      <>
        Designed and implemented a{" "}
        <strong className={em}>granular hierarchical RBAC system</strong>{" "}
        spanning organisations, care homes, residents and family members,
        backed by relational integrity in PostgreSQL.
      </>
    ),
  },
  {
    title: "Analytics Performance",
    short: "~200× throughput, with queries down from 3s to 21ms",
    content: (
      <>
        Re-architected resident behaviour analytics around pre-aggregated
        PostgreSQL rollups, cutting query latency from 3s to 21ms and{" "}
        <strong className={em}>increasing throughput ~200×</strong> on a 13M-row benchmark.
      </>
    ),
  },
  {
    title: "Device Fleet Platform",
    short: "Dedicated device ingest service and firmware rollouts by hardware revision",
    content: (
      <>
        Built the backend foundations for managing the device fleet: a
        dedicated ingest service that separates high-volume device traffic
        from the user-facing API, and a{" "}
        <strong className={em}>firmware registry</strong> that rolls out
        updates by hardware revision.
      </>
    ),
  },
  {
    title: "Security Hardening",
    short: "Strengthened access controls and automated security testing",
    content: (
      <>
        <strong className={em}>Led platform-wide security hardening</strong>,
        strengthening access controls and data protection, introducing
        automated security testing, and restructuring cloud infrastructure
        around time-limited admin access.
      </>
    ),
  },
  {
    title: "Backend Overhaul",
    short: "~50 Cloud Functions consolidated into 4 Cloud Run services",
    content: (
      <>
        Rebuilt backend services after the migration from Firestore to
        PostgreSQL,{" "}
        <strong className={em}>
          consolidating ~50 Cloud Functions into 4 Cloud Run services
        </strong>{" "}
        and simplifying the execution model to improve scalability,
        observability and maintainability.
      </>
    ),
  },
  {
    title: "Cost Reduction",
    short: "~43% lower per-device running costs, tested at 10k devices",
    content: (
      <>
        Led load and soak testing of 10,000 mocked IoT devices with zero request
        failures, resolved system bottlenecks, and{" "}
        <strong className={em}>reduced per-device running costs by ~43%</strong> through database,
        service and pipeline optimisations.
      </>
    ),
  },
  {
    title: "Device Commissioning",
    short: "Bluetooth and NFC device setup, including a native NFC plugin",
    content: (
      <>
        <strong className={em}>Built Bluetooth and NFC commissioning flows</strong> for IoT devices,
        including a custom native Capacitor NFC plugin (Swift/Kotlin). Deployed
        to the Android and iOS stores.
      </>
    ),
  },
];

export const advancedHighlights: Highlight[] = [
  {
    title: "Test Plans",
    short: "Test plans for a business management tool",
    content: (
      <>
        <strong className={em}>Designed comprehensive test plans</strong> for a business management
        tool.
      </>
    ),
  },
  {
    title: "Quality Assurance",
    short: "Reviewed quality specifications",
    content: (
      <>
        <strong className={em}>Reviewed quality specifications</strong> and provided feedback on areas
        of potential concern.
      </>
    ),
  },
];
