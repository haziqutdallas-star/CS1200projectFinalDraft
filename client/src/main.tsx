import { createRoot } from "react-dom/client";
import { RemindersProvider } from "@/contexts/RemindersContext";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <RemindersProvider>
    <App />
  </RemindersProvider>
);
