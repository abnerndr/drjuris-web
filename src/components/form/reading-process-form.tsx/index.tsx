"use client";
import { AnalysisResults } from "@/components/analysis/analysis-results";
import ErrorAlert from "@/components/common/alerts/error-alert";
import FileUpload, { type FileObject } from "@/components/common/file-upload";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useAssistant } from "@/hooks/use-assistant";
import { ProcessResponse } from "@/types/assistant";
import { zodResolver } from "@hookform/resolvers/zod";
import { isValidElement, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

const schema = z.object({
	files: z.array(
		z.object({
			file: z.instanceof(File),
			name: z.string(),
			ext: z.string(),
			size: z.string(),
			progress: z.number(),
			icon: z.custom((val) => isValidElement(val), {
				message: "Deve ser um elemento React válido",
			}),
			uploading: z.boolean(),
		})
	),
});

type SchemaProps = z.infer<typeof schema>;

export function ReadingProcessForm() {
	const { analyzeProcess, isAnalyzing, analysisError, isSuccess, reset, analysisData } = useAssistant();
	const [error, setError] = useState<string | null>(null);
	const [showResults, setShowResults] = useState(false);

	const form = useForm<SchemaProps>({
		resolver: zodResolver(schema),
		defaultValues: {
			files: [],
		},
	});

	const onSubmit = async (data: SchemaProps) => {
		setError(null);
		reset(); // Reset previous analysis state

		// Verifique se há arquivos para enviar
		if (data.files.length === 0) {
			setError("Por favor, adicione pelo menos um arquivo");
			return;
		}

		// Verifica arquivos duplicados
		const fileNames = data.files.map((file) => file.name);
		const hasDuplicates = fileNames.some((file, index) => fileNames.indexOf(file) !== index);
		if (hasDuplicates) {
			setError("Arquivos duplicados encontrados. Por favor, remova os arquivos duplicados.");
			return;
		}

		// Verifica se o tamanho do arquivo é maior que 10MB
		const hasLargeFiles = data.files.some((file) => parseInt(file.size.replace(/[^0-9]/g, "")) > 10 * 1024 * 1024);
		if (hasLargeFiles) {
			setError("Um ou mais arquivos são maiores que 10MB. Por favor, remova os arquivos grandes.");
			return;
		}

		// Validação de tipos de arquivo para documentos legais
		const validFileTypes = ["pdf", "doc", "docx", "txt"];
		const hasInvalidFileType = data.files.some((file) => !validFileTypes.includes(file.ext));
		if (hasInvalidFileType) {
			setError("Um ou mais arquivos têm tipos inválidos. Por favor, envie apenas arquivos PDF, DOC, DOCX ou TXT.");
			return;
		}

		// Processar apenas o primeiro arquivo por enquanto
		const firstFile = data.files[0];
		const processRequest = {
			file: firstFile.file,
			name: firstFile.name,
			type: firstFile.ext,
			instructions: "Analisar documento legal e extrair informações relevantes",
		};

		analyzeProcess(processRequest);
	};

	console.log(form.watch("files"));

	return (
		<>
			{!showResults && !analysisData ? (
				<Card className="w-[580px]">
					<CardHeader>
						<CardTitle>Realize sua leitura processual</CardTitle>
						<CardDescription>e obtenha rapidamente todos os dados de forma detalhada</CardDescription>
					</CardHeader>
					<CardContent>
						<form id="reading-form" onSubmit={form.handleSubmit(onSubmit)}>
							<Controller control={form.control} name="files" render={({ field }) => <FileUpload onChange={field.onChange} value={field.value as FileObject[]} />} />
							{form.formState.errors.files && <ErrorAlert title="Erro ao carregar arquivos" description={form.formState.errors.files.message?.toString() || "Verifique os arquivos enviados"} />}
							{error && <ErrorAlert title="Erro ao processar" description={error} />}
							{analysisError && <ErrorAlert title="Erro na análise" description={analysisError.message || "Ocorreu um erro durante a análise do documento"} />}
							{isSuccess && analysisData && !showResults && (
								<div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
									<p className="text-green-800 font-medium">✅ Análise concluída com sucesso!</p>
									<p className="text-green-600 text-sm mt-1">O documento foi processado e analisado.</p>
									<Button variant="outline" size="sm" className="mt-3" onClick={() => setShowResults(true)}>
										Ver Resultados
									</Button>
								</div>
							)}
						</form>
					</CardContent>
					<CardFooter className="w-full">
						<Button type="submit" form="reading-form" className="w-full cursor-pointer" disabled={isAnalyzing}>
							{isAnalyzing ? "Analisando..." : "Iniciar Análise"}
						</Button>
					</CardFooter>
				</Card>
			) : (
				<AnalysisResults
					result={analysisData as ProcessResponse}
					onNewAnalysis={() => {
						setShowResults(false);
						reset();
						form.reset();
						setError(null);
					}}
				/>
			)}
		</>
	);
}
