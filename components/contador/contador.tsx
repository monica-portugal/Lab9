'use client';

import { useEffect, useState } from 'react';

const CHAVE_CONTADOR = 'lab10_contador';
const CHAVE_HISTORICO = 'lab10_historico';

export default function Contador() {
  const [count, setCount] = useState<number>(0);
  const [historico, setHistorico] = useState<number[]>([0]);
  const [pronto, setPronto] = useState<boolean>(false);

  // Ler valores guardados no localStorage ao carregar no browser
  useEffect(() => {
    const guardadoCount = localStorage.getItem(CHAVE_CONTADOR);
    const guardadoHistorico = localStorage.getItem(CHAVE_HISTORICO);

    if (guardadoCount !== null) {
      const numero = Number(guardadoCount);
      if (!Number.isNaN(numero) && numero >= 0 && numero <= 10) {
        setCount(numero);
      }
    }

    if (guardadoHistorico !== null) {
      try {
        const lista = JSON.parse(guardadoHistorico);
        if (Array.isArray(lista) && lista.length > 0) {
          setHistorico(lista);
        }
      } catch {
        // Se houver algum dado inválido no localStorage, mantém o valor inicial
      }
    }

    setPronto(true);
  }, []);

  // Guardar no localStorage sempre que o contador ou o histórico mudarem
  useEffect(() => {
    if (!pronto) return;
    localStorage.setItem(CHAVE_CONTADOR, String(count));
    localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(historico));
  }, [count, historico, pronto]);

  function incrementar() {
    if (count < 10) {
      const novo = count + 1;
      setCount(novo);
      setHistorico([...historico, novo]);
    }
  }

  function decrementar() {
    if (count > 0) {
      const novo = count - 1;
      setCount(novo);
      setHistorico([...historico, novo]);
    }
  }

  function reset() {
    setCount(0);
    setHistorico([...historico, 0]);
  }

  // DEFINIR AS CORES
  let cor = 'red';
  if (count >= 4 && count <= 7) {
    cor = 'yellow';
  } else if (count >= 8 && count <= 10) {
    cor = 'green';
  }

  return (
    <section>
      <p style={{ color: cor, fontSize: '2rem', fontWeight: 'bold' }}>
        {count}
      </p>

      <nav style={{ display: 'flex', gap: '8px', margin: '16px 0' }}>
        <button onClick={incrementar}>Incrementar</button>
        <button onClick={decrementar}>Decrementar</button>
        <button onClick={reset}>Reset</button>
      </nav>

      <p>Histórico:</p>
      <ul>
        {historico.map((valor, index) => (
          <li key={index}>{valor}</li>
        ))}
      </ul>
    </section>
  );
}