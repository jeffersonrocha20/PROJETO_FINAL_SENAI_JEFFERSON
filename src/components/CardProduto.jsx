function CardProduto({ imagem, nome, preco, aoCarrinho }) {
  return (
    <div className="card">
      <img src={imagem} alt={nome} />
      <h3>{nome}</h3>
      <p>{preco}</p>
      <button onClick={aoCarrinho}>Comprar</button>
    </div>
  )
}

export default CardProduto