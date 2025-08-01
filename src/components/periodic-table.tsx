
"use client";

import React, { useState } from 'react';
import { elements } from '@/lib/elements';
import { type ElementData } from '@/lib/types';
import { ElementDetail } from '@/components/element-detail';
import { Button } from '@/components/ui/button';

const categoryColors: Record<string, string> = {
  'alkali-metal': 'fill-red-400/80 dark:fill-red-800/80 stroke-red-500/50',
  'alkaline-earth-metal': 'fill-orange-400/80 dark:fill-orange-800/80 stroke-orange-500/50',
  lanthanide: 'fill-yellow-400/80 dark:fill-yellow-800/80 stroke-yellow-500/50',
  actinide: 'fill-amber-400/80 dark:fill-amber-800/80 stroke-amber-500/50',
  'transition-metal': 'fill-green-400/80 dark:fill-green-800/80 stroke-green-500/50',
  'post-transition-metal': 'fill-teal-400/80 dark:fill-teal-800/80 stroke-teal-500/50',
  metalloid: 'fill-cyan-400/80 dark:fill-cyan-800/80 stroke-cyan-500/50',
  'diatomic-nonmetal': 'fill-sky-400/80 dark:fill-sky-800/80 stroke-sky-500/50',
  'noble-gas': 'fill-indigo-400/80 dark:fill-indigo-800/80 stroke-indigo-500/50',
  unknown: 'fill-gray-400/80 dark:fill-gray-800/80 stroke-gray-500/50',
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

  const octagonPath = "M 30 0 L 70 0 L 100 30 L 100 70 L 70 100 L 30 100 L 0 70 L 0 30 Z";

  return (
    <Button
      variant="ghost"
      style={gridPosition}
      className={`group h-12 w-12 p-0 flex flex-col items-center justify-center relative
        transition-all duration-300 ease-in-out transform
        hover:scale-[2.5] hover:z-10 focus:scale-[2.5] focus:z-10 focus:outline-none
      `}
      onClick={() => onSelect(element)}
      aria-label={`Select ${element.name}`}
    >
      <svg 
        viewBox="-5 -5 110 110" 
        className="w-full h-full absolute"
        style={{ filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.4))" }}
      >
        <defs>
          <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
           <filter id="neon-glow-electron" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="0" stdDeviation="1.5" floodColor="hsl(var(--accent))" />
          </filter>
        </defs>
        <path
          d={octagonPath}
          className={`${colorClass} transition-all duration-300 group-hover:stroke-accent group-focus:stroke-accent`}
          strokeWidth="2"
        />
        <circle r="4" fill="hsl(var(--accent))" className="opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-500" style={{filter: "url(#neon-glow-electron)"}}>
            <animateMotion
                dur="4s"
                repeatCount="indefinite"
                path={octagonPath}
                rotate="auto"
            />
        </circle>
      </svg>
      <div className="relative w-full h-full flex flex-col items-center justify-center text-center">
        <div className="flex flex-col h-full w-full items-center justify-center transition-opacity group-hover:opacity-0 group-focus:opacity-0">
          <div className="text-[8px] font-bold">
              {element.atomicNumber}
          </div>
          <div className="text-lg font-bold leading-none">
              {element.symbol}
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center p-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100">
          <div className="text-[7px] font-bold">{element.atomicNumber}</div>
          <div className="text-sm font-bold leading-none">{element.symbol}</div>
          <div className="text-[6px] font-bold text-center leading-tight -my-0.5">{element.name}</div>
          <div className="text-[5px]">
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
