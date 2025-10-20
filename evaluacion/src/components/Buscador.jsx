const Buscador = ({ value, onChange }) => {
    return (
      <input
        className="input"
        placeholder="Buscar Pokémon..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  };
  
  export default Buscador;
  