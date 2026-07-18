export interface LifeNote {
  id: string;
  title: string;
  body: string;
  details?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  source: "manual" | "spino" | "calenotes";
}

const LIFE_NOTES_KEY = "pocketflow.builder.notes.v1";

export const loadLifeNotes = (): LifeNote[] => {
  try {
    return JSON.parse(localStorage.getItem(LIFE_NOTES_KEY) || "[]") as LifeNote[];
  } catch {
    return [];
  }
};

export const saveLifeNotes = (notes: LifeNote[]) => {
  localStorage.setItem(LIFE_NOTES_KEY, JSON.stringify(notes));
};
