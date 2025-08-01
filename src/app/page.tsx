import { PeriodicTable } from '@/components/periodic-table';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 font-body">
      <header className="text-center mb-8">
        <h1 className="text-5xl md:text-7xl font-bold font-headline bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
          Elementica
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          A tabela periódica moderna e interativa.
        </p>
      </header>
      <PeriodicTable />
    </main>
  );
}
