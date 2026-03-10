const mockData = require('../../utils/mockData');
const helper = require('../../utils/helper');

const skillColors = ['#7c3aed', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

Page({
  data: {
    user: {},
    tasks: [],
    completedCount: 0,
    taskProgress: 0,
    earnedCount: 0,
  },

  onLoad() {
    this.initData();
  },

  initData() {
    const user = { ...mockData.userStats };

    user.skills = user.skills.map((s, i) => ({
      ...s,
      scoreClass: helper.getScoreClass(s.value),
      color: skillColors[i] || '#7c3aed',
    }));

    const tasks = mockData.dailyTasks.map(t => ({
      ...t,
      typeClass: helper.getTaskTypeClass(t.type),
    }));

    const completedCount = tasks.filter(t => t.completed).length;
    const earnedCount = user.badges.filter(b => b.earned).length;

    this.setData({
      user,
      tasks,
      completedCount,
      taskProgress: Math.round((completedCount / tasks.length) * 100),
      earnedCount,
    });
  },
});
