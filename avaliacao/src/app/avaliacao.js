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
    const [nota, setNota] = useState(0)
    const [inputValor, setInputValor] = useState("")
    const [enviado, setEnviado] = useState(false)

    function handleInput(evento) {
        const valor = Number(evento.target.value)
        setInputValor(evento.target.value)

        if (valor >= 1 && valor <= 5) {
            setNota(valor)
        } else {
            setNota(0)
        }
    }

    function enviarAvaliacao() {
        if (nota >= 1 && nota <= 5) {
            setEnviado(true)
        }
    }

    function reiniciar() {
        setNota(0)
        setInputValor("")
        setEnviado(false)
    }

    if (enviado) {
        return (
            <div>
                <p>Avaliação enviada! Você deu {nota} estrela(s).</p>
                <GrupoEstrelas quantidade={nota} />
                <button onClick={reiniciar}>Avaliar novamente</button>
            </div>
        )
    }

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