'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { elements } from '@/lib/elements';
import Link from 'next/link';
import { ArrowLeft, BrainCircuit, Loader2 } from 'lucide-react';
import { getChemicalFormula } from '@/ai/flows/get-chemical-formula';
import { useToast } from '@/hooks/use-toast';

const AVOGADRO_CONSTANT = 6.02214076e23;

const elementMasses: { [symbol: string]: number } = {};
elements.forEach(el => {
  const mass = typeof el.atomicMass === 'string'
    ? parseFloat(el.atomicMass.replace(/[()]/g, ''))
    : el.atomicMass;
  elementMasses[el.symbol] = mass;
});

// A more robust parser for chemical formulas
const parseFormula = (formula: string): { [key: string]: number } | null => {
  const atoms: { [key: string]: number } = {};
  const regex = /([A-Z][a-z]*)(\d*)|(\()|(\))(\d*)/g;
  const stack: { multiplier: number, atoms: { [key: string]: number } }[] = [{ multiplier: 1, atoms }];
  let match;

  while ((match = regex.exec(formula)) !== null) {
    const [ , element, count, openParen, closeParen, closeParenCount ] = match;

    if (element) {
      if (!elementMasses[element]) return null; // Invalid element
      const currentAtoms = stack[stack.length - 1].atoms;
      currentAtoms[element] = (currentAtoms[element] || 0) + (count ? parseInt(count) : 1);
    } else if (openParen) {
      stack.push({ multiplier: 1, atoms: {} });
    } else if (closeParen) {
      if (stack.length < 2) return null; // Mismatched parentheses
      const top = stack.pop()!;
      const multiplier = closeParenCount ? parseInt(closeParenCount) : 1;
      
      for (const atom in top.atoms) {
        const parentAtoms = stack[stack.length - 1].atoms;
        parentAtoms[atom] = (parentAtoms[atom] || 0) + top.atoms[atom] * multiplier;
      }
    }
  }

  if (stack.length !== 1) return null; // Mismatched parentheses

  return atoms;
};


const calculateMolarMass = (formula: string): number | null => {
  const parsed = parseFormula(formula.trim());
  if (!parsed) return null;

  let totalMass = 0;
  for (const atom in parsed) {
    totalMass += (elementMasses[atom] || 0) * parsed[atom];
  }
  return totalMass;
};


export default function ChemistryCalculatorPage() {
  const [formula, setFormula] = useState('H2O');
  const [molarMass, setMolarMass] = useState<number | null>(calculateMolarMass('H2O'));
  const [massInGrams, setMassInGrams] = useState('1');
  const [moles, setMoles] = useState('');
  const [molecules, setMolecules] = useState('');
  
  const [substanceName, setSubstanceName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('molar-mass');


  const handleFormulaChange = (newFormula: string) => {
    setFormula(newFormula);
    const newMolarMass = calculateMolarMass(newFormula);
    setMolarMass(newMolarMass);
  };
  
  const handleMassChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMassInGrams(e.target.value);
  };

  const handleCalculateMoles = () => {
    if (molarMass && massInGrams) {
      const mass = parseFloat(massInGrams);
      if (!isNaN(mass)) {
        const calculatedMoles = mass / molarMass;
        setMoles(calculatedMoles.toExponential(4));
        setMolecules((calculatedMoles * AVOGADRO_CONSTANT).toExponential(4));
      } else {
        setMoles('');
        setMolecules('');
      }
    }
  };

  const handleGenerateFormula = async () => {
    if (!substanceName) return;
    setIsGenerating(true);
    try {
      const result = await getChemicalFormula({ substanceName });
      const newFormula = result.chemicalFormula;
      handleFormulaChange(newFormula);
      setActiveTab('molar-mass'); // Switch to molar mass tab after getting the formula
    } catch (error) {
      console.error('Failed to get chemical formula:', error);
      toast({
        title: 'Erro',
        description: 'Não foi possível encontrar a fórmula. Verifique o nome e tente novamente.',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 font-body bg-background">
       <div className="w-full max-w-2xl mx-auto">
        <div className="mb-8">
            <Button asChild variant="ghost">
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar para a Tabela Periódica
                </Link>
            </Button>
        </div>

        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-3xl font-bold font-headline text-primary">Calculadora Química</CardTitle>
            <CardDescription>Calcule massa molar, mols, fórmulas e mais.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="formula-dictionary">Dicionário</TabsTrigger>
                <TabsTrigger value="molar-mass">Massa Molar</TabsTrigger>
                <TabsTrigger value="mole-conversions">Conversões</TabsTrigger>
              </TabsList>

              <TabsContent value="formula-dictionary" className="mt-6">
                <div className="space-y-4">
                  <div>
                    <label htmlFor="substance-name-input" className="text-sm font-medium text-muted-foreground">
                      Nome da Substância
                    </label>
                    <Input
                      id="substance-name-input"
                      placeholder="Ex: Água, Glicose, Ácido Sulfúrico"
                      value={substanceName}
                      onChange={(e) => setSubstanceName(e.target.value)}
                      className="mt-1 text-lg"
                      onKeyUp={(e) => e.key === 'Enter' && handleGenerateFormula()}
                    />
                     <p className="text-xs text-muted-foreground mt-2">Não sabe a fórmula? Deixe que a IA encontre para você!</p>
                  </div>
                  <Button onClick={handleGenerateFormula} className="w-full" disabled={isGenerating || !substanceName}>
                    {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
                    Gerar Fórmula
                  </Button>
                   {formula && calculateMolarMass(formula) && (
                     <Card className="bg-secondary/50 dark:bg-secondary/30">
                       <CardContent className="p-4">
                         <p className="text-sm text-muted-foreground">Fórmula Gerada</p>
                         <p className="text-3xl font-bold text-foreground">
                           {formula}
                         </p>
                       </CardContent>
                     </Card>
                   )}
                </div>
              </TabsContent>


              <TabsContent value="molar-mass" className="mt-6">
                <div className="space-y-4">
                  <div>
                    <label htmlFor="formula-input" className="text-sm font-medium text-muted-foreground">Fórmula Química</label>
                    <Input
                      id="formula-input"
                      placeholder="Ex: H2O, C6H12O6"
                      value={formula}
                      onChange={(e) => handleFormulaChange(e.target.value)}
                      className="mt-1 text-lg"
                    />
                  </div>
                  {molarMass !== null && molarMass > 0 ? (
                    <Card className="bg-secondary/50 dark:bg-secondary/30">
                      <CardContent className="p-4">
                        <p className="text-sm text-muted-foreground">Massa Molar</p>
                        <p className="text-3xl font-bold text-foreground">
                          {molarMass.toFixed(4)} g/mol
                        </p>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="text-red-500 text-sm pt-2">Fórmula inválida. Use a capitalização correta (ex: NaCl, não nacl).</div>
                  )}
                </div>
              </TabsContent>
              <TabsContent value="mole-conversions" className="mt-6">
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Fórmula Química
                    </label>
                    <Input
                      placeholder="Insira a fórmula na aba anterior"
                      value={formula}
                      onChange={(e) => handleFormulaChange(e.target.value)}
                      className="mt-1 text-lg bg-muted"
                    />
                     {molarMass !== null && molarMass > 0 ? (
                        <div className="text-sm text-green-600 mt-1">Massa Molar: {molarMass.toFixed(4)} g/mol</div>
                     ) : (
                        <div className="text-red-500 text-sm mt-1">Fórmula inválida.</div>
                     )}
                  </div>
                  <div>
                    <label htmlFor="mass-input" className="text-sm font-medium text-muted-foreground">Massa em Gramas (g)</label>
                    <Input
                      id="mass-input"
                      type="number"
                      placeholder="Ex: 100"
                      value={massInGrams}
                      onChange={handleMassChange}
                      className="mt-1 text-lg"
                      disabled={!molarMass}
                    />
                  </div>
                  <Button onClick={handleCalculateMoles} className="w-full" disabled={!molarMass || !massInGrams}>
                    Calcular Mols e Moléculas
                  </Button>
                  {(moles || molecules) && (
                     <Card className="bg-secondary/50 dark:bg-secondary/30">
                        <CardContent className="p-4 grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-muted-foreground">Mols</p>
                                <p className="text-2xl font-bold text-foreground">{moles}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Moléculas</p>
                                <p className="text-2xl font-bold text-foreground">{molecules}</p>
                            </div>
                        </CardContent>
                     </Card>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
       </div>
    </main>
  );
}
