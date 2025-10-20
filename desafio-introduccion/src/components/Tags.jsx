import Badge from 'react-bootstrap/Badge';

const Tags = ({ texto, color }) => {
  return <Badge bg={color} pill className="tag-badge">{texto}</Badge>;
};

export default Tags;
