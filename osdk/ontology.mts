import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPeerSupportCircle = defineObject({
  apiName: "PeerSupportCircle",
  displayName: "Peer Support Circle",
  pluralDisplayName: "Peer Support Circles",
  description: "Community-discerned multi-generational peer support group convened under hagukumi actor governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    circleName: str(),
    facilitatorId: str(),
    maxParticipants: int(),
    isActive: bool(),
    lastSessionAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGriefSupportSession = defineObject({
  apiName: "GriefSupportSession",
  displayName: "Grief Support Session",
  pluralDisplayName: "Grief Support Sessions",
  description: "Post-funeral grief support session governed under musubi TIGHT actor protocol.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionTitle: str(),
    deceasedRelation: str(),
    sessionDurationMinutes: int(),
    isCompleted: bool(),
    scheduledAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChronicContinuityRecord = defineObject({
  apiName: "ChronicContinuityRecord",
  displayName: "Chronic Continuity Record",
  pluralDisplayName: "Chronic Continuity Records",
  description: "Longitudinal chronic mental health continuity record maintained under iyashi cross-actor TIGHT governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carePlanSummary: str(),
    reviewFrequencyDays: int(),
    isStable: bool(),
    lastReviewAt: ts(),
    nextReviewAt: ts(),
    riskLevel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAcuteCrisisEscalation = defineObject({
  apiName: "AcuteCrisisEscalation",
  displayName: "Acute Crisis Escalation",
  pluralDisplayName: "Acute Crisis Escalations",
  description: "Emergency escalation event triggered under mitate G5 crisis keyword protocol.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crisisType: str(),
    severityScore: dbl(),
    isEscalated: bool(),
    reportedAt: ts(),
    escalatedAt: ts(),
    resolvedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReferralPathway = defineObject({
  apiName: "ReferralPathway",
  displayName: "Referral Pathway",
  pluralDisplayName: "Referral Pathways",
  description: "External licensed counselor referral pathway governed under chigiri L5 + UPL-equivalent protocol.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referralDestination: str(),
    referralReason: str(),
    isCompleted: bool(),
    initiatedAt: ts(),
    completedAt: ts(),
    followUpRequired: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupportLine = defineObject({
  apiName: "SupportLine",
  displayName: "Support Line",
  pluralDisplayName: "Support Lines",
  description: "Verified support line entry in the kokoro registry for crisis and chronic care contact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lineName: str(),
    contactNumber: str(),
    isVerified: bool(),
    coverageRegion: str(),
    verifiedAt: ts(),
    operatingHours: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCircleSessions = defineLink({
  apiName: "circleSessions",
  one: {
    object: objPeerSupportCircle,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGriefSupportSession,
    metadata: {
      apiName: "circle",
      displayName: "circle",
      pluralDisplayName: "circle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChronicReferral = defineLink({
  apiName: "chronicReferral",
  one: {
    object: objChronicContinuityRecord,
    metadata: {
      apiName: "referrals",
      displayName: "referrals",
      pluralDisplayName: "referrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReferralPathway,
    metadata: {
      apiName: "chronicRecord",
      displayName: "chronicRecord",
      pluralDisplayName: "chronicRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrisisEscalationToReferral = defineLink({
  apiName: "crisisEscalationToReferral",
  one: {
    object: objAcuteCrisisEscalation,
    metadata: {
      apiName: "referrals",
      displayName: "referrals",
      pluralDisplayName: "referrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReferralPathway,
    metadata: {
      apiName: "escalation",
      displayName: "escalation",
      pluralDisplayName: "escalation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupportLineForCrisis = defineLink({
  apiName: "supportLineForCrisis",
  one: {
    object: objSupportLine,
    metadata: {
      apiName: "escalations",
      displayName: "escalations",
      pluralDisplayName: "escalations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcuteCrisisEscalation,
    metadata: {
      apiName: "supportLine",
      displayName: "supportLine",
      pluralDisplayName: "supportLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupportLineForChronic = defineLink({
  apiName: "supportLineForChronic",
  one: {
    object: objSupportLine,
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
      apiName: "supportLine",
      displayName: "supportLine",
      pluralDisplayName: "supportLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kokoroMentalHealthSupportToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kokoroMentalHealthSupportGovernedRecords",
      displayName: "kokoroMentalHealthSupportGovernedRecords",
      pluralDisplayName: "kokoroMentalHealthSupportGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPeerSupportCircle,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kokoroMentalHealthSupportToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kokoroMentalHealthSupportDomainItems",
      displayName: "kokoroMentalHealthSupportDomainItems",
      pluralDisplayName: "kokoroMentalHealthSupportDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPeerSupportCircle,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionOpenSupportCircle = defineCreateObjectAction({
  objectType: objPeerSupportCircle,
  apiName: "open-support-circle",
  displayName: "Open Support Circle",
  description: "Establishes a new peer support circle under hagukumi governance with facilitator assignment and participant capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    circleName: reqStr(),
    facilitatorId: reqStr(),
    maxParticipants: reqInt(),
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
  description: "Marks a grief support session as completed under musubi TIGHT protocol and records completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionTitle: reqStr(),
    deceasedRelation: reqStr(),
    sessionDurationMinutes: reqInt(),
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
  description: "Triggers mitate G5 emergency escalation for an acute crisis event and records escalation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crisisType: reqStr(),
    severityScore: reqDbl(),
    isEscalated: reqBool(),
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
  description: "Creates a new referral pathway to an external licensed counselor under chigiri L5 governance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referralDestination: reqStr(),
    referralReason: reqStr(),
    isCompleted: reqBool(),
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
  description: "Performs verification of a support line entry and updates the verified status and timestamp.",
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
