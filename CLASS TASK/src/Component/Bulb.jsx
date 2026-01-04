import React, { useState } from "react";
import BulbOnImg from "../assets/BulbOn.jpg";
import BulbOffImg from "../assets/BulbOff.jpg";

function Bulb() {
  const [isBulbOn, setIsBulbOn] = useState(false);

  return (
    <>
      <h2>Bulb is {isBulbOn ? "ON 💡" : "OFF 🔌"}</h2>

      <img
        src={isBulbOn ? BulbOnImg : BulbOffImg}
        alt="Bulb"
        width="150"
        style={{ cursor: "pointer" }}
        onClick={() => setIsBulbOn(!isBulbOn)}
      />

      <br />
      <br />

      <button onClick={() => setIsBulbOn(!isBulbOn)}>
        {isBulbOn ? "Turn OFF" : "Turn ON"}
      </button>
    </>
  );
}

export default Bulb;
