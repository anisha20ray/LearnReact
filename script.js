
import React from "react";
import ReactDOM from "react-dom/client";
const age=21;
//jsx
const jsxHeading = (
    <div className="container">
        <h1 id="heading">Hello World from React {age} </h1>
    </div>
)
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(jsxHeading);