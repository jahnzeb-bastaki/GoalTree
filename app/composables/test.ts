import { ref } from 'vue'
import { useGoalStore } from "~/store/goal";
import { useUserFormStore } from "~/store/userForm";
import { useAnswersStore } from "~/store/answers";
import { get_questions } from "./get_questions";

export const test = () => {
  const goalStore = useGoalStore();
  const userFormStore = useUserFormStore();
  const answersStore = useAnswersStore();
  const { response, loading, error, sendData } = get_nodes();

  const runTest = async () => {
    try {
      // Set test data
      goalStore.setGoal("Lose 10 pounds in 3 months");
      userFormStore.setUserForm([
        {
          email: "test@example.com",
          firstName: "John",
          lastName: "Doe",
          age: 30
        }
      ])
      
      // Call get_questions
      await sendData({});
    } catch (err) {
      console.error(err);
    }
  }

  return {
    response,
    loading,
    error,
    runTest
  }
}

