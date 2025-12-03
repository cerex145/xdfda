const BASE_URL = 'https://fakestoreapi.com/products';


export const api = {
    getAll: async (page = 1) => {
        try {

            const response = await fetch(`${BASE_URL}/products?page=${page}`);

            if (!response.ok) throw new Error('Error en la petición API');
            return await response.json();
        } catch (error) {
            console.error(error);
            throw error;
        }
    }
};
