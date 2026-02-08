import { useGoalStore } from "~/store/goal"
import { GoogleGenerativeAI } from '@google/generative-ai'

export default defineNuxtRouteMiddleware(async (to, from) => {
    const goalStore = useGoalStore();
    const ai = new GoogleGenerativeAI("AIzaSyD8n9sXo2m1v5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5");
    const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const statement = goalStore.statement;
    const prompt = `You will be given a personal goal under the label GOAL and terminated by ^$. GOAL: ${statement}^$ Your task is to generate a list of clarifying questions only, formatted strictly using the following JSON schema: { "id": int, "question": string, "question_type": "dropdown" | "textbox" | "yes/no", "dropdown_options": optional string[] } These questions should capture all essential context you would need in order to later produce a detailed, actionable, step-by-step set of instructions for achieving the stated goal. Requirements: Do not provide advice, instructions, or commentary. Do not explain the questions. Ask only questions that materially affect strategy, feasibility, or scope. Prefer the smallest sufficient set of questions that would enable a high-quality plan. Ensure the output is valid JSON and matches the schema exactly.`;
    

    try {
        const response = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
        });

        console.log(response.response.text().trim());
    } catch (error) {
        console.error('An error occurred:', error);
    }
    // In a real app you would probably not redirect every route to `/`
    // however it is important to check `to.path` before redirecting or you
    // might get an infinite redirect loop
    if (to.path !== '/') {
        return navigateTo('/')
    }
})
