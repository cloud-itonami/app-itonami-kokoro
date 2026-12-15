export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kokoro" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kokoro-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kokorosupportsubstrate" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKokoro" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kokoro Mental Health Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for a non-profit religious-corp mental health support substrate covering peer support circles, grief support, chronic continuity, crisis escalation, and counseling referral pathways." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kokoro-support-substrate-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PeerSupportCircle": "entityId",
  "GriefSupportSession": "entityId",
  "ChronicContinuityRecord": "entityId",
  "AcuteCrisisEscalation": "entityId",
  "ReferralPathway": "entityId",
  "SupportLine": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-support-circle": {
    "objectType": "PeerSupportCircle",
    "primaryKey": "entityId"
  },
  "complete-grief-session": {
    "objectType": "GriefSupportSession",
    "primaryKey": "entityId"
  },
  "escalate-crisis-event": {
    "objectType": "AcuteCrisisEscalation",
    "primaryKey": "entityId"
  },
  "initiate-referral-pathway": {
    "objectType": "ReferralPathway",
    "primaryKey": "entityId"
  },
  "verify-support-line": {
    "objectType": "SupportLine",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
