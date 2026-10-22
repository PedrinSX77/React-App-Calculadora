import {InputContainer} from "./style";

interface InputProps{
    value: number | string;
}

const Input = ({value} : InputProps) => {
  return (
    <InputContainer>
      <input disabled value={value} />
    </InputContainer>
  );
}

export default Input;