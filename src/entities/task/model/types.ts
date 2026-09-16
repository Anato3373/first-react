import type { User } from '@/entities/user/model/types'

export type TaskStatus = 'backlog' | 'todo' | 'in_progress' | 'done'
export type Priority = 'low' | 'medium' | 'high' | 'urgent'

export interface Task {
    id: string
    title: string
    description?: string
    status: TaskStatus
    priority: Priority
    assignee?: User
    dueDate?: string
    tags: string[]
    createdAt: string
}
