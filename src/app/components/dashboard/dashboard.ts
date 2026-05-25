import { Component, computed, effect, inject, output, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { debounceTime, Subject } from "rxjs";
import { Card } from "../card/card";
import { Modal } from "../modal/modal";
import { JobsType } from "../../types/jobs";
import { JobService } from "../../services/jobs";

@Component({
	selector: "app-dashboard",
	imports: [Card, Modal],
	templateUrl: "./dashboard.html",
	styleUrl: "./dashboard.scss",
})
export class Dashboard {
	jobService = inject(JobService);
	jobs = this.jobService.jobs;
	searchTerm = new Subject<string>();
	filtered = signal<JobsType[]>([]);
	isOpen = signal(false);
  progress = computed(() =>
    this.jobs().filter(
      item => item.status === "interview" ||
              item.status === "test" ||
              item.status === "waiting" ||
              item.status === "applied"
    ).length
  );

  offer = computed(() =>
    this.jobs().filter(item => item.status === "offer").length
  );

  rejected = computed(() =>
    this.jobs().filter(item => item.status === "rejected").length
  );

	selectedStatus = signal<string>("");

	constructor() {
		effect(() => {
			if (this.jobs().length > 0) this.filtered.set(this.jobs());
		});
		this.searchTerm
			.pipe(debounceTime(300), takeUntilDestroyed())
			.subscribe((term) => {
				this.filtered.set(
					this.jobs().filter((p) =>
						p.company.toLocaleLowerCase().includes(term.toLowerCase()),
					),
				);
			});
	}

	handleOpenModal() {
		this.isOpen.set(true);
	}

	handleCloseModal() {
		this.isOpen.set(false);
	}

	setStatus(status: string) {
		this.selectedStatus.set(status);
	}

	onFilterBadges(filter: string) {
		this.setStatus(filter);

		if (filter === "") {
			this.filtered.set(this.jobs());
		} else {
			this.filtered.set(this.jobs().filter((item) => item.status === filter));
		}
	}
}
