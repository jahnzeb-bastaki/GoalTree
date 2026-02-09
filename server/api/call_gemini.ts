import { defineEventHandler, readBody } from 'h3'
import { GoogleGenerativeAI } from '@google/generative-ai'


export default defineEventHandler(async (event) => {
    const ai = new GoogleGenerativeAI("AIzaSyC44t5iW6Sw0tqHR6Dx2RxumA-LNl2QGPo");
    const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const body = await readBody(event);
    
    try {
        const response = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: body.prompt }] }],
        });

        console.log(response.response.text().trim());
        return {
            message: response.response.text().trim(),
            timestamp: new Date().toISOString(),
        }

    } catch (error) {
        console.error('An error occurred:', error);
        return {
            message: 'ERRORERRORERRORERRORERROR',
            timestamp: new Date().toISOString(),
        }
    }

})