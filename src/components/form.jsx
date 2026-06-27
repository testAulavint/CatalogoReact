import { useState } from "react";
import "../index.css";

function ProdCadaster({
  hendlersubmit,
  name,
  setName,
  price,
  details,
  setDetails,
  setPrice,
  onCancelar,
}) {
  const [formulario, setFormulrio] = useState(false);

  return (
    <>
      <div
        onClick={onCancelar}
        className="fixed  inset-0 z-40 bg-black/30 backdrop-blur-sm"
      ></div>
      <form
        id="formulario"
        className={`bg-amber-50  flex flex-col z-44 fixed bottom-0 h-2/3 rounded-t-2xl w-full p-6 sm:rounded-b-2xl  sm:h-2/3  sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:bottom-auto sm:w-1/2 sm:max-w-[400px]
  `}
        onSubmit={hendlersubmit}
      >
        <label className="text-gray-500">Name</label>
        <input
          className="border border-gray-800 p-2 rounded-2xl "
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Nome do Produto"
        />

        <label className="mt-3 text-gray-500">Price</label>
        <input
          className="border  border-gray-800 p-2 rounded-2xl "
          value={price}
          type="number"
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Preço do Produto"
        />
        <label htmlFor="" className="mt-3 text-gray-500">
          Descripition
        </label>
        <textarea
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="border  border-gray-800 p-2 rounded-2xl"
          name=""
          id=""
        ></textarea>

        <button
          className="bg-blue-500 mt-auto text-blue-100 rounded-3xl h-10"
          type="submit"
        >
          ADICIONAR
        </button>
        <button onClick={onCancelar} className=" rounded-3xl h-10">
          CANCELAR
        </button>
      </form>
    </>
  );
}

export default ProdCadaster;
