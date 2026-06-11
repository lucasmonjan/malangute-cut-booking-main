import { Scissors } from "lucide-react";

const Loader = () => (
  <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div className="w-20 h-20 rounded-full border-4 border-muted" />
        <div className="absolute inset-0 w-20 h-20 rounded-full border-4 border-accent border-t-transparent animate-spin-slow" />
        <Scissors className="w-8 h-8 text-accent absolute inset-0 m-auto" />
      </div>
      <div className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
        Malangute Curtheir
      </div>
    </div>
  </div>
);

export default Loader;
