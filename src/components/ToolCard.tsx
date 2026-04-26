import { Link } from "react-router-dom";
import { type Tool, categoryInfo } from "@/data/tools";

interface ToolCardProps {
  tool: Tool;
}

const ToolCard = ({ tool }: ToolCardProps) => {
  const Icon = tool.icon;
  const catColor = categoryInfo[tool.category].colorVar;

  return (
    <Link
      to={`/tool/${tool.id}`}
      className="group relative flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div
        className="flex h-10 w-10 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: `hsl(var(${catColor}) / 0.12)`, color: `hsl(var(${catColor}))` }}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h3 className="font-display text-sm font-semibold text-foreground">{tool.name}</h3>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{tool.description}</p>
      </div>
      <div
        className="absolute bottom-0 left-0 h-0.5 w-0 rounded-b-xl transition-all duration-300 group-hover:w-full"
        style={{ backgroundColor: `hsl(var(${catColor}))` }}
      />
    </Link>
  );
};

export default ToolCard;
