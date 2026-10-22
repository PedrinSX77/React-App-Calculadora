import styled, { css, RuleSet } from "styled-components";
import { ButtonVariant } from "./index";

const variants: Record<ButtonVariant, RuleSet<object>> = {
  default: css`
    background: #222634;
    color: #f1f5f9;

    &:hover {
      background: #2e3447;
      color: #ffffff;
    }
  `,
  operator: css`
    background: #ff7a18;
    color: #ffffff;
    font-size: 22px;
    font-weight: 600;

    &:hover {
      background: #f06900;
    }
  `,
  action: css`
    background: #2b3042;
    color: #f87171;
    font-weight: 600;

    &:hover {
      background: #394057;
      color: #ef4444;
    }
  `,
  equal: css`
    background: linear-gradient(135deg, #ff7a18 0%, #ff4b1f 100%);
    color: #ffffff;
    font-size: 24px;
    font-weight: 600;
    box-shadow: 0 4px 14px rgba(255, 105, 0, 0.35);

    &:hover {
      filter: brightness(1.1);
      box-shadow: 0 6px 18px rgba(255, 105, 0, 0.45);
    }
  `
};

interface ButtonContainerProps {
  $variant?: ButtonVariant;
}

export const ButtonContainer = styled.button<ButtonContainerProps>`
  flex: 1;
  height: 62px;
  min-width: 60px;
  border-radius: 18px;
  border: none;
  font-size: 20px;
  font-weight: 500;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  outline: none;
  transition: all 0.18s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);

  &:active {
    transform: scale(0.93);
  }

  ${({ $variant }) => ($variant && variants[$variant]) || variants.default}
`;
