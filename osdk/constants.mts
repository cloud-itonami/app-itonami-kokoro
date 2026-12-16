export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kokoro" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kokoro-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kokoromentalhealthsupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKokoro" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kokoro Mental Health Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Non-profit religious-corp mental health support substrate ontology covering peer support circles, grief support sessions, chronic continuity records, acute crisis escalation, referral pathways, and su" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kokoroMentalHealthSupportToRepositoryAnchor",
    "fromObject": "PeerSupportCircle",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kokoroMentalHealthSupportToCanonicalParent",
    "fromObject": "PeerSupportCircle",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/kokoro-mental-health-support-osdk/1" as const;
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
