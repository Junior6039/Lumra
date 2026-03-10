import { useState } from "react";
import { Search, Eye, Heart, Clock, BookOpen, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { mockTutorials } from "../data/mockData";
import type { Tutorial, PhotoCategory } from "../types";

const allCategories: (PhotoCategory | "全部")[] = [
  "全部", "人像摄影", "风光摄影", "街头摄影", "微距摄影", "夜景摄影",
];

const difficultyColor: Record<string, string> = {
  初级: "bg-green-100 text-green-700",
  中级: "bg-yellow-100 text-yellow-700",
  高级: "bg-red-100 text-red-700",
};

const formatCount = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));

interface TutorialCardProps {
  tutorial: Tutorial;
}

function TutorialCard({ tutorial }: TutorialCardProps) {
  return (
    <Card className="rounded-2xl border-0 shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
      <div className="relative">
        <img src={tutorial.coverImage} alt={tutorial.title} className="w-full h-40 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute top-2 left-2 flex gap-1.5">
          <Badge className={`${difficultyColor[tutorial.difficulty]} border-0 text-[10px]`}>
            {tutorial.difficulty}
          </Badge>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
          <Clock size={10} />
          {tutorial.readTime}
        </div>
      </div>
      <CardContent className="pt-3 pb-4">
        <h3 className="font-semibold text-sm leading-snug mb-1.5">{tutorial.title}</h3>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-3">{tutorial.description}</p>
        <div className="flex flex-wrap gap-1 mb-3">
          {tutorial.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{tag}</span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Eye size={12} />{formatCount(tutorial.views)}</span>
            <span className="flex items-center gap-1"><Heart size={12} />{formatCount(tutorial.likes)}</span>
          </div>
          <button className="text-xs text-violet-600 font-medium flex items-center gap-0.5 cursor-pointer hover:text-violet-800">
            阅读 <ChevronRight size={13} />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

function FeaturedCard({ tutorial }: { tutorial: Tutorial }) {
  return (
    <div className="relative rounded-2xl overflow-hidden cursor-pointer flex-shrink-0 w-72 shadow-md">
      <img src={tutorial.coverImage} alt={tutorial.title} className="w-full h-44 object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      <div className="absolute top-2 left-2">
        <Badge className={`${difficultyColor[tutorial.difficulty]} border-0 text-[10px]`}>{tutorial.difficulty}</Badge>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <p className="text-white font-bold text-sm leading-snug mb-1">{tutorial.title}</p>
        <div className="flex items-center gap-2 text-white/70 text-[10px]">
          <span className="flex items-center gap-1"><Clock size={10} />{tutorial.readTime}</span>
          <span className="flex items-center gap-1"><Eye size={10} />{formatCount(tutorial.views)}</span>
          <span className="flex items-center gap-1"><Heart size={10} />{formatCount(tutorial.likes)}</span>
        </div>
      </div>
    </div>
  );
}

export default function LearnPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<PhotoCategory | "全部">("全部");

  const filtered = mockTutorials.filter((t) => {
    const matchCat = activeCategory === "全部" || t.category === activeCategory;
    const matchSearch = search === "" || t.title.includes(search) || t.tags.some((tag) => tag.includes(search));
    return matchCat && matchSearch;
  });

  const featured = mockTutorials.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-24">
      <div className="bg-white border-b border-border px-4 pt-12 pb-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-xl font-bold">摄影知识库</h1>
          <p className="text-sm text-muted-foreground mt-0.5">系统学习摄影技法，从新手成长为摄影大师</p>
          <div className="relative mt-3">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="搜索教程、技巧关键词..."
              className="pl-9 h-9 rounded-xl bg-slate-50 border-slate-200 text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto pt-4 space-y-5">
        {/* Featured */}
        {search === "" && activeCategory === "全部" && (
          <div className="px-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold">精选推荐</h2>
              <span className="text-xs text-violet-600 cursor-pointer">查看全部</span>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
              {featured.map((t) => <FeaturedCard key={t.id} tutorial={t} />)}
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div className="px-4">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-violet-600 text-white border-violet-600"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tutorial List */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold">
              {activeCategory === "全部" ? "全部教程" : activeCategory}
            </h2>
            <span className="text-xs text-muted-foreground">{filtered.length} 篇</span>
          </div>
          {filtered.length > 0 ? (
            <div className="space-y-4">
              {filtered.map((t) => <TutorialCard key={t.id} tutorial={t} />)}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <BookOpen size={40} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">暂无相关教程</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
