import { ButtonContainer } from "./style";

export type ButtonVariant = 'default' | 'operator' | 'action' | 'equal';

interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: ButtonVariant;
}

const Button = ({ label, onClick, variant = 'default' }: ButtonProps) => {
  return (
    <ButtonContainer onClick={onClick} $variant={variant}>
      {label}
    </ButtonContainer>
  );
};

export default Button;
