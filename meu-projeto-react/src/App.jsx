import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="container">
      <div className="header">
        <h1>🧪 Laboratório React</h1>
        <p>useState • renderização condicional • eventos • listas • objetos • toggle</p>
        <p style={{ fontSize: '0.85rem' }}>✅ Implemente cada componente seguindo as instruções nos comentários</p>
      </div>

      <div className="grid">
        <Exercicio1 />
        <Exercicio2 />
        <Exercicio3 />
        <Exercicio4 />
        <Exercicio5 />
        <Exercicio6 />
        <Exercicio7 />
        <Exercicio8 />
        <Exercicio9 />
        <Exercicio10 />
      </div>

      <footer>
        📘 Atividade baseada nos arquivos: Elementos de Interface + Estados<br />
        🎯 Objetivo: praticar JSX, useState, ternário, manipulação de arrays e objetos
      </footer>
    </div>
  )
}

// =============================================================
// 🧠 ATENÇÃO ALUNO:
// Complete cada componente abaixo seguindo a descrição do exercício.
// O CSS já está pronto. Você só precisa escrever a lógica e o JSX.
// =============================================================

// EXERCÍCIO 1: Toggle mensagem
// Criar um componente que exiba um título h1 e um botão.
// O estado deve controlar se uma mensagem está visível ou não.
// Usar operador ternário (condição ? valor_se_verdadeiro : valor_se_falso)
// para exibir "Olá, mundo!" quando o estado for true.
function Exercicio1() {
  // 👇 DECLARE O ESTADO AQUI (useState)

  return (
    <div className="card">
      <div className="card-header">
        <span>📣 Exercício 1 - Toggle</span>
        <span className="badge">useState + ternário</span>
      </div>
      <div className="card-body">
        <h1>Toggle de Mensagem</h1>
        <button onClick={() => setMostrar(!mostrar)}>
          <h1>
            {mostrar ? "Olá, mundo!" : "Mensagem oculta"}
          </h1>
          <div className="feedback">
            ⚡ Substitua este texto pela lógica do exercício 1
          </div>
      </div>
    </div>
  )
}

// EXERCÍCIO 2: Campo de texto com eco em tempo real
// Construir um componente com um input e um parágrafo.
// O estado deve armazenar o valor digitado.
// Conforme o usuário digita, o parágrafo atualiza instantaneamente.
function Exercicio2() {
  // 👇 DECLARE O ESTADO AQUI

  return (
    <div className="card">
      <div className="card-header">
        <span>⌨️ Exercício 2 - Eco ao vivo</span>
        <span className="badge">input controlado</span>
      </div>
      <div className="card-body">
        <h1>ADICIONE O INPUT AQUI</h1>
        <h1>ADICIONE O PARÁGRAFO QUE MOSTRA O TEXTO DIGITADO</h1>
        <div className="feedback">
          ⚡ Substitua este texto pela lógica do exercício 2
        </div>
      </div>
    </div>
  )
}

// EXERCÍCIO 3: Lista de tarefas
// Estado armazena um array de tarefas.
// Input + botão para adicionar novas tarefas.
// Se a lista estiver vazia, exibir "Nenhuma tarefa pendente" com ternário.
function Exercicio3() {
  // 👇 DECLARE OS ESTADOS (array de tarefas + valor do input)

  return (
    <div className="card">
      <div className="card-header">
        <span>✅ Exercício 3 - Lista de tarefas</span>
        <span className="badge">array + map</span>
      </div>
      <div className="card-body">
        {/* INPUT + BOTÃO ADICIONAR */}
        {/* LISTA NÃO ORDENADA COM AS TAREFAS */}
        {/* TERNÁRIO PARA LISTA VAZIA */}
        <div className="feedback">
          ⚡ Substitua este texto pela lógica do exercício 3
        </div>
      </div>
    </div>
  )
}

// EXERCÍCIO 4: Select de cores
// Dropdown com opções de cores (Vermelho, Azul, Verde, etc).
// Estado armazena a cor selecionada.
// Exibir "Cor escolhida: X" ou "Nenhuma cor selecionada" com ternário.
function Exercicio4() {
  // 👇 DECLARE O ESTADO PARA A COR SELECIONADA

  const cores = [
    { nome: 'Vermelho', valor: '#ef4444' },
    { nome: 'Azul', valor: '#3b82f6' },
    { nome: 'Verde', valor: '#10b981' },
    { nome: 'Amarelo', valor: '#f59e0b' },
  ]

  return (
    <div className="card">
      <div className="card-header">
        <span>🎨 Exercício 4 - Seletor de cores</span>
        <span className="badge">select + ternário</span>
      </div>
      <div className="card-body">
        {/* SELECT COM AS OPÇÕES */}
        {/* PARÁGRAFO COM TERNÁRIO */}
        <div className="feedback">
          ⚡ Substitua este texto pela lógica do exercício 4
        </div>
      </div>
    </div>
  )
}

// EXERCÍCIO 5: Link + botão Like
// Link para um site externo e botão de "Like".
// Estado controla quantos likes (número).
// Exibir o contador ao lado do botão.
function Exercicio5() {
  // 👇 DECLARE O ESTADO PARA OS LIKES

  return (
    <div className="card">
      <div className="card-header">
        <span>❤️ Exercício 5 - Like Counter</span>
        <span className="badge">contador numérico</span>
      </div>
      <div className="card-body">
        {/* LINK EXTERNO */}
        {/* BOTÃO DE LIKE + EXIBIÇÃO DO CONTADOR */}
        <div className="feedback">
          ⚡ Substitua este texto pela lógica do exercício 5
        </div>
      </div>
    </div>
  )
}

// EXERCÍCIO 6: Cadastro com objeto
// Dois inputs: nome e idade.
// Estado é um objeto com propriedades nome e idade.
// Abaixo, exibir as informações preenchidas em um parágrafo.
function Exercicio6() {
  // 👇 DECLARE O ESTADO COMO OBJETO { nome: '', idade: '' }

  return (
    <div className="card">
      <div className="card-header">
        <span>👤 Exercício 6 - Objeto usuário</span>
        <span className="badge">useState com objeto</span>
      </div>
      <div className="card-body">
        {/* INPUTS PARA NOME E IDADE */}
        {/* PARÁGRAFO EXIBINDO OS DADOS */}
        <div className="feedback">
          ⚡ Substitua este texto pela lógica do exercício 6
        </div>
      </div>
    </div>
  )
}

// EXERCÍCIO 7: Tabela com toggle de cor
// Tabela simples com 2 colunas e 3 linhas (dados fixos).
// Botão que alterna a cor de fundo da tabela entre duas cores.
// Usar operador ternário para definir a cor.
function Exercicio7() {
  // 👇 DECLARE O ESTADO BOOLEANO PARA ALTERNAR A COR

  const dados = [
    { produto: 'Monitor FullHD', preco: 'R$ 899' },
    { produto: 'Teclado Mecânico', preco: 'R$ 320' },
    { produto: 'Mouse RGB', preco: 'R$ 149' },
  ]

  return (
    <div className="card">
      <div className="card-header">
        <span>🔄 Exercício 7 - Tabela color toggle</span>
        <span className="badge">toggle + ternário</span>
      </div>
      <div className="card-body">
        {/* BOTÃO PARA ALTERNAR COR */}
        {/* TABELA COM COR DE FUNDO CONDICIONAL */}
        <div className="feedback">
          ⚡ Substitua este texto pela lógica do exercício 7
        </div>
      </div>
    </div>
  )
}

// EXERCÍCIO 8: Lista numerada com números aleatórios
// Estado armazena um array de números.
// Botão que insere um número aleatório na lista.
// Usar ternário para exibir "Lista vazia" caso array esteja vazio.
function Exercicio8() {
  // 👇 DECLARE O ESTADO PARA O ARRAY DE NÚMEROS

  return (
    <div className="card">
      <div className="card-header">
        <span>🔢 Exercício 8 - Números aleatórios</span>
        <span className="badge">array + ternário</span>
      </div>
      <div className="card-body">
        {/* BOTÃO QUE ADICIONA NÚMERO ALEATÓRIO */}
        {/* LISTA ORDENADA (ol) COM OS NÚMEROS */}
        {/* TERNÁRIO PARA LISTA VAZIA */}
        <div className="feedback">
          ⚡ Substitua este texto pela lógica do exercício 8
        </div>
      </div>
    </div>
  )
}

// EXERCÍCIO 9: Lista de palavras com emoji condicional
// Input e botão para adicionar palavras à lista.
// Se a palavra digitada for "react", exibir um emoji (🧪 ou ⚛️) ao lado dela.
function Exercicio9() {
  // 👇 DECLARE OS ESTADOS (array de palavras + valor do input)

  return (
    <div className="card">
      <div className="card-header">
        <span>📚 Exercício 9 - Palavras com emoji</span>
        <span className="badge">condicional na lista</span>
      </div>
      <div className="card-body">
        {/* INPUT + BOTÃO ADICIONAR */}
        {/* LISTA NÃO ORDENADA COM AS PALAVRAS */}
        {/* SE A PALAVRA FOR "react" MOSTRAR EMOJI AO LADO */}
        <div className="feedback">
          ⚡ Substitua este texto pela lógica do exercício 9
        </div>
      </div>
    </div>
  )
}

// EXERCÍCIO 10: Perfil do usuário com validação
// Título "Perfil do Usuário", inputs: nome e e-mail.
// Estado é um objeto com essas propriedades.
// Abaixo, exibir prévia. Se nome OU e-mail estiverem vazios, mostrar "Campos incompletos" com ternário.
function Exercicio10() {
  // 👇 DECLARE O ESTADO COMO OBJETO { nome: '', email: '' }

  return (
    <div className="card">
      <div className="card-header">
        <span>📇 Exercício 10 - Perfil com validação</span>
        <span className="badge">objeto + ternário</span>
      </div>
      <div className="card-body">
        {/* INPUTS NOME E EMAIL */}
        {/* PRÉVIA DO PERFIL COM TERNÁRIO PARA CAMPOS INCOMPLETOS */}
        <div className="feedback">
          ⚡ Substitua este texto pela lógica do exercício 10
        </div>
      </div>
    </div>
  )
}

export default App
APP_JSX.txt
Exibindo APP_JSX.txt…
assignment
Check Point 1
Victor Ferrari Pinto Sassi
•
25 de mar. (editado: 31 de mar.)
100 pontos
Data de entrega: 3 de mai.
Nessa atividade são passados dois códigos, um App.css que define o estilo da página e o App.jsx que monta a página.O estilo é para ser copiado e ser o primeiro contato de vocês com estilização.O App.jsx é um código incompleto que vocês devem completar conforme requisitado.
  APP_CSS.txt
Texto

APP_JSX.txt
Texto

Comentários da turma


