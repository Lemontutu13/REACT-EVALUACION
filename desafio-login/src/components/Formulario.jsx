import { useState } from "react";

export default function Formulario({ setAlerta }) {
  const [form, setForm] = useState({ nombre: "", email: "", pass: "", pass2: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const onSubmit = (e) => {
    e.preventDefault();

    if (!form.nombre || !form.email || !form.pass || !form.pass2) {
      return setAlerta({ msg: "Completa todos los campos", tipo: "danger" });
    }
    if (!emailOk(form.email)) {
      return setAlerta({ msg: "Email inválido", tipo: "danger" });
    }
    if (form.pass !== form.pass2) {
      return setAlerta({ msg: "Las contraseñas no coinciden", tipo: "danger" });
    }

    setAlerta({ msg: "Registro exitoso 🎉", tipo: "success" });
    // opcional: limpiar campos como sugiere la guía
    setForm({ nombre: "", email: "", pass: "", pass2: "" });
  };

  return (
    <form onSubmit={onSubmit} className="border rounded p-3 bg-white">
      <input
        className="form-control mb-2"
        name="nombre"
        placeholder="Nombre"
        value={form.nombre}
        onChange={onChange}
      />
      <input
        className="form-control mb-2"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={onChange}
      />
      <input
        className="form-control mb-2"
        type="password"
        name="pass"
        placeholder="Contraseña"
        value={form.pass}
        onChange={onChange}
      />
      <input
        className="form-control mb-3"
        type="password"
        name="pass2"
        placeholder="Confirmar contraseña"
        value={form.pass2}
        onChange={onChange}
      />
      <button className="btn btn-primary w-100">Registrarse</button>
    </form>
  );
}
