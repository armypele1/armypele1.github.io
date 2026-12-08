import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import ExperienceCard from "./experience-card";
import {
  Highlight,
  advancedHighlights,
  circadacareHighlights,
  highlightKey,
} from "./responsibilities";

const roles = [
  {
    roleName: "Software Engineer",
    companyName: "Circadacare",
    companyUrl: "https://www.circadacare.com",
    startDate: "Oct 2023",
    endDate: "Present",
    // summary:
    //   "Building a care-home IoT monitoring platform end to end, from device security and cloud infrastructure to backend services and mobile apps.",
    tech: [
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "React",
      "Capacitor",
      "Google Cloud",
      "Terraform",
      "Python",
    ],
    highlights: circadacareHighlights,
  },
  {
    roleName: "SWE Intern",
    companyName: "Advanced",
    companyUrl: "https://www.oneadvanced.com",
    startDate: "Summer 2019",
    highlights: advancedHighlights,
    tech: [
      "QA",
      "JavaScript",
      "HTML",
      "CSS"
    ]
  },
] satisfies Array<{
  roleName: string;
  companyName: string;
  companyUrl?: string;
  startDate: string;
  endDate?: string;
  summary?: string;
  tech?: string[];
  highlights: Highlight[];
}>;

const allKeys = roles.flatMap((r) =>
  r.highlights.map((h) => highlightKey(r.companyName, h.title)),
);

const ExperienceTree = () => {
  const [openKeys, setOpenKeys] = useState<Set<string>>(new Set());
  const allOpen = openKeys.size === allKeys.length;

  const toggle = (key: string) =>
    setOpenKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <h2 className="text-xl font-bold">Experience</h2>
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground"
          onClick={() => setOpenKeys(allOpen ? new Set() : new Set(allKeys))}
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </Button>
      </CardHeader>
      <CardContent>
        <ol className="relative ml-2 space-y-10">
          {roles.map((role) => (
            <ExperienceCard
              key={role.companyName}
              {...role}
              openKeys={openKeys}
              onToggle={toggle}
            />
          ))}
        </ol>
      </CardContent>
    </Card>
  );
};

export default ExperienceTree;
