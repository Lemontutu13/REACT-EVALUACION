const Tags = ({ texto, color = 'primary', onClick }) => (
    <span
      className={`badge ${color}`} //etiqueta, actua comoo un boton
      role={onClick ? 'button' : undefined}//span actua como boton
      tabIndex={onClick ? 0 : undefined} 
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) onClick(); 
      }}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {texto}
    </span>
  );
  
  export default Tags;
  