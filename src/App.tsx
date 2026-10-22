import Button from './Components/Button';
import Input from './Components/Input';
import { useState } from 'react';
import { Container, Content, Row } from './styles';

type OperationType = '+' | '-' | 'x' | '/' | null;

const App = () => {

  const [currentNumber, setCurrentNumber] = useState('0');
  const [firstNumber, setFirstNumber] = useState("0");
  const [operation, setOperation] = useState<OperationType>(null);

  const expression =
  firstNumber !== '0' && operation
    ? `${firstNumber} ${operation} ${currentNumber !== '0' ? currentNumber : ''}`
    : currentNumber;

  const handleOnClear = () => {
    setCurrentNumber('0');
    setFirstNumber('0');
  }
  const handleAddNumber = (number : string) => {
    setCurrentNumber(prev => `${prev === '0' ? '' : prev}${number}`);
  }
  const handleSetOperation = (op : OperationType) => {
    if (firstNumber === '0') {
      setFirstNumber(currentNumber);
      setCurrentNumber('0');
    }
    setOperation(op);
  };

  const handleSumNumbers = () => {
    if (firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
    } else {
      let sum = Number(firstNumber) + Number(currentNumber);
      setCurrentNumber(String(sum));
    }
  }

  const handleMinusNumbers = () => {
    if (firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
    } else {
      let sum = Number(firstNumber) - Number(currentNumber);
      setCurrentNumber(String(sum));
    }
  }

  const handleDivideNumber = () => {
    if (firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
    } else {
       let sum = Number(firstNumber) / Number(currentNumber);
       setCurrentNumber(String(sum));
    }
  }

  const handleMultiplyNumbers = () => {
    if (firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
    } else {
      let sum = Number(firstNumber) * Number(currentNumber);
      setCurrentNumber(String(sum));
    }
  }

  const handleEqual = () => {
    if (firstNumber !== '0' && currentNumber !== '0') {
      switch (operation) {
        case '+':
          handleSumNumbers();
          break;
        case '-':
          handleMinusNumbers();
          break;
        case '/':
          handleDivideNumber();
          break;
        case 'x':
          handleMultiplyNumbers();
          break;
        default:
          break;
      }
      setFirstNumber('0');
    }
  }

  return (
    <Container>
      <Content>
        <Input value={expression} />
        <Row>
          <Button label="AC" variant="action" onClick={handleOnClear} />
          <Button label="/" variant="operator" onClick={() => handleSetOperation('/')} />
          <Button label="x" variant="operator" onClick={() => handleSetOperation("x")} />
          <Button label="-" variant="operator" onClick={() => handleSetOperation('-')} />
        </Row>
        <Row>
          <Button label="7" onClick={() => handleAddNumber("7")} />
          <Button label="8" onClick={() => handleAddNumber("8")} />
          <Button label="9" onClick={() => handleAddNumber("9")} />
          <Button label="+" variant="operator" onClick={() => handleSetOperation('+')} />
        </Row>
        <Row>
          <Button label="4" onClick={() => handleAddNumber("4")} />
          <Button label="5" onClick={() => handleAddNumber("5")} />
          <Button label="6" onClick={() => handleAddNumber("6")} />
          <Button label="=" variant="equal" onClick={handleEqual} />
        </Row>
        <Row>
          <Button label="1" onClick={() => handleAddNumber("1")} />
          <Button label="2" onClick={() => handleAddNumber("2")} />
          <Button label="3" onClick={() => handleAddNumber("3")} />
          <Button label="0" onClick={() => handleAddNumber("0")} />
        </Row>
      </Content>
    </Container>
  );
}

export default App;
