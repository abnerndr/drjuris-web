"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProcessResponse } from "@/types/assistant";
import { AlertTriangleIcon, CheckCircleIcon, FileTextIcon, ScaleIcon } from "lucide-react";

interface AnalysisResultsProps {
	result: ProcessResponse;
	onNewAnalysis: () => void;
}

function getSeverityColor(gravidade: string) {
	switch (gravidade.toLowerCase()) {
		case "alta":
		case "crítica":
			return "destructive";
		case "média":
		case "moderada":
			return "secondary";
		case "baixa":
		case "leve":
			return "outline";
		default:
			return "outline";
	}
}

function getSeverityIcon(gravidade: string) {
	switch (gravidade.toLowerCase()) {
		case "alta":
		case "crítica":
			return <AlertTriangleIcon className="size-4" />;
		case "média":
		case "moderada":
			return <AlertTriangleIcon className="size-4" />;
		case "baixa":
		case "leve":
			return <CheckCircleIcon className="size-4" />;
		default:
			return <ScaleIcon className="size-4" />;
	}
}

export function AnalysisResults({ result, onNewAnalysis }: AnalysisResultsProps) {
	return (
		<div className="flex flex-col gap-6 py-4 md:gap-8 md:py-6">
			{/* Header */}
			<div className="flex flex-col gap-4 px-4 lg:px-6">
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-3">
						<div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
							<FileTextIcon className="size-5 text-primary" />
						</div>
						<div>
							<h1 className="text-2xl font-semibold">{result.name}</h1>
							<p className="text-sm text-muted-foreground">
								Análise concluída • {result.analysis.length} problema{result.analysis.length !== 1 ? "s" : ""} identificado{result.analysis.length !== 1 ? "s" : ""}
							</p>
						</div>
					</div>
					<Button onClick={onNewAnalysis} variant="outline">
						Nova Análise
					</Button>
				</div>

				<div className="flex flex-wrap gap-2">
					<Badge variant="outline" className="flex items-center gap-1">
						<div className="size-2 rounded-full bg-green-500" />
						{result.status}
					</Badge>
					<Badge variant="secondary">{result.type}</Badge>
					{result.createdAt && <Badge variant="outline">{new Date(result.createdAt).toLocaleDateString("pt-BR")}</Badge>}
				</div>
			</div>

			<div className="grid grid-cols-1 gap-6 px-4 lg:grid-cols-3 lg:px-6">
				{/* Document Preview */}
				<div className="lg:col-span-1">
					<Card className="h-fit">
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<FileTextIcon className="size-5" />
								Preview do Documento
							</CardTitle>
							<CardDescription>Visualização do conteúdo analisado</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="max-h-96 overflow-y-auto rounded-md border bg-muted/30 p-4">
								<div className="whitespace-pre-wrap text-sm leading-relaxed">{result.processText.length > 10000 ? `${result.processText.substring(0, 10000)}...` : result.processText}</div>
							</div>
							{result.fileUrl && (
								<div className="mt-4">
									<Button variant="outline" size="sm" asChild>
										<a href={result.fileUrl} target="_blank" rel="noopener noreferrer">
											Baixar Documento Original
										</a>
									</Button>
								</div>
							)}
						</CardContent>
					</Card>
				</div>

				{/* Analysis Results */}
				<div className="lg:col-span-2">
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<ScaleIcon className="size-5" />
								Resultados da Análise
							</CardTitle>
							<CardDescription>Problemas identificados e recomendações jurídicas</CardDescription>
						</CardHeader>
						<CardContent>
							<Tabs defaultValue="problems" className="w-full">
								<TabsList className="grid w-full grid-cols-2">
									<TabsTrigger value="problems">Problemas ({result.analysis.length})</TabsTrigger>
									<TabsTrigger value="summary">Resumo</TabsTrigger>
								</TabsList>

								<TabsContent value="problems" className="mt-6">
									<div className="space-y-6">
										{result.analysis.map((item, index) => (
											<div key={index} className="rounded-lg border p-4">
												<div className="flex items-start justify-between gap-4">
													<div className="flex-1">
														<div className="flex items-center gap-2 mb-2">
															<Badge variant={getSeverityColor(item.gravidade) as any} className="flex items-center gap-1">
																{getSeverityIcon(item.gravidade)}
																{item.gravidade}
															</Badge>
															<Badge variant="outline">{item.tipo}</Badge>
														</div>

														<h3 className="font-semibold text-lg mb-3">{item.problema}</h3>

														<div className="space-y-4">
															<div>
																<h4 className="font-medium text-sm text-muted-foreground mb-2">ANÁLISE</h4>
																<p className="text-sm leading-relaxed">{item.analise}</p>
															</div>

															<Separator />

															<div>
																<h4 className="font-medium text-sm text-muted-foreground mb-2">RECOMENDAÇÃO</h4>
																<p className="text-sm leading-relaxed">{item.recomendacao}</p>
															</div>

															{item.precedentes && item.precedentes.length > 0 && (
																<>
																	<Separator />
																	<div>
																		<h4 className="font-medium text-sm text-muted-foreground mb-2">PRECEDENTES</h4>
																		<ul className="space-y-1">
																			{item.precedentes.map((precedente, idx) => (
																				<li key={idx} className="text-sm text-muted-foreground">
																					• {precedente}
																				</li>
																			))}
																		</ul>
																	</div>
																</>
															)}
														</div>
													</div>
												</div>
											</div>
										))}
									</div>
								</TabsContent>

								<TabsContent value="summary" className="mt-6">
									<div className="space-y-4">
										<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
											<Card>
												<CardContent className="p-4">
													<div className="text-center">
														<div className="text-2xl font-bold text-destructive">
															{result.analysis.filter((a) => a.gravidade.toLowerCase().includes("alta") || a.gravidade.toLowerCase().includes("crítica")).length}
														</div>
														<div className="text-sm text-muted-foreground">Problemas Críticos</div>
													</div>
												</CardContent>
											</Card>

											<Card>
												<CardContent className="p-4">
													<div className="text-center">
														<div className="text-2xl font-bold text-orange-600">
															{result.analysis.filter((a) => a.gravidade.toLowerCase().includes("média") || a.gravidade.toLowerCase().includes("moderada")).length}
														</div>
														<div className="text-sm text-muted-foreground">Problemas Moderados</div>
													</div>
												</CardContent>
											</Card>

											<Card>
												<CardContent className="p-4">
													<div className="text-center">
														<div className="text-2xl font-bold text-green-600">
															{result.analysis.filter((a) => a.gravidade.toLowerCase().includes("baixa") || a.gravidade.toLowerCase().includes("leve")).length}
														</div>
														<div className="text-sm text-muted-foreground">Problemas Leves</div>
													</div>
												</CardContent>
											</Card>
										</div>

										<Card>
											<CardContent className="p-4">
												<h3 className="font-semibold mb-2">Tipos de Problemas Identificados</h3>
												<div className="flex flex-wrap gap-2">
													{Array.from(new Set(result.analysis.map((a) => a.tipo))).map((tipo, index) => (
														<Badge key={index} variant="secondary">
															{tipo}
														</Badge>
													))}
												</div>
											</CardContent>
										</Card>

										{result.additionalInstructions && (
											<Card>
												<CardContent className="p-4">
													<h3 className="font-semibold mb-2">Instruções Adicionais</h3>
													<p className="text-sm text-muted-foreground">{result.additionalInstructions}</p>
												</CardContent>
											</Card>
										)}
									</div>
								</TabsContent>
							</Tabs>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
