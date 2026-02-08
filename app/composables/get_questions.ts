import { useGoalStore } from "~/store/goal";
import { useUserFormStore } from "~/store/userForm";

export const get_questions = () => {
    const goalStore = useGoalStore();
    const userFormStore = useUserFormStore();
    const statement = goalStore.statement;
    const prompt = `You will be given a personal goal under the label GOAL as well as user information under the label INFO both terminated by ^$. GOAL: ${statement}^$ INFO: ${userFormStore.getUserFormString}Your task is to generate a list of clarifying questions only, formatted strictly using the following JSON schema: { "id": int, "question": string, "question_type": "dropdown" | "textbox" | "yes/no", "dropdown_options": optional string[] } These questions should capture all essential context you would need in order to later produce a detailed, actionable, step-by-step set of instructions for achieving the stated goal. Requirements: Do not provide advice, instructions, or commentary. Do not explain the questions. Ask only questions that materially affect strategy, feasibility, or scope. Prefer the smallest sufficient set of questions that would enable a high-quality plan. Ensure the output is valid JSON and matches the schema exactly.`;
    const response = ref<any>(null)
    const loading = ref(false)
    const error = ref<Error | null>(null)

    const sendData = async (data: any) => {
        loading.value = true
        error.value = null
        try {
            const res = await $fetch('/server/api/call_gemini', {
            method: 'POST',
            body: { prompt }
        })
            response.value = res
        } catch (err) {
            error.value = err as Error
        } finally {
            loading.value = false
        }
    }
    return {
        response,
        loading,
        error,
        sendData
    }
}
