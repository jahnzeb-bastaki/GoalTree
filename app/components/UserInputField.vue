<template>
  <label class="auth-user-input-field">
    <input
      :type="inputType"
      :name="name"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :value="modelValue"
      @input="onInput"
      class="auth-user-input-field__control"
    />
  </label>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    modelValue: string;
    type?: string;
    placeholder?: string;
    label?: string;
    name?: string;
    autocomplete?: string;
  }>(),
  {
    type: 'text',
    placeholder: '',
  },
);

const emit = defineEmits<{ 'update:modelValue': [value: string] }>();

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
};

const inputType = computed(() =>
  props.type === 'password' || props.name === 'password' ? 'password' : props.type,
);
</script>

<style scoped>
.auth-user-input-field {
  width: 100%;
  display: block;
}

.auth-user-input-field__control {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1.1rem 3rem;
  border-radius: 999px;
  background-color: #ffffff;
  color: #2f1c46;
  font-weight: 500;
  font-size: 1.125rem;
  border: 1px solid transparent;
  box-shadow: 0 18px 35px rgba(0, 0, 0, 0.08);
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.auth-user-input-field__control::placeholder {
  color: rgba(47, 28, 70, 0.3);
}

.auth-user-input-field__control:focus {
  border-color: #d6b5ff;
  outline: none;
  box-shadow: 0 0 0 4px rgba(214, 181, 255, 0.3);
}
</style>
