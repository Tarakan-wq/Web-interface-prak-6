const API_URL = "https://dummyjson.com/products?limit=6";

export async function fetchCourses() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Помилка завантаження API");
        }

        const data = await response.json();

        return data.products;
    } catch (error) {
        throw error;
    }
}