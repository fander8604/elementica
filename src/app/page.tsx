import { PeriodicTable } from '@/components/periodic-table';
import { Button } from '@/components/ui/button';
import { Calculator } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 font-body">
      <header className="text-center mb-8 w-full flex justify-between items-center">
        <div className="flex-1"></div>
        <div className="flex-1 text-center">
            <h1 className="text-5xl md:text-7xl font-bold font-headline bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Elementica
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">
            A tabela periódica moderna e interativa.
            </p>
        </div>
        <div className="flex-1 flex justify-end">
          <Button asChild variant="outline">
            <Link href="/calculator">
              <Calculator className="mr-2 h-5 w-5" />
              Calculadora
            </Link>
          </Button>
        </div>
      </header>
      <PeriodicTable />
    </main>
  );
}
