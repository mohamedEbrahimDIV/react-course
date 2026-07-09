import { useContext } from "react";
import { productsContext } from "../App";
import HomeIcon from "../assets/home.svg?react";
import Home from "./Home";
import Cart from "./Cart";
function Product() {
  const { currentPage, setCurrentPage } = useContext(productsContext);
  return (
    <>
          {currentPage==="home" ? <Home></Home> : <Cart></Cart>}
          <button
            id="toHomeButton"
            onClick={() => {
              setCurrentPage("home");
            }}
          >
            <HomeIcon width="35" height="35" />
          </button>
    </>
  );
}
export default Product;
