<script setup>
import { useNotes } from './composables/useNotes.js'
import Sidebar from './components/Sidebar.vue'
import Editor from './components/Editor.vue'
import Preview from './components/Preview.vue'

const {
  notes,
  activeNoteId,
  activeNote,
  saveStatus,
  createNote,
  deleteNote,
  setActiveNote,
  updateContent,
  exportNote,
} = useNotes()
</script>

<template>
  <div class="app">
    <!-- ── Toolbar ─────────────────────────────────────────────────── -->
    <header class="toolbar">
      <span class="current-title">{{ activeNote?.title ?? 'MD Editor' }}</span>

      <span class="save-status" :class="saveStatus">
        {{ saveStatus === 'saving' ? '● Salvando...' : '✓ Salvo' }}
      </span>

      <button class="btn-export" :disabled="!activeNote" @click="exportNote">
        ⬇ Exportar .md
      </button>
    </header>

    <!-- ── Main (sidebar + editor + preview) ──────────────────────── -->
    <main class="main">
      <Sidebar
        :notes="notes"
        :active-note-id="activeNoteId"
        @create="createNote"
        @delete="deleteNote"
        @select="setActiveNote"
      />

      <!-- Painéis aparecem apenas quando há uma nota ativa -->
      <template v-if="activeNote">
        <Editor :model-value="activeNote.content" @update:model-value="updateContent" />
        <Preview :content="activeNote.content" />
      </template>

      <!-- Estado vazio: nenhuma nota selecionada -->
      <div v-else class="empty-editor">
        <div class="empty-hint">
          <p>Selecione uma nota na barra lateral</p>
          <p>ou crie uma nova para começar.</p>
        </div>
      </div>
    </main>
  </div>
</template>
