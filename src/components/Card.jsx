// ✏️ Componente tonto: Solo recibe datos y pinta
const Card = ({ item }) => {
    return (
        <div className="card h-100 shadow-sm transition-hover">
            {/* ✏️ CAMBIAR: item.image, item.sprites.front_default, item.avatar */}
            <img
                src={item.image || 'https://via.placeholder.com/300'}
                className="card-img-top"
                alt={item.name}
                style={{ height: '250px', objectFit: 'cover' }}
                loading="lazy"
            />
            <div className="card-body d-flex flex-column">
                {/* ✏️ CAMBIAR: item.name, item.title */}
                <h5 className="card-title fw-bold text-truncate">{item.title}</h5>

                <div className="mb-2">
                    {/* ✏️ CAMBIAR: Datos extra (status, price, category) */}
                    <span className={`badge bg-${item.status === 'price' ? 'description' : 'category'} me-1`}>
                        {item.status || 'Info'}
                    </span>
                    <span className="badge bg-info text-dark">{item.species || 'Type'}</span>
                </div>
            </div>
        </div>
    );
};


export default Card;
