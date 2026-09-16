import type { Board } from '@/entities/board/model/types'

export const mockBoard: Board = {
    id: 'board1',
    title: 'My first board',
    columns: [
        {
            id: '1',
            title: 'first task',
            status: 'backlog',
            tasks: [
                {
                    id: '2',
                    title: 'second task',
                    description: 'Description of the task',
                    status: 'backlog',
                    priority: 'high',
                    assignee: {
                        id: '3',
                        name: 'Domik Na',
                    },
                    tags: ['asd', 'asdas'],
                    createdAt: '2025-04-03',
                },
                {
                    id: '3',
                    title: 'third task',
                    description: 'Description of the task',
                    status: 'backlog',
                    priority: 'high',
                    assignee: {
                        id: '1',
                        name: 'Anton Kulev',
                    },
                    dueDate: '2025-03-03',
                    tags: [],
                    createdAt: '2025-04-03',
                },
                {
                    id: '4',
                    title: 'fourth task',
                    description: 'Description of the task',
                    status: 'done',
                    priority: 'low',
                    tags: ['asd', 'asdas'],
                    createdAt: '2025-04-03',
                },
                {
                    id: '5',
                    title: 'fifth task',
                    status: 'in_progress',
                    priority: 'high',
                    assignee: {
                        id: '2',
                        name: 'Kinki Party',
                    },
                    tags: ['asd', 'asdas'],
                    createdAt: '2025-04-03',
                },
            ],
        },
    ],
}
