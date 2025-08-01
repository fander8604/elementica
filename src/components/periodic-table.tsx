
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
      className={`octagon group h-12 w-12 p-1 flex flex-col items-center relative
        transition-all duration-300 ease-in-out transform
        hover:scale-[1.75] hover:z-10 focus:scale-[1.75] focus:z-10 focus:outline-none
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
      <div className="flex flex-col h-full w-full items-center justify-center">
        <div className="text-[8px] font-bold group-hover:opacity-0 group-focus:opacity-0 transition-opacity">
            {element.atomicNumber}
        </div>
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="text-lg font-bold leading-none group-hover:opacity-0 group-focus:opacity-0 transition-opacity">
            {element.symbol}
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center p-1 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity">
          <div className="text-[8px] font-bold">{element.atomicNumber}</div>
          <div className="text-[7px] font-bold text-center leading-tight truncate w-full mt-1">{element.name}</div>
          <div className="text-[7px] mt-0.5">
            {typeof element.atomicMass === 'string' ? element.atomicMass : element.atomicMass.toFixed(3)}
          </div>
        </div>
      </div>
    </Button>
  );
}

export function PeriodicTable() {
  const [selectedElement, setSelectedElement] = useState<ElementData | null>(null);

  return (
    <div className="w-full max-w-7xl mx-auto flex justify-center p-2">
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
      
      <ElementDetail
        element={selectedElement}
        isOpen={!!selectedElement}
        onClose={() => setSelectedElement(null)}
      />
    </div>
  );
}
