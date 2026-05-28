import { useState } from 'react'
import './App.css'

function App() {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')
  const [imc, setImc] = useState(null)
  const [classificacao, setClassificacao] = useState('')

  const calcularIMC = (e) => {
    e.preventDefault()
    
    const alturaMetros = parseFloat(altura) / 100
    const pesoKg = parseFloat(peso)
    
    if (alturaMetros > 0 && pesoKg > 0) {
      const imcCalculado = pesoKg / (alturaMetros * alturaMetros)
      setImc(imcCalculado.toFixed(2))
      
      // Classificação do IMC
      if (imcCalculado < 18.5) {
        setClassificacao('Abaixo do peso')
      } else if (imcCalculado < 25) {
        setClassificacao('Peso normal')
      } else if (imcCalculado < 30) {
        setClassificacao('Sobrepeso')
      } else if (imcCalculado < 35) {
        setClassificacao('Obesidade grau I')
      } else if (imcCalculado < 40) {
        setClassificacao('Obesidade grau II')
      } else {
        setClassificacao('Obesidade grau III')
      }
    }
  }

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>
      
      <form onSubmit={calcularIMC}>
        <div className="input-group">
          <label>Altura (cm):</label>
          <input
            type="number"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            placeholder="Ex: 175"
            required
          />
        </div>
        
        <div className="input-group">
          <label>Peso (kg):</label>
          <input
            type="number"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            placeholder="Ex: 70.5"
            step="0.1"
            required
          />
        </div>
        
        <button type="submit">Calcular IMC</button>
      </form>
      
      {imc && (
        <div className="resultado">
          <h2>Resultado:</h2>
          <p><strong>IMC:</strong> {imc}</p>
          <p><strong>Classificação:</strong> {classificacao}</p>
          
          <div className="tabela">
            <h3>Tabela de Classificação:</h3>
            <ul>
              <li>Abaixo do peso: &lt; 18,5</li>
              <li>Peso normal: 18,5 - 24,9</li>
              <li>Sobrepeso: 25 - 29,9</li>
              <li>Obesidade grau I: 30 - 34,9</li>
              <li>Obesidade grau II: 35 - 39,9</li>
              <li>Obesidade grau III: ≥ 40</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default App