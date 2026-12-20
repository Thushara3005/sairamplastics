"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function ExpandableText({ text, maxLines = 2, className, textClassName }: { text: string; maxLines?: number; className?: string; textClassName?: string }) {
  const [expanded, setExpanded] = useState(false);

  if (!text) return null;

  return (
    <div className={className}>
      <p className={cn(
        "whitespace-pre-wrap transition-all",
        !expanded && (maxLines === 1 ? "line-clamp-1" : maxLines === 2 ? "line-clamp-2" : maxLines === 3 ? "line-clamp-3" : `line-clamp-${maxLines}`),
        textClassName
      )}>
        {text}
      </p>
      {text.length > (maxLines * 40) && (
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setExpanded(!expanded);
          }} 
          className="text-[11px] font-semibold text-primary hover:underline mt-0.5 inline-flex"
        >
          {expanded ? "Show less" : "...more"}
        </button>
      )}
    </div>
  );
}
