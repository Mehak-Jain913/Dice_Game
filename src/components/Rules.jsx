import React from 'react'
import styled from 'styled-components'

export default function Rules() {
  return (
    <RulesContainer>
        <h2>How to play dice game</h2>
        <div>
            <p>select any number</p>
            <p>click on dice image</p>
            <p>after click on the dice if selected number is equal to the dice number you will get same point as dice</p>
            <p>if you get wrong guess then 2 points will be deducted</p>
        </div>
    </RulesContainer>
  )
}

const RulesContainer = styled.div`

background-color:#fbf1f1;
padding:24px;
max-width:800px;
margin: 0 auto;
margin-top: 40px;
border-radius: 10px;

h2{
    font-size:24px;
    font-weight:700;
}

div{
    margin-top:24px;
}
`;

