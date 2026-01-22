import styled from "styled-components";

export const Container = styled.div`
    width: 100%;
    height: 100vh;
    background-color: #a4a3a5;

    display: flex;
    justify-content: center;
    align-items: center;
`;

export const Content = styled.div`
    background-color: #454343;
    width: 80%;
    min-height: 350px;
    border-radius: 18px;
    border: 2px solid #fffa9f;
`

export const Row = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    align-items: center;
`;

export const Column = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;