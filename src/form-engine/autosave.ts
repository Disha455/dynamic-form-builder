const STORAGE_KEY = "dynamic-form-autosave";

export interface AutosavePayload {
  values: Record<string, unknown>;
  errors: Record<string, string | null>;
}

export function saveFormState(data: AutosavePayload) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // fail silently (storage may be unavailable)
  }
}

export function loadFormState(): AutosavePayload | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AutosavePayload;
  } catch {
    return null;
  }
}
