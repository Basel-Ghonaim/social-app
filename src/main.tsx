import { createRoot } from "react-dom/client";

// react router
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./routes/AppRouter";

// react redux
import { Provider } from "react-redux";
import { reduxStore } from "./store/reduxStore";

// Css File
import "./assets/css/main.css";

createRoot(document.getElementById("root")!).render(
  <Provider store={reduxStore}>
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  </Provider>
);
