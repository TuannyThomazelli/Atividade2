import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [valorAnterior, setValorAnterior] = useState(null);
  const [operacao, setOperacao] = useState(null);
  const [novoNumero, setNovoNumero] = useState(true);

  const adicionarNumero = (numero) => {
    if (novoNumero) {
      setDisplay(numero);
      setNovoNumero(false);
    } else {
      setDisplay(display === "0" ? numero : display + numero);
    }
  };

  const adicionarDecimal = () => {
    if (novoNumero) {
      setDisplay("0.");
      setNovoNumero(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const selecionarOperacao = (operacaoEscolhida) => {
    setValorAnterior(parseFloat(display));
    setOperacao(operacaoEscolhida);
    setNovoNumero(true);
  };

  const calcular = () => {
    if (valorAnterior === null || operacao === null) {
      return;
    }

    const valorAtual = parseFloat(display);
    let resultado;

    switch (operacao) {
      case "+":
        resultado = valorAnterior + valorAtual;
        break;

      case "-":
        resultado = valorAnterior - valorAtual;
        break;

      case "*":
        resultado = valorAnterior * valorAtual;
        break;

      case "/":
        if (valorAtual === 0) {
          setDisplay("Erro");
          setValorAnterior(null);
          setOperacao(null);
          setNovoNumero(true);
          return;
        }

        resultado = valorAnterior / valorAtual;
        break;

      default:
        return;
    }

    setDisplay(String(resultado));
    setValorAnterior(null);
    setOperacao(null);
    setNovoNumero(true);
  };

  const limpar = () => {
    setDisplay("0");
    setValorAnterior(null);
    setOperacao(null);
    setNovoNumero(true);
  };

  const apagar = () => {
    if (display === "Erro" || display.length === 1) {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const porcentagem = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  return (
    <div className="app">
      <div className="calculadora">

        <div className="titulo">
          <h1>Calculadora</h1>
        </div>

        <div className="display">
          {display}
        </div>

        <div className="botoes">

          <button className="funcao" onClick={limpar}>
            AC
          </button>

          <button className="funcao" onClick={apagar}>
            DEL
          </button>

          <button className="funcao" onClick={porcentagem}>
            %
          </button>

          <button
            className="operacao"
            onClick={() => selecionarOperacao("/")}
          >
            ÷
          </button>

          <button onClick={() => adicionarNumero("7")}>
            7
          </button>

          <button onClick={() => adicionarNumero("8")}>
            8
          </button>

          <button onClick={() => adicionarNumero("9")}>
            9
          </button>

          <button
            className="operacao"
            onClick={() => selecionarOperacao("*")}
          >
            ×
          </button>

          <button onClick={() => adicionarNumero("4")}>
            4
          </button>

          <button onClick={() => adicionarNumero("5")}>
            5
          </button>

          <button onClick={() => adicionarNumero("6")}>
            6
          </button>

          <button
            className="operacao"
            onClick={() => selecionarOperacao("-")}
          >
            −
          </button>

          <button onClick={() => adicionarNumero("1")}>
            1
          </button>

          <button onClick={() => adicionarNumero("2")}>
            2
          </button>

          <button onClick={() => adicionarNumero("3")}>
            3
          </button>

          <button
            className="operacao"
            onClick={() => selecionarOperacao("+")}
          >
            +
          </button>

          <button
            className="zero"
            onClick={() => adicionarNumero("0")}
          >
            0
          </button>

          <button onClick={adicionarDecimal}>
            .
          </button>

          <button className="igual" onClick={calcular}>
            =
          </button>

        </div>
      </div>
    </div>
  );
}

export default App;