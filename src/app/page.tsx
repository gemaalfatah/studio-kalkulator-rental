"use client";

import { useState } from "react";
import { Minus, Plus, Play } from "lucide-react";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TimeDifferenceCalculator from "@/components/time-difference-calculator";
import TimeAdditionCalculator from "@/components/time-addition-calculator";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  const handleStartClick = () => {
    document.documentElement.requestFullscreen().catch((err) => {
      console.error(
        `Error attempting to enable full-screen mode: ${err.message} (${err.name})`
      );
    });
    setShowSplash(false);
  };

  if (showSplash) {
    return (
      <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
        <div className="flex flex-col items-center text-center">
          <Image
            src="https://iili.io/f0Voqs1.png"
            alt="EUC RENTAL TIMER Logo"
            width={256}
            height={256}
            className="w-64 h-64 mb-8"
            priority
          />
          <Button
            onClick={handleStartClick}
            size="lg"
            className="animate-pulse"
          >
            <Play className="mr-2 h-5 w-5" />
            Mulai
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-md mt-8 sm:mt-12">
        <div className="text-center mb-8">
          <div className="flex justify-center items-center mb-4">
            <Image
              src="https://iili.io/f0Voqs1.png"
              alt="EUC RENTAL TIMER Logo"
              width={128}
              height={128}
              className="w-32 h-32"
              priority
            />
          </div>
          <p className="text-muted-foreground max-w-md mx-auto">
            Alat bantu praktis untuk semua kebutuhan perhitungan waktu Anda.
          </p>
        </div>

        <Tabs defaultValue="difference" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="difference">
              <Minus className="mr-2 h-4 w-4" />
              Selisih Waktu
            </TabsTrigger>
            <TabsTrigger value="addition">
              <Plus className="mr-2 h-4 w-4" />
              Tambah Durasi
            </TabsTrigger>
          </TabsList>
          <TabsContent value="difference" className="mt-6">
            <TimeDifferenceCalculator />
          </TabsContent>
          <TabsContent value="addition" className="mt-6">
            <TimeAdditionCalculator />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}