import { defineStore } from 'pinia'
import axios from 'axios'
import { useAuthStore } from './auth'

export type TaskStatus = 'todo' | 'doing' | 'done'

export interface Task {
  id: string
  userId: string
  title: string
  description: string
  status: string
  updatedAt: string
}

interface TasksResponse {
  items: Task[]
  total: number
}

interface CreateTask {
  title: string
  description: string
  status: string
}

export interface UpdateTask {
  title?: string
  description?: string
  status?: string
  updatedAt: string
}

export const useTaskStore = defineStore('task', {
  state: (): TasksResponse => ({
    items: [],
    total: 0,
  }),
  getters: {
    getItems: (state): Task[] => state.items,
    getTotal: (state): number => state.total,
    getTaskById:
      (state) =>
      (id: string): Task | undefined => {
        return state.items.find((task) => task.id === id)
      },
  },
  actions: {
    // GET - Fetch all tasks
    async getTasks(search?: string, limit?: number, offset?: number): Promise<void> {
      const auth = useAuthStore()
      const token = auth.token

      if (!token) {
        throw new Error('No authentication token')
      }

      const res = await axios.get<TasksResponse>('https://taskapi.app01.transportsys.no/tasks', {
        params: { search, limit, offset },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      this.items = res.data.items
      this.total = res.data.total

      console.log(`✅ Loaded ${this.items.length} tasks`)
    },

    async getTaskById(id: string): Promise<Task> {
      const auth = useAuthStore()
      const token = auth.token

      if (!token) {
        throw new Error('No authentication token')
      }

      const res = await axios.get<Task>(`https://taskapi.app01.transportsys.no/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      return res.data
    },

    async createTask(payload: CreateTask): Promise<Task> {
      const auth = useAuthStore()
      const token = auth.token

      if (!token) {
        throw new Error('No authentication token')
      }

      const res = await axios.post<Task>('https://taskapi.app01.transportsys.no/tasks', payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      this.items.push(res.data)
      this.total += 1

      return res.data
    },

    async updateTask(id: string, payload: UpdateTask): Promise<Task> {
      const auth = useAuthStore()
      const token = auth.token

      if (!token) {
        throw new Error('No authentication token')
      }

      const res = await axios.patch<Task>(
        `https://taskapi.app01.transportsys.no/tasks/${id}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )

      const index = this.items.findIndex((task) => task.id === id)
      if (index !== -1) {
        this.items[index] = res.data
      }

      return res.data
    },

    async deleteTask(id: string): Promise<void> {
      const auth = useAuthStore()
      const token = auth.token

      if (!token) {
        throw new Error('No authentication token')
      }

      await axios.delete(`https://taskapi.app01.transportsys.no/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      this.items = this.items.filter((task) => task.id !== id)
      this.total -= 1
    },
  },
})
