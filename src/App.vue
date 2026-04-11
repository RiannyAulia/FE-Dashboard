<template>
  <div class="dashboard container mx-auto py-3 px-4">

    <!-- HEADER -->
    <div class="flex justify-between items-center mb-4 px-5 py-4 bg-surface rounded-xl shadow-dashboard">
      <div class="flex items-center">
        <img src="/logo.png" class="h-28 mr-3" />
        <div>
          <h2 class="text-primary font-bold text-2xl mb-0">Guestpro Monitoring Dashboard</h2>
          <div class="text-sm text-gray-500">Customer Support Live Monitoring</div>
        </div>
      </div>

      <div class="text-right">
        <div class="mb-1">
          <span
            class="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold"
            :class="connectionStatusClass"
          >
            {{ connectionStatusLabel }}
          </span>
        </div>
        <div class="text-primary text-xl font-bold">{{ currentTime }}</div>
        <div class="text-gray-500 text-xs">
          Last updated: {{ formattedLastUpdated }}
        </div>
      </div>
    </div>

    <!-- KPI CARDS -->
    <div class="flex flex-wrap -mx-2 mb-4">
      <KPICard
        title="Active Conversations"
        :value="kpi.active_conversations"
      />
      <KPICard
        title="Waiting Conversations"
        :value="kpi.waiting_conversations"
      />
      <KPICard
        title="Resolved Today"
        :value="kpi.resolved_today"
      />
      <KPICard
        title="Avg Waiting Time"
        :value="formattedAvgWaiting"
      />
    </div>

    <!-- WAITING TABLE -->
    <WaitingTable :rows="waiting" />

  </div>
</template>

<script>
import KPICard from "./components/KPICard.vue"
import WaitingTable from "./components/WaitingTable.vue"
import { connectSSE } from "./services/sse"

export default {
  components: { KPICard, WaitingTable },

  data() {
    return {
      kpi: {},
      waiting: [],
      lastUpdated: null,
      currentTime: "",
      clockTimerId: null,
      closeSSE: null,
      isConnected: false
    }
  },

  computed: {
    formattedAvgWaiting() {
      if (!this.kpi.avg_waiting_time) return "0 menit"

      const totalMinutes = Math.round(this.kpi.avg_waiting_time * 60)
      const h = Math.floor(totalMinutes / 60)
      const m = totalMinutes % 60

      if (h > 0 && m > 0) return `${h} jam ${m} menit`
      if (h > 0) return `${h} jam`
      return `${m} menit`
    },

    formattedLastUpdated() {
      if (!this.lastUpdated) return "-"

      const date = new Date(this.lastUpdated)
      return date.toLocaleTimeString()
    },

    connectionStatusLabel() {
      return this.isConnected ? "Connected" : "Disconnected"
    },

    connectionStatusClass() {
      return this.isConnected
        ? "bg-emerald-100 text-emerald-700"
        : "bg-rose-100 text-rose-700"
    }
  },

  methods: {
    updateClock() {
      const now = new Date()
      this.currentTime = now.toLocaleTimeString()
    }
  },

  mounted() {
    this.updateClock()
    this.clockTimerId = setInterval(this.updateClock, 1000)

    this.closeSSE = connectSSE(
      (data) => {
        this.kpi = data.kpi || {}
        this.waiting = data.waiting || []
        this.lastUpdated = data.last_updated
      },
      {
        onOpen: () => {
          this.isConnected = true
        },
        onError: () => {
          this.isConnected = false
        }
      }
    )
  },

  beforeUnmount() {
    if (this.clockTimerId) {
      clearInterval(this.clockTimerId)
    }
    if (this.closeSSE) {
      this.closeSSE()
    }
  }
}
</script>
