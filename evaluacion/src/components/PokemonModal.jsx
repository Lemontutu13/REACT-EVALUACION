import { useEffect, useState } from "react";

const PokemonModal = ({ id, nombre, onClose }) => {
  const [data, setData] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    const fetchDetalle = async () => {
      try {
        setCargando(true);
        setError("");
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const json = await res.json();
        setData(json);
      } catch (e) {
        setError("No se pudo cargar el detalle");
      } finally {
        setCargando(false);
      }
    };
    fetchDetalle();
  }, [id]);

  if (!id) return null;

  const img =
    data?.sprites?.other?.["official-artwork"]?.front_default ||
    data?.sprites?.front_default ||
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3 style={{ margin: 0 }}>{nombre || `Pokémon #${id}`}</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {cargando && <p style={{ textAlign: "center" }}>Cargando…</p>}
        {error && (
          <p style={{ color: "#dc3545", textAlign: "center" }}>{error}</p>
        )}

        {data && !cargando && !error && (
          <div className="modal-body">
            <div className="modal-hero">
              <img src={img} alt={nombre} />
            </div>

            <div className="modal-grid">
              <div>
                <h4>Tipos</h4>
                <p>{data.types.map((t) => t.type.name).join(", ")}</p>

                <h4>Medidas</h4>
                <p>Altura: {data.height / 10} m</p>
                <p>Peso: {data.weight / 10} kg</p>
              </div>

              <div>
                <h4>Stats base</h4>
                <ul className="stats">
                  {data.stats.map((s) => (
                    <li key={s.stat.name}>
                      <span>{s.stat.name.toUpperCase()}</span>
                      <strong>{s.base_stat}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PokemonModal;
