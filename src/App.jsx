import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Lista from './components/Lista'

function App() {
  const tecnologias = ['HTML', 'CSS', 'JavaScript', 'React']

  return (
    <>
      <Header titulo="Minha primeira aplicação React" />

      <main className="container">
        <section className="intro">
          <p className="eyebrow">MINI PROJETO • REACT</p>
          <h2>Aprendendo a criar componentes</h2>
          <p>
            Esta página foi construída com componentes funcionais. Cada parte
            pode ser reutilizada e recebe informações por meio de props.
          </p>
        </section>

        <Card
          titulo="O que é React?"
          descricao="React é uma biblioteca JavaScript usada para criar interfaces. Com componentes, podemos dividir a tela em partes menores e reutilizáveis."
        />

        <section className="list-section">
          <h2>Tecnologias que estou estudando</h2>
          <Lista itens={tecnologias} />
        </section>
      </main>

      <Footer texto="Projeto desenvolvido para praticar JSX e componentização com React." />
    </>
  )
}

export default App
