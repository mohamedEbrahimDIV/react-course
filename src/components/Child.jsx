import { useContext } from "react";
import { usernameContext } from "../App";
function Child() {
  const username = useContext(usernameContext);
  return (
    <>
      <h1>Hello {username}</h1>
    </>
  );
}
export default Child;
