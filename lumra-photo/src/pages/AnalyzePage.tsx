import { useState, useRef } from "react";
import {
  Camera,
  Upload,
  AlertTriangle,
  CheckCircle2,
  Info,
  Lightbulb,
  RefreshCw,
  Star,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockPhotoHistory } from "../data/mockData";
import type { PhotoAnalysis } from "../types";

const scoreColor = (score: number) => {
  if (score >= 85) return "text-green-600";
  if (score >= 70) return "text-yellow-600";
  return "text-red-500";
};

const scoreLabel = (score: number) => {
  if (score >= 90) return "优秀";
  if (score >= 80) return "良好";
  if (score >= 70) return "一般";
  if (score >= 60) return "需改进";
  return "较差";
};

const scoreBg = (score: number) => {
  if (score >= 85) return "bg-green-500";
  if (score >= 70) return "bg-yellow-500";
  return "bg-red-500";
};

interface ScoreBarProps {
  label: string;
  value: number;
}

function ScoreBar({ label, value }: ScoreBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className={`text-sm font-semibold ${scoreColor(value)}`}>{value}</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${scoreBg(value)}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function AnalyzePage() {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<PhotoAnalysis | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const simulateAnalysis = (url: string) => {
    setAnalyzing(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setAnalyzing(false);
          // Pick a random mock result
          const randomResult = mockPhotoHistory[Math.floor(Math.random() * mockPhotoHistory.length)];
          setResult({ ...randomResult, imageUrl: url });
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    setResult(null);
    simulateAnalysis(objectUrl);
  };

  const handleReset = () => {
    setResult(null);
    setPreviewUrl(null);
    setProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDemoAnalysis = () => {
    const demo = mockPhotoHistory[0];
    setPreviewUrl(demo.imageUrl);
    setResult(null);
    simulateAnalysis(demo.imageUrl);
  };

  const issueIcon = (type: string) => {
    if (type === "error") return <AlertTriangle size={16} className="text-red-500 flex-shrink-0" />;
    if (type === "warning") return <AlertTriangle size={16} className="text-yellow-500 flex-shrink-0" />;
    return <Info size={16} className="text-blue-500 flex-shrink-0" />;
  };

  const issueBg = (type: string) => {
    if (type === "error") return "bg-red-50 border-red-100";
    if (type === "warning") return "bg-yellow-50 border-yellow-100";
    return "bg-blue-50 border-blue-100";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-24">
      {/* Header */}
      <div className="bg-white border-b border-border px-4 pt-12 pb-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-xl font-bold">AI 照片分析</h1>
          <p className="text-sm text-muted-foreground mt-0.5">上传你的照片，获得专业评分与改进建议</p>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pt-4 space-y-4">
        {/* Upload Area */}
        {!previewUrl && !analyzing && (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-violet-200 rounded-2xl p-8 flex flex-col items-center gap-4 bg-violet-50/40 cursor-pointer hover:bg-violet-50 transition-colors active:scale-98"
          >
            <div className="w-16 h-16 bg-violet-100 rounded-full flex items-center justify-center">
              <Camera size={30} className="text-violet-600" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-slate-700">点击上传照片</p>
              <p className="text-sm text-muted-foreground mt-1">支持 JPG、PNG、HEIC 格式，最大 20MB</p>
            </div>
            <div className="flex gap-2">
              <Button variant="default" size="sm" className="rounded-full gap-2">
                <Upload size={14} />
                选择照片
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full gap-2"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDemoAnalysis();
                }}
              >
                <Star size={14} />
                演示分析
              </Button>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Preview + Analyzing */}
        {previewUrl && (
          <Card className="rounded-2xl border-0 shadow-sm overflow-hidden">
            <div className="relative">
              <img src={previewUrl} alt="待分析照片" className="w-full h-56 object-cover" />
              {analyzing && (
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-3">
                  <div className="w-12 h-12 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  <p className="text-white font-semibold">AI 分析中...</p>
                  <div className="w-40 bg-white/20 rounded-full h-1.5">
                    <div
                      className="h-full bg-white rounded-full transition-all"
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </div>
                  <p className="text-white/70 text-xs">正在检测构图、曝光、色彩...</p>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Analysis Result */}
        {result && !analyzing && (
          <>
            {/* Overall Score */}
            <Card className="rounded-2xl border-0 shadow-sm">
              <CardContent className="pt-5 pb-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 flex-shrink-0">
                    <svg viewBox="0 0 36 36" className="w-20 h-20 -rotate-90">
                      <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                      <circle
                        cx="18" cy="18" r="15.9" fill="none"
                        stroke={result.overallScore >= 85 ? "#22c55e" : result.overallScore >= 70 ? "#eab308" : "#ef4444"}
                        strokeWidth="3"
                        strokeDasharray={`${result.overallScore} 100`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className={`text-2xl font-bold ${scoreColor(result.overallScore)}`}>{result.overallScore}</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold">综合评分</h3>
                      <Badge className={`${result.overallScore >= 85 ? "bg-green-100 text-green-700" : result.overallScore >= 70 ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"} border-0`}>
                        {scoreLabel(result.overallScore)}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">类别：{result.category}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      发现 {result.issues.length} 个问题 · {result.suggestions.length} 条建议
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Score Breakdown */}
            <Card className="rounded-2xl border-0 shadow-sm">
              <CardHeader className="pb-3 pt-4">
                <CardTitle className="text-base font-bold">维度评分</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pb-4">
                <ScoreBar label="构图" value={result.composition} />
                <ScoreBar label="曝光" value={result.exposure} />
                <ScoreBar label="对焦清晰度" value={result.focus} />
                <ScoreBar label="色彩调性" value={result.colorGrading} />
              </CardContent>
            </Card>

            {/* Highlights */}
            {result.highlights.length > 0 && (
              <Card className="rounded-2xl border-0 shadow-sm">
                <CardHeader className="pb-3 pt-4">
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-green-500" />
                    做得好的地方
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 pb-4">
                  {result.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 p-3 bg-green-50 rounded-xl border border-green-100">
                      <CheckCircle2 size={15} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-green-800">{h}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Issues */}
            <Card className="rounded-2xl border-0 shadow-sm">
              <CardHeader className="pb-3 pt-4">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <AlertTriangle size={18} className="text-yellow-500" />
                  问题与改进
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pb-4">
                {result.issues.map((issue, i) => (
                  <div key={i} className={`p-3 rounded-xl border ${issueBg(issue.type)}`}>
                    <div className="flex items-center gap-2 mb-1">
                      {issueIcon(issue.type)}
                      <p className="text-sm font-semibold">{issue.title}</p>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed ml-6">{issue.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Suggestions */}
            <Card className="rounded-2xl border-0 shadow-sm">
              <CardHeader className="pb-3 pt-4">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Lightbulb size={18} className="text-violet-500" />
                  AI 进阶建议
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pb-4">
                {result.suggestions.map((s, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 bg-violet-50 rounded-xl border border-violet-100">
                    <span className="w-5 h-5 bg-violet-200 text-violet-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-sm text-violet-900 leading-relaxed">{s}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 rounded-xl gap-2" onClick={handleReset}>
                <RefreshCw size={16} />
                重新分析
              </Button>
              <Button className="flex-1 rounded-xl gap-2" onClick={() => fileInputRef.current?.click()}>
                <Upload size={16} />
                上传新照片
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
