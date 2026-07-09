import "./App.css";
import { BeatLoader } from "react-spinners";
import { useEffect, useRef, useState, createContext } from "react";
import ProductCaller from "./components/ProductCaller";
import CartIcon from "./assets/cart.svg?react";
export const productsContext = createContext();
function App() {
  const [cartCount, setCartCount] = useState(() => {
    const savedData = localStorage.getItem("cartCount");
    return savedData ? Number(savedData) : 0;
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(() => {
    const savedData = localStorage.getItem("total");
    return savedData ? Number(savedData) : 0;
  });
  const notFeched = useRef(true);
  const [cartItems, setCartItems] = useState(() => {
    const savedData = localStorage.getItem("cartItems");
    return savedData ? JSON.parse(savedData) : [];
  });
  const [currentPage, setCurrentPage] = useState("home");
  const [itemCount, setItemCount] = useState(() => {
    const savedData = localStorage.getItem("itemCount");
    return savedData ? JSON.parse(savedData) : {};
  });
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    localStorage.setItem("total", total);
    localStorage.setItem("itemCount", JSON.stringify(itemCount));
    localStorage.setItem("cartCount", cartCount);
  }, [cartItems, total, cartCount, itemCount]);
  useEffect(() => {
    if (notFeched.current) {
      notFeched.current = false;
      const fetchData = async () => {
        try {
          const response = await fetch("https://fakestoreapi.com/products");
          const data = await response.json();
          setProducts(data);
          setLoading(false);
        } catch (error) {
          setLoading(false);
          console.error("Error fetching data:", error);
        }
      };
      fetchData();
    }
  }, []);
  return (
    <>
      {loading && (
        <BeatLoader
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
          color="#d4af37"
          size={40}
        ></BeatLoader>
      )}
      {!loading && products.length > 0 && (
        <productsContext.Provider
          value={{
            products: products,
            setProducts: setProducts,
            cartCount: cartCount,
            setCartCount: setCartCount,
            cartItems: cartItems,
            setCartItems: setCartItems,
            currentPage: currentPage,
            setCurrentPage: setCurrentPage,
            total: total,
            setTotal: setTotal,
            itemCount: itemCount,
            setItemCount: setItemCount,
          }}
        >
          <ProductCaller />
          {currentPage === "home" && (
            <button
              id="toCartButton"
              onClick={() => {
                setCurrentPage("cart");
              }}
            >
              <CartIcon width="35" height="35" />
            </button>
          )}
        </productsContext.Provider>
      )}
      {!loading && products.length === 0 && <p>):Something went Wrong!</p>}
    </>
  );
}
export default App;
