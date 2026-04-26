"use client";

import { useState } from "react";

export default function Home() {
  const [tarefas, setTarefas] = useState<string[]>([]);
  const [input, setInput] = useState("");

  function adicionarTarefa() {
    if (input.trim() !== "") {
      setTarefas([...tarefas, input]);
      setInput("");
    }
  }

  function removerTarefa(index: number) {
    const novas = tarefas.filter((_, i) => i !== index);
    setTarefas(novas);
  }

  return (
    <div className="container">
      <h1>Minha Lista</h1>

      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite uma tarefa"
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      <ul>
        {tarefas.map((tarefa, index) => (
          <li key={index}>
            {tarefa}
            <button onClick={() => removerTarefa(index)}>
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}