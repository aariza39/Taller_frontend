import "./App.css";
import { useState } from "react";
import Saludo from "./componets/Saludo.jsx";
import Boton from "./componets/Boton.jsx";
import Reloj from "./componets/Reloj.jsx";

function App() {
  const mostrarItem = (item) => {
    console.log("Item seleccionado:", item);
  };

  const [sumatoria, setSumatoria] = useState(0);

  return (
    <>
      <div>
        <Saludo nombre="Ing. Adalber Ariza" />
        <p>La sumatoria es: {sumatoria}</p>
        <button onClick={() => setSumatoria(sumatoria + 1)}> Incrementar </button>
        <button onClick={() => setSumatoria(sumatoria - 1)}> Disminuir </button>
      </div>

      <div>
        <button onClick={() => mostrarItem("Mango")}>Mango</button>
        <button onClick={() => mostrarItem("Tomate")}>Tomate</button>
        <Boton />
      </div>
      <div>
        <Reloj />
      </div>
    </>
  );
}

export default App;