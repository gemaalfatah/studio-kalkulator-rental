"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function HourTapper() {
  const [selectedHours, setSelectedHours] = useState<Set<number>>(new Set());

  const hours = Array.from({ length: 24 }, (_, i) => i);

  const toggleHour = (hour: number) => {
    setSelectedHours(prev => {
      const newSet = new Set(prev);
      if (newSet.has(hour)) {
        newSet.delete(hour);
      } else {
        newSet.add(hour);
      }
      return newSet;
    });
  };

  const totalDuration = useMemo(() => selectedHours.size, [selectedHours]);

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle>Pengetuk Jam</CardTitle>
        <CardDescription>Ketuk blok jam untuk menjumlahkannya. Setiap blok mewakili satu jam.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center justify-center p-6 bg-accent/20 rounded-lg text-center">
            <p className="text-sm font-medium text-accent-foreground/80">Total Durasi Terpilih</p>
            <p className="text-4xl font-bold font-mono text-primary tracking-tight">
              {totalDuration} {totalDuration === 1 ? 'Jam' : 'Jam'}
            </p>
        </div>
        
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
          {hours.map(hour => {
            const isSelected = selectedHours.has(hour);
            return (
              <Button
                key={hour}
                variant={isSelected ? "default" : "outline"}
                className={`aspect-square h-auto text-lg transition-all duration-200 ${isSelected ? 'bg-primary text-primary-foreground' : 'bg-background'}`}
                onClick={() => toggleHour(hour)}
              >
                {String(hour).padStart(2, '0')}
              </Button>
            );
          })}
        </div>
        <div className="flex justify-center">
          <Button variant="secondary" onClick={() => setSelectedHours(new Set())} disabled={selectedHours.size === 0}>
            Bersihkan Pilihan
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
