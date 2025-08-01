"use client";

import React, { useState } from 'react';
import { elements } from '@/lib/elements';
import { type ElementData } from '@/lib/types';
import { ElementDetail } from '@/components/element-detail';
import { Button } from '@/components/ui/button';

const categoryColors: Record<string, string> = {
  'alkali-metal': 'bg-red-400/80 dark:bg-red-800/80 border-red-500/50',
  'alkaline-earth-metal': 'bg-orange-400/80 dark:bg-orange-800/80 border-orange-500/50',
  lanthanide: 'bg-yellow-400/80 dark:bg-yellow-800/80 border-yellow-500/50',
  actinide: 'bg-amber-400/80 dark:bg-amber-800/80 border-amber-500/50',
  'transition-metal': 'bg-green-400/80 dark:bg-green-800/80 border-green-500/50',
  'post-transition-metal': 'bg-teal-400/80 dark:bg-teal-800/80 border-teal-500/50',
  metalloid: 'bg-cyan-400/80 dark:bg-cyan-800/80 border-cyan-500/50',
  'diatomic-nonmetal': 'bg-sky-400/80 dark:bg-sky-800/80 border-sky-500/50',
  'noble-gas': 'bg-indigo-400/80 dark:bg-indigo-800/80 border-indigo-500/50',
  unknown: 'bg-gray-400/80 dark:bg-gray-800/80 border-gray-500/50',
};

function ElementTile({ element, onSelect }: { element: ElementData; onSelect: (element: ElementData) => void; }) {
  const colorClass = categoryColors[element.category] || categoryColors['unknown'];

  return (
    <Button
      variant="ghost"
      style={{ gridColumn: element.group, gridRow: element.period }}
      className={`pentagon h-24 w-20 md:h-28 md:w-24 p-1 flex flex-col items-center justify-center text-center relative
        transition-all duration-300 ease-in-out transform
        hover:scale-110 hover:z-10 focus:scale-110 focus:z-10 focus:outline-none
        [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.2))]
        dark:[filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.5))]
        hover:[filter:drop-shadow(0_0_10px_hsl(var(--accent)))_drop-shadow(0_2px_4px_rgba(0,0,0,0.2))]
        dark:hover:[filter:drop-shadow(0_0_10px_hsl(var(--accent)))_drop-shadow(0_2px_4px_rgba(0,0,0,0.5))]
        focus:[filter:drop-shadow(0_0_10px_hsl(var(--accent)))_drop-shadow(0_2px_4px_rgba(0,0,0,0.2))]
        dark:focus:[filter:drop-shadow(0_0_10px_hsl(var(--accent)))_drop-shadow(0_2px_4px_rgba(0,0,0,0.5))]
        ${colorClass}`}
      onClick={() => onSelect(element)}
      aria-label={`Select ${element.name}`}
    >
      <div className="absolute top-2 text-xs font-bold">{element.atomicNumber}</div>
      <div className="text-2xl md:text-3xl font-bold">{element.symbol}</div>
      <div className="text-xs truncate w-full px-2">{element.name}</div>
    </Button>
  );
}

export function PeriodicTable() {
  const [selectedElement, setSelectedElement] = useState<ElementData | null>(null);

  const lanthanides = elements.filter(e => e.category === 'lanthanide');
  const actinides = elements.filter(e => e.category === 'actinide');

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div
        className="grid gap-1 justify-center"
        style={{
          gridTemplateColumns: 'repeat(18, minmax(0, 1fr))',
          gridTemplateRows: 'repeat(7, minmax(0, 1fr))',
        }}
      >
        {elements
          .filter(e => e.category !== 'lanthanide' && e.category !== 'actinide')
          .map(element => (
            <ElementTile key={element.atomicNumber} element={element} onSelect={setSelectedElement} />
          ))}
      </div>

      <div className="mt-8 w-full max-w-5xl mx-auto">
         <div
            className="grid gap-1 justify-center"
            style={{
              gridTemplateColumns: 'repeat(15, minmax(0, 1fr))',
            }}
         >
            {lanthanides.map((element, i) => (
                <div key={element.atomicNumber} style={{ gridColumn: i + 1 }}>
                     <ElementTile element={element} onSelect={setSelectedElement} />
                </div>
            ))}
            {actinides.map((element, i) => (
                <div key={element.atomicNumber} style={{ gridColumn: i + 1, gridRow: 2 }}>
                     <ElementTile element={element} onSelect={setSelectedElement} />
                </div>
            ))}
         </div>
      </div>
      
      <ElementDetail
        element={selectedElement}
        isOpen={!!selectedElement}
        onClose={() => setSelectedElement(null)}
      />
    </div>
  );
}
