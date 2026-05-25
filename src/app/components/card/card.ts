import { Component, inject, input } from "@angular/core";
import { Router } from "@angular/router";
import { JobsType } from "../../types/jobs";
import { JobService } from "../../services/jobs";

@Component({
	selector: "app-card",
	imports: [],
	templateUrl: "./card.html",
	styleUrl: "./card.scss",
})
export class Card {
	router = inject(Router);
	cards = input<JobsType[]>([]);
  jobService = inject(JobService);

	goToDetails(id: string) {
    this.jobService.loadJobDetail(id);
		this.router.navigate(["/jobs/details"]);
	}
}
