import Card from './Card';


const CardList = ({ data }) => {
    if (!data || data.length === 0) return <p className="text-center">No hay datos.</p>;
    return (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {data.map((item) => (
                // ✏️ CAMBIAR: item.id suele ser seguro, pero verifica
                <div key={item.id} className="col">
                    <Card item={item} />
                </div>
            ))}
        </div>
    );
};


export default CardList;
