import "../index.css";

function ProdCadaster({ hendlersubmit, name, setName, price, setPrice }) {
  return (
    <form id="formulario" className="hidden" onSubmit={hendlersubmit}>
      <label>nome</label>
      <input className=""
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        placeholder="Nome"
      />

      <label>preço</label>
      <input
        value={price}
        type="number"
        onChange={(e) => setPrice(e.target.value)}
      />

      <button type="submit">clique</button>
    </form>
  );
}

export default ProdCadaster;
