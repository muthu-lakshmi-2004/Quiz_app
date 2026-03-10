// // Api/api.js

const BASE_URL = "http://10.33.149.224:3000";
// const BASE_URL = "http://localhost:3000";

export const  getQuestionCategory = async (category) => {
    try{
        const response =await fetch (`${BASE_URL}/${category}`);
        if(!response.ok){
            throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        return data;
    }
    catch(error){
        console.log("Api Error:",error);
        return [];
    }
};

// export const getAllQuestions = async () => {
//   try {
//     const response = await fetch(BASE_URL);
//     if (!response.ok) throw new Error("API failed");
//     const data = await response.json();
//     return data;
//   } catch (error) {
//     console.log(error);
//     return {};
//   }
// };
