const BASE_URL = "http://10.0.2.2:3000";

export const getQuestionCategory = async (category) => {
    try {
        const response = await fetch(`${BASE_URL}/${category}`);
        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Api Error:", error);
        return [];
    }
};