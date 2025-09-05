export interface AnalysisObject {
	problema: string;
	tipo: string;
	gravidade: string;
	analise: string;
	recomendacao: string;
	precedentes: string[];
}

export interface ProcessRequest {
	file: File;
	instructions?: string;
	name?: string;
	type?: string;
}

export interface ProcessResponse {
	id: number;
	uuid: string;
	name: string;
	type: string;
	status: string;
	processText: string;
	analysis: AnalysisObject[];
	additionalInstructions?: string;
	fileUrl?: string;
	createdAt?: string;
	updatedAt?: string;
}
