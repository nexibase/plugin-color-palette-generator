'use client';

import { useState, useEffect, useCallback } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw, Lock, Unlock, Copy, Download } from 'lucide-react';

function generateRandomColor(): string {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function getColorName(hex: string): string {
  const { r, g, b } = hexToRgb(hex);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const range = max - min;

  if (range < 25) {
    if (max < 80) return 'Black';
    if (max > 200) return 'White';
    return 'Gray';
  }

  if (r > 200 && g < 100 && b < 100) return 'Red';
  if (r > 200 && g > 120 && g < 180 && b < 80) return 'Orange';
  if (r > 200 && g > 200 && b < 120) return 'Yellow';
  if (r < 120 && g > 150 && b < 120) return 'Green';
  if (r < 120 && g < 150 && b > 180) return 'Blue';
  if (r > 120 && g < 120 && b > 150) return 'Purple';
  if (r > 200 && g < 180 && b > 150) return 'Pink';
  if (r > 100 && r < 180 && g > 60 && g < 130 && b < 80) return 'Brown';
  return 'Color';
}

export default function ColorPaletteGenerator() {
  const [colors, setColors] = useState<string[]>(() =>
    Array(5).fill(null).map(() => generateRandomColor())
  );
  const [locked, setLocked] = useState<boolean[]>(Array(5).fill(false));
  const [isGenerating, setIsGenerating] = useState(false);

  const toggleLock = useCallback((index: number) => {
    setLocked((prev) => prev.map((v, i) => (i === index ? !v : v)));
  }, []);

  const copyToClipboard = useCallback(async (hex: string) => {
    await navigator.clipboard.writeText(hex);
    toast.success(`Copied ${hex}`);
  }, []);

  const copyAllColors = useCallback(async () => {
    const text = colors.join(', ');
    await navigator.clipboard.writeText(text);
    toast.success('All colors copied');
  }, [colors]);

  const exportAsCSS = useCallback(async () => {
    const css = [':root {', ...colors.map((c, i) => `  --color-${i + 1}: ${c};`), '}'].join('\n');
    await navigator.clipboard.writeText(css);
    toast.success('CSS variables copied to clipboard!');
  }, [colors]);

  const generatePalette = useCallback(() => {
    setIsGenerating(true);
    setTimeout(() => {
      setColors((prev) => prev.map((c, i) => (locked[i] ? c : generateRandomColor())));
      setIsGenerating(false);
    }, 300);
  }, [locked]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        generatePalette();
      } else if (e.key === 'c' || e.key === 'C') {
        copyAllColors();
      } else if (e.key === 'e' || e.key === 'E') {
        exportAsCSS();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [generatePalette, copyAllColors, exportAsCSS]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <Toaster position="top-center" />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Color Palette Generator
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Generate beautiful color schemes with one click
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {colors.map((color, index) => (
            <Card
              key={index}
              className={`overflow-hidden shadow-lg hover:shadow-xl transition-transform hover:scale-105 duration-300 ${isGenerating && !locked[index] ? 'animate-pulse' : ''}`}
            >
              <div
                className="h-40 rounded-t-lg transition-colors duration-500"
                style={{ backgroundColor: color }}
              />
              <div className="p-4 space-y-2">
                <div className="text-xs text-center text-gray-500 dark:text-gray-400">
                  {getColorName(color)}
                </div>
                <div className="font-mono text-sm text-center">{color}</div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex-1 rounded-lg"
                    aria-label={locked[index] ? 'Unlock color' : 'Lock color'}
                    onClick={() => toggleLock(index)}
                  >
                    {locked[index] ? (
                      <Lock className="w-4 h-4" />
                    ) : (
                      <Unlock className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex-1 rounded-lg"
                    aria-label={`Copy ${color}`}
                    onClick={() => copyToClipboard(color)}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Button onClick={copyAllColors} variant="outline" size="lg" className="rounded-lg" aria-label="Copy all colors">
            <Copy className="w-5 h-5 mr-2" />
            Copy All
          </Button>
          <Button onClick={exportAsCSS} variant="outline" size="lg" className="rounded-lg" aria-label="Export as CSS variables">
            <Download className="w-5 h-5 mr-2" />
            Export CSS
          </Button>
          <Button onClick={generatePalette} size="lg" className="rounded-lg" disabled={isGenerating} aria-label="Generate new palette">
            <RefreshCw className={`w-5 h-5 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
            Generate
          </Button>
        </div>

        <div className="text-center text-xs text-gray-500 dark:text-gray-400">
          Keyboard shortcuts: Space (generate) • C (copy all) • E (export CSS)
        </div>
      </div>
    </div>
  );
}
