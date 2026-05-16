<script setup>
import { computed } from 'vue'
import { parseMarkdown } from '../utils/markdown.js'

const props = defineProps({
  content: { type: String, default: '' },
})

const html = computed(() => parseMarkdown(props.content))
</script>

<template>
  <section class="preview-pane">
    <div class="pane-header">Preview</div>
    <!-- v-html renderiza o HTML gerado pelo marked -->
    <div class="preview prose" v-html="html" />
  </section>
</template>
