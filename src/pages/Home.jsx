import { useEffect } from 'react';
import { Link } from 'react-router';
import { useStore } from '../store/store';
import CardList from '../components/CardList.Jsx';


const Home = () => {
    const { items, fetchItems, isLoading } = useStore();


    useEffect(() => {
        // Cargar datos solo si no hay, para ahorrar calls
        if (items.length === 0) fetchItems(1);
    }, [fetchItems, items.length]);


    return (
        <>
            {/* Hero Section */}
            <section className="bg-primary text-white text-center py-5 mb-5">
                <div className="container">
                    <h1 className="display-4 fw-bold mb-3">Bienvenido a la SPA</h1>
                    <p className="lead mb-4">Proyecto de Examen consumiendo API Pública con React</p>
                    <Link to="/entities" className="btn btn-light btn-lg fw-bold px-4">
                        Ver Todos
                    </Link>
                </div>
            </section>


            {/* Preview Section */}
            <div className="container mb-5">
                <h2 className="text-center mb-4 pb-2 border-bottom d-inline-block">Destacados</h2>

                {isLoading ? (
                    <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
                ) : (
                    /* Requisito: CardList con 6 elementos */
                    <CardList data={items.slice(0, 6)} />
                )}
            </div>
        </>
    );
};


export default Home;
