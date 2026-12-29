const Square = ({x,y}) => {
    return (
        <div className='square' style={{left:`${x}%`, top:`${y}%`}}></div>
    )
}

const SquareHole = ({x,y}) => {
    return (
        <div className='squareHole' style={{left:`${x}%`, top:`${y}%`}}></div>
    )
}


export default {Square, SquareHole}