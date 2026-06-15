import { useState } from "react";
import ProdCadaster from "./components/form.jsx";

function App() {
  //uso do usestate para variaveis controlaveis
  const [vitrine, setVitrine] = useState([]); //mostrar em tela

  const [name, setName] = useState(""); //usestate para uso de formulario
  const [price, setPrice] = useState(""); //usestate para uso de formulario

  //evento de clique

  const hendlersubmit = (e) => {
    e.preventDefault(); //nao recarrega a página

    const produto = {
      nome: name,
      preco: price,
    }; //criando o objeto

    console.log(produto); //saída do objeto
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
