<template>
  <!-- התוכן של כל שלב מגיע ב-slot בשם step-1, step-2 וכן הלאה -->
  <ol class="steps">
    <li v-for="(title, index) in titles" :key="title">
      <span class="number" aria-hidden="true">{{ index + 1 }}</span>
      <div class="content">
        <h3><span class="visually-hidden">שלב {{ index + 1 }}: </span>{{ title }}</h3>
        <div class="body">
          <slot :name="'step-' + (index + 1)"></slot>
        </div>
      </div>
    </li>
  </ol>
</template>

<script>
export default {
  name: 'StepList',
  props: {
    titles: { type: Array, required: true }
  }
}
</script>

<style scoped>
.steps {
  --circle: 3rem;
}

li {
  position: relative;
  display: flex;
  gap: 1.25rem;
}

li:not(:last-child) {
  padding-bottom: 2rem;
}

/* הקו שמחבר בין השלבים */
li:not(:last-child)::before {
  content: '';
  position: absolute;
  inset-inline-start: calc(var(--circle) / 2 - 1px);
  top: calc(var(--circle) + 4px);
  bottom: -4px;
  width: 2px;
  background: linear-gradient(180deg, var(--line-blue), var(--line-pink));
}

.number {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--circle);
  height: var(--circle);
  border-radius: 50%;
  background: var(--gradient);
  color: #fff;
  font-size: 1.25rem;
  font-weight: 800;
}

.content {
  flex: 1;
  min-width: 0;
  padding-top: 0.625rem;
}

h3 {
  margin-bottom: 0.5rem;
  font-size: 1.375rem;
}

.body {
  display: grid;
  gap: 0.625rem;
  font-size: 1.0625rem;
  line-height: 1.8;
  color: var(--text-body);
}

@media (max-width: 767px) {
  .steps {
    --circle: 2.5rem;
  }

  li {
    gap: 0.875rem;
  }

  .number {
    font-size: 1.125rem;
  }

  .content {
    padding-top: 0.5rem;
  }

  h3 {
    font-size: 1.25rem;
  }
}
</style>
