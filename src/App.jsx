import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
// import "./App.css";
import { Head } from "./components/Head/Head.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
// function App() {
//   const [name, setName] = useState("Hello world");
//   const links = [
//     { name: "Home", url: "/" },
//     { name: "Profile", url: "/profile" },
//     { name: "Contact", url: "/contact" },
//     { name: "About", url: "/about" },
//   ];
//   return (
//     <>
//       <input placeholder="type a text" value={name} style={{margin:'10px'}} type="text" onChange={(e)=>setName(e.target.value)}/>
//       <Head content={name}></Head>
//       <Navbar links={links}>a</Navbar>
//       <button
//         onClick={() => {
//           sayHello("احا");
//         }}
//       >
//         click
//       </button>
//     </>
//   );
// }
function App() {
  const [user, setUser] = useState({ userName: "", password: "" });
  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          console.log(user);
        }}
      >
        <label htmlFor="userName">User name</label>
        <input
          required
          type="text"
          placeholder="Enter your name"
          name="userName"
          id="userName"
          onChange={(e) => {
            setUser((prev) => ({ ...prev, userName: e.target.value }));
          }}
        />
        <br />
        <label htmlFor="password">password</label>
        <input
          required
          type="password"
          placeholder="Enter your password"
          name="password"
          id="password"
          onChange={(e) => {
            setUser((prev) => ({ ...prev, password: e.target.value }));
          }}
        />
        <br />
        <button type="submit">Log in</button>
      </form>
    </>
  );
}
export default App;
