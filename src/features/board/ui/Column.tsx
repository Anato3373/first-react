import type { Column } from '@/entities/column/model/types'
import { TaskCard } from '@/entities/task/ui/TaskCard'

interface ColumnProps {
    column: Column
}

export function Column({ column }: ColumnProps) {
    return (
        <div className="column">
            <h3 className="column-title">
                {column.title} ({column.tasks.length})
            </h3>
            <div className="column-tasks-wrapper">
                {column.tasks.map((task) => {
                    return <TaskCard task={task} key={task.id} />
                })}
            </div>
        </div>
    )
}
