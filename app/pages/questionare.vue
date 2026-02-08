<template>
  <main>
    <div class="questionare-title">
      <h1>Questionnaire</h1>
    </div>
    <div class="userInfo-section">
      <div v-for="item in userInformation" :key="item.key" class="field-block">
        <span class="field-label">{{ item.label }}</span>
        <UserInputField
          v-model="item.key"
          :type="item.type"
          :name="item.key"
          :placeholder="item.placeholder"
          :autocomplete="item.autocomplete"
          :label="item.label"
        />
      </div>
    </div>
    <div class="goals-section">
      <div v-for="field in goalFields" :key="field.key" class="field-block">
        <span class="field-label">{{ field.label }}</span>
        <UserInputFieldWide
          v-model="field.key"
          :type="field.type"
          :name="field.key"
          :placeholder="field.placeholder"
          :autocomplete="field.autocomplete"
          :label="field.label"
        />
      </div>
    </div>
    <AuthProviderButton class="submit-button" label="Submit" />
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import UserInputField from '~/components/UserInputField.vue';
import AuthProviderButton from '~/components/AuthProviderButton.vue';

const form = reactive({
  firstName: '',
  lastName: '',
  maritalStatus: '',
  kids: '',
  age: '',
  location: '',
  startPoint: '',
  endGoal: '',
});

const userInformation = ref([
  { key: 'firstName', label: 'First Name', placeholder: 'John', type: 'text', autocomplete: 'given-name' },
  { key: 'lastName', label: 'Last Name', placeholder: 'Doe', type: 'text', autocomplete: 'family-name' },
  { key: 'maritalStatus', label: 'Marital Status', placeholder: 'Single and Divorced', type: 'text', autocomplete: 'off' },
  { key: 'kids', label: 'No. of Kids', placeholder: '0', type: 'number', autocomplete: 'off' },
  { key: 'age', label: 'Age', placeholder: '40', type: 'number', autocomplete: 'off' },
  { key: 'location', label: 'Location', placeholder: 'City, Country', type: 'text', autocomplete: 'address-level2' }
]);

const goalFields = ref([
  { key: 'startPoint', label: 'Start Point', placeholder: 'Where are you now?', type: 'text', autocomplete: 'off' },
  { key: 'endGoal', label: 'End Goal', placeholder: 'Where do you want to be?', type: 'text', autocomplete: 'off' }
]);

</script>

<style scoped>
:global(body) {
  margin: 0;
  font-family: 'Helvetica Neue', 'Segoe UI', system-ui, -apple-system, sans-serif;
  background: #fbf7ef;
}

main {
  max-width: 750px;
  margin: 0 auto;
  padding: 2rem;
}

.questionare-title {
  text-align: center;
  margin-top: 2rem;
}

.userInfo-section {
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(2, 1fr);
grid-template-rows: repeat(3, auto);
}

.goalfields-section{
  display: grid;
  grid-row: span 2;
  gap: 2rem;
}

.submit-button {
  text-align: center;
  margin-top: 2rem;
}

.goalfields-section .field-block {
  grid-column-start: span 2;
}

.goalfields-section{
  display: grid;
  grid-row: span 2;
  gap: 2rem;
}

</style>
