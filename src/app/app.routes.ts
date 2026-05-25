import type { Routes } from "@angular/router";
import { Dashboard } from "./components/dashboard/dashboard";
import { Detail } from "./components/detail/detail";

export const routes: Routes = [
	{ path: "", redirectTo: "jobs", pathMatch: "full" },
	{ path: "jobs", component: Dashboard },
	{ path: "jobs/details", component: Detail },
];
