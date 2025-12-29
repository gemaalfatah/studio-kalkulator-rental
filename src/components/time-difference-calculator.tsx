"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Calculator, Clock } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export default function TimeDifferenceCalculator() {
  const [startTime, setStartTime] = useState('08:52:00');
  const [endTime, setEndTime] = useState('13:37:13');
  const [duration, setDuration] = useState<{ hours: number; minutes: number; seconds: number } | null>(null);
  const { toast } = useToast();

  const validateTime = (time: string) => {
    return /^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/.test(time);
  };

  const calculateDuration = () => {
    if (!validateTime(startTime) || !validateTime(endTime)) {
      toast({
        title: "Format Waktu Salah",
        description: "Harap masukkan waktu dalam format JJ:MM:DD (contoh: 08:30:00).",
        variant: "destructive",
      });
      setDuration(null);
      return;
    }

    const [startH, startM, startS] = startTime.split(':').map(Number);
    const [endH, endM, endS] = endTime.split(':').map(Number);

    const startTotalSeconds = startH * 3600 + startM * 60 + (startS || 0);
    const endTotalSeconds = endH * 3600 + endM * 60 + (endS || 0);

    let diffInSeconds = endTotalSeconds - startTotalSeconds;

    if (diffInSeconds < 0) {
      diffInSeconds += 24 * 3600; // Tambahkan satu hari penuh untuk perhitungan semalam
    }

    const hours = Math.floor(diffInSeconds / 3600);
    const minutes = Math.floor((diffInSeconds % 3600) / 60);
    const seconds = diffInSeconds % 60;

    setDuration({ hours, minutes, seconds });
  };
  
  const formatDuration = (time: { hours: number; minutes: number; seconds: number }) => {
    const h = String(time.hours);
    const m = String(time.minutes);
    const s = String(time.seconds);
    return `${h} jam ${m} menit ${s} detik`;
  };
  
  const formatResult = (time: { hours: number; minutes: number; seconds: number }) => {
    const h = String(time.hours).padStart(2, '0');
    const m = String(time.minutes).padStart(2, '0');
    const s = String(time.seconds).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  const setCurrentTime = (setter: (time: string) => void) => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    setter(`${hours}:${minutes}:${seconds}`);
    setDuration(null);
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
    setDuration(null);
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle>Kalkulator Selisih Waktu</CardTitle>
        <CardDescription>Hitung durasi antara waktu mulai dan waktu berakhir.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="start-time" className="text-sm font-medium text-muted-foreground">Waktu Mulai</label>
            <div className="flex items-center gap-2">
                <Input
                id="start-time"
                type="tel"
                placeholder="JJ:MM:DD"
                pattern="[0-9]{2}:[0-9]{2}:[0-9]{2}"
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
            <label htmlFor="end-time" className="text-sm font-medium text-muted-foreground">Waktu Berakhir</label>
            <div className="flex items-center gap-2">
                <Input
                id="end-time"
                type="tel"
                placeholder="JJ:MM:DD"
                pattern="[0-9]{2}:[0-9]{2}:[0-9]{2}"
                value={endTime}
                onChange={(e) => handleTimeInputChange(e.target.value, setEndTime)}
                className="font-mono text-center text-lg tracking-wider"
                />
            </div>
             <Button variant="link" size="sm" className="p-0 h-auto text-muted-foreground" onClick={() => setCurrentTime(setEndTime)}>
                <Clock className="mr-1 h-3 w-3" />
                Sekarang
            </Button>
          </div>
        </div>

        {duration !== null && (
          <div className="flex flex-col items-center justify-center p-6 bg-background border border-input rounded-lg text-center animate-in fade-in-0 zoom-in-95">
            <p className="text-sm font-medium text-muted-foreground">Hasil Perhitungan Durasi</p>
            <p className="text-4xl font-bold font-mono text-primary tracking-tight">
              {formatResult(duration)}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              {formatDuration(duration)}
            </p>
            {validateTime(startTime) && validateTime(endTime) && endTime < startTime && <p className="text-xs text-muted-foreground mt-1">(Termasuk semalam)</p>}
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={calculateDuration} className="w-full" disabled={!startTime || !endTime}>
          <Calculator className="mr-2 h-4 w-4" /> Hitung
        </Button>
      </CardFooter>
    </Card>
  );
}
