import React from 'react'
import styled from "styled-components"
import diceImg from '../assets/dice.png';
import { Button } from '../styled/Button';

export default function StartGame({ toggle }) {
  return (
    <Container>
      <div>
        <img src={diceImg} alt="Dice_image" />
      </div>
      <div className='content'>
        <h1>Dice Game</h1>
        <Button onClick={toggle}>Play Now</Button>
      </div>
    </Container>
  )
}

const Container = styled.div`
  display: flex;
  max-width:1180px;
  margin:0 auto;
  height:100vh;
  align-items:center;

  .content{
    h1{
      font-size:96px;
      white-space:nowrap;
      line-height:24px;
    }
  }
`;
