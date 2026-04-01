import { useState } from "react"
import Cell from "./Cell";

export default function GameBoard({isGameRun, board, onClickCell})
{
    const [_isGameRun] = useState(isGameRun);
    const [_board, setBoard] = useState(board);
 
    return (
        <table>
        <tbody>
        {
            _board.map((col, colIndex) => (
                
                <tr key={`colIndex:${colIndex}`}>
                {
                    col.map((row, rowIndex) => (
                        <td key={`colIndex:${colIndex}, rowIndex:${rowIndex}`}>
                            <Cell
                                cellState={row}
                                onClicked={onClickCell}
                            />
                        </td>
                    ))
                }
                </tr>
                
            ))
        }
        </tbody>
        </table>
    )
}