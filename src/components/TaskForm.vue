<template>
  <div class="mb-8 p-6 bg-gray-800 rounded">
    <h2 class="text-xl font-bold mb-4">Lag en ny oppgave</h2>
    <form @submit.prevent="handleCreate" class="space-y-3">
      <input
        v-model="newTask.title"
        type="text"
        placeholder="Tittel"
        required
        class="w-full px-3 py-2 bg-gray-700 rounded text-white"
      />
      <textarea
        v-model="newTask.description"
        placeholder="Beskrivelse"
        required
        class="w-full px-3 py-2 bg-gray-700 rounded text-white"
        rows="3"
      ></textarea>
      <select v-model="newTask.status" class="w-full px-3 py-2 bg-gray-700 rounded text-white">
        <option value="todo">Ikke startet</option>
        <option value="doing">Under arbeid</option>
        <option value="done">Fullført</option>
      </select>
      <button type="submit" class="bg-green-600 px-4 py-2 rounded w-full">Lag Oppgave</button>
    </form>
    <p v-if="createMessage" class="mt-2 text-green-400">{{ createMessage }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useTaskStore } from '@/stores/tasks'

const tasks = useTaskStore()
const newTask = reactive({
  title: '',
  description: '',
  status: 'todo',
})
const createMessage = ref('')

const handleCreate = async () => {
  try {
    await tasks.createTask({
      title: newTask.title,
      description: newTask.description,
      status: newTask.status,
    })

    newTask.title = ''
    newTask.description = ''
    newTask.status = 'todo'

    createMessage.value = '✅ Oppgaven din ble laget'
    setTimeout(() => {
      createMessage.value = ''
    }, 3000)

    console.log('Task Created')
  } catch (error) {
    console.error('Failed to create task:', error)
    alert('Kunne ikke lage oppgaven')
  }
}
</script>
