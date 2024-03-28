/* @refresh reload */
import { render } from "solid-js/web";

import "./styles.css";
import App from "./routes/App";

render(() => <App />, document.getElementById("root") as HTMLElement);
