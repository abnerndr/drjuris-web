import { http } from "@/lib/axios";
import { ProcessRequest, ProcessResponse } from "@/types/assistant";

class AssistantService {
	async analyze(request: ProcessRequest): Promise<ProcessResponse> {
		// Criar FormData para upload de arquivo
		const formData = new FormData();
		formData.append('file', request.file);
		
		if (request.instructions) {
			formData.append('instructions', request.instructions);
		}
		if (request.name) {
			formData.append('name', request.name);
		}
		if (request.type) {
			formData.append('type', request.type);
		}

		const { data } = await http.post<ProcessResponse>("/assistant/analyze", formData, {
			headers: {
				'Content-Type': 'multipart/form-data',
			},
		});
		return data;
	}
}

export const assistantService = new AssistantService();
