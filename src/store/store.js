import { create } from 'zustand';
import { api } from '../services/Dragonballappi';


export const useStore = create((set, get) => ({
    items: [],
    isLoading: false,
    error: null,
    currentPage: 1,
    totalPages: 1,


    // Acción principal de Fetch
    fetchItems: async (page = 1) => {
        set({ isLoading: true, error: null });
        try {
            const data = await api.getAll(page);

            set({
                // ✏️ CAMBIAR: OJO AQUÍ.
                // Si la API devuelve un objeto con resultados: data.results (RickMorty, PokeAPI)
                // Si la API devuelve el array directo: data (FakeStore)
                items: data,

                // ✏️ CAMBIAR: Ajustar lógica de paginación según API
                // RickMorty: data.info.pages. FakeStore: Pon 1 fijo.
                totalPages: 1,

                currentPage: page,
                isLoading: false
            });
        } catch (error) {
            set({ error: error.message, isLoading: false });
        }
    },



    nextPage: () => {
        const { currentPage, totalPages, fetchItems } = get();
        if (currentPage < totalPages) {
            fetchItems(currentPage + 1);
        }
    },


    prevPage: () => {
        const { currentPage, fetchItems } = get();
        if (currentPage > 1) {
            fetchItems(currentPage - 1);
        }
    }
}));
