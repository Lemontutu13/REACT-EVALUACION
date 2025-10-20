import SocialButton from "./SocialButton";
import Formulario from "./Formulario";

export default function Registro({ alerta, setAlerta }) {
  return (
    <div className="mx-auto" style={{ maxWidth: 420 }}>
      <h2 className="text-center mb-3">Crear cuenta</h2>

      {/* Botones sociales (icono por props) */}
      <div className="d-flex justify-content-center gap-2 mb-3">
        <SocialButton icono="🔵" titulo="Facebook" />
        <SocialButton icono="🐦" titulo="Twitter" />
        <SocialButton icono="📸" titulo="Instagram" />
      </div>

      {/* Formulario con estados y eventos */}
      <Formulario setAlerta={setAlerta} />
    </div>
  );
}
