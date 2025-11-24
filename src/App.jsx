import React, { useState } from 'react'
import StartGame from './components/StartGame'
import GamePlay from './components/GamePlay';

export default function App() {
    const [isGameStarted,setIsGameStarted] = useState(false);
    const toggleGamePLay=()=>{
        setIsGameStarted((isGameStarted)=>!isGameStarted
        );
    }
    return (
        <div>
             {
                isGameStarted?<GamePlay/>:<StartGame toggle={toggleGamePLay}/>
            }
        </div>
    )
}
