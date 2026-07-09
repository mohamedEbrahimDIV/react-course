import { useContext } from "react";
import { productsContext } from "../App";
import Card from "./Card";
function Home() {
  const { products, currentPage } = useContext(productsContext);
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
            gridTemplateColumns: "repeat(auto-fill, minmax(420px, 1fr)",
            gap: "30px",
          }}
        >
          <Card items={products}></Card>
        </div>
      </div>
    </>
  );
}
export default Home;
