import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kokoro under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPeerSupportCircle = defineObject({
  apiName: "PeerSupportCircle",
  displayName: "Peer Support Circle",
  pluralDisplayName: "Peer Support Circles",
  description: "A community-discerned multi-generational peer support group within the kokoro substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    circleName: str(),
    generationSpan: int(),
    isActive: bool(),
    lastMeetingAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGriefSupportSession = defineObject({
  apiName: "GriefSupportSession",
  displayName: "Grief Support Session",
  pluralDisplayName: "Grief Support Sessions",
  description: "A post-funeral grief support session governed by the musubi TIGHT protocol.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionTitle: str(),
    participantCount: int(),
    isCompleted: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChronicContinuityRecord = defineObject({
  apiName: "ChronicContinuityRecord",
  displayName: "Chronic Continuity Record",
  pluralDisplayName: "Chronic Continuity Records",
  description: "A longitudinal record tracking chronic mental health continuity under the iyashi cross-actor TIGHT protocol.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carePathway: str(),
    reviewIntervalDays: int(),
    isOptIn: bool(),
    lastReviewAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAcuteCrisisEscalation = defineObject({
  apiName: "AcuteCrisisEscalation",
  displayName: "Acute Crisis Escalation",
  pluralDisplayName: "Acute Crisis Escalations",
  description: "An emergency escalation event triggered by mitate G5 crisis keywords.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    triggerKeyword: str(),
    severityLevel: int(),
    isResolved: bool(),
    escalatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReferralPathway = defineObject({
  apiName: "ReferralPathway",
  displayName: "Referral Pathway",
  pluralDisplayName: "Referral Pathways",
  description: "A counseling referral pathway connecting to external licensed practitioners via the chigiri UPL-equivalent pattern.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referralType: str(),
    externalOrgId: str(),
    isPublicFund: bool(),
    initiatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupportLine = defineObject({
  apiName: "SupportLine",
  displayName: "Support Line",
  pluralDisplayName: "Support Lines",
  description: "A registered support line entry seeded from the registry for crisis and chronic care contact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lineName: str(),
    contactNumber: str(),
    isVerified: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCircleSessions = defineLink({
  apiName: "circleSessions",
  one: {
    object: objPeerSupportCircle,
    metadata: {
      apiName: "griefSessions",
      displayName: "griefSessions",
      pluralDisplayName: "griefSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGriefSupportSession,
    metadata: {
      apiName: "hostingCircle",
      displayName: "hostingCircle",
      pluralDisplayName: "hostingCircle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContinuityEscalations = defineLink({
  apiName: "continuityEscalations",
  one: {
    object: objChronicContinuityRecord,
    metadata: {
      apiName: "escalationEvents",
      displayName: "escalationEvents",
      pluralDisplayName: "escalationEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcuteCrisisEscalation,
    metadata: {
      apiName: "continuityRecord",
      displayName: "continuityRecord",
      pluralDisplayName: "continuityRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrisisReferrals = defineLink({
  apiName: "crisisReferrals",
  one: {
    object: objAcuteCrisisEscalation,
    metadata: {
      apiName: "referralPathways",
      displayName: "referralPathways",
      pluralDisplayName: "referralPathways",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReferralPathway,
    metadata: {
      apiName: "escalationEvent",
      displayName: "escalationEvent",
      pluralDisplayName: "escalationEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPathwaySupportLines = defineLink({
  apiName: "pathwaySupportLines",
  one: {
    object: objReferralPathway,
    metadata: {
      apiName: "supportLines",
      displayName: "supportLines",
      pluralDisplayName: "supportLines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupportLine,
    metadata: {
      apiName: "referralPathway",
      displayName: "referralPathway",
      pluralDisplayName: "referralPathway",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCircleContinuity = defineLink({
  apiName: "circleContinuity",
  one: {
    object: objPeerSupportCircle,
    metadata: {
      apiName: "continuityRecords",
      displayName: "continuityRecords",
      pluralDisplayName: "continuityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChronicContinuityRecord,
    metadata: {
      apiName: "supportingCircle",
      displayName: "supportingCircle",
      pluralDisplayName: "supportingCircle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenSupportCircle = defineCreateObjectAction({
  objectType: objPeerSupportCircle,
  apiName: "open-support-circle",
  displayName: "Open Support Circle",
  description: "Creates and activates a new peer support circle within the kokoro substrate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    circleName: reqStr(),
    generationSpan: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteGriefSession = defineCreateObjectAction({
  objectType: objGriefSupportSession,
  apiName: "complete-grief-session",
  displayName: "Complete Grief Session",
  description: "Marks a grief support session as completed under the musubi TIGHT protocol.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionTitle: reqStr(),
    participantCount: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateCrisisEvent = defineCreateObjectAction({
  objectType: objAcuteCrisisEscalation,
  apiName: "escalate-crisis-event",
  displayName: "Escalate Crisis Event",
  description: "Initiates a G5 acute crisis escalation based on trigger keyword detection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    triggerKeyword: reqStr(),
    severityLevel: reqInt(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateReferralPathway = defineCreateObjectAction({
  objectType: objReferralPathway,
  apiName: "initiate-referral-pathway",
  displayName: "Initiate Referral Pathway",
  description: "Creates a counseling referral to an external licensed practitioner via the chigiri pattern.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referralType: reqStr(),
    externalOrgId: reqStr(),
    isPublicFund: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySupportLine = defineCreateObjectAction({
  objectType: objSupportLine,
  apiName: "verify-support-line",
  displayName: "Verify Support Line",
  description: "Marks a registered support line as verified in the registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lineName: reqStr(),
    contactNumber: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
