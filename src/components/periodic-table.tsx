
"use client";

import React, { useState } from 'react';
import { elements } from '@/lib/elements';
import { type ElementData } from '@/lib/types';
import { ElementDetail } from '@/components/element-detail';
import { Button } from '@/components/ui/button';

const categoryColors: Record<string, string> = {
  'alkali-metal': 'bg-red-400/80 dark:bg-red-800/80',
  'alkaline-earth-metal': 'bg-orange-400/80 dark:bg-orange-800/80',
  lanthanide: 'bg-yellow-400/80 dark:bg-yellow-800/80',
  actinide: 'bg-amber-400/80 dark:bg-amber-800/80',
  'transition-metal': 'bg-green-400/80 dark:bg-green-800/80',
  'post-transition-metal': 'bg-teal-400/80 dark:bg-teal-800/80',
  metalloid: 'bg-cyan-400/80 dark:bg-cyan-800/80',
  'diatomic-nonmetal': 'bg-sky-400/80 dark:bg-sky-800/80',
  'noble-gas': 'bg-indigo-400/80 dark:bg-indigo-800/80',
  unknown: 'bg-gray-400/80 dark:bg-gray-800/80',
};

const categoryNames: Record<string, string> = {
  'alkali-metal': 'Metal Alcalino',
  'alkaline-earth-metal': 'Metal Alcalinoterroso',
  lanthanide: 'Lantanídeo',
  actinide: 'Actinídeo',
  'transition-metal': 'Metal de Transição',
  'post-transition-metal': 'Metal Pós-transição',
  metalloid: 'Metaloide',
  'diatomic-nonmetal': 'Não-metal',
  'noble-gas': 'Gás Nobre',
  unknown: 'Desconhecido',
};


function getGridPosition(element: ElementData) {
  let { period, group } = element;
  
  if (element.atomicNumber >= 57 && element.atomicNumber <= 71) { // Lanthanides
    period = 8;
    group = element.atomicNumber - 57 + 3;
  } else if (element.atomicNumber >= 89 && element.atomicNumber <= 103) { // Actinides
    period = 9;
    group = element.atomicNumber - 89 + 3;
  }

  return { gridRow: period, gridColumn: group };
}

function ElementTile({ element, onSelect }: { element: ElementData; onSelect: (element: ElementData) => void; }) {
  const colorClass = categoryColors[element.category] || categoryColors['unknown'];
  const gridPosition = getGridPosition(element);

  return (
    <Button
      variant="ghost"
      style={gridPosition}
      className={`group h-12 w-12 p-0 flex flex-col items-center justify-center relative
        transition-all duration-300 ease-in-out transform
        hover:scale-[2.5] hover:z-10 focus:scale-[2.5] focus:z-10 focus:outline-none
        hover:[filter:drop-shadow(0_0_4px_hsl(var(--accent)))]
        focus:[filter:drop-shadow(0_0_4px_hsl(var(--accent)))]
      `}
      onClick={() => onSelect(element)}
      aria-label={`Selecionar ${element.name}`}
    >
      <div className={`octagon w-full h-full absolute ${colorClass} transition-all duration-300`} />
      <div className="relative w-full h-full flex flex-col items-center justify-center text-center">
        <div className="flex flex-col h-full w-full items-center justify-center transition-opacity opacity-100 group-hover:opacity-0 group-focus:opacity-0">
          <div className="text-[8px] font-bold">
              {element.atomicNumber}
          </div>
          <div className="text-lg font-bold leading-none">
              {element.symbol}
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center p-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100 leading-tight">
          <div className="text-[7px] font-bold">{element.atomicNumber}</div>
          <div className="text-sm font-bold leading-none">{element.symbol}</div>
          <div className="text-[6px] font-bold text-center leading-none">{element.name}</div>
          <div className="text-[5px] font-bold mt-0.5">
            {typeof element.atomicMass === 'string' ? element.atomicMass : element.atomicMass.toFixed(3)}
          </div>
        </div>
      </div>
    </Button>
  );
}

function Legend() {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-2">
      {Object.entries(categoryNames).map(([key, name]) => (
        <div key={key} className="flex items-center gap-2">
          <div className={`h-4 w-4 rounded ${categoryColors[key]}`} />
          <span className="text-xs text-muted-foreground">{name}</span>
        </div>
      ))}
    </div>
  );
}

export function PeriodicTable() {
  const [selectedElement, setSelectedElement] = useState<ElementData | null>(null);

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col items-center p-2">
      <div
        className="grid gap-1 justify-center"
        style={{
          gridTemplateColumns: 'repeat(18, 3rem)',
          gridTemplateRows: 'repeat(10, 3rem)',
        }}
      >
        {elements
          .map(element => (
            <ElementTile key={element.atomicNumber} element={element} onSelect={setSelectedElement} />
          ))}
      </div>
      
      <Legend />

      <ElementDetail
        element={selectedElement}
        isOpen={!!selectedElement}
        onClose={() => setSelectedElement(null)}
      />
    </div>
  );
}
