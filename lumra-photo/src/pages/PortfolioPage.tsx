import { useState } from "react";
import { TrendingUp, AlertTriangle, Info, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockPhotoHistory } from "../data/mockData";
import type { PhotoAnalysis } from "../types";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";

const scoreColor = (score: number) => {
  if (score >= 85) return "text-green-600";
  if (score >= 70) return "text-yellow-600";
  return "text-red-500";
};

const scoreBarColor = (score: number) => {
  if (score >= 85) return "#22c55e";
  if (score >= 70) return "#eab308";
  return "#ef4444";
};

const scoreLabel = (score: number) => {
  if (score >= 90) return { text: "优秀", cls: "bg-green-100 text-green-700" };
  if (score >= 80) return { text: "良好", cls: "bg-blue-100 text-blue-700" };
  if (score >= 70) return { text: "一般", cls: "bg-yellow-100 text-yellow-700" };
  return { text: "需改进", cls: "bg-red-100 text-red-700" };
};

// Extended mock data for portfolio
const extendedHistory: PhotoAnalysis[] = [
  ...mockPhotoHistory,
  {
    id: "4",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    uploadDate: "2026-03-05",
    overallScore: 65,
    composition: 62,
    exposure: 70,
    focus: 68,
    colorGrading: 60,
    category: "微距摄影",
    highlights: ["主题选材有趣，视角独特"],
    issues: [
      { type: "error", title: "对焦不准确", description: "主体焦点偏移，建议使用手动对焦或对焦点锁定功能" },
      { type: "warning", title: "景深过浅", description: "光圈过大导致关键细节失焦，微距摄影建议使用f/8-f/11" },
    ],
    suggestions: ["使用镜头支架固定相机，避免微距拍摄中的抖动"],
  },
  {
    id: "5",
    imageUrl: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&h=300&fit=crop",
    uploadDate: "2026-03-03",
    overallScore: 79,
    composition: 80,
    exposure: 76,
    focus: 85,
    colorGrading: 75,
    category: "风光摄影",
    highlights: ["前景元素增加了画面层次感", "整体构图平衡"],
    issues: [
      { type: "info", title: "地平线轻微倾斜", description: "水平线偏左约1.5度，可在后期或取景时校正" },
    ],
    suggestions: ["考虑加入更有力的前景元素，例如礁石或花草，进一步强化纵深感"],
  },
  {
    id: "6",
    imageUrl: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=300&fit=crop",
    uploadDate: "2026-03-01",
    overallScore: 91,
    composition: 93,
    exposure: 88,
    focus: 94,
    colorGrading: 90,
    category: "夜景摄影",
    highlights: ["构图出色，前景与背景呼应完美", "曝光控制精准，星点清晰锐利", "银河色彩自然，后期克制"],
    issues: [],
    suggestions: ["可尝试加入人物剪影作为前景，增加故事性"],
  },
];

const scoreHistory = extendedHistory
  .sort((a, b) => a.uploadDate.localeCompare(b.uploadDate))
  .map((p, i) => ({ name: `第${i + 1}张`, score: p.overallScore, date: p.uploadDate }));

interface PhotoCardProps {
  photo: PhotoAnalysis;
  onSelect: (p: PhotoAnalysis) => void;
}

function PhotoCard({ photo, onSelect }: PhotoCardProps) {
  const lbl = scoreLabel(photo.overallScore);
  return (
    <div
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => onSelect(photo)}
    >
      <div className="relative">
        <img src={photo.imageUrl} alt="" className="w-full h-32 object-cover" />
        <div className="absolute top-2 right-2">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${lbl.cls}`}>{photo.overallScore}</span>
        </div>
      </div>
      <div className="p-2.5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-slate-700">{photo.category}</p>
          <ChevronRight size={14} className="text-muted-foreground" />
        </div>
        <p className="text-[10px] text-muted-foreground mt-0.5">{photo.uploadDate}</p>
        <div className="flex items-center gap-1 mt-1.5">
          <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: `${photo.overallScore}%`, backgroundColor: scoreBarColor(photo.overallScore) }}
            />
          </div>
          <Badge className={`${lbl.cls} border-0 text-[9px] px-1.5 py-0`}>{lbl.text}</Badge>
        </div>
      </div>
    </div>
  );
}

interface DetailSheetProps {
  photo: PhotoAnalysis;
  onClose: () => void;
}

function DetailSheet({ photo, onClose }: DetailSheetProps) {
  const lbl = scoreLabel(photo.overallScore);
  const dims = [
    { label: "构图", value: photo.composition },
    { label: "曝光", value: photo.exposure },
    { label: "对焦", value: photo.focus },
    { label: "色彩", value: photo.colorGrading },
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-end" onClick={onClose}>
      <div
        className="w-full max-w-md mx-auto bg-white rounded-t-3xl shadow-2xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white pt-3 pb-2 px-4 border-b border-slate-100">
          <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-3" />
          <div className="flex items-center justify-between">
            <h3 className="font-bold">照片详情</h3>
            <button onClick={onClose} className="text-sm text-muted-foreground cursor-pointer hover:text-foreground">关闭</button>
          </div>
        </div>
        <div className="p-4 space-y-4">
          <img src={photo.imageUrl} alt="" className="w-full h-52 object-cover rounded-2xl" />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">{photo.category}</p>
              <p className="text-xs text-muted-foreground">{photo.uploadDate}</p>
            </div>
            <div className="text-center">
              <p className={`text-3xl font-black ${scoreColor(photo.overallScore)}`}>{photo.overallScore}</p>
              <Badge className={`${lbl.cls} border-0 text-xs`}>{lbl.text}</Badge>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {dims.map((d) => (
              <div key={d.label} className="bg-slate-50 rounded-xl p-2 text-center">
                <p className={`text-lg font-bold ${scoreColor(d.value)}`}>{d.value}</p>
                <p className="text-[10px] text-muted-foreground">{d.label}</p>
              </div>
            ))}
          </div>
          {photo.issues.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-semibold">发现的问题</p>
              {photo.issues.map((issue, i) => (
                <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-yellow-50 border border-yellow-100">
                  {issue.type === "error" ? (
                    <AlertTriangle size={14} className="text-red-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <Info size={14} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs font-semibold">{issue.title}</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{issue.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  const [selected, setSelected] = useState<PhotoAnalysis | null>(null);

  const avgScore = Math.round(extendedHistory.reduce((s, p) => s + p.overallScore, 0) / extendedHistory.length);
  const best = extendedHistory.reduce((a, b) => (a.overallScore > b.overallScore ? a : b));

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-24">
      <div className="bg-white border-b border-border px-4 pt-12 pb-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-xl font-bold">我的作品集</h1>
          <p className="text-sm text-muted-foreground mt-0.5">查看所有上传记录与评分历史</p>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pt-4 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl shadow-sm p-3 text-center border border-slate-100">
            <p className="text-2xl font-black text-violet-600">{extendedHistory.length}</p>
            <p className="text-xs text-muted-foreground mt-0.5">总照片</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-3 text-center border border-slate-100">
            <p className={`text-2xl font-black ${scoreColor(avgScore)}`}>{avgScore}</p>
            <p className="text-xs text-muted-foreground mt-0.5">平均分</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-3 text-center border border-slate-100">
            <p className="text-2xl font-black text-green-600">{best.overallScore}</p>
            <p className="text-xs text-muted-foreground mt-0.5">最高分</p>
          </div>
        </div>

        {/* Score Trend Chart */}
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardHeader className="pb-2 pt-4">
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <TrendingUp size={18} className="text-green-500" />
              评分进步曲线
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={scoreHistory} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[50, 100]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={28} />
                <Tooltip
                  contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
                  formatter={(value) => [`${value} 分`, "评分"]}
                />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {scoreHistory.map((entry, i) => (
                    <Cell key={i} fill={scoreBarColor(entry.score)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-muted-foreground text-center mt-1">
              较第一张照片提升了{" "}
              <span className="text-green-600 font-semibold">
                +{extendedHistory[extendedHistory.length - 1].overallScore - extendedHistory[0].overallScore} 分
              </span>
            </p>
          </CardContent>
        </Card>

        {/* Photos Grid */}
        <Tabs defaultValue="all">
          <TabsList className="w-full rounded-xl bg-slate-100">
            <TabsTrigger value="all" className="flex-1 rounded-lg text-xs">全部</TabsTrigger>
            <TabsTrigger value="good" className="flex-1 rounded-lg text-xs">优秀（≥85）</TabsTrigger>
            <TabsTrigger value="improve" className="flex-1 rounded-lg text-xs">待改进</TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            <div className="grid grid-cols-2 gap-3 mt-3">
              {extendedHistory.map((p) => <PhotoCard key={p.id} photo={p} onSelect={setSelected} />)}
            </div>
          </TabsContent>
          <TabsContent value="good">
            <div className="grid grid-cols-2 gap-3 mt-3">
              {extendedHistory.filter((p) => p.overallScore >= 85).map((p) => (
                <PhotoCard key={p.id} photo={p} onSelect={setSelected} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="improve">
            <div className="grid grid-cols-2 gap-3 mt-3">
              {extendedHistory.filter((p) => p.overallScore < 75).map((p) => (
                <PhotoCard key={p.id} photo={p} onSelect={setSelected} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Detail Sheet */}
      {selected && <DetailSheet photo={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
