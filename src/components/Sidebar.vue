<script setup>
defineProps({
  notes: { type: Array, required: true },
  activeNoteId: { type: String, default: null },
})

const emit = defineEmits(['create', 'delete', 'select'])

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <span class="app-title">MD Editor</span>
      <button class="btn-create" @click="emit('create')">+ Nova Nota</button>
    </div>

    <ul v-if="notes.length" class="note-list">
      <li
        v-for="note in notes"
        :key="note.id"
        class="note-item"
        :class="{ active: note.id === activeNoteId }"
        @click="emit('select', note.id)"
      >
        <div class="note-item-info">
          <span class="note-title">{{ note.title }}</span>
          <span class="note-date">{{ formatDate(note.updatedAt) }}</span>
        </div>
        <button
          class="btn-delete"
          title="Excluir nota"
          @click.stop="emit('delete', note.id)"
        >
          ✕
        </button>
      </li>
    </ul>

    <p v-else class="empty-state">Nenhuma nota ainda.<br />Crie sua primeira!</p>
  </aside>
</template>
