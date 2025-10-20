import Tags from './Tags'

const MyCard = ({
  imagen, nombre, descripcion,
  textoTag='Detalles', colorTag='primary',
  onDetalles
}) => (
  <div className="card">
    <img className="card-img" src={imagen} alt={nombre} />
    <div className="card-body">
      <h3 className="card-title">{nombre}</h3>
      <p className="card-desc">{descripcion}</p>

      <Tags
        texto={textoTag}
        color={colorTag}
        onClick={onDetalles}
      />
    </div>
  </div>
);

export default MyCard;
