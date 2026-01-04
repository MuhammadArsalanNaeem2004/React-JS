import React, { useState } from "react";
import Bulb from "./Component/Bulb";

function App() {
  const [isloggedIn, setIsloggedIn] = useState(false);

  return (
    <>
      {isloggedIn ? (
        <div>
          <h1>Hello User</h1> <h3>Welcome back!</h3>
        </div>
      ) : (
        <h1>Please Login</h1>
      )}
      <button onClick={() => setIsloggedIn(!isloggedIn)}>
        {" "}
        {isloggedIn ? "Logout" : "Login"}
      </button>

      <Bulb/>
    </>
  );
}

export default App;
