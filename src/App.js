import Input from "./components/Input";
import Button from "./components/Button";

import { Container, Content, Row, Column } from "./styles";
import { useState } from "react";

const App = () => {
  const [currentNumber, setCurrentNumber] = useState("0");

  const [firstNumber, setFirstNumber] = useState("0");
  const [operation, setOperation] = useState("");
  const [shoulReplace, setShouldReplace] = useState(false);
  const [miniDisplay, setMiniDisplay] = useState("");
  const [finishedOperation, setFinishedOperation] = useState(false);

  const handleOnClear = () => {
    setCurrentNumber("0");
    setFirstNumber("0");
    setOperation("");
    setMiniDisplay("");
  };

    const handleBackspace = () => {
    if (finishedOperation) {
    return;
    }  
    
    if (currentNumber.length === 1) {
      setCurrentNumber("0");
      setFirstNumber("0");
      setOperation("");
      setMiniDisplay("");
    return;
    }
    setCurrentNumber(currentNumber.slice(0, -1));
    
  }


  const handleAddNUmber = (num) => {
    if (num === "," && currentNumber.includes(",")) {
      return;
    }

    

    setCurrentNumber((prev) => {
      if (shoulReplace) {
        setShouldReplace(false);
        return num;
      }

      setFinishedOperation(false);

      if (prev === "0" && num !== ",") {
        return num;
      }
      return prev + num;
    });
  };

  // BOTÂO SOMAR

  const handleSumNumbers = () => {
    if (firstNumber === "0") {
      setFirstNumber(String(currentNumber));

      setMiniDisplay(`${currentNumber} +`);

      setOperation("+");
      setShouldReplace(true);
    } else {
      const sum = Number(firstNumber) + Number(currentNumber);

      setCurrentNumber(String(sum));
      setOperation("");
      setFirstNumber("0");
      setShouldReplace(true);
    }
  };

  // BOTÃO SUBTRAIR

  const handleMinusNumbers = () => {
    if (firstNumber === "0") {
      setFirstNumber(String(currentNumber));

      setMiniDisplay(`${currentNumber} -`);

      setOperation("-");
      setShouldReplace(true);
    } else {
      const sub = Number(firstNumber) - Number(currentNumber);

      setCurrentNumber(String(sub));
      setOperation("");
      setFirstNumber("0");
      setShouldReplace(true);
    }
  };

  // BOTÃO MULTIPLICAR

  const handleMultNumber = () => {
    if (firstNumber === "0") {
      setFirstNumber(String(currentNumber));
      setMiniDisplay(`${currentNumber} x`);

      setOperation("x");
      setShouldReplace(true);
    } else {
      const mult = Number(firstNumber) * Number(currentNumber);
      setCurrentNumber(String(mult));
      setOperation("");
      setShouldReplace(true);
    }
  };
  // BOTÃO DIVISÃO

  const handleDivNumber = () => {
    if (firstNumber === "0") {
      setFirstNumber(String(currentNumber));
      setMiniDisplay(`${currentNumber} ÷`);
      setShouldReplace(true);
      setOperation("÷");
    } else {
      const dividir = Number(firstNumber) / Number(currentNumber);
      setCurrentNumber(String(dividir));
      setOperation("");
      setShouldReplace(true);
    }
  };

  // BOTÃO PORCENTAGEM

  const handlePorcNumber = () => {
    if (firstNumber === "0") {
      setFirstNumber(String(currentNumber));
      
      setMiniDisplay(`${currentNumber} x`);
      setShouldReplace(true);
      setOperation(operation);

    } else {
      
      const porcent = (Number(firstNumber) * Number(currentNumber)) / 100;
      setCurrentNumber(String(porcent));
      setShouldReplace(true);
      
    }
  };

  const handlerMenMaisNumber = () => {
    let negativo = -1;
    if (firstNumber === "") {
      setCurrentNumber("0");
      setOperation("⁺⁄₋");
    } else {
      const menosmais = Number(currentNumber) * Number(negativo);
      setCurrentNumber(String(menosmais));
    }
  };






  const handleEquals = () => {
    setMiniDisplay(`${firstNumber} ${operation} ${currentNumber} =`);
    setFinishedOperation(true);
    if (firstNumber !== "0" && operation !== "" && currentNumber !== "0") {
      switch (operation) {
        case "+":
          handleSumNumbers();
          break;          

        case "-":
          handleMinusNumbers();
          break;

        case "x":
          handleMultNumber();
          break;

        case "%":
          handlePorcNumber();
          break;

        case "÷":
          handleDivNumber();
          break;

        default:
      }
    }
  };

  return (
    <Container>
      <Content>
        <Input value={miniDisplay} />
        <Input value={currentNumber} />
        <Column />
        <Row>
          <Column />
          <Button label="%" onClick={handlePorcNumber} />
          <Column />
          <Button label="÷" onClick={handleDivNumber} />
          <Column />
          <Button label="C" onClick={handleOnClear} />
          <Column />
          <Button label="⌫" onClick={handleBackspace} />
          <Column />
        </Row>

        <Row>
          <Column />
          <Button label="7" onClick={() => handleAddNUmber("7")} />
          <Column />
          <Button label="8" onClick={() => handleAddNUmber("8")} />
          <Column />
          <Button label="9" onClick={() => handleAddNUmber("9")} />
          <Column />
          <Button label="x" onClick={handleMultNumber} />
          <Column />
        </Row>
        <Row>
          <Column />
          <Button label="4" onClick={() => handleAddNUmber("4")} />
          <Column />
          <Button label="5" onClick={() => handleAddNUmber("5")} />
          <Column />
          <Button label="6" onClick={() => handleAddNUmber("6")} />
          <Column />
          <Button label="-" onClick={handleMinusNumbers} />
          <Column />
        </Row>
        <Row>
          <Column />
          <Button label="1" onClick={() => handleAddNUmber("1")} />
          <Column />
          <Button label="2" onClick={() => handleAddNUmber("2")} />
          <Column />
          <Button label="3" onClick={() => handleAddNUmber("3")} />
          <Column />
          <Button label="+" onClick={handleSumNumbers} />
          <Column />
        </Row>
        <Row>
          <Column />
          <Button label="⁺⁄₋" onClick={handlerMenMaisNumber} />
          <Column />
          <Button label="0" onClick={() => handleAddNUmber("0")} />
          <Column />
          <Button label="," onClick={() => handleAddNUmber(".")} />
          <Column />
          <Button label="=" onClick={handleEquals} />
          <Column />
        </Row>
        <Column />
      </Content>
    </Container>
  );
};

export default App;
