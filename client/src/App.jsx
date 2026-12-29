import { useState } from 'react'
import Board from './components/Board'
import Piece from './components/Pieces'
import Controls from './components/Controls'

const App = () => {
    const [square, setSquare] = useState({x: 21, y: 80})
    const [distance, setDistance] = useState({x:'',y:''})
    const [readyx,setReadyx] = useState(false)
    const [readyy,setReadyy] = useState(false)
    const [message,setMessage] = useState(null)

    const moveSquare = () => {
        if (readyx && readyy){
            const newx = square.x + Number(distance.x)
            const newy = square.y + Number(distance.y)
            setSquare({x:newx,y:newy})
        }
    }

    const handleReadyx = () => {
        if (distance.x <= 100 && distance.x >= -100) {
            setReadyx(true)
        }
        else {
            setMessage('Use values in [-100,100]')
        }
    }

    const handleReadyy = () => {
        if (distance.y <= 100 && distance.y >= -100) {
            setReadyy(true)
        }
        else {
            setMessage('Use values in [-100,100]')
        }
    }

    

    return (
        <div>
            <Board>
                <Piece.SquareHole x={60} y={20}></Piece.SquareHole>
                <Piece.Square x={square.x} y={square.y}></Piece.Square>
            </Board>

            <Controls distance={distance} readyx={readyx} setReadyx={handleReadyx} readyy={readyy} setReadyy={setReadyy} Move={moveSquare} setDistance={setDistance} message={message}></Controls>

        </div>
    )
}

export default App