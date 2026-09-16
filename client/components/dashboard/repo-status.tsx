import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, XCircle, Loader2 } from "lucide-react";
import type { IndexStatus } from "@/lib/api";
import { cn } from "@/lib/utils";

export function IndexStatusBadge({ status }: { status: IndexStatus }) {
  const config: Record<IndexStatus, { label: string; icon: any; className: string; spin?: boolean }> = {
    PENDING: {
      label: "Pending",
      icon: Clock,
      className: "bg-muted text-muted-foreground",
    },
    INDEXING: {
      label: "Indexing",
      icon: Loader2,
      className: "bg-blue-500/10 text-blue-500",
      spin: true,
    },
    READY: {
      label: "Ready",
      icon: CheckCircle2,
      className: "bg-emerald-500/10 text-emerald-500",
    },
    FAILED: {
      label: "Failed",
      icon: XCircle,
      className: "bg-destructive/10 text-destructive",
    },
  };

  const { label, icon: Icon, className, spin } = config[status] || config.PENDING;

  return (
    <Badge variant="outline" className={cn("gap-1 border-transparent", className)}>
      <Icon className={cn("size-3", spin && "animate-spin")} />
      {label}
    </Badge>
  );
}