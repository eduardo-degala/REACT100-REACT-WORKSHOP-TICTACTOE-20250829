
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

import App from "./App";

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

/*PREPOP SRC INDEX.JS FROM SANDBOX
You won’t be editing this file during the tutorial but it is the bridge between the component you created in the App.js file and the web browser.

Lines 1-5 bring all the necessary pieces together:

  import { StrictMode } from "react";                 React
  import { createRoot } from "react-dom/client";      React’s library to talk to web browsers (React DOM)
  import "./styles.css";                              the styles for your components
  import App from "./App";                            the component you created in App.js.

The remainder of the file brings all the pieces together and injects the final product into index.html in the public folder.
*/