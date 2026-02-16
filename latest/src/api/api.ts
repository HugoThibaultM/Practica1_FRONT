// src/api/api.ts

const API_URL = 'https://lessons-api.vercel.app/'; // O https://lessons-api.vercel.app/api/lessons si tiene ruta
// En src/api/api.ts
export interface Lesson {
  id?: number | string;
  lesson?: string;
  text?: string;
}

// ... aquí abajo sigue tu función getRandomLesson ...

export const getRandomLesson = async (): Promise<Lesson | null> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error en la respuesta de la red");
    
    const data = await response.json();
    
    // Si la API devuelve una lista de lecciones, elegimos una al azar
    if (Array.isArray(data)) {
        const randomIndex = Math.floor(Math.random() * data.length);
        return data[randomIndex];
    }
    
    // Si devuelve un solo objeto con la lección
    return data;
  } catch (error) {
    console.error("Error obteniendo la lección:", error);
    return null;
  }
};

