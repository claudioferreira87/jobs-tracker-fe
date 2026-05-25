import { Injectable } from "@angular/core";
import { MOCK_JOBS } from "../mock/jobs.mock";
import { JobsType } from "../types/jobs";
import { JobsRepository } from "./jobs.repository";

@Injectable()
export class JobsMockRepository extends JobsRepository {
  private jobs: JobsType[] = [...MOCK_JOBS];

  override createJob(data: Partial<JobsType>): void {
    throw new Error("Method not implemented.");
  }

  override getAllJobs(): JobsType[] {
    return this.jobs;
  }

  override getJobById(id: string): JobsType | undefined {
    return this.jobs.find((job) => job.id === id);
  }

  override updateJob(id: string, data: Partial<JobsType>): void {
    this.jobs = this.jobs.map((job) => (job.id === id ? { ...job, ...data } : job));
  }

  override deleteJob(id: string): void {
    this.jobs = this.jobs.filter((job) => job.id !== id);
  }
}
