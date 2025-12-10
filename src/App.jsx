import React, { useState } from "react";
import { MyContext } from "./contexts/MyContext";
import ChildA from "./components/ChildA";

function App() {
  const [user, setUser] = useState("Nezza");

  return (
    <MyContext.Provider value={{ user, setUser }}>
      <ChildA />
    </MyContext.Provider>
  );
}

export default App;