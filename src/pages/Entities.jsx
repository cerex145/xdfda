import { useEffect } from 'react';
import { useStore } from '../store/store';
import CardList from '../components/CardList';


const Entities = () => {
    const { items, fetchItems, isLoading, currentPage, totalPages, nextPage, prevPage } = useStore();


    useEffect(() => {
        // Forzamos fetch de la página actual al montar
        fetchItems(currentPage);
    }, [fetchItems, currentPage]);


    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="fw-bold">Listado Completo</h1>
                <span className="badge bg-secondary">Página {currentPage} de {totalPages}</span>
            </div>


            {isLoading ? (
                <div className="d-flex justify-content-center py-5">
                    <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }}></div>
                </div>
            ) : (
                <>
                    <CardList data={items} />


                    {/* Controles de Paginación */}
                    <div className="d-flex justify-content-center gap-3 mt-5">
                        <button
                            className="btn btn-outline-dark px-4"
                            onClick={prevPage}
                            disabled={currentPage === 1 || isLoading}
                        >
                            ← Anterior
                        </button>

                        <button
                            className="btn btn-dark px-4"
                            onClick={nextPage}
                            disabled={currentPage >= totalPages || isLoading}
                        >
                            Siguiente →
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};


export default Entities;