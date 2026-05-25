import { StackType } from "./stack";

export type JobsType = {
	id: string;
	company: string;
	role: string;
	stacks: StackType[];
	ral: number;
	modality: string;
	city: string;
	status: string;
	appliedAt: string;
	nextStep: string | null;
	contact: string | null;
	link: string;
	notes: string;
};

export type FormType = {
	company: string;
	role: string;
	stacks: StackType[];
	ral: number;
	modality: string;
	city: string;
	status: string;
	appliedAt: string;
	nextStep: string | null;
	contact: string | null;
	link: string;
	notes: string;
};
