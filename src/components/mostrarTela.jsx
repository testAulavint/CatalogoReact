function ViewTela({ nome, preco, description, onDelete }) {
  return (
    <>
      <div className="">
        <details className=" border rounded-2xl p-1.5 mx-1.5 border-gray-500">
          <summary className="font-bold">{nome}: R$ {preco}</summary>
          <p className="text-gray-700">{description}</p>
          <button className="bg-red-400 mt-2 p-1 ml-auto w-full rounded-2xl text-red-900" onClick={onDelete}>EXCLUIR</button>
        </details>
      </div>
    </>
  );
}
export default ViewTela;
