import { useGoalStore } from "~/store/goal";
import { useUserFormStore } from "~/store/userForm";
import { useAnswersStore } from "~/store/answers";
import { useNodeStore } from "~/store/node";
import { ref } from 'vue';

export const get_nodes = () => {
    const goalStore = useGoalStore();
    const userFormStore = useUserFormStore();
    const answersStore = useAnswersStore();
    const nodeStore = useNodeStore();
    const response = ref<any>(null)
    const loading = ref(false)
    const error = ref<Error | null>(null)

    const sendData = async (data: any) => {
        loading.value = true
        error.value = null
        const statement = goalStore.statement;
        const prompt = `You are given a personal goal under GOAL, user answers to clarifying questions under ANSWERS, and user submitted information under INFO all terminated by ^$. GOAL: ${statement}^$ ANSWERS: ${answersStore.getAnswersString}^$ INFO: ${userFormStore.getUserFormString}^$ Your task is to generate a dependency tree of tasks to achieve the goal, using the following JSON schema: { "id": int, "next_nodes": int array, "estimated_duration": string, "task_description": string } Requirements: 1. Summarize the project and context in "basic_info" using the goal and answers. 2. Generate a set of interdependent tasks under "tasks", forming a coherent workflow from start to goal. 3. Ensure "next_nodes" reflect dependencies; tasks cannot start before prerequisites are complete. 4. Include realistic "estimated_duration" and clear "task_description" for each task. 5. Make the tree non-linear if appropriate. Tasks can run in parallel if dependencies allow. 6. Output valid JSON only; no extra text or commentary. Example output structure: { "basic_info": "[summary using goal and answers]", "tasks": [ {"id":1,"next_nodes":[2,3],"estimated_duration":"X days","task_description":"..."}, {"id":2,"next_nodes":[4],"estimated_duration":"Y days","task_description":"..."}, {"id":3,"next_nodes":[4],"estimated_duration":"Z days","task_description":"..."}, {"id":4,"next_nodes":[],"estimated_duration":"W days","task_description":"..."} ] }`;
        try {
            const res = await $fetch('/api/call_gemini', {
            method: 'POST',
            body: { prompt }
        })
            const message = res.message.trim();
            const jsonStart = message.indexOf('[');
            const jsonEnd = message.lastIndexOf(']');
            const jsonString = message.substring(jsonStart, jsonEnd + 1);
            response.value = JSON.parse(jsonString);
            nodeStore.setNodes(response.value);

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
