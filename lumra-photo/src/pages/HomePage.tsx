import { CheckCircle2, Circle, Flame, Star, Trophy, Zap } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { mockUserStats, mockDailyTasks } from "../data/mockData";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export default function HomePage() {
  const user = mockUserStats;
  const completedTasks = mockDailyTasks.filter((t) => t.completed).length;
  const totalTasks = mockDailyTasks.length;

  const taskTypeColors: Record<string, string> = {
    拍摄: "bg-blue-100 text-blue-700",
    学习: "bg-green-100 text-green-700",
    练习: "bg-orange-100 text-orange-700",
    挑战: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 to-purple-700 px-4 pt-12 pb-8 text-white">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-violet-200 text-sm">早上好 👋</p>
              <h1 className="text-2xl font-bold">{user.name}</h1>
            </div>
            <Avatar className="w-12 h-12 border-2 border-white/40">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>摄</AvatarFallback>
            </Avatar>
          </div>

          {/* Level */}
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Star size={16} className="fill-yellow-300 text-yellow-300" />
                <span className="font-semibold text-sm">{user.level}</span>
              </div>
              <span className="text-violet-200 text-xs">{user.levelProgress}% → 下一级</span>
            </div>
            <Progress value={user.levelProgress} className="h-2 bg-white/20 [&>div]:bg-yellow-300" />

            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="text-center">
                <p className="text-xl font-bold">{user.totalPoints.toLocaleString()}</p>
                <p className="text-violet-200 text-xs">总积分</p>
              </div>
              <div className="text-center border-x border-white/20">
                <p className="text-xl font-bold">{user.photosUploaded}</p>
                <p className="text-violet-200 text-xs">已上传</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold">{user.averageScore}</p>
                <p className="text-violet-200 text-xs">平均分</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 space-y-5 -mt-2 pt-4">
        {/* Streak */}
        <div className="flex items-center gap-3 bg-orange-50 border border-orange-200 rounded-2xl px-4 py-3">
          <Flame size={28} className="text-orange-500 flex-shrink-0" />
          <div>
            <p className="font-semibold text-orange-800">连续打卡 {user.streakDays} 天！</p>
            <p className="text-orange-600 text-xs">保持节奏，距离下一个成就还差 3 天</p>
          </div>
          <Zap size={20} className="text-orange-400 ml-auto flex-shrink-0" />
        </div>

        {/* Daily Tasks */}
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardHeader className="pb-3 pt-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-bold">今日任务</CardTitle>
              <Badge variant="outline" className="text-xs">
                {completedTasks}/{totalTasks} 完成
              </Badge>
            </div>
            <Progress value={(completedTasks / totalTasks) * 100} className="h-1.5" />
          </CardHeader>
          <CardContent className="space-y-3 pb-4">
            {mockDailyTasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-start gap-3 p-3 rounded-xl transition-all ${
                  task.completed ? "bg-slate-50 opacity-70" : "bg-white border border-slate-100"
                }`}
              >
                {task.completed ? (
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                ) : (
                  <Circle size={20} className="text-slate-300 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className={`text-sm font-medium ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                      {task.title}
                    </p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${taskTypeColors[task.type]}`}>
                      {task.type}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{task.description}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Zap size={12} className="text-yellow-500" />
                    <span className="text-xs text-yellow-600 font-medium">+{task.points} 积分</span>
                    <span className="text-xs text-muted-foreground ml-auto">{task.deadline}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Weekly Score Chart */}
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardHeader className="pb-2 pt-4">
            <CardTitle className="text-base font-bold">本周评分趋势</CardTitle>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={140}>
              <LineChart data={user.weeklyScores}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[50, 100]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={30} />
                <Tooltip
                  contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
                  formatter={(value) => [`${value} 分`, "评分"]}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#7c3aed"
                  strokeWidth={2.5}
                  dot={{ fill: "#7c3aed", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Skill Radar */}
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardHeader className="pb-2 pt-4">
            <CardTitle className="text-base font-bold">技能雷达图</CardTitle>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={user.skillRadar}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12, fill: "#64748b" }} />
                <Radar
                  name="技能"
                  dataKey="value"
                  stroke="#7c3aed"
                  fill="#7c3aed"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Badges */}
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardHeader className="pb-3 pt-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-bold">我的徽章</CardTitle>
              <span className="text-xs text-muted-foreground">
                {user.badges.filter((b) => b.earned).length}/{user.badges.length} 已获得
              </span>
            </div>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="grid grid-cols-3 gap-3">
              {user.badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl ${
                    badge.earned
                      ? "bg-violet-50 border border-violet-100"
                      : "bg-slate-50 border border-slate-100 opacity-50"
                  }`}
                >
                  <span className="text-2xl">{badge.icon}</span>
                  <p className="text-xs font-medium text-center leading-tight">{badge.name}</p>
                  {badge.earned ? (
                    <Trophy size={12} className="text-yellow-500" />
                  ) : (
                    <span className="text-[10px] text-muted-foreground">未解锁</span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
