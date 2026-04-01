import { useState } from "react"

export default function Cell({cellState, onClicked})
{
    const [_cellState] = useState(cellState)
 
    return (
        <>
        <button className='cell' onClick={() => onClicked(_cellState)}>
            {/* 
            <div>
                {_cellState.x + ", " + _cellState.y}
            </div>
            */}
            <div>
                {_cellState.isFliped ?
                    _cellState.isBomb ?
                        'bomb':
                        _cellState.bombCount > 0 ?
                            _cellState.bombCount : 
                            ' ':
                    '◆'
                }
            </div>
        </button>
        </>
    )
}