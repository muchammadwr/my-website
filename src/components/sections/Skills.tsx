import {
  Activity,
  BarChart3,
  BookOpen,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  Grid2x2,
  Layers,
  LineChart,
  Monitor,
  Orbit,
  PieChart,
  ScatterChart,
  Search,
  Table2,
  TrendingUp,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SKILL_CATEGORIES } from "@/data/profile";

function SkillIcon({ name }: { name: string }) {
  const cls = "size-3.5 text-primary";
  switch (name) {
    case "code":
      return <Code2 className={cls} />;
    case "database":
      return <Database className={cls} />;
    case "table":
      return <Table2 className={cls} />;
    case "grid":
      return <Grid2x2 className={cls} />;
    case "bar-chart":
      return <BarChart3 className={cls} />;
    case "pie-chart":
      return <PieChart className={cls} />;
    case "file-spreadsheet":
      return <FileSpreadsheet className={cls} />;
    case "activity":
      return <Activity className={cls} />;
    case "scatter-chart":
      return <ScatterChart className={cls} />;
    case "cpu":
      return <Cpu className={cls} />;
    case "trending-up":
      return <TrendingUp className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "orbit":
      return <Orbit className={cls} />;
    case "line-chart":
      return <LineChart className={cls} />;
    case "search":
      return <Search className={cls} />;
    case "git-branch":
      return <GitBranch className={cls} />;
    case "github":
      return <GitHubIcon className={cls} />;
    case "monitor":
      return <Monitor className={cls} />;
    case "cloud":
      return <Cloud className={cls} />;
    case "book-open":
      return <BookOpen className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

export function Skills() {
  return (
    <section id="skills" className="border-b border-border py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1160px] px-6">
        <header className="mb-12 max-w-2xl">
          <span className="mb-2.5 inline-block font-mono text-xs font-semibold tracking-wider text-primary">
            // TOOLKIT
          </span>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            My Skills.
          </h2>
          <p className="text-base text-muted-foreground">
            Tools and technologies I use to explore data and develop analytical
            solutions.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => (
            <Card
              key={category.title}
              className="border border-border bg-card shadow-xs ring-0 transition-colors hover:border-primary"
            >
              <CardHeader className="border-b border-border pb-3">
                <CardTitle className="text-base font-bold text-brand-navy">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2 pt-1">
                {category.items.map((skill) => (
                  <Badge
                    key={skill.name}
                    variant="outline"
                    className="h-auto gap-1.5 rounded-md border-border bg-secondary px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <SkillIcon name={skill.icon} />
                    <span>{skill.name}</span>
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
