export const fetchData = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();
        return data.slice(0, 20); // Return first 20 items
    } catch (error) {
        console.error('API Error:', error);
        return [];
    }
};