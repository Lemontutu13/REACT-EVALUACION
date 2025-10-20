export default function SocialButton({ icono = "⭐", titulo = "" }) {
    return <button className="btn btn-outline-dark">{icono} {titulo}</button>;
  }
  