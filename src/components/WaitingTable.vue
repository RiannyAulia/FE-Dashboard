<template>
  <div class="rounded-xl overflow-hidden bg-surface shadow-dashboard border-none">

    <div class="flex justify-between items-center bg-secondary text-white p-4 font-bold text-lg">
      <span>Top 15 Longest Waiting Conversations</span>
      <span class="text-xs opacity-90 font-normal">Live Monitoring</span>
    </div>

    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-100 mb-0">
        <thead class="bg-gray-50/50">
          <tr>
            <th class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Property</th>
            <th class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
            <th class="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Waiting Time</th>
          </tr>
        </thead>
        <tbody class="bg-surface divide-y divide-gray-50">

          <tr v-for="row in rows" :key="row.conversation_id" class="hover:bg-background/30 transition-colors">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">{{ row.property_name }}</td>

            <td class="px-6 py-4 whitespace-nowrap">
              <span class="text-xs font-bold px-3 py-1.5 rounded-lg bg-accent text-primary">
                {{ row.type_question }}
              </span>
            </td>

            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-bold text-primary">
              {{ formatWaiting(row.waiting_hours) }}
            </td>
          </tr>

          <tr v-if="!rows.length">
            <td colspan="3" class="px-6 py-10 text-center text-sm text-gray-400">
              No waiting conversations
            </td>
          </tr>

        </tbody>
      </table>
    </div>

  </div>
</template>

<script>
export default {
  props: {
    rows: Array
  },

  methods: {
    formatWaiting(hours) {
      if (!hours) return "0 menit"

      const totalMinutes = Math.round(hours * 60)
      const h = Math.floor(totalMinutes / 60)
      const m = totalMinutes % 60

      if (h > 0 && m > 0) return `${h} jam ${m} menit`
      if (h > 0) return `${h} jam`
      return `${m} menit`
    }
  }
}
</script>
