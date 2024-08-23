export interface Filter {
	appointment__resources?: string[];
	participants_count__gte?: string;
	participants_count__lte?: string;
	tags?: string[];
	status?: string[];
	place?: string;
	dt_start__gte?: string;
	dt_end__lte?: string;
}
