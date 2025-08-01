"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type ElementData } from '@/lib/types';
import AtomViewer from '@/components/atom-viewer';
import SimplifiedExplanation from "@/components/simplified-explanation";
import { ScrollArea } from "./ui/scroll-area";
import { Card, CardContent } from './ui/card';
import { Spectrogram } from "./spectrogram";

interface ElementDetailProps {
  element: ElementData | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ElementDetail({ element, isOpen, onClose }: ElementDetailProps) {
  if (!element) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-3xl font-bold font-headline text-primary">
            {element.atomicNumber}. {element.name} ({element.symbol})
          </DialogTitle>
          <DialogDescription>
            Massa Atômica: {element.atomicMass}
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 p-6 pt-2 overflow-hidden">
          <div className="relative rounded-lg bg-secondary/30 dark:bg-secondary/20 flex items-center justify-center overflow-hidden">
            <AtomViewer element={element} />
          </div>
          <div className="flex flex-col overflow-hidden">
            <Tabs defaultValue="overview" className="w-full flex-1 flex flex-col">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Visão Geral</TabsTrigger>
                <TabsTrigger value="history">História</TabsTrigger>
                <TabsTrigger value="bonding">Ligações</TabsTrigger>
                <TabsTrigger value="simple">Em outras palavras</TabsTrigger>
              </TabsList>
              <ScrollArea className="mt-2 pr-4">
                <TabsContent value="overview" className="text-sm text-muted-foreground space-y-4">
                  <Card>
                    <CardContent className="p-4 space-y-4">
                      <div className="relative w-full h-40 rounded-md overflow-hidden bg-gray-900 p-2">
                         <Spectrogram element={element} />
                      </div>
                      <p><strong className="text-foreground/90">Usado em:</strong> {element.usage}</p>
                      {element.meltingPoint != null && <p><strong className="text-foreground/90">Ponto de Fusão:</strong> {element.meltingPoint}°C</p>}
                      {element.boilingPoint != null && <p><strong className="text-foreground/90">Ponto de Ebulição:</strong> {element.boilingPoint}°C</p>}
                    </CardContent>
                  </Card>
                </TabsContent>
                 <TabsContent value="history" className="text-sm text-muted-foreground">
                   <Card>
                      <CardContent className="p-4 space-y-4">
                         <p><strong className="text-foreground/90">Descoberto por:</strong> {element.discoveredBy}</p>
                         <p className="leading-relaxed pt-2 border-t border-border/50 text-sm">{element.history}</p>
                      </CardContent>
                   </Card>
                </TabsContent>
                <TabsContent value="bonding" className="text-sm text-muted-foreground">
                   <Card>
                      <CardContent className="p-4 space-y-4">
                        <p className="leading-relaxed">{element.bondingExamples.text}</p>
                        {element.bondingExamples.diagram && (
                          <div className="flex items-center justify-center mt-4" dangerouslySetInnerHTML={{ __html: element.bondingExamples.diagram }} />
                        )}
                      </CardContent>
                   </Card>
                </TabsContent>
                <TabsContent value="simple">
                  <SimplifiedExplanation element={element} />
                </TabsContent>
              </ScrollArea>
            </Tabs>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
