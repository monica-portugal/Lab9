'use client';

import { useState } from 'react';

interface Tarefa {
  id: number;
  texto: string;
}

export default function InputPage() {
  // 1. Eco do input de texto
  const [texto, setTexto] = useState<string>('');

  // 2. Seletor de tecnologias / categorias
  const [opcao, setOpcao] = useState<string>('HTML');
  const tecnologias = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js'];

  // 3. Lista de tarefas (inserir, editar, apagar)
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [novaTarefa, setNovaTarefa] = useState<string>('');
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [textoEditado, setTextoEditado] = useState<string>('');

  function adicionarTarefa() {
    const limpa = novaTarefa.trim();
    if (!limpa) return;

    const nova: Tarefa = {
      id: Date.now(),
      texto: limpa,
    };

    setTarefas([...tarefas, nova]);
    setNovaTarefa('');
  }

  function iniciarEdicao(tarefa: Tarefa) {
    setEditandoId(tarefa.id);
    setTextoEditado(tarefa.texto);
  }

  function guardarEdicao(id: number) {
    const limpa = textoEditado.trim();
    if (!limpa) return;

    setTarefas(
      tarefas.map((t) => (t.id === id ? { ...t, texto: limpa } : t))
    );
    setEditandoId(null);
    setTextoEditado('');
  }

  function apagarTarefa(id: number) {
    setTarefas(tarefas.filter((t) => t.id !== id));
    if (editandoId === id) {
      setEditandoId(null);
    }
  }

  return (
    <main>
      <h1>Página Input</h1>

      {/* Input de texto com eco */}
      <section>
        <h2>Eco do Input</h2>
        <input
          type="text"
          placeholder="Escreva algo..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <p>Texto digitado: {texto}</p>
      </section>

      {/* Seletor de tecnologias / categorias */}
      <section>
        <h2>Tecnologias / Categorias</h2>
        <select
          value={opcao}
          onChange={(e) => setOpcao(e.target.value)}
        >
          {tecnologias.map((tec) => (
            <option key={tec} value={tec}>
              {tec}
            </option>
          ))}
        </select>
        <p>Opção escolhida: {opcao}</p>
      </section>

      {/* Lista de tarefas com inserir, editar e apagar */}
      <section>
        <h2>Lista de Tarefas</h2>
        <input
          type="text"
          placeholder="Nova tarefa..."
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
        />
        <button type="button" onClick={adicionarTarefa}>
          Inserir
        </button>

        <ul>
          {tarefas.map((tarefa) => (
            <li key={tarefa.id}>
              {editandoId === tarefa.id ? (
                <>
                  <input
                    type="text"
                    value={textoEditado}
                    onChange={(e) => setTextoEditado(e.target.value)}
                  />
                  <button type="button" onClick={() => guardarEdicao(tarefa.id)}>
                    Guardar
                  </button>
                  <button type="button" onClick={() => setEditandoId(null)}>
                    Cancelar
                  </button>
                </>
              ) : (
                <>
                  <span>{tarefa.texto} </span>
                  <button type="button" onClick={() => iniciarEdicao(tarefa)}>
                    Editar
                  </button>
                  <button type="button" onClick={() => apagarTarefa(tarefa.id)}>
                    Apagar
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}