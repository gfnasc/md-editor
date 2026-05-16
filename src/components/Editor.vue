<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue'])

// Estado local evita que o Vue reescreva o DOM a cada keystroke,
// o que causaria o cursor pular de posição.
const localValue = ref(props.modelValue)

// Sincroniza quando a nota ativa muda externamente (ex: trocar de nota)
watch(
  () => props.modelValue,
  (incoming) => {
    if (incoming !== localValue.value) localValue.value = incoming
  },
)

function onInput(event) {
  localValue.value = event.target.value
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <section class="editor-pane">
    <div class="pane-header">Markdown</div>
    <textarea
      class="editor"
      :value="localValue"
      placeholder="Comece a escrever em Markdown...&#10;&#10;# Título&#10;**negrito**, *itálico*&#10;- item de lista"
      spellcheck="false"
      @input="onInput"
    />
  </section>
</template>
