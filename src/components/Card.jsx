import { useContext } from "react";
import { productsContext } from "../App";
import Stars from "./Stars";
import toast from "react-hot-toast";
function Card({ items }) {
  const {
    cartCount,
    setCartCount,
    setTotal,
    setCartItems,
    setItemCount,
    currentPage,
    itemCount,
  } = useContext(productsContext);
  return items.map((item) => (
    <div
      key={item.id}
      style={{
        border: "1px solid #333",
        borderRadius: "20px",
        padding: "10px",
        margin: "5px",
        width: "29vw",
        height: "650px",
        overflow: "auto",
        verticalAlign: "top",
        display: "inline-flex",
        flexDirection: "column",
        justifyContent: "space-around",
        alignItems: "center",
      }}
    >
      <img
        src={item.image}
        alt={item.title}
        style={{ height: "200px", objectFit: "contain" }}
      />
      <h1 style={{ textAlign: "center" }}>{item.title}</h1>
      <p style={{ font: "italic 30px system-ui" }}>Price: ${item.price}</p>
      <Stars item={item}></Stars>
      {currentPage === "home" ? (
        <button
          className="add-to-cart-button"
          onClick={() => {
            toast("Item added!")
            setCartItems((prev) =>
              prev.some((cartItem) => cartItem.id === item.id)
                ? prev
                : [...prev, item],
            );
            setCartCount(cartCount + 1);
            setTotal((prevTotal) => prevTotal + item.price);
            setItemCount((prevItemCount) => ({
              ...prevItemCount,
              [item.id]: (prevItemCount[item.id] || 0) + 1,
            }));
          }}
        >
          Add to Cart!
        </button>
      ) : (
        <>
          <p style={{ font: "bold 20px system-ui" }}>
            count: {itemCount[item.id] ? itemCount[item.id] : 0}
          </p>
          <button
            className="delete-button"
            onClick={() => {
              setCartCount((prev) => prev - 1);
              setTotal((prevTotal) => prevTotal - item.price);

              if (itemCount[item.id] > 1) {
                setItemCount((prevItemCount) => ({
                  ...prevItemCount,
                  [item.id]: prevItemCount[item.id] - 1,
                }));
              } else if (itemCount[item.id] === 1) {
                setItemCount((prevItemCount) => ({
                  ...prevItemCount,
                  [item.id]: 0,
                }));
                setCartItems((prev) =>
                  prev.filter((cartItem) => cartItem.id !== item.id),
                );
              }
            }}
          >
            Delete
          </button>
        </>
      )}
    </div>
  ));
}
export default Card;
