<template>
  <!-- קישור למקטע באותו עמוד. router-link רגיל היה מסמן אותו בטעות כ-aria-current="page" -->
  <router-link :to="{ hash: '#' + target }" custom v-slot="{ href, navigate }">
    <a v-bind="$attrs" :href="href" @click="navigate">
      <slot></slot>
    </a>
  </router-link>
</template>

<script>
export default {
  name: 'AnchorLink',
  inheritAttrs: false,
  props: {
    target: { type: String, required: true }
  }
}
</script>
