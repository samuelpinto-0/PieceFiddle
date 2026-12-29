import Notification from "./Notification"

const Controls = ({distance,readyx,setReadyx,readyy,setReadyy,Move,setDistance,message}) => {
    return (
        <div>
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
                <Notification message={message}></Notification>
            </div>
            <div>
                <button type='button' onClick={Move}>move</button>
            </div>
        </div>
    )
}

export default Controls