<template>
  <div v-if="editingId !== task.id">
    <div class="flex justify-between items-start mb-2">
      <div>
        <h3 class="text-lg font-bold">{{ task.title }}</h3>
        <p class="text-gray-300 text-sm">{{ task.description }}</p>
        <p class="text-xs text-gray-500 mt-1">
          Status: <span class="text-yellow-400">{{ task.status }}</span> | Updated:
          {{ new Date(task.updatedAt).toLocaleString('nb-NO') }}
        </p>
      </div>
      <div class="flex space-x-2">
        <button @click="startEdit(task)" class="bg-blue-600 px-3 py-1 rounded text-sm">
          Rediger
        </button>
        <button @click="handleDelete(task.id)" class="bg-red-600 px-3 py-1 rounded text-sm">
          Slett
        </button>
      </div>
    </div>
  </div>
  <div v-else>
    <!-- Error message display -->
    <div v-if="updateError" class="bg-red-600 text-white px-4 py-2 rounded mb-2">
      {{ updateError }}
    </div>

    <form @submit.prevent="handleUpdate(task.id, task.updatedAt)" class="space-y-2">
      <input
        v-model="editTitle"
        type="text"
        class="w-full px-3 py-2 bg-gray-700 rounded text-white"
      />
      <textarea
        v-model="editDescription"
        class="w-full px-3 py-2 bg-gray-700 rounded text-white"
        rows="2"
      ></textarea>
      <select v-model="editStatus" class="w-full px-3 py-2 bg-gray-700 rounded text-white">
        <option value="todo">Ikke startet</option>
        <option value="doing">Under arbeid</option>
        <option value="done">Fullført</option>
      </select>
      <div class="flex space-x-2">
        <button type="submit" class="bg-green-600 px-4 py-2 rounded">Save</button>
        <button type="button" @click="cancelEdit" class="bg-gray-600 px-4 py-2 rounded">
          Cancel
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import type { Task } from '@/stores/tasks'
import { useTaskStore } from '@/stores/tasks'
import { ref } from 'vue'

defineProps<{
  task: Task
}>()
const editingId = ref<string | null>(null)
const editTitle = ref('')
const editDescription = ref('')
const editStatus = ref('')
const updateError = ref<string | null>(null)

const tasks = useTaskStore()

const startEdit = (task: { id: string; title: string; description: string; status: string }) => {
  editingId.value = task.id
  editTitle.value = task.title
  editDescription.value = task.description
  editStatus.value = task.status
  console.log('Edit started:', { title: editTitle.value, status: editStatus.value })
}

const handleDelete = async (id: string) => {
  if (!confirm('Er du sikker på at du vil slette oppgaven?')) {
    return
  }

  try {
    await tasks.deleteTask(id)
    console.log('Task deleted')
  } catch (error) {
    console.error('Failed to delete task:', error)
    alert('Oppgaven kunne ikke slettes')
  }
}
const cancelEdit = () => {
  editingId.value = null
  editTitle.value = ''
  editDescription.value = ''
  editStatus.value = ''
}

const handleUpdate = async (id: string, updatedAt: string) => {
  updateError.value = null
  try {
    const payload = {
      title: editTitle.value,
      description: editDescription.value,
      status: editStatus.value,
      updatedAt: updatedAt,
    }

    console.log('Updating with:', payload)

    await tasks.updateTask(id, payload)

    cancelEdit()
    console.log('✅ Task updated')
  } catch (error) { // Her ville jeg laget en custom melding basert på error koden man får tilbake, f.eks om man ikke er authenticated eller det er konflikter med redigering(optimistic locking)
    console.error('❌ Failed to update task:', error)
    updateError.value = error instanceof Error ? error.message : 'Oppgaven kunne ikke oppdateres'
  }
}
</script>
