<template>
  <main class="questionnaire-page">
    <div class="questionnaire-container">
      <section class="questionnaire-panel" aria-label="GoalTree questionnaire">
        <div class="panel-heading">
          <h1>Questionare</h1>
        </div>

        <form class="questionnaire-form" @submit.prevent="submitQuestionnaire">
          <div
            class="field-row"
            v-for="(rowKeys, rowIndex) in primaryRows"
            :key="`primary-row-${rowIndex}`"
          >
            <div class="field-block" v-for="key in rowKeys" :key="key">
              <span class="field-label">{{ fieldConfig[key].label }}</span>
              <UserInputField
                v-model="form[key]"
                :name="key"
                :type="fieldConfig[key].type"
                :placeholder="fieldConfig[key].placeholder"
                :autocomplete="fieldConfig[key].autocomplete"
              />
            </div>
          </div>

          <div class="field-block field-block--full" v-for="key in goalFields" :key="key">
            <span class="field-label">{{ fieldConfig[key].label }}</span>
            <UserInputField
              v-model="form[key]"
              :name="key"
              :placeholder="fieldConfig[key].placeholder"
              :autocomplete="fieldConfig[key].autocomplete"
              class="goals"
            />
          </div>

          <AuthProviderButton
            class="submit-button"
            label="Continue with Okta"
            href="#"
            @click.prevent="submitQuestionnaire"
          />
        </form>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import GoalTreeLogo from '~/components/GoalTreeLogo.vue';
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

const fieldConfig = {
  firstName: { label: 'First Name', placeholder: 'John', type: 'text', autocomplete: 'given-name' },
  lastName: { label: 'Last Name', placeholder: 'Doe', type: 'text', autocomplete: 'family-name' },
  maritalStatus: { label: 'Marital Status', placeholder: 'Single and Divorced', type: 'text', autocomplete: 'off' },
  kids: { label: 'No. of Kids', placeholder: '0', type: 'number', autocomplete: 'off' },
  age: { label: 'Age', placeholder: '40', type: 'number', autocomplete: 'off' },
  location: { label: 'Location', placeholder: 'City, Country', type: 'text', autocomplete: 'address-level2' },
  startPoint: { label: 'Start Point', placeholder: 'Where are you now?', type: 'text', autocomplete: 'off' },
  endGoal: { label: 'End Goal', placeholder: 'Where do you want to be?', type: 'text', autocomplete: 'off' },
} as const;

const primaryRows: Array<Array<keyof typeof form>> = [
  ['firstName', 'lastName'],
  ['maritalStatus', 'kids'],
  ['age', 'location'],
];

const goalFields: Array<keyof typeof form> = ['startPoint', 'endGoal'];

const submitQuestionnaire = () => {
  console.table({ ...form });
};
</script>

<style scoped>
:global(body) {
  margin: 0;
  font-family: 'Helvetica Neue', 'Segoe UI', system-ui, -apple-system, sans-serif;
  background: #fbf7ef;
}

.questionnaire-page {
  min-height: 100dvh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: clamp(1.5rem, 6vw, 4rem);
  background: #fbf7ef;
}

.questionnaire-container {
  width: min(1040px, 100%);
  display: grid;
  gap: clamp(1.5rem, 4vw, 3rem);
  align-items: center;
  justify-content: center;
}

.questionnaire-panel {
  background: transparent;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.panel-heading {
  text-align: center;
}

.panel-heading h1 {
  margin: 0;
  font-size: clamp(2.25rem, 5vw, 3rem);
  letter-spacing: 0.18em;
  font-weight: 600;
  position: relative;
  display: inline-block;
  padding-bottom: 0.25rem;
}

.panel-heading h1::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 4px;
  background: #000;
}

.questionnaire-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.field-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.field-block {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.field-block--full {
  width: 100%;
}

.field-label {
  font-size: 0.95rem;
  font-weight: 600;
  color: #211c17;
}

.submit-button {
  margin: 1.5rem auto 0;
  width: min(320px);
}

@media (max-width: 768px) {
  .questionnaire-container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .brand-column {
    flex-direction: row;
    justify-content: center;
  }

  .brand-divider {
    width: 80%;
    height: 1px;
  }

  .field-row {
    grid-template-columns: 1fr;
  }

  .submit-button {
    width: 100%;
  }
}
</style>
