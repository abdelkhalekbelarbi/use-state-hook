import React, { useState } from "react";

function App() {
setInterval(getTime, 1000);
  const now = new Date().toLocaleTimeString();
  const [newtime, setTime] = useState(now);
  function getTime() {
  const update=new Date().toLocaleTimeString();
  setTime(update);
  }

  return (
    <div className="container">
      <div className="abdo">
        <h1>{newtime}</h1>
      </div>
      <button onClick={getTime}>Get Time</button>
    </div>
  );
}

export default App;

