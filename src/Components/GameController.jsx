import { useState } from "react"
import GameHeader from "./GameHeader";
import GameBoard from "./GameBoard";

export default function GameController()
{
    const [isGameRun, setIsGameRun] = useState(false);
    const [boardSize, setBoardSize] = useState({x:10, y:10});
    const [board, setBoard] = useState([]);

    const onGameStart = () => {
        let tmp = [];
        for(let y=0; y<boardSize.y; y++){
            let col = [];
            for(let x=0; x<boardSize.x; x++){
                col[x] = {
                    x: x,
                    y: y,
                    isFliped: false,
                    isBomb: false,
                    bombCount: 0
                };
            }
            tmp[y] = col;
        }

        var cellsCount = boardSize.x * boardSize.y;
        var bombCreateCount = Math.ceil(cellsCount / 10.0)
        for(var i=0; i<bombCreateCount; i++)
        {
            var x = Math.floor(Math.random() * boardSize.x);
            var y = Math.floor(Math.random() * boardSize.y);
            if(!tmp[y][x].isBomb)
            {
                tmp[y][x].isBomb = true;
                
                tmp.map((col, colIndex) => (
                    col.map((row, rowIndex) => (
                        colIndex >= y-1 && colIndex <= y+1 && rowIndex >= x-1 && rowIndex <= x+1 
                        ? row.bombCount++ : ''
                    ))
                ))
                    
            }
        }

        setBoard(tmp)
        setIsGameRun(true)
    };
    const onReset = () => {
        setIsGameRun(false)
    };
    const onChangeSize = (newSize) => {
        setBoardSize(newSize)
    }
    const onClickCell = (cellState) => {
        if(cellState.isFliped)
            return

        if(cellState.isBomb)
        {
            allFlip()
            return
        }

        var _newState = cellState
        _newState.isFliped = true
        
        var _newBoard = [...board];
        _newBoard[_newState.y] = [..._newBoard[_newState.y]]
        _newBoard[_newState.y][_newState.x] = _newState

        setBoard(_newBoard)

        var x = _newState.x
        var y = _newState.y
        
        if(!_newState.isBomb && _newState.bombCount == 0)
        for(var col of _newBoard)
        {
            for(var cell of col)
            {
                if(cell.y >= y-1 && cell.y <= y+1 && cell.x >= x-1 && cell.x <= x+1)
                {
                    onClickCell(cell)
                }
            }
        }
    }

    const allFlip = () => {
        var _newBoard = [...board]
        for(var i = 0; i < _newBoard.length; i++)
        {
            var _newCol = [..._newBoard[i]]
            for(var j = 0; j < _newCol.length; j++)
            {
                var _newState = _newCol[j]
                _newState.isFliped = true
                _newCol[j] = _newState
            }
            _newBoard[i] = _newCol
        }

        setBoard(_newBoard)
    }
    
    return (
        <>
            <GameHeader
                isGameRun={isGameRun}
                onGameStart={onGameStart}
                onReset={onReset} 
                boardSize={boardSize}
                onChangeSize={onChangeSize}
            />
            {isGameRun?
                <GameBoard 
                    isGameRun={isGameRun}
                    board={board}
                    onClickCell={onClickCell}
                />
            :''
            }
        </>
    )
}