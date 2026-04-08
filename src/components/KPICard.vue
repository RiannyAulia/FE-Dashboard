<template>
  <div class="w-full md:w-1/4 px-2 mb-4">
    <div class="bg-surface rounded-xl border-l-[6px] border-secondary shadow-dashboard p-6 text-center h-full">
      <div class="text-gray-500 text-sm uppercase tracking-wider mb-2 font-medium">{{ title }}</div>
      <div class="text-primary text-3xl font-bold leading-tight">{{ value ?? 0 }}</div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: String,
    value: [Number, String]
  }
}
</script>
 