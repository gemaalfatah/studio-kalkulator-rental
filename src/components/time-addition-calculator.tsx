"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Calculator, Clock, PlusCircle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export default function TimeAdditionCalculator() {
  const [startTime, setStartTime] = useState('00:00:00');
  const [durationHours, setDurationHours] = useState('5.5');
  const [resultTime, setResultTime] = useState<string | null>(null);
  const { toast } = useToast();

  const validateTime = (time: string) => {
    return /^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/.test(time);
  };
  
  const validateDuration = (duration: string) => {
    return !isNaN(parseFloat(duration)) && isFinite(Number(duration));
  }

  const calculateResultTime = () => {
    if (!validateTime(startTime)) {
      toast({
        title: "Format Waktu Mulai Salah",
        description: "Harap masukkan waktu dalam format JJ:MM:DD.",
        variant: "destructive",
      });
      setResultTime(null);
      return;
    }
    
    if (!validateDuration(durationHours)) {
      toast({
        title: "Format Durasi Salah",
        description: "Harap masukkan durasi dalam format angka (misal: 5 atau 5.5).",
        variant: "destructive",
      });
      setResultTime(null);
      return;
    }

    const [startH, startM, startS] = startTime.split(':').map(Number);
    
    const durationInSeconds = parseFloat(durationHours) * 3600;

    const startDate = new Date();
    startDate.setHours(startH, startM, startS, 0);

    const resultDate = new Date(startDate.getTime() + durationInSeconds * 1000);

    const hours = String(resultDate.getHours()).padStart(2, '0');
    const minutes = String(resultDate.getMinutes()).padStart(2, '0');
    const seconds = String(resultDate.getSeconds()).padStart(2, '0');

    setResultTime(`${hours}:${minutes}:${seconds}`);
  };

  const setCurrentTime = (setter: (time: string) => void) => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    setter(`${hours}:${minutes}:${seconds}`);
    setResultTime(null);
  }

  const handleTimeInputChange = (value: string, setter: (value: string) => void) => {
    const numericValue = value.replace(/\D/g, '').slice(0, 6);
    let formattedValue = numericValue;
    if (numericValue.length > 2) {
      formattedValue = `${numericValue.slice(0, 2)}:${numericValue.slice(2)}`;
    }
    if (numericValue.length > 4) {
      formattedValue = `${numericValue.slice(0, 2)}:${numericValue.slice(2, 4)}:${numericValue.slice(4)}`;
    }
    setter(formattedValue);
    setResultTime(null);
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle>Kalkulator Penjumlahan Waktu</CardTitle>
        <CardDescription>Hitung waktu akhir dari waktu mulai ditambah durasi.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="start-time-add" className="text-sm font-medium text-muted-foreground">Waktu Mulai</label>
            <div className="flex items-center gap-2">
                <Input
                id="start-time-add"
                type="tel"
                placeholder="JJ:MM:DD"
                value={startTime}
                onChange={(e) => handleTimeInputChange(e.target.value, setStartTime)}
                className="font-mono text-center text-lg tracking-wider"
                />
            </div>
             <Button variant="link" size="sm" className="p-0 h-auto text-muted-foreground" onClick={() => setCurrentTime(setStartTime)}>
                <Clock className="mr-1 h-3 w-3" />
                Sekarang
            </Button>
          </div>
          <div className="space-y-2">
            <label htmlFor="duration" className="text-sm font-medium text-muted-foreground">Durasi (dalam jam)</label>
            <div className="flex items-center gap-2">
                <Input
                id="duration"
                type="number"
                placeholder="Contoh: 5.5"
                value={durationHours}
                onChange={(e) => {
                  setDurationHours(e.target.value);
                  setResultTime(null);
                }}
                className="font-mono text-center text-lg tracking-wider"
                />
            </div>
          </div>
        </div>

        {resultTime !== null && (
          <div className="flex flex-col items-center justify-center p-6 bg-background border border-input rounded-lg text-center animate-in fade-in-0 zoom-in-95">
            <p className="text-sm font-medium text-muted-foreground">Waktu Akan Sampai Pada Pukul</p>
            <p className="text-4xl font-bold font-mono text-primary tracking-tight">
              {resultTime}
            </p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={calculateResultTime} className="w-full" disabled={!startTime || !durationHours}>
          <Calculator className="mr-2 h-4 w-4" /> Hitung
        </Button>
      </CardFooter>
    </Card>
  );
}
