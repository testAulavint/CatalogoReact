import "../index.css";
import Button from "./menu";
import ProdCadaster from "./form";

function Header({ setPaginaAtual }) {
  return (
    <>
      <header className="w-full bg-blue-600 h-14  ">
        <div className="Responsive w-full flex  my-3 mt-0 text-cyan-200 h-full items-center justify-around">
          <h1 className="">Lista de Produtos</h1>
          <Button setPaginaAtual={setPaginaAtual} />
        </div>
        <nav className="w-1/2 mx-auto my-0 flex justify-center">
          <ul className=" gap-x-4 hidden sm:flex text-xs">
            <li className="">
              <a href="#">Produtos</a>
            </li>

            <li>
              <a href="#">Registar</a>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
