import './Components/Button';
import Button from './Components/Button';
import Input from './Components/Input';
import { useState } from 'react';
import { Container, Content, Row } from './styles';


const App = () => {

  const [currentNumber, setCurrentNumber] = useState('0');
  const [firstNumber, setFirstNumber] = useState("0");
  const [operation, setOperation] = useState(null);

  const expression =
  firstNumber !== '0' && operation
    ? `${firstNumber} ${operation} ${currentNumber !== '0' ? currentNumber : ''}`
    : currentNumber;

  const handleOnClear = () => {
    setCurrentNumber('0');
    setFirstNumber('0');
  }
  const handleAddNumber = (number) => {
    setCurrentNumber(prev => `${prev === '0' ? '' : prev}${number}`);
  }
  const handleSetOperation = (op) => {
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
        <Input value={expression}>
        </Input>
        <Row>
          <Button label="x" onClick={() => handleSetOperation("x")}></Button>
          <Button label="/" onClick={() => handleSetOperation('/')}></Button>
          <Button label="AC" onClick={() => handleOnClear()}></Button>
          <Button label="."></Button>
        </Row>
        <Row>
          <Button label="7" onClick={() => handleAddNumber("7")}></Button>
          <Button label="8" onClick={() => handleAddNumber("8")}></Button>
          <Button label="9" onClick={() => handleAddNumber("9")}></Button>
          <Button label="-" onClick={() => handleSetOperation('-')}></Button>
        </Row>
        <Row>
          <Button label="4" onClick={() => handleAddNumber("4")}></Button>
          <Button label="5" onClick={() => handleAddNumber("5")}></Button>
          <Button label="6" onClick={() => handleAddNumber("6")}></Button>
          <Button label="+" onClick={() => handleSetOperation('+')}></Button>
        </Row>
        <Row>
          <Button label="1" onClick={() => handleAddNumber("1")}></Button>
          <Button label="2" onClick={() => handleAddNumber("2")}></Button>
          <Button label="3" onClick={() => handleAddNumber("3")}></Button>
          <Button label="=" onClick={() => handleEqual()}></Button>
        </Row>
      </Content>
    </Container>
  );
}

export default App;