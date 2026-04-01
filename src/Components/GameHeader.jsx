import { useState } from "react"

export default function GameHeader({isGameRun, onGameStart, onReset, boardSize, onChangeSize})
{
    const [_boardSize, setBoardSize] = useState({
        x:boardSize.x,
        y:boardSize.y,
    });
    const [_isGameRun, setIsGameRun] = useState(isGameRun);
    
    const _setBoardSizeX = e => {
        let newSize = {
            x: e.target.value,
            y: _boardSize.y,
        } 
        setBoardSize(newSize);
        onChangeSize(newSize);
    }
    const _setBoardSizeY = e => {
        let newSize = {
            x: _boardSize.x,
            y: e.target.value,
        } 
        setBoardSize(newSize);
        onChangeSize(newSize);
    }
    const _onStart = () => {
        setIsGameRun(true);
        onGameStart();
    }

    const _onReset = () => {
        setIsGameRun(false);
        onReset();
    }
    return (
        <>
            <table><tbody>
                <tr>
                    <td>
                        盤面サイズ
                        <input disabled={_isGameRun} defaultValue={_boardSize.x} onChange={_setBoardSizeX} />
                        x
                        <input disabled={_isGameRun} defaultValue={_boardSize.y} onChange={_setBoardSizeY} />
                    </td>
                    <td><button onClick={_onStart} disabled={_isGameRun} >ゲーム開始</button></td>
                    <td><button onClick={_onReset} disabled={!_isGameRun} >リセット</button></td>
                </tr>
            </tbody></table>
            
        </>
    )
}