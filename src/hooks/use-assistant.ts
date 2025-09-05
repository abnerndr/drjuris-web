import { useMutation } from '@tanstack/react-query';
import { assistantService } from '@/service/assistant';
import { ProcessRequest, ProcessResponse } from '@/types/assistant';

export function useAssistant() {
  const analyzeProcessMutation = useMutation({
    mutationFn: (request: ProcessRequest) => assistantService.analyze(request),
    onSuccess: (data: ProcessResponse) => {
      console.log('Análise concluída:', data);
    },
    onError: (error) => {
      console.error('Erro na análise:', error);
    },
  });

  return {
    analyzeProcess: analyzeProcessMutation.mutate,
    isAnalyzing: analyzeProcessMutation.isPending,
    analysisData: analyzeProcessMutation.data,
    analysisError: analyzeProcessMutation.error,
    isSuccess: analyzeProcessMutation.isSuccess,
    isError: analyzeProcessMutation.isError,
    reset: analyzeProcessMutation.reset,
  };
}