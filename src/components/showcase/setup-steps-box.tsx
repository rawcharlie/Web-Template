import { ListChecks } from "lucide-react";

interface SetupStepsBoxProps {
  steps?: string[];
}

export function SetupStepsBox({ steps }: SetupStepsBoxProps) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="rounded-lg border border-warning/40 bg-warning/10 p-4">
      <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
        <ListChecks className="h-4 w-4 text-warning" aria-hidden="true" />
        <span>What you need to wire up after copying</span>
      </div>
      <ol className="mt-2.5 space-y-1.5 pl-4 text-xs leading-5 text-muted-foreground list-decimal">
        {steps.map((step) => (
          <li key={step} className="pl-1">
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
