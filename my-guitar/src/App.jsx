import { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import History from "./pages/History";
import GuitarTypes from "./pages/GuitarTypes";
import Games from "./pages/Games";


export default function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <Header onNavigate={setPage} />

      {page === "home" && <Home />}
      {page === "history" && <History />}
      {page === "types" && <GuitarTypes onNavigate={setPage} />}
      {page === "games" && <Games />}
    </>
  );
}
