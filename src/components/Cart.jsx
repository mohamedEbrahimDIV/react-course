import { useContext } from "react";
import { productsContext } from "../App";
import Card from "./Card";
function Cart() {
  const { cartCount, total, cartItems, currentPage } =
    useContext(productsContext);
  return (
    <>
      <div
        id="cart"
        style={{
          display: currentPage === "cart" ? "block" : "none",
        }}
      >
        <div id="cart-info">
          Cart items: {cartCount}
          <br />
          Total: ${total > 0 ? total.toFixed(2) : "0"}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "10px",
          }}
        >
          {cartItems.length > 0 ? (
            <Card items={cartItems}></Card>
          ) : (
            <p
              style={{
                color: "#00ffff",
                fontSize: "50px",
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                textAlign: "center",
              }}
            >
              No items in the cart.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
export default Cart;
