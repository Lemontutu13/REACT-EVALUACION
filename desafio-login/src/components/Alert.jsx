export default function Alert({ msg = "", tipo = "" }) {
    if (!msg) return null;
    return <div className={`alert mt-3 alert-${tipo}`} role="alert">{msg}</div>;
  }
  