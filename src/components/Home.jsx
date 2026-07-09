import { useContext } from "react";
import { productsContext } from "../App";
import Card from "./Card";
function Home() {
  const {
    products,
    currentPage,
  } = useContext(productsContext);
  return (
    <>
      <div
        id="home"
        style={{
          display: currentPage === "home" ? "block" : "none",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "10px",
          }}
        >
          <Card items ={products}></Card>
        </div>
      </div>
    </>
  );
}
export default Home;
