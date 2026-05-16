const STORAGE_KEY = 'web_markdown_editor_data'

const DEFAULT_STATE = {
  activeNoteId: null,
  notes: [],
}

/**
 * Carrega o estado salvo do LocalStorage.
 * Retorna o estado padrão se não houver nada salvo ou se o JSON estiver corrompido.
 */
export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : structuredClone(DEFAULT_STATE)
  } catch {
    return structuredClone(DEFAULT_STATE)
  }
}

/**
 * Persiste o estado completo da aplicação no LocalStorage.
 * @param {{ activeNoteId: string|null, notes: Array }} state
 */
export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}
