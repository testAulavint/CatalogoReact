import { use, useState } from "react";
import "../index.css";

function Button() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [opcaoEscolhida, setOpcaoEscolhida] = useState("home");

  const opcoes = ["home", "RegistroProc"];

  function abrirOuFecharMenu() {
    setMenuAberto(!menuAberto);
  }

  function escolherOpcao() {
    setMenuAberto(opcao);
    setMenuAberto(falso);
  }
  return (
    <>
      <button
        onClick={abrirOuFecharMenu}
        className="md:hidden ml-auto text-3xl w-4  mr-4 "
      >
        <img src="../public/img/menu (1).png" alt="" />
      </button>

      <div
        onClick={abrirOuFecharMenu}
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          menuAberto ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        className={`blocMenu md:hidden fixed right-0 top-0 z-50 h-full w-2/5 bg-blue-500 transition-transform duration-300 ease-in-out ${
          menuAberto ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="md:hidden  ">
          {opcoes.map((e) => (
            <li
              key={e}
              onClick={() => setOpcaoEscolhida(e)}
              className="cursor-pointer hover:bg-blue-800 p-2 rounded "
            >
              {e}
            </li>
          ))}
        </ul>{" "}
        <button
          onClick={abrirOuFecharMenu}
          className=" flex absolute bottom-4 left-4"
        >
          Voltar
        </button>
      </div>
    </>
  );
}

export default Button;
