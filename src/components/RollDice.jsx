import React from 'react';
import styled from 'styled-components';
import img_1 from "../assets/1.png";
import img_2 from "../assets/2.png";
import img_3 from "../assets/3.png";
import img_4 from "../assets/4.png";
import img_5 from "../assets/5.png";
import img_6 from "../assets/6.png";

export default function RollDice({ currentDice, setCurrentDice }) {

  const diceImages = [img_1, img_2, img_3, img_4, img_5, img_6];

  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

  const rollDice = () => {
    const randomNumber = generateRandomNumber(1, 7); // gives 1–6
    setCurrentDice(randomNumber);
  };

  return (
    <DiceContainer>
      <div className="dice" onClick={rollDice}>
        <img src={diceImages[currentDice - 1]} alt="dice" height={200} />
      </div>
      <p>Click Dice to roll</p>
    </DiceContainer>
  );
}

const DiceContainer = styled.div`
  margin-top: 48px;
  display: flex;
  align-items: center;
  flex-direction: column;

  .dice {
    cursor: pointer;
  }

  p {
    font-size: 24px;
  }
`;
