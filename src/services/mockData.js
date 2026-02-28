export const mockDashboardData = {
  kpis: {
    responses: 120,
    uniqueAuthors: 34,
    uniqueTargets: 18,
    avgRating: 4.2,
    positiveShare: 0.76,
    negativeShare: 0.24
  },
  charts: {
    ratingsByCategory: [
      { categoryId: "cat_1", categoryName: "Performance", avgRating: 4.1, count: 55 },
      { categoryId: "cat_2", categoryName: "Culture", avgRating: 4.4, count: 65 },
      { categoryId: "cat_3", categoryName: "Коммуникация", avgRating: 3.9, count: 42 },
      { categoryId: "cat_4", categoryName: "Лидерство", avgRating: 4.5, count: 38 }
    ],
    trend: {
      metric: "responses",
      granularity: "month",
      points: [ 
        { x: "2025-09", y: 8 }, 
        { x: "2025-10", y: 12 },
        { x: "2025-11", y: 15 },
        { x: "2025-12", y: 10 },
        { x: "2026-01", y: 18 },
        { x: "2026-02", y: 24 }
      ]
    }
  }
};

export const mockPersonData = {
  items: [
    { personId: "p_1", displayName: "Иван Петров", positive: 18, negative: 4, total: 22, avgRating: 4.6 },
    { personId: "p_2", displayName: "Мария Сидорова", positive: 22, negative: 2, total: 24, avgRating: 4.8 },
    { personId: "p_3", displayName: "Алексей Иванов", positive: 15, negative: 8, total: 23, avgRating: 3.9 },
    { personId: "p_4", displayName: "Елена Козлова", positive: 20, negative: 1, total: 21, avgRating: 4.9 },
    { personId: "p_5", displayName: "Дмитрий Смирнов", positive: 12, negative: 10, total: 22, avgRating: 3.7 }
  ]
};

export const mockSubcategoryData = {
  items: [
    { subcategoryId: "sub_1", subcategoryName: "Доброжелательная коммуникация", positive: 25, negative: 2, total: 27 },
    { subcategoryId: "sub_2", subcategoryName: "Выполнение сроков", positive: 18, negative: 8, total: 26 },
    { subcategoryId: "sub_3", subcategoryName: "Качество работы", positive: 22, negative: 5, total: 27 },
    { subcategoryId: "sub_4", subcategoryName: "Помощь коллегам", positive: 20, negative: 1, total: 21 },
    { subcategoryId: "sub_5", subcategoryName: "Инициативность", positive: 15, negative: 7, total: 22 },
    { subcategoryId: "sub_6", subcategoryName: "Работа с клиентами", positive: 12, negative: 9, total: 21 }
  ]
};

export const mockInsightsData = {
  best: [
    { subcategoryId: "sub_1", name: "Доброжелательная коммуникация", avgRating: 4.8, count: 27 },
    { subcategoryId: "sub_4", name: "Помощь коллегам", avgRating: 4.7, count: 21 },
    { subcategoryId: "sub_2", name: "Выполнение сроков", avgRating: 4.5, count: 26 }
  ],
  worst: [
    { subcategoryId: "sub_6", name: "Работа с клиентами", avgRating: 3.2, count: 21 },
    { subcategoryId: "sub_5", name: "Инициативность", avgRating: 3.5, count: 22 },
    { subcategoryId: "sub_3", name: "Качество работы", avgRating: 3.8, count: 27 }
  ]
};