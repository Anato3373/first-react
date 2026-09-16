import { Badge } from '@/shared/ui/Badge'
import { Avatar } from '@/shared/ui/Avatar'
import type { Task } from '../model/types'

interface TaskProps {
    task: Task
}

export function TaskCard({ task }: TaskProps) {
    const formattedDate = new Date(task.dueDate || '').toString()

    return (
        <div className="task-card">
            <h3 className="task-card_title">{task.title}</h3>
            <Badge variant="default">{task.priority}</Badge>
            <div className="task-card_tags">
                {!!task.tags.length &&
                    task.tags.map((tag, index) => (
                        <Badge variant="success" key={index}>
                            {tag}
                        </Badge>
                    ))}
            </div>
            {!!task.assignee && <Avatar user={task.assignee} />}
            <div>{!!task.dueDate && formattedDate}</div>
            <div>{task.description?.slice(0, 80)}</div>
        </div>
    )
}
