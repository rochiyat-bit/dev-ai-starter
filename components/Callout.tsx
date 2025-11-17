import { AlertCircle, AlertTriangle, CheckCircle, Info, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutType = "info" | "warning" | "success" | "error" | "tip";

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}

const calloutConfig: Record<
  CalloutType,
  {
    icon: React.ComponentType<{ className?: string }>;
    containerClass: string;
    iconClass: string;
  }
> = {
  info: {
    icon: Info,
    containerClass: "border-blue-200 bg-blue-50 dark:border-blue-900/50 dark:bg-blue-900/10",
    iconClass: "text-blue-600 dark:text-blue-400",
  },
  warning: {
    icon: AlertTriangle,
    containerClass:
      "border-yellow-200 bg-yellow-50 dark:border-yellow-900/50 dark:bg-yellow-900/10",
    iconClass: "text-yellow-600 dark:text-yellow-400",
  },
  success: {
    icon: CheckCircle,
    containerClass: "border-green-200 bg-green-50 dark:border-green-900/50 dark:bg-green-900/10",
    iconClass: "text-green-600 dark:text-green-400",
  },
  error: {
    icon: AlertCircle,
    containerClass: "border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-900/10",
    iconClass: "text-red-600 dark:text-red-400",
  },
  tip: {
    icon: Lightbulb,
    containerClass:
      "border-purple-200 bg-purple-50 dark:border-purple-900/50 dark:bg-purple-900/10",
    iconClass: "text-purple-600 dark:text-purple-400",
  },
};

export function Callout({ type = "info", title, children }: CalloutProps) {
  const config = calloutConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "my-6 flex gap-3 rounded-lg border p-4",
        config.containerClass
      )}
      role="alert"
    >
      <div className="flex-shrink-0">
        <Icon className={cn("h-5 w-5", config.iconClass)} />
      </div>
      <div className="flex-1">
        {title && (
          <h4 className="mb-1 font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </h4>
        )}
        <div className="text-sm text-slate-700 dark:text-slate-300">{children}</div>
      </div>
    </div>
  );
}
