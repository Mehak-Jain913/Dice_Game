import React, { useState } from 'react'
import TotalScore from './TotalScore'
import NumberSelector from './NumberSelector'
import styled from 'styled-components'
import RollDice from './RollDice'
import { OutlineButton, Button } from '../styled/Button'
import Rules from './Rules'

export default function GamePlay() {
  const [selectedNumber, setSelectedNumber] = useState();
  const [currentDice, setCurrentDice] = useState(1);
  const [score, setScore] = useState(0);
  const [error, setError] = useState("");
  const [isRulesVisible, setIsRulesVisible] = useState(false);

  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

  const rollDice = () => {
    if (!selectedNumber) {
      setError("You Have not Selected Number");
      return;
    }
    const randomNumber = generateRandomNumber(1, 7); // gives 1–6
    setCurrentDice(randomNumber);


    if (selectedNumber === randomNumber) {
      setScore((prev) => prev + randomNumber)
    } else {
      setScore((prev) => prev - 2)
    }

    setSelectedNumber(undefined);
  };

  const resetScore = () => {
    setScore(0);
    setSelectedNumber(undefined);
    setError("");
  }

  return (
    <MainContainer>
      <div className='top_section'>
        <TotalScore score={score} />
        <NumberSelector error={error}
          setError={setError}
          selectedNumber={selectedNumber} setSelectedNumber={setSelectedNumber} />
      </div>
      <RollDice currentDice={currentDice} setCurrentDice={rollDice} />
      <div className="btns">
        <OutlineButton onClick={resetScore}>Reset</OutlineButton>
        <Button onClick={() => setIsRulesVisible((prev) => !prev)}>
          {isRulesVisible ? "Hide Rules" : "Show Rules"}
        </Button>

      </div>
      {isRulesVisible && <Rules />}
    </MainContainer>
  )
}

const MainContainer = styled.main`
padding-top:70px;
.top_section{
  display:flex;
  justify-content:space-around;
  align-items:end;
}

.btns{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
}
`;

//Variant