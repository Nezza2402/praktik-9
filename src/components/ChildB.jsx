import React, { useContext } from "react";
import { MyContext } from "../contexts/MyContext";

function ChildB() {
    return(
        <MyContext.Consumer>
            {({user, setUser}) => (
                <div>
                    <hr />
                    <h1>Component ChildB</h1>
                    <div>
                        <p>user: {user}</p>
                        <button onClick={() => setUser("Yolandari")}>Change User</button>
                    </div>
                </div>
            )}
        </MyContext.Consumer>
    )
}

export default ChildB;