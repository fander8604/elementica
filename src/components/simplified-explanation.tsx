"use client";

import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { type ElementData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { explainElementLikeImTwelve } from '@/ai/flows/explain-element-like-im-twelve';

interface SimplifiedExplanationProps {
  element: ElementData;
}

export default function SimplifiedExplanation({ element }: SimplifiedExplanationProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [explanation, setExplanation] = useState('');
  const { toast } = useToast();

  const getExplanation = async () => {
    setIsLoading(true);
    setExplanation('');
    try {
      const result = await explainElementLikeImTwelve({
        elementName: element.name,
        elementHistory: element.history,
        bondingExamples: element.bondingExamples.text,
      });
      setExplanation(result.simplifiedExplanation);
    } catch (error) {
      console.error('Falha ao obter explicação:', error);
      toast({
        title: 'Erro',
        description: 'Não foi possível gerar uma explicação simplificada. Por favor, tente novamente.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Button onClick={getExplanation} disabled={isLoading} className="w-full">
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-4 w-4" />
        )}
        Me explique como se eu tivesse 12 anos
      </Button>
      {isLoading && (
        <div className="flex items-center justify-center p-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}
      {explanation && (
        <Card className="bg-secondary/50 dark:bg-secondary/30">
          <CardContent className="p-4 text-sm">
            <p className="whitespace-pre-wrap">{explanation}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
