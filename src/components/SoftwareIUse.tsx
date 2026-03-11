"use client";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { cn } from '@/lib/utils';
import Software from "./software";

function SoftwareIUse() {
  return (
    <section className="relative h-[100vh] w-full bg-black overflow-hidden">
      <DottedSurface className="absolute inset-0 z-0" />
      <div className="relative z-10 h-full w-full flex items-center justify-center">
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -top-10 left-1/2 h-full w-full -translate-x-1/2 rounded-full',
            'bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent_50%)]',
            'blur-[30px]',
          )}
        />
        <div className="flex flex-col items-center ">
          <h1 className="font-mono text-4xl font-semibold text-white tracking-tighter uppercase">
            Software I Use
          </h1><br /><br /><br />
          <Software />
        </div>
      </div>
    </section>
  );
}


export default SoftwareIUse;
