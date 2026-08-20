import { useState } from 'react'
import './tropakids.css'
import CardProduto from './components/CardProduto'


function App() {
 const [carrinho, setCarrinho] = useState([])
  const [carrinhoAberto, setCarrinhoAberto] = useState(false)

  return (
    <>
      <header>
        <div className="logo-esquerda">
          <img src="/src/assets/img/TROPA_KIDS.jpg" alt="Logo Tropa Kids" />
        </div>

        <div className="texto-header">
          <h1>Tropa Kids</h1>
          <p>Moda infantil cheia de estilo</p>
        </div>

        <div className="logo-direita">
          <img src="/src/assets/img/TROPA_KIDS.jpg" alt="Logo Tropa Kids" />
        </div>
      </header>

      <nav>
       
        <a href="#">Início</a>
        <a href="#">Meninos</a>
        <a href="#">Meninas</a>
        <a href="#">Promoções</a>

        <button
          id="abrir-carrinho"
          className="btn btn-light"
          onClick={() => setCarrinhoAberto(true)}
          >
            🛒 <span id="contador-carrinho">{carrinho.length}</span>
        </button>

      </nav>

    <div className={`carrinho ${carrinhoAberto ? 'aberto' : ''}`}>

      <button
      id="fechar-carrinho"
      onClick={() => setCarrinhoAberto(false)}
      >
        ✕
      </button>

      <h2>Meu Carrinho</h2>

      <div id="itens-carrinho">

        {carrinho.map((item, indice) => (
        <div key={indice}>
        <span>
        {item.nome} - R$ {item.preco.toFixed(2)}
        </span>
        <button
          onClick={() => {
          const novoCarrinho = [...carrinho]
          novoCarrinho.splice(indice, 1)
          setCarrinho(novoCarrinho)
          }}
          >
          🗑️
        </button>
        </div>
          ))}

      </div>

      <div className="total-carrinho">
      <strong>Total: R$ </strong>
      <span id="total-carrinho">
        {carrinho
        .reduce((total, item) => total + item.preco, 0)
        .toFixed(2)}
      </span>
      </div>

    </div>

      <section className="banner">
        <h2>Nova coleção infantil</h2>
        <p>Conforto e diversão para os pequenos</p>
      </section>

      <section className="produtos container">
      <div className="row">
        
        < div className="col-12 col-md-4">
        <CardProduto
          imagem="/src/assets/img/Camiseta_Infantil.webp"
          nome="Camiseta Infantil"
          preco="R$ 39,90"
          aoCarrinho={() =>
          setCarrinho([
          ...carrinho,
          {
          nome: "Camiseta Infantil",
          preco: 39.90
          }
          ])
          }
        />  
        </div>

        <div div className="col-12 col-md-4">            
        <CardProduto
          imagem="/src/assets/img/Bermuda_Infantil.jpeg"
          nome="Bermuda Infantil"
          preco="R$ 49,90"
          aoCarrinho={() =>
          setCarrinho([
          ...carrinho,
          {
          nome: "Bermuda Infantil",
          preco: 49.90
          }
          ])
          }
        />
        </div>

        <div div className="col-12 col-md-4">
        <CardProduto
          imagem="/src/assets/img/Conjunto_Infantil.jpeg"
          nome="Conjunto Infantil"
          preco="R$ 79,90"
          aoCarrinho={() =>
          setCarrinho([
          ...carrinho,
          {
          nome: "Conjunto Infantil",
          preco: 79.90
          }
          ])
          }
        />
        </div>   
        
        <div div className="col-12 col-md-4">
        <CardProduto
          imagem="/src/assets/img/Conjunto_Menina.jpeg"
          nome="Conjunto Infantil Menina"
          preco="R$ 79,90"
          aoCarrinho={() =>
          setCarrinho([
          ...carrinho,
          {
          nome: "Conjunto Infantil Menina",
          preco: 79.90
          }
          ])
          }
        />
        </div>            
      </div>
        
      </section>

      <footer>
        <div className="footer-container">

          <div className="footer-coluna">
            <h3>Institucional</h3>
            <ul>
              <li>Quem Somos</li>
              <li>Política de Privacidade</li>
              <li>Trocas e Devoluções</li>
              <li>Contato</li>
            </ul>
          </div>

          <div className="footer-coluna">
            <h3>Entre em Contato</h3>
            <ul>
              <li>📱 55 21 2216-1130</li>
              <li>☎️ (21) 2216-1130</li>
              <li>✉️ contato@tropakids.com.br</li>
            </ul>
          </div>

          <div className="footer-coluna">
            <h3>Acompanhe nossas redes sociais</h3>
          </div>

        </div>

        <p className="copyright">
          © 2026 Tropa Kids - Moda Infantil
        </p>
      </footer>
    </>
  )
}

export default App