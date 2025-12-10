import React, { useContext } from "react";
import { MyContext } from "../contexts/MyContext";
import ChildB from "./ChildB";

function ChildA() {
    const { user, setUser } = useContext(MyContext);

    return (
        <div>
            <h1>Component ChildA</h1>
            <div>
                <p>User: {user}</p>
                <button onClick={() => setUser("Anggraini")}>Change User</button>
            </div>
            <ChildB />
        </div>
    );
}

export default ChildA;