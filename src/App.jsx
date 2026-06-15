import { useEffect, useState } from "react";
import ProdCadaster from "./components/form.jsx";

function App() {
  //uso do usestate para variaveis controlaveis
  const [vitrine, setVitrine] = useState([]); //mostrar em tela

  const [name, setName] = useState(""); //usestate para uso de formulario
  const [price, setPrice] = useState(""); //usestate para uso de formulario

  const hendlersubmit = (e) => {
    e.preventDefault(); //nao recarrega a página

    const produto = {
      nome: name,
      preco: price,
    }; //criando o objeto

    const saveProduct = JSON.stringify(produto);

    fetch("http://localhost:3000/produtos", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },
      body: saveProduct,
    });
  }; //fechamento do evento de clique
  return (
    <>
      <ProdCadaster
        hendlersubmit={hendlersubmit}
        name={name}
        price={price}
        setName={setName}
        setPrice={setPrice}
      />
    </>
  );
}

export default App;
