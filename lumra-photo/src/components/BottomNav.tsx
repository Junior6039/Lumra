import { Camera, Home, BookOpen, Image, TrendingUp } from "lucide-react";
import { cn } from "../lib/utils";

export type NavTab = "home" | "analyze" | "portfolio" | "learn" | "plan";

interface BottomNavProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

const navItems = [
  { id: "home" as NavTab, label: "首页", icon: Home },
  { id: "analyze" as NavTab, label: "AI分析", icon: Camera },
  { id: "portfolio" as NavTab, label: "作品集", icon: Image },
  { id: "learn" as NavTab, label: "知识库", icon: BookOpen },
  { id: "plan" as NavTab, label: "成长计划", icon: TrendingUp },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="absolute bottom-0 left-0 right-0 z-50 bg-white border-t border-border shadow-lg">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 cursor-pointer",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <div
                className={cn(
                  "p-1.5 rounded-xl transition-all duration-200",
                  isActive ? "bg-primary/10" : ""
                )}
              >
                <Icon
                  size={22}
                  className={cn("transition-all", isActive ? "stroke-[2.5]" : "stroke-[1.5]")}
                />
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium transition-all",
                  isActive ? "font-semibold" : ""
                )}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
