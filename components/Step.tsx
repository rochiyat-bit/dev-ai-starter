import { cn } from "@/lib/utils";

interface StepProps {
  number: number;
  title: string;
  children: React.ReactNode;
}

export function Step({ number, title, children }: StepProps) {
  return (
    <div className="relative my-8 flex gap-4">
      <div className="flex-shrink-0">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-semibold">
          {number}
        </div>
        <div className="ml-5 mt-2 h-full w-0.5 bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="flex-1 pb-8">
        <h3 className="mb-3 text-xl font-semibold text-slate-900 dark:text-slate-100">
          {title}
        </h3>
        <div className="prose prose-slate dark:prose-invert max-w-none">
          {children}
        </div>
      </div>
    </div>
  );
}

interface StepsProps {
  children: React.ReactNode;
}

export function Steps({ children }: StepsProps) {
  return <div className="my-8">{children}</div>;
}
