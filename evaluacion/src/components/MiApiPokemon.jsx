import { useEffect, useState } from "react";
import MyCard from "./MyCard";
import PokemonModal from "./PokemonModal";
import Buscador from "./Buscador";


const MiApiPokemon = () => {
  const [pokemones, setPokemones] = useState([]);
  const [buscar, setBuscar] = useState("");
  const [orden, setOrden] = useState("none");
  const [err, setErr] = useState("");
  const [load, setLoad] = useState(false);

  const [selId, setSelId] = useState(null);
  const [selNombre, setSelNombre] = useState("");

  useEffect(() => {  //aca se ejecutaa la solicitud a la pokeapi
    (async () => {
      try {
        setLoad(true); setErr("");
        const r = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0"); //fetch...llama a la api  
        if (!r.ok) throw new Error();
        const j = await r.json();
        setPokemones(j.results);
      } catch {
        setErr("No se pudo cargar la lista");
      } finally {
        setLoad(false);
      }
    })();
  }, []);

  const lista = pokemones //filtrado,busqueda y orden de pokemones 
    .filter(p => p.name.toLowerCase().includes(buscar.toLowerCase()))
    .sort((a,b)=> orden==="asc" ? a.name.localeCompare(b.name)
                  : orden==="desc" ? b.name.localeCompare(a.name) : 0);

  return ( //filtros pokemones buscar usuario selecciona si desea asc o desc
    <div className="container">
      <div className="controls"> 
      <Buscador value={buscar} onChange={setBuscar} /> 
      <select className="select" value={orden} onChange={e=>setOrden(e.target.value)}>    
          <option value="none">Sin orden</option>
          <option value="asc">A - Z</option>
          <option value="desc">Z - A</option>
        </select>
      </div>

      {load && <p className="center">Cargando…</p>}
      {err && !load && <p className="center" style={{color:"#dc3545"}}>{err}</p>}
      {!load && !err && lista.length===0 && <p className="center">No se encontraron Pokémon</p>}

      {!load && !err && lista.length>0 && (
        <div className="grid">
          {lista.slice(0,30).map(p => { //los renderiza en las cards
            const id = p.url.split("/").filter(Boolean).pop();
            const imagen = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
            const nombreBonito = p.name[0].toUpperCase()+p.name.slice(1);
            return (
              <MyCard
                imagen={imagen}
                nombre={nombreBonito}
                descripcion="¡Hazte con todos!"
                colorTag="primary"
                onDetalles={()=>{ setSelId(id); setSelNombre(nombreBonito); }}
              />
            );
          })}
        </div>
      )}

      {selId && <PokemonModal id={selId} nombre={selNombre} onClose={()=>setSelId(null)} />}
    </div>
  );
};

export default MiApiPokemon;
