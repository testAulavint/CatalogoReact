import { use, useState } from "react";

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
        className="md:hidden text-3xl w-4 ml-auto mr-4 relative"
      >
        <img src="../public/img/menu (1).png" alt="" />
      </button>

      {menuAberto && (
        <ul className="md:hidden mt-4  absolute h-full min-w-1.5">
          {opcoes.map((e) => (
            <li
              key={e}
              onClick={() => setOpcaoEscolhida(e)}
              className="cursor-pointer hover:bg-blue-800 p-2 rounded "
            >
              {e}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default Button;
