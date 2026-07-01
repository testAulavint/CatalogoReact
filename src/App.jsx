import { useEffect, useState } from "react";
import ProdCadaster from "./components/form.jsx";
import ViewTela from "./components/mostrarTela.jsx";
import Header from "./components/header.jsx";
import CenterForm from "./components/formularioCEnter.jsx";

function App() {
  //uso do usestate para variaveis controlaveis
  const [vitrine, setVitrine] = useState([]); //mostrar em tela
  const [loading, setLoading] = useState(true); //mostrar em tela
  const [paginaAtual, setPaginaAtual] = useState("home");

  const [name, setName] = useState(""); //usestate para uso de formulario
  const [price, setPrice] = useState(""); //usestate para uso de formulario
  const [details, setDetails] = useState("");
  function fecharFormulario() {
    setPaginaAtual("home");
  }

  async function carregarProdutos() {
    try {
      const resposta = await fetch(
        "https://crudcrud.com/api/24bb90590d1547f682f9ae118c52a855/produtos",
      );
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
    await fetch(
      `https://crudcrud.com/api/24bb90590d1547f682f9ae118c52a855/produtos/${id}`,
      {
        method: "DELETE",
      },
    );

    setVitrine((produtos) => produtos.filter((produto) => produto._id !== id)); //função de delete
  }

  const hendlersubmit = async (e) => {
    e.preventDefault(); //nao recarrega a página

    const produto = {
      nome: name,
      preco: price,
      descricao: details,
    }; //criando o objeto

    const resposta = await fetch(
      "https://crudcrud.com/api/24bb90590d1547f682f9ae118c52a855/produtos",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(produto),
      },
    );

    const produtoCriado = await resposta.json();

    setVitrine((produtos) => [...produtos, produtoCriado]);
    setName("");
    setPrice("");
  }; //fechamento do evento de clique
  return (
    <>
      <Header setPaginaAtual={setPaginaAtual} />
      {paginaAtual === "registrar" && (
        <ProdCadaster
          hendlersubmit={hendlersubmit}
          name={name}
          setName={setName}
          price={price}
          setPrice={setPrice}
          details={details}
          setDetails={setDetails}
          onCancelar={fecharFormulario}
        />
      )}
      {loading ? (
        "Carregando..."
      ) : (
        <div className="mt-2.5 flex flex-col gap-y-2.5 sm:grid grid-cols-2 sm:mt-10 lg:grid lg:grid-cols-3 xl:grid xl:grid-cols-4">
          {vitrine.map((e) => (
            <ViewTela
              key={e._id}
              nome={e.nome}
              preco={e.preco}
              description={e.descricao}
              onDelete={() => deletar(e._id)}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default App;
