import { inject, Injectable, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { JobsType } from "../types/jobs";
import { tap } from "rxjs";
import { CreateJobDto } from "../dto/create-job.dto";

@Injectable({
  providedIn: "root",
})
export class JobService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/jobs';

  jobs = signal<JobsType[]>([]);
  job: JobsType | null = null;

  constructor() {
    this.loadJobs();
  }

  loadJobs() {
    this.http.get<JobsType[]>(this.apiUrl).subscribe(jobs => {
      this.jobs.set(jobs);
    });
  }

    loadJobDetail(id: string) {
      if(this.jobs()) {
        const job = this.jobs();
        this.job = job.find((job) => job.id === id) as JobsType | null;
      }
  }

  updateJob(id: string, data: Partial<CreateJobDto>) {
    return this.http.put<JobsType>(`${this.apiUrl}/${id}`, data).pipe(
      tap(() => this.loadJobs())
    );
  }

  updateStatus(id: string, status: string) {
    return this.http.put<JobsType>(`${this.apiUrl}/${id}`, { status }).pipe(
      tap(() => this.loadJobs())
    ).subscribe();
  }

  createJob(data: Partial<JobsType>) {
    return this.http.post<JobsType>(this.apiUrl, data).pipe(
      tap(() => this.loadJobs())
    );
  }

  deleteJob(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.loadJobs())
    );
  }
}
