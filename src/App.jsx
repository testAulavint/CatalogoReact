import { useEffect, useState } from "react";
import ProdCadaster from "./components/form.jsx";
import ViewTela from "./components/mostrarTela.jsx";
import Header from "./components/header.jsx";

function App() {
  //uso do usestate para variaveis controlaveis
  const [vitrine, setVitrine] = useState([]); //mostrar em tela
  const [loading, setLoading] = useState(true); //mostrar em tela

  const [name, setName] = useState(""); //usestate para uso de formulario
  const [price, setPrice] = useState(""); //usestate para uso de formulario

  async function carregarProdutos() {
    try {
      const resposta = await fetch("http://localhost:3000/produtos");
      const dados = await resposta.json();

      if (!dados) {
        return;
      }

      setVitrine(dados);
    } catch (erro) {
      console.error("Erro ao carregar produtos:", erro);
    }
  }

  useEffect(() => {
    setTimeout(() => {
      carregarProdutos();
      setLoading(false);
    }, 1000);
  }, []);

  async function deletar(id) {
    await fetch(`http://localhost:3000/produtos/${id}`, {
      method: "DELETE",
    });

    setVitrine((produtos) => produtos.filter((produto) => produto.id !== id)); //função de delete
  }

  const hendlersubmit = async (e) => {
    e.preventDefault(); //nao recarrega a página

    const produto = {
      nome: name,
      preco: price,
    }; //criando o objeto

    const resposta = await fetch("http://localhost:3000/produtos", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(produto),
    });

    const produtoCriado = await resposta.json();

    setVitrine((produtos) => [...produtos, produtoCriado]);
    setName("");
    setPrice("");
  }; //fechamento do evento de clique
  return (
    <>
      <Header />
      {loading ? "Carregando..." : carregarProdutos}
      <ul>
        {vitrine.map((e) => (
          <ViewTela
            key={e.id}
            nome={e.nome}
            preco={e.preco}
            onDelete={() => deletar(e.id)}
          />
        ))}
      </ul>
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
