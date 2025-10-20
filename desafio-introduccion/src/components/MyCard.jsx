import Card from 'react-bootstrap/Card';
import Tags from './Tags';

const MyCard = ({ imagen, nombre, descripcion, textoTag, colorTag }) => {
  return (
    <Card className="pet-card h-100">
      <div className="pet-thumb">
        <Card.Img className="pet-img" variant="top" src={imagen} alt={nombre} />
      </div>
      <Card.Body>
        <Card.Title className="pet-title">{nombre}</Card.Title>
        <Card.Text className="pet-desc">{descripcion}</Card.Text>

        <div className="d-flex justify-content-start">
          <Tags texto={textoTag} color={colorTag} />
        </div>
      </Card.Body>
    </Card>
  );
};

export default MyCard;
