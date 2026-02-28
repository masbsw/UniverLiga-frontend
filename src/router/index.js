import { createRouter, createWebHistory } from "vue-router";
import ReportsPage from "../components/pages/board/ReportsPage.vue";

const routes = [
  {
    path: "/",
    name: "reports",
    component: ReportsPage,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
