<template>
  <div class="p-8 text-white">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <TaskViewHeader />
      <!-- Stats -->
      <StatsView :tasks="tasks.items" :total="tasks.getTotal" />
      <!-- Task Form -->
      <TaskForm />

      <!-- Task List -->
      <div class="space-y-4">
        <h2 class="text-xl font-bold">Alle Oppgaver</h2>

        <div v-if="tasks.items.length === 0" class="p-4 bg-gray-800 rounded">
          <p class="text-gray-400">Ingen oppgaver, gjerne lag en oppgave</p>
        </div>

        <div v-for="task in tasks.items" :key="task.id" class="p-4 bg-gray-800 rounded">
          <TaskCard :task="task" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTaskStore } from '@/stores/tasks'
import TaskCard from '@/components/TaskCard.vue'
import TaskViewHeader from '@/components/TaskViewHeader.vue'
import StatsView from '@/components/StatsView.vue'
import TaskForm from '@/components/TaskForm.vue'

const router = useRouter()
const tasks = useTaskStore()

onMounted(async () => {
  try {
    await tasks.getTasks('', 50, 0)
    console.log('Tasks loaded on mount')
  } catch (error) {
    console.error('Failed to load tasks:', error)
    router.push('/login')
  }
})
</script>
