import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import { Highlight, highlightKey } from "./responsibilities";

export interface Props {
  roleName: string;
  companyName: string;
  companyUrl?: string;
  startDate: string;
  endDate?: string;
  summary?: string;
  tech?: string[];
  highlights: Highlight[];
  openKeys: Set<string>;
  onToggle: (key: string) => void;
}

const ExperienceCard = ({
  roleName,
  companyName,
  companyUrl,
  startDate,
  endDate,
  summary,
  tech,
  highlights,
  openKeys,
  onToggle,
}: Props) => {
  return (
    <li className="group relative pl-6 sm:pl-8">
      {/* Timeline line: starts at this node and runs through the gap to the next one */}
      <span
        aria-hidden
        className="absolute -left-0.5 top-3.5 -bottom-10 w-0.5 bg-stone-300 dark:bg-zinc-700 group-last:bottom-0"
      />
      {/* Timeline node */}
      <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-primary ring-4 ring-card" />

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-bold">
          {roleName}{" "}
          {companyUrl ? (
            <a
              href={companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold underline-offset-4 hover:underline"
            >
              @{companyName}
            </a>
          ) : (
            <span className="text-primary font-semibold">@{companyName}</span>
          )}
        </h3>
        <p className="text-sm text-muted-foreground">
          {startDate}
          {endDate && ` – ${endDate}`}
        </p>
      </div>

      {summary && (
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">
          {summary}
        </p>
      )}

      {tech && tech.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <Badge key={t} variant="secondary" className="font-medium">
              {t}
            </Badge>
          ))}
        </div>
      )}

      <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] items-start gap-3">
        {highlights.map(({ title, short, content }) => {
          const key = highlightKey(companyName, title);
          const isOpen = openKeys.has(key);
          return (
            <button
              key={key}
              type="button"
              aria-expanded={isOpen}
              onClick={() => onToggle(key)}
              className={cn(
                "rounded-2xl border p-4 text-left transition-colors hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isOpen && "bg-secondary/30",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-semibold">{title}</h4>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                    isOpen && "rotate-180",
                  )}
                />
              </div>
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={isOpen ? "full" : "short"}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="pt-1.5 text-sm text-muted-foreground leading-relaxed">
                    {isOpen ? content : short}
                  </div>
                </motion.div>
              </AnimatePresence>
            </button>
          );
        })}
      </div>
    </li>
  );
};

export default ExperienceCard;
