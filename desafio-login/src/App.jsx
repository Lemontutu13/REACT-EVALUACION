import { useState } from "react";
import Registro from "./components/Registro";
import Alert from "./components/Alert";

export default function App() {
  const [alerta, setAlerta] = useState({ msg: "", tipo: "" });

  return (
    <div className="container py-4">
      <Registro alerta={alerta} setAlerta={setAlerta} />
      <Alert msg={alerta.msg} tipo={alerta.tipo} />
    </div>
  );
}
