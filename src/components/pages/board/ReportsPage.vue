<script setup>
import { ref, onMounted } from 'vue'
import { feedbackAPI } from '../../../services/api'
import { mockDashboardData, mockPersonData, mockSubcategoryData, mockInsightsData } from '../../../services/mockData'
import PeriodSelector from '../../ui/PeriodSelector.vue'
import KPICards from '../../dashboard/KPICards.vue'
import StackedBarChart from '../../charts/StackedBarChart.vue'
import LineChart from '../../charts/LineChart.vue'
import InsightsPanel from '../../dashboard/InsightsPanel.vue'

const loading = ref(false)
const error = ref(null)
const useMockData = ref(true) 

const dashboardData = ref(null)
const personData = ref(null)
const subcategoryData = ref(null)
const insightsData = ref(null)


const filters = ref({
  periodFrom: null,
  periodTo: null,
  departmentId: null,
  teamId: null,
  personId: null
})

const selectedPerson = ref(null)



const loadDashboardData = async () => {
  loading.value = true
  error.value = null
  
  try {
    if (useMockData.value) {
      // мок-данные
      dashboardData.value = mockDashboardData
      personData.value = mockPersonData
      subcategoryData.value = mockSubcategoryData
      insightsData.value = mockInsightsData
    } 
    else{
    const params = {
      periodFrom: filters.value.periodFrom,
      periodTo: filters.value.periodTo,
      departmentId: filters.value.departmentId,
      teamId: filters.value.teamId,
      personId: filters.value.personId
    }

    // Используем feedbackAPI
    const [dashboard, person, subcategory, insights] = await Promise.all([
      feedbackAPI.getDashboard(params),
      feedbackAPI.getPersonBalance({ ...params, limit: 20 }),
      feedbackAPI.getSubcategoryFrequency({ ...params, limit: 15 }),
      feedbackAPI.getTopInsights(params)
    ])

    dashboardData.value = dashboard.data
    personData.value = person.data
    subcategoryData.value = subcategory.data
    insightsData.value = insights.data
    
  }}
   catch (err) {
    console.error('Ошибка загрузки данных:', err)
    error.value = 'Не удалось загрузить данные'
  } finally {
    loading.value = false
  }
}


const exportReport = async () => {
  try {
    await feedbackAPI.exportReport({ 
      ...filters.value, 
      personId: selectedPerson.value?.personId,
      format: 'aggregated'
    })
    
    const blob = new Blob([response.data], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `report-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
    
  } catch (err) {
    console.error('Ошибка экспорта:', err)
    alert('Не удалось экспортировать данные')
  }
}

const handlePeriodChange = (dateRange) => {
  filters.value.periodFrom = dateRange.from
  filters.value.periodTo = dateRange.to
  loadDashboardData()
}

const handlePersonSelect = (person) => {
  selectedPerson.value = person
  filters.value.personId = person.personId
  loadDashboardData()
}

const clearPersonFilter = () => {
  selectedPerson.value = null
  filters.value.personId = null
  loadDashboardData()
}

onMounted(() => {
  const today = new Date()
  const sixMonthsAgo = new Date()
  sixMonthsAgo.setMonth(today.getMonth() - 6)
  
  filters.value.periodFrom = sixMonthsAgo.toISOString().split('T')[0]
  filters.value.periodTo = today.toISOString().split('T')[0]
  
  loadDashboardData()
})
</script>

<template>
  <div class="reports-page p-6">
    <!-- Шапка -->
    <div class="flex justify-between items-start mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          Отчёт руководителя
          <span v-if="selectedPerson" class="text-lg font-normal text-gray-500 ml-2">
            по сотруднику: {{ selectedPerson.displayName }}
          </span>
        </h1>
      </div>
      
      <!-- Кнопка экспорта -->
      <button 
        @click="exportReport"
        :disabled="loading"
        class=" text-blackgit branch px-4 py-2 rounded-md \"
      >
        <span v-if="loading" class="inline-block animate-spin">⏳</span>
        Экспорт CSV
      </button>
    </div>

    <!-- Селектор периода -->
    <PeriodSelector @period-change="handlePeriodChange" />

    <!-- Загрузка -->
    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      <p class="mt-2 text-gray-600">Загрузка данных...</p>
    </div>

    <!-- Ошибка -->
    <div v-else-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
      {{ error }}
    </div>

    <!-- Контент -->
    <div v-else>
      <!-- Кнопка сброса -->
      <div v-if="selectedPerson" class="mb-4">
        <button 
          @click="clearPersonFilter"
          class="text-sm text-blue-500 hover:text-blue-700 transition"
        >
          ← Показать всю команду
        </button>
      </div>

      <!-- KPI -->
      <div class="mb-8">
        <KPICards :kpis="dashboardData?.kpis" />
      </div>

      <!-- Первый ряд графиков -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <!-- Динамика -->
        <div class="bg-white rounded-lg shadow p-4">
          <h2 class="text-lg font-semibold mb-4">Динамика по времени</h2>
          <div class="h-64">
            <LineChart 
              :points="dashboardData?.charts.trend.points || []"
              :metricName="dashboardData?.charts.trend.metric || 'ответы'"
            />
          </div>
        </div>

        <!-- Рейтинг по категориям -->
        <div class="bg-white rounded-lg shadow p-4">
          <h2 class="text-lg font-semibold mb-4">Средний рейтинг по категориям</h2>
          <div class="space-y-4">
            <div 
              v-for="category in dashboardData?.charts.ratingsByCategory" 
              :key="category.categoryId"
              class="flex items-center gap-4"
            >
              <span class="w-32 text-sm font-medium">{{ category.categoryName }}</span>
              <div class="flex-1">
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    class="bg-blue-500 h-2.5 rounded-full"
                    :style="{ width: `${(category.avgRating / 5) * 100}%` }"
                  ></div>
                </div>
              </div>
              <span class="text-sm text-gray-600 w-16">
                {{ category.avgRating.toFixed(1) }} ({{ category.count }})
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Баланс по сотрудникам -->
      <div class="bg-white rounded-lg shadow p-4 mb-8">
        <h2 class="text-lg font-semibold mb-4">Баланс позитив/негатив по сотрудникам</h2>
        <div class="h-96">
          <StackedBarChart 
            :items="personData?.items || []"
            :horizontal="true"
            labelKey="displayName"
            @item-click="handlePersonSelect"
          />
        </div>
      </div>

      <!-- Частотность подкатегорий -->
      <div class="bg-white rounded-lg shadow p-4 mb-8">
        <h2 class="text-lg font-semibold mb-4">Частотность подкатегорий</h2>
        <div class="h-96">
          <StackedBarChart 
            :items="subcategoryData?.items || []"
            :horizontal="false"
            labelKey="subcategoryName"
            :showTotal="true"
          />
        </div>
      </div>

      <!-- Инсайты -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InsightsPanel 
          :items="insightsData?.best || []"
          type="best"
        />
        <InsightsPanel 
          :items="insightsData?.worst || []"
          type="worst"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.reports-page {
  background-color: #f9fafb;
  min-height: 100vh;
}
</style>