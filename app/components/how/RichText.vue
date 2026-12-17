<script setup lang="ts">
const props = defineProps<{ text: string }>()

interface Span { text: string, strong: boolean }
type Node = { type: 'line', spans: Span[] } | { type: 'list', items: Span[][] }

const spans = (line: string): Span[] =>
  line.split('**')
    .map((text, i) => ({ text, strong: i % 2 === 1 }))
    .filter(span => span.text)

const nodes = computed(() => {
  const out: Node[] = []
  for (const line of props.text.split('\n')) {
    if (line.startsWith('- ')) {
      const last = out.at(-1)
      if (last?.type === 'list') last.items.push(spans(line.slice(2)))
      else out.push({ type: 'list', items: [spans(line.slice(2))] })
    }
    else out.push({ type: 'line', spans: spans(line) })
  }
  return out
})
</script>

<template>
  <div class="rich">
    <template v-for="(node, i) in nodes" :key="i">
      <ul v-if="node.type === 'list'">
        <li v-for="(item, j) in node.items" :key="j">
          <component :is="span.strong ? 'strong' : 'span'" v-for="(span, k) in item" :key="k">{{ span.text }}</component>
        </li>
      </ul>
      <p v-else>
        <component :is="span.strong ? 'strong' : 'span'" v-for="(span, k) in node.spans" :key="k">{{ span.text }}</component>
      </p>
    </template>
  </div>
</template>

<style scoped>
.rich { font-size: 16px; line-height: 24px; }
.rich ul { padding-left: 24px; }
.rich ul + p { margin-top: 8px; }
.rich strong { font-weight: 600; }
</style>
