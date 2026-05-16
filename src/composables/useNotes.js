import { ref, computed } from 'vue'
import { loadState, saveState } from '../utils/storage.js'
import { debounce } from '../utils/debounce.js'

/**
 * Composable central da aplicação.
 * Gerencia o estado reativo das notas e expõe todas as operações.
 */
export function useNotes() {
  const { notes: storedNotes, activeNoteId: storedActiveId } = loadState()

  // ── Estado reativo ────────────────────────────────────────────────────────
  const notes = ref(storedNotes)
  const activeNoteId = ref(storedActiveId)
  const saveStatus = ref('saved') // 'saving' | 'saved'

  // Nota ativa derivada — retorna o objeto reativo dentro do array
  const activeNote = computed(() =>
    notes.value.find((n) => n.id === activeNoteId.value) ?? null,
  )

  // ── Persistência ──────────────────────────────────────────────────────────
  function persistState() {
    saveState({ notes: notes.value, activeNoteId: activeNoteId.value })
    saveStatus.value = 'saved'
  }

  // Versão debounced do save — usada pelo auto-save do editor (500 ms)
  const debouncedSave = debounce(persistState, 500)

  // ── Operações de CRUD ────────────────────────────────────────────────────
  function createNote() {
    const note = {
      id: crypto.randomUUID(),
      title: 'Nova Nota',
      content: '',
      updatedAt: new Date().toISOString(),
    }
    notes.value.push(note)
    activeNoteId.value = note.id
    persistState()
  }

  function deleteNote(id) {
    const idx = notes.value.findIndex((n) => n.id === id)
    if (idx === -1) return
    notes.value.splice(idx, 1)
    // Se a nota deletada era a ativa, seleciona a última disponível
    if (activeNoteId.value === id) {
      activeNoteId.value = notes.value.at(-1)?.id ?? null
    }
    persistState()
  }

  function setActiveNote(id) {
    activeNoteId.value = id
    // Salva imediatamente para persistir a nota selecionada
    saveState({ notes: notes.value, activeNoteId: activeNoteId.value })
  }

  // ── Atualização de conteúdo (auto-save com debounce) ────────────────────
  function updateContent(content) {
    if (!activeNote.value) return

    activeNote.value.content = content
    activeNote.value.updatedAt = new Date().toISOString()

    // Auto-title: extrai o título da primeira linha com heading (#)
    const firstLine = content.split('\n')[0]
    activeNote.value.title = firstLine.startsWith('#')
      ? firstLine.replace(/^#+\s*/, '').trim() || 'Nova Nota'
      : 'Nova Nota'

    saveStatus.value = 'saving'
    debouncedSave()
  }

  // ── Exportação ────────────────────────────────────────────────────────────
  function exportNote() {
    if (!activeNote.value) return
    const { title, content } = activeNote.value
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `${title}.md`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return {
    notes,
    activeNoteId,
    activeNote,
    saveStatus,
    createNote,
    deleteNote,
    setActiveNote,
    updateContent,
    exportNote,
  }
}
