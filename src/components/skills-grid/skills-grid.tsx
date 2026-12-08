import { TooltipProvider } from "../ui/tooltip";
import SkillIcon from "./skill-icon";
import SkillsGroup from "./skills-group";

const languages = [
  "typescript",
  "javascript",
  "go",
  "python",
  "csharp",
  "bash",
];
const frontend = ["html5", "css3", "react", "tailwindcss", "capacitor"];
const backend = [
  "nodejs",
  "nestjs",
  "express",
  "prisma",
  "postgresql",
  "sqlite",
  "redis",
  "mongodb",
];
const toolsAndInfra = [
  "git",
  "github",
  "githubactions",
  "vitest",
  "terraform",
  "docker",
  "googlecloud",
  "cloudrun",
  "firebase",
  "unity",
];

const baseDelay = 0;
const delayIncrease = 50;

const SkillsGrid = () => {
  const categories = [
    { title: "Languages", items: languages },
    { title: "Backend", items: backend },
    { title: "Frontend", items: frontend },
    { title: "Tools & Infra", items: toolsAndInfra },
  ];

  return (
    <TooltipProvider delayDuration={100}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
        {categories.map(({ title, items }) => (
          <SkillsGroup key={title} title={title}>
            {items.map((item, idx) => (
              <SkillIcon
                key={item}
                name={item}
                delay={baseDelay + idx * delayIncrease}
              />
            ))}
          </SkillsGroup>
        ))}
      </div>
    </TooltipProvider>
  );
};

export default SkillsGrid;
