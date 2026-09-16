import type { Task } from '@/entities/task/model/types'
import type { TaskStatus } from '@/entities/task/model/types'

export interface Column {
    id: string
    status: TaskStatus
    title: string
    tasks: Task[]
}
