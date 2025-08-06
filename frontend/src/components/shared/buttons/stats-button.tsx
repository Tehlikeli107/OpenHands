import { BarChart } from "lucide-react";
import { Link } from "react-router-dom";
import { ActionTooltip } from "../action-tooltip";

export function StatsButton({ disabled }: { disabled?: boolean }) {
  return (
    <ActionTooltip
      label="View Project Stats"
      side="right"
      sideOffset={10}
      disabled={disabled}
    >
      <Link to="/stats">
        <button
          type="button"
          className="p-2 text-sm rounded-md disabled:opacity-30 disabled:cursor-not-allowed hover:bg-neutral-700"
          disabled={disabled}
        >
          <BarChart className="w-6 h-6" />
        </button>
      </Link>
    </ActionTooltip>
  );
}
