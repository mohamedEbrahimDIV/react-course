import PropagateLoader from "react-spinners/PropagateLoader";
import { useEffect, useState, useRef, createContext } from "react";
import Child from "./Components/Child";
import "./App.css";
export const usernameContext = createContext();
function App() {
  const [username, setUserName] = useState("");
  return (
    <>
      <usernameContext.Provider value={username}>
        <input style={{position: "absolute", left: "50%",  top: "50%", transform: "translate(-50%, -50%)"}} onChange={(e) => 
          
          setUserName(e.target.value)} placeholder="Inter your name" maxLength="20"/>
        {username && <Child />}
      </usernameContext.Provider>
    </>
  );
  // const [fetchedData, setFetchedData] = useState([]);
  // const [loading, setLoading] = useState(true);
  // const [errorMassage, setErrorMassage] = useState("");
  // const singleFetch = useRef(true);
  // useEffect(() => {
  //   if (singleFetch.current) {
  //     singleFetch.current = false;
  //     const getData = async () => {
  //       try {
  //         setLoading(true);
  //         const res = await fetch(
  //           "https://api.thecatapi.com/v1/images/search?limit=10",
  //         );
  //         const data = await res.json();
  //         if (res.status === 200) {
  //           setFetchedData(data);
  //           setLoading(false);
  //         } else {
  //           setLoading(false);
  //           setErrorMassage(":( Error: 404");
  //         }
  //       } catch (error) {
  //         setLoading(false);
  //         setErrorMassage(`:( ${String(error)}.`);
  //       }
  //       console.log("Data Fetched once!");
  //     };
  //     getData();
  //   }
  // }, []);
  // return (
  //   <>
  //     <h1>Hello React</h1>
  //     {loading && (
  //       <PropagateLoader
  //         style={{ position: "absolute", left: "50%", bottom: "50%" }}
  //         color="#00ff00"
  //         size={15}
  //       />
  //     )}
  //     {!loading && fetchedData.length === 0 && (
  //       <h2 style={{ color: "#990000", fontStyle: "italic" }}>
  //         {errorMassage}
  //       </h2>
  //     )}
  //     {!loading && fetchedData.length > 0 && (
  //       <h2 style={{ color: "#000099", fontWeight: "bold" }}>Data Found!</h2>
  //     )}
  //     {fetchedData.map((item) => (
  //       <div key={item.id}>
  //         <img src={item.url} style={{ width: "200px" }}></img>
  //         <br />
  //       </div>
  //     ))}
  //     {/* {JSON.stringify(fetchedData)}  */}
  //   </>
  // );
}
export default App;
