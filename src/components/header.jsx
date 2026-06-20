import "../index.css";
import Button from "./menu";

function Header() {
  return (
    <>
      <header className="w-full ">
        <div className="Responsive flex ml-3 my-3 ">
          <h1 className="">Lista de Produtos</h1>
          <Button />
        </div>
        <nav className="w-1/2 mx-auto m-y0 flex justify-center">
          <ul className="flex gap-x-4 sm: hidden">
            <li className="">
              <a href="#">Produtos</a>
            </li>

            <li>
              <a href="#">Registar</a>
            </li>
          </ul>
        </nav>
      </header>
      ;
    </>
  );
}

export default Header;
