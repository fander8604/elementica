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
            <Tabs defaultValue="history" className="w-full flex-1 flex flex-col">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="history">História</TabsTrigger>
                <TabsTrigger value="bonding">Ligações</TabsTrigger>
                <TabsTrigger value="simple">Em outras palavras</TabsTrigger>
              </TabsList>
              <ScrollArea className="flex-1 mt-2 pr-4">
                <TabsContent value="history" className="text-sm text-muted-foreground">
                  <p className="whitespace-pre-wrap">{element.history}</p>
                </TabsContent>
                <TabsContent value="bonding" className="text-sm text-muted-foreground">
                  <p className="whitespace-pre-wrap">{element.bondingExamples.text}</p>
                  {element.bondingExamples.diagram && (
                    <div dangerouslySetInnerHTML={{ __html: element.bondingExamples.diagram }} />
                  )}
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
