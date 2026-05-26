import styled from 'styled-components';

export const Container = styled.div`
width: 100%;
height: 100vh;
background-color: #cacaca;

display: flex;
align-items: center;
justify-content: center;
`

export const Content = styled.div`
    background-color: #ffff;
    width: 50%;
`

export const Row = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    diego: diego;
     box-shadow:
    0 0 30px rgba(0,0,0,0.5),
    0 0 20px rgba(103, 232, 249, 0.08);

  border: 1px solid rgba(255,255,255,0.05);
    
`



export const Column = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;  
  border: 1px solid rgba(255,255,255,0.05);
`