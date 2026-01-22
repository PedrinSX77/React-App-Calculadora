import styled from "styled-components";

export const ButtonContainer = styled.button`
    padding: 20px;
    border: 2px solid #ffa941;
    background-color: #000000;
    color: #FFFFFF;
    font-size: 26px;
    font-weight: bold;
    min-width: 70px;
    flex: 1;

    &:hover {
        background-color: #ffa941;
        color: #000000;
        cursor: pointer;
        opacity: 0.8;
    }
`