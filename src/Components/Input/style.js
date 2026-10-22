import styled from "styled-components";

export const InputContainer = styled.div`
  width: 100%;
  height: 96px;
  background: #0d0f15;
  border-radius: 20px;
  padding: 12px 20px;
  margin-bottom: 20px;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.5);

  input {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    font-size: 36px;
    font-weight: 300;
    color: #ffffff;
    text-align: right;
    letter-spacing: 1px;
    font-family: inherit;

    &::placeholder {
      color: rgba(255, 255, 255, 0.3);
    }

    &:disabled {
      cursor: default;
    }
  }
`;
