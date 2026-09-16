import type { Column } from '@/entities/column/model/types'

export interface Board {
    id: string
    title: string
    columns: Column[]
}
