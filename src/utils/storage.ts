import { BuilderProject, ReceivedFile, ReceiveSettings, StorageFolder } from "../types";
import { withArchiveTrackerMetadata } from "./archiveTracking";

const FILES_KEY = "pocketflow.builder.files.v1";
const FILE_BLOBS_DB = "pocketflow-builder-blobs";
const FILE_BLOBS_STORE = "files";
const SETTINGS_KEY = "pocketflow.builder.settings.v1";
const STORAGE_FOLDERS_KEY = "pocketflow.builder.folders.v1";
const BUILDER_PROJECTS_KEY = "pocketflow.builder.projects.v1";

const defaultFolders = (): StorageFolder[] => {
  const now = new Date().toISOString();
  return [
    { id: "folder_root", name: "All files", path: "/", parentPath: null, createdAt: now, updatedAt: now },
    { id: "folder_builder", name: "PocketFlow Builder", path: "/pocketflow-builder", parentPath: "/", createdAt: now, updatedAt: now },
  ];
};

const readJson = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const writeJson = (key: string, value: unknown) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const openBlobDb = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(FILE_BLOBS_DB, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(FILE_BLOBS_STORE);
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });

export async function getAllFiles(): Promise<ReceivedFile[]> {
  return readJson<ReceivedFile[]>(FILES_KEY, []);
}

export function getStorageFolders(): StorageFolder[] {
  return readJson<StorageFolder[]>(STORAGE_FOLDERS_KEY, defaultFolders());
}

export function saveStorageFolders(folders: StorageFolder[]): void {
  writeJson(STORAGE_FOLDERS_KEY, folders);
}

export async function saveFileMetadata(file: ReceivedFile): Promise<void> {
  const files = await getAllFiles();
  const tracked = withArchiveTrackerMetadata(file, { app: "builder", niche: "handoff", section: file.category });
  writeJson(FILES_KEY, [tracked, ...files.filter((existing) => existing.id !== file.id)]);
}

export async function saveFileBlob(id: string, blob: Blob): Promise<void> {
  const db = await openBlobDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(FILE_BLOBS_STORE, "readwrite");
    tx.objectStore(FILE_BLOBS_STORE).put(blob, id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function getFileBlobForRecord(file: ReceivedFile): Promise<Blob | null> {
  const db = await openBlobDb();
  const result = await new Promise<Blob | null>((resolve, reject) => {
    const tx = db.transaction(FILE_BLOBS_STORE, "readonly");
    const request = tx.objectStore(FILE_BLOBS_STORE).get(file.id);
    request.onsuccess = () => resolve((request.result as Blob | undefined) || null);
    request.onerror = () => reject(request.error);
  });
  db.close();
  return result;
}

export function saveSettings(settings: ReceiveSettings): void {
  writeJson(SETTINGS_KEY, settings);
}

export function loadSettings(): ReceiveSettings {
  return readJson<ReceiveSettings>(SETTINGS_KEY, {
    requireAcceptBeforeSave: true,
    keepDeclinedHistory: true,
    autoSuggestDestination: true,
    maxSingleFileMb: 50,
    maxBatchSizeMb: 150,
    maxFilesPerBatch: 10,
    allowUnknownSafeFiles: true,
    enableDebugSimulation: true,
  });
}

export function getAllBuilderProjects(): BuilderProject[] {
  return readJson<BuilderProject[]>(BUILDER_PROJECTS_KEY, []);
}

export function saveBuilderProject(project: BuilderProject): void {
  const projects = getAllBuilderProjects();
  writeJson(BUILDER_PROJECTS_KEY, [...projects.filter((existing) => existing.id !== project.id), project]);
}

export function deleteBuilderProject(id: string): void {
  writeJson(BUILDER_PROJECTS_KEY, getAllBuilderProjects().filter((project) => project.id !== id));
}
