import { Component, inject, output, signal } from "@angular/core";
import {
	FormControl,
	FormGroup,
	ReactiveFormsModule,
	Validators,
} from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { MOCK_JOBS } from "../../mock/jobs.mock";
import { FormType, type JobsType } from "../../types/jobs";
import { JobService } from "../../services/jobs";
import { CreateJobDto } from "../../dto/create-job.dto";

@Component({
	selector: "app-detail",
	imports: [ReactiveFormsModule],
	templateUrl: "./detail.html",
	styleUrl: "./detail.scss",
})
export class Detail {
	jobService = inject(JobService);
	isOnEdit = false;
	route = inject(ActivatedRoute);
	router = inject(Router);
	listStack: string[] = [];
	id = this.jobService.job?.id;
	jobs = signal(MOCK_JOBS as JobsType[])().filter(
		(item) => item.id === this.id,
	);
  job = this.jobService.job;

	form = new FormGroup({
		company: new FormControl("", [Validators.required]),
		role: new FormControl("", [Validators.required]),
		stacks: new FormControl("", [Validators.required]),
		modality: new FormControl("", [Validators.required]),
		status: new FormControl("", [Validators.required]),
		ral: new FormControl("", [Validators.required]),
		city: new FormControl("", [Validators.required]),
		appliedAt: new FormControl("", [Validators.required]),
		nextStep: new FormControl("", [Validators.required]),
		contact: new FormControl("", [Validators.required]),
		notes: new FormControl("", [Validators.required]),
	});

	handleEdit() {
		this.isOnEdit = !this.isOnEdit;
		if (this.isOnEdit) {
			const job = this.jobs[0];
			this.form.patchValue({
				company: job.company,
				role: job.role,
				stacks: this.getStacksString(job.stacks),
				modality: job.modality,
				status: job.status,
				ral: String(job.ral),
				city: job.city,
				appliedAt: job.appliedAt,
				nextStep: job.nextStep ?? "",
				contact: job.contact ?? "",
				notes: job.notes ?? "",
			});
		}
	}

	getStacksString(stacks: { id: string; stack: string }[]): string {
		return stacks.map((s) => s.stack).join(", ");
	}

	handleDenied() {
		if (this.id) this.jobService.updateStatus(this.id, "rejected");
		this.router.navigate(["/jobs"]);
	}

	goBack() {
		this.router.navigate(["/"]);
	}

	onHandleSubmit() {
		  const formValue = this.form.value;
      const stacks = formValue.stacks
    ? formValue.stacks.split(',').map(s => ({ stack: s.trim() }))
    : [];

  const newInfos = {
    company: formValue.company ?? undefined,
    role: formValue.role ?? undefined,
    stacks,
    modality: formValue.modality ?? undefined,
    status: formValue.status ?? undefined,
    ral: formValue.ral ? Number(formValue.ral) : undefined,
    city: formValue.city ?? undefined,
    appliedAt: formValue.appliedAt ?? undefined,
    nextStep: formValue.nextStep ?? undefined,
    contact: formValue.contact ?? undefined,
    notes: formValue.notes ?? undefined,
  };
  if (this.id) this.jobService.updateJob(this.id, newInfos);
  this.router.navigate(["/jobs"]);
	}
}
