import { useState } from 'react'
import Board from './components/Board'
import Piece from './components/Pieces'
import Controls from './components/Controls'

const App = () => {
    const [square, setSquare] = useState({x: 21, y: 80})
    const [distance, setDistance] = useState({x:'',y:''})
    const [readyx,setReadyx] = useState(false)
    const [readyy,setReadyy] = useState(false)

    const moveSquare = () => {
        if (readyx && readyy){
            const newx = square.x + Number(distance.x)
            const newy = square.y + Number(distance.y)
            setSquare({x:newx,y:newy})
        }
    }

    

    return (
        <div>
            <Board>
                <Piece.SquareHole x={60} y={20}></Piece.SquareHole>
                <Piece.Square x={square.x} y={square.y}></Piece.Square>
            </Board>

            <Controls x={distance.x} readyx={readyx} setReadyx={setReadyx} ></Controls>

            <div>
                <input type='text' inputMode='numeric' value={distance.x} onChange={e => {
                    const value = e.target.value
                    if (/^-?\d*$/.test(value)) {
                        setDistance({ ...distance, x: value })
                    }
                }} disabled={readyx}></input> 
                <button type='button' onClick={()=>setReadyx(true)}>Lock answer</button>
            </div>

            <div>
                <input type='text' inputMode='numeric' value={distance.y} onChange={e => {
                    const value = e.target.value
                    if (/^-?\d*$/.test(value)) {
                        setDistance({ ...distance, y: value })
                    }
                }} disabled={readyy}></input> 
                <button type='button' onClick={()=>setReadyy(true)}>Lock answer</button>
            </div>

            <div>
                <button type='button' onClick={moveSquare}>move</button>
            </div>
        </div>
    )
}

export default App