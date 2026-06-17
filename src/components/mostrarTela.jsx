function ViewTela({ nome, preco, onDelete }) {
  return (
    <li>
      {nome}: {preco} <button onClick={onDelete}>excluir</button>
    </li>
  );
}
export default ViewTela;
