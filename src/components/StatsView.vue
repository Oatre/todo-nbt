<template>
  <div class="mb-8 p-4 bg-gray-800 rounded">
    <p class="text-lg">
      Totalt antall oppgaver: <strong>{{ total }}</strong>
    </p>
    <p class="text-sm text-gray-400">Oppgaver som fortsatt ikke er begynt: {{ todoCount }}</p>
    <p class="text-sm text-gray-400">Oppgaver som er begynt: {{ inProgressCount }}</p>
    <p class="text-sm text-gray-400">Oppgaver som er ferdige: {{ completedCount }}</p>
  </div>
</template>

<script setup lang="ts">
import type { Task } from '@/stores/tasks'
import { computed } from 'vue'

const props = defineProps<{
  tasks: Task[]
  total: number
}>()

const todoCount = computed(() => {
  return props.tasks.filter((task) => task.status === 'todo').length
})

const inProgressCount = computed(() => {
  return props.tasks.filter((task) => task.status === 'doing').length
})

const completedCount = computed(() => {
  return props.tasks.filter((task) => task.status === 'done').length
})
</script>
