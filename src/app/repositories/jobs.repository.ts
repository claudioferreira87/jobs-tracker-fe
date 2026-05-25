import { JobsType } from "../types/jobs";

export abstract class JobsRepository {
  abstract createJob(data: Partial<JobsType>): void;
  abstract getAllJobs(): JobsType[];
  abstract getJobById(id: string): JobsType | undefined;
  abstract updateJob(id: string, data: Partial<JobsType>): void;
  abstract deleteJob(id: string): void;
}
