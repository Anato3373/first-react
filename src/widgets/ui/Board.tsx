import '@/widgets/ui/Board.css'
import type { Board } from '@/entities/board/model/types'
import { Column } from '@/features/board/ui/Column'

interface BoardProps {
    board: Board
}

export function Board({ board }: BoardProps) {
    console.log(board)
    return (
        <div className="board-wrapper">
            {board.columns.map((col) => {
                return <Column column={col} key={col.id} />
            })}
        </div>
    )
}
