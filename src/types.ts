export type ReceiveStatus =
  | "pending"
  | "accepted"
  | "declined"
  | "blocked"
  | "imported"
  | "failed"
  | "deleted";

export type FileCategory =
  | "dashboard"
  | "builderPackage"
  | "image"
  | "markdown"
  | "csv"
  | "document"
  | "archive"
  | "text"
  | "unknownSafe"
  | "blocked";

export type ImportDestination =
  | "dashboardStudio"
  | "pocketFlowBuilder"
  | "assetsLibrary"
  | "notes"
  | "genericStorage"
  | "keepInInbox";

export interface AuditLogEntry {
  type:
    | "file.detected"
    | "file.validated"
    | "file.blocked"
    | "file.accepted"
    | "file.declined"
    | "file.previewed"
    | "file.importSuggested"
    | "file.imported"
    | "file.deleted"
    | "native.bridgeEvent"
    | "native.saveAccepted"
    | "error";
  at: string;
  detail?: string;
}

export interface ReceivedFile {
  id: string;
  name: string;
  safeName: string;
  extension: string;
  mimeType: string;
  category: FileCategory;
  size: number;
  source: "filePicker" | "dragDrop" | "androidShare" | "downloadsFolder" | "externalDrive" | "nearby" | "debug";
  sourceDeviceName?: string;
  status: ReceiveStatus;
  suggestedDestination: ImportDestination;
  folderPath?: string;
  receivedAt: string;
  acceptedAt?: string;
  declinedAt?: string;
  importedAt?: string;
  deletedAt?: string;
  blockedReason?: string;
  failureReason?: string;
  objectUrl?: string;
  nativeUri?: string;
  appPrivateUri?: string;
  metadata?: {
    dashboardTitle?: string;
    dashboardBlockCount?: number;
    builderProjectName?: string;
    builderBoxCount?: number;
    markdownTitle?: string;
    csvColumns?: string[];
    imageWidth?: number;
    imageHeight?: number;
    zipContainsManifest?: boolean;
    contentPreview?: string;
    parsedJson?: unknown;
    security?: {
      scanStatus?: "clean" | "suspected" | "quarantined" | "blocked" | "overridden";
      threatLevel?: "clean" | "low" | "medium" | "high" | "critical";
      scannedAt?: string;
      scanner?: string;
      reasons?: string[];
      recommendedAction?: string;
      ownerDecisionAt?: string;
      safeReaderRequired?: boolean;
    };
    [key: string]: unknown;
  };
  auditLog: AuditLogEntry[];
}

export interface StorageFolder {
  id: string;
  name: string;
  path: string;
  parentPath: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ReceiveSettings {
  requireAcceptBeforeSave: boolean;
  keepDeclinedHistory: boolean;
  autoSuggestDestination: boolean;
  maxSingleFileMb: number;
  maxBatchSizeMb: number;
  maxFilesPerBatch: number;
  allowUnknownSafeFiles: boolean;
  enableDebugSimulation: boolean;
}

export type BoxType =
  | "appScreen"
  | "backendModule"
  | "database"
  | "apiRoute"
  | "aiAgentTask"
  | "designSystem"
  | "authSecurity"
  | "integration"
  | "testing"
  | "deployment"
  | "documentation"
  | "custom";

export interface BoxPosition {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
}

export interface ArchitectureBox {
  id: string;
  buildOrder?: number;
  title: string;
  type: BoxType;
  objective: string;
  agentPrompt: string;
  implementationInstructions: string;
  dependencies: string;
  deliverables: string;
  acceptanceCriteria: string;
  assets: string;
  linkedArchiveFileIds?: string[];
  linkedLifeNoteIds?: string[];
  notes: string;
  position: BoxPosition;
}

export interface BoxConnection {
  id: string;
  fromId: string;
  toId: string;
}

export interface BuilderProject {
  id: string;
  projectName: string;
  description: string;
  boxes: ArchitectureBox[];
  connections: BoxConnection[];
  createdAt: string;
  updatedAt: string;
}

declare global {
  interface Window {
    PocketFlowReceiveBridge?: {
      notesStartTranscription?: (mode?: string, locale?: string) => Promise<{ ok: boolean; message?: string }>;
      notesStopTranscription?: () => Promise<{ ok: boolean; message?: string }>;
      spinoStartSpeechRecognition?: (locale?: string) => Promise<{ ok: boolean; message?: string }>;
      spinoStopSpeechRecognition?: () => Promise<{ ok: boolean; message?: string }>;
      shareText?: (title: string, text: string) => Promise<{ ok: boolean; message?: string }>;
    };
  }
}
