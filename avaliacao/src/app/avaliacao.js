"use client" // Para não dar erro na complilação dos módulos

import { useState } from "react"
// Prop para acender a estrela (tentei fazer um prop com um css básico pra ficar mais responsivo)
function Estrela({ acesa }) {
    const estilo = {
        width: "44px",
        height: "44px",
        display: "inline-block",
        backgroundColor: acesa ? "#EF9F27" : "#e5e5e5", // Condição para as cores
        borderRadius: "8px",
        margin: "0 4px",
        transition: "background-color 0.2s",
    }

    return <span style={estilo}></span> // Retorna o prop no formato de um "componente array manuseável"
}

// Componente da quantidade de estrelas
function GrupoEstrelas({ quantidade }) {
    const estrelas = []

    for (let i = 1; i <= 5; i++) { // Usando um laço de repetição "for" para não der o risco de ultrapassar o valor de 5 estrelas
        estrelas.push(<Estrela key={i} acesa={i <= quantidade} />) // Quando um elemento é adicionado ao array, usei a função "push" para adicionar ele dentro do elemento pai, no caso a constante "estrelas".
    }

    return (
        <div style={{ margin: "16px 0" }}>
            {estrelas}
        </div>
    ) // Retornando o componente como um elemento manuseável, igual aos anteriores
}

// Componente principal do formulário
export default function FormularioAvaliacao() {
    const [nota, setNota] = useState(0) // Setando o estado para 0 pois não foi utilizado ainda
    const [inputValor, setInputValor] = useState("") // Valor nulo pois o cliente não digitou nenhum valor
    const [enviado, setEnviado] = useState(false) // Como o valor é 0, useState se torna false

    function handleInput(evento) {
        const valor = Number(evento.target.value) // Constante que utiliza um evento procurador de um valor digitado pelo usuário
        setInputValor(evento.target.value) // Implementando a constante dentro de uma função

        if (valor >= 1 && valor <= 5) { // Casos de condição:
            setNota(valor)
        } else {
            setNota(0)
        }
    }

    function enviarAvaliacao() { // Casos de condição para o formulário
        if (nota >= 1 && nota <= 5) {
            setEnviado(true)
        }
    }

    function reiniciar() { // Pesquisei como fazia uma função para reiniciar o código sem ter de dar F5, criei uma função que faz isso
        setNota(0) // VALOR INICIAL
        setInputValor("") // VALOR INICIAL
        setEnviado(false) // VALOR INICIAL
    }

    if (enviado) { // Caso verdadeiro - forms
        return (
            <div>
                <p>Avaliação enviada! Você deu {nota} estrela(s).</p>
                <GrupoEstrelas quantidade={nota} />
                <button onClick={reiniciar}>Avaliar novamente</button>
            </div>
        )
    }

    // FORMULÁRIO QUE SERA EXIBIDO:

    return (
        <div>
            <h2>Avalie o produto</h2>

            <label>Digite uma nota de 1 a 5:</label>
            <input
                type="number"
                min="1"
                max="5"
                value={inputValor}
                onChange={handleInput}
                placeholder="Ex: 4"
            />

            <GrupoEstrelas quantidade={nota} />

            <button onClick={enviarAvaliacao}>
                Enviar avaliação
            </button>
        </div>
    )
}