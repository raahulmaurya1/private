import React, { StrictMode, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import Preloader from "./Preloaders/preloader1.jsx";
import "./index.css";

function Root() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <StrictMode>
      {loading ? <Preloader /> : <App />}
    </StrictMode>
  );
}

const rootElement = document.getElementById("root");

ReactDOM.createRoot(rootElement).render(<Root />);