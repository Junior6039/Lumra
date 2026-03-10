import { useState } from "react";
import { CheckCircle2, Clock, BookOpen, Lock, PlayCircle, ChevronRight, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { mockLearningPaths } from "../data/mockData";
import type { PhotoCategory, LearningPath } from "../types";

const categories: PhotoCategory[] = [
  "人像摄影", "风光摄影", "街头摄影", "微距摄影",
  "建筑摄影", "夜景摄影", "动物摄影", "美食摄影",
];

const categoryEmojis: Record<string, string> = {
  人像摄影: "👤", 风光摄影: "🏔️", 街头摄影: "🏙️", 微距摄影: "🔬",
  建筑摄影: "🏛️", 夜景摄影: "🌃", 动物摄影: "🦁", 美食摄影: "🍜",
};

const difficultyColor: Record<string, string> = {
  初级: "bg-green-100 text-green-700",
  中级: "bg-yellow-100 text-yellow-700",
  高级: "bg-red-100 text-red-700",
};

const roadmapSteps = [
  { title: "基础知识入门", desc: "相机参数、曝光三角、构图法则", status: "completed", lessons: 6 },
  { title: "光线运用技法", desc: "自然光、人工光、混合光线处理", status: "completed", lessons: 5 },
  { title: "人像构图精髓", desc: "三分法、对角线构图、框架构图", status: "current", lessons: 7 },
  { title: "情绪捕捉与引导", desc: "与被摄者沟通、捕捉自然表情", status: "locked", lessons: 6 },
  { title: "后期修图进阶", desc: "Lightroom/PS 人像精修技法", status: "locked", lessons: 8 },
  { title: "人像创意摆拍", desc: "场景设计、服装搭配、风格定位", status: "locked", lessons: 5 },
];

interface PathCardProps {
  path: LearningPath;
}

function PathCard({ path }: PathCardProps) {
  const pct = Math.round((path.completedLessons / path.totalLessons) * 100);
  return (
    <Card className="rounded-2xl border-0 shadow-sm overflow-hidden">
      <div className="relative">
        <img src={path.coverImage} alt={path.title} className="w-full h-36 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-white font-bold text-sm leading-tight">{path.title}</h3>
        </div>
        <div className="absolute top-2 right-2">
          <Badge className={`${difficultyColor[path.difficulty]} border-0 text-xs`}>{path.difficulty}</Badge>
        </div>
        {pct > 0 && (
          <div className="absolute top-2 left-2 bg-violet-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            进行中
          </div>
        )}
      </div>
      <CardContent className="pt-3 pb-4">
        <p className="text-xs text-muted-foreground leading-relaxed mb-3">{path.description}</p>
        <div className="flex flex-wrap gap-1 mb-3">
          {path.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{tag}</span>
          ))}
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1"><BookOpen size={12} /> {path.totalLessons} 课时</span>
            <span className="flex items-center gap-1"><Clock size={12} /> {path.estimatedDays} 天</span>
          </div>
          <span className="font-medium text-violet-600">{pct}% 完成</span>
        </div>
        <Progress value={pct} className="h-1.5 mb-3" />
        <Button size="sm" className="w-full rounded-xl gap-2" variant={pct > 0 ? "default" : "outline"}>
          {pct > 0 ? <><PlayCircle size={14} />继续学习</> : <><PlayCircle size={14} />开始学习</>}
        </Button>
      </CardContent>
    </Card>
  );
}

export default function PlanPage() {
  const [selectedCategories, setSelectedCategories] = useState<PhotoCategory[]>(["人像摄影"]);
  const [showRoadmap, setShowRoadmap] = useState(true);

  const toggleCategory = (cat: PhotoCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const activePaths = mockLearningPaths.filter((p) =>
    selectedCategories.includes(p.category) || p.completedLessons > 0
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-24">
      <div className="bg-white border-b border-border px-4 pt-12 pb-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-xl font-bold">个性化成长计划</h1>
          <p className="text-sm text-muted-foreground mt-0.5">选择你的摄影方向，AI 为你定制专属学习路线</p>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pt-4 space-y-5">
        {/* AI Recommend Banner */}
        <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl p-4 text-white flex items-center gap-3">
          <Sparkles size={28} className="flex-shrink-0" />
          <div>
            <p className="font-semibold text-sm">AI 智能推荐</p>
            <p className="text-violet-200 text-xs mt-0.5">
              根据你的 48 张作品分析，人像摄影潜力最高，推荐优先学习
            </p>
          </div>
        </div>

        {/* Category Selection */}
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardHeader className="pb-3 pt-4">
            <CardTitle className="text-base font-bold">选择学习方向</CardTitle>
            <p className="text-xs text-muted-foreground">可多选，系统将整合为综合成长计划</p>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="grid grid-cols-4 gap-2">
              {categories.map((cat) => {
                const selected = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={`flex flex-col items-center gap-1.5 py-3 px-1 rounded-xl border transition-all cursor-pointer ${
                      selected
                        ? "bg-violet-50 border-violet-300 text-violet-700"
                        : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    <span className="text-xl">{categoryEmojis[cat]}</span>
                    <span className="text-[10px] font-medium text-center leading-tight">{cat.replace("摄影", "")}</span>
                    {selected && <CheckCircle2 size={12} className="text-violet-500" />}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* My Learning Paths */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold">我的学习路线</h2>
            <span className="text-xs text-muted-foreground">{activePaths.length} 个课程</span>
          </div>
          <div className="space-y-4">
            {activePaths.length > 0 ? (
              activePaths.map((path) => <PathCard key={path.id} path={path} />)
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <BookOpen size={40} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">请选择感兴趣的摄影方向</p>
              </div>
            )}
          </div>
        </div>

        {/* Learning Roadmap */}
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardHeader className="pb-3 pt-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-bold">人像摄影路线图</CardTitle>
              <button
                onClick={() => setShowRoadmap(!showRoadmap)}
                className="text-xs text-violet-600 flex items-center gap-1 cursor-pointer hover:text-violet-800"
              >
                {showRoadmap ? "收起" : "展开"}
                <ChevronRight size={14} className={`transition-transform ${showRoadmap ? "rotate-90" : ""}`} />
              </button>
            </div>
          </CardHeader>
          {showRoadmap && (
            <CardContent className="pb-4">
              <div className="relative">
                {roadmapSteps.map((step, i) => (
                  <div key={i} className="flex gap-4 mb-4 last:mb-0">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          step.status === "completed"
                            ? "bg-green-500"
                            : step.status === "current"
                            ? "bg-violet-600 ring-4 ring-violet-100"
                            : "bg-slate-200"
                        }`}
                      >
                        {step.status === "completed" ? (
                          <CheckCircle2 size={16} className="text-white" />
                        ) : step.status === "locked" ? (
                          <Lock size={14} className="text-slate-400" />
                        ) : (
                          <PlayCircle size={16} className="text-white" />
                        )}
                      </div>
                      {i < roadmapSteps.length - 1 && (
                        <div className={`w-0.5 h-8 mt-1 ${step.status === "completed" ? "bg-green-300" : "bg-slate-200"}`} />
                      )}
                    </div>
                    <div className={`flex-1 pb-1 ${step.status === "locked" ? "opacity-50" : ""}`}>
                      <div className="flex items-center gap-2">
                        <p className={`text-sm font-semibold ${step.status === "current" ? "text-violet-700" : ""}`}>
                          {step.title}
                        </p>
                        {step.status === "current" && (
                          <Badge className="bg-violet-100 text-violet-700 border-0 text-[10px]">进行中</Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{step.desc}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{step.lessons} 课时</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
