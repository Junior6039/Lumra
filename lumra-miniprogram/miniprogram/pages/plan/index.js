const mockData = require('../../utils/mockData');
const helper = require('../../utils/helper');

const ALL_CATEGORIES = [
  { name: '人像摄影', emoji: '👤', shortName: '人像', selected: true },
  { name: '风光摄影', emoji: '🏔️', shortName: '风光', selected: false },
  { name: '街头摄影', emoji: '🏙️', shortName: '街头', selected: false },
  { name: '微距摄影', emoji: '🔬', shortName: '微距', selected: false },
  { name: '建筑摄影', emoji: '🏛️', shortName: '建筑', selected: false },
  { name: '夜景摄影', emoji: '🌃', shortName: '夜景', selected: false },
  { name: '动物摄影', emoji: '🦁', shortName: '动物', selected: false },
  { name: '美食摄影', emoji: '🍜', shortName: '美食', selected: false },
];

const ROADMAP_STEPS = [
  { title: '基础知识入门', desc: '相机参数、曝光三角、构图法则', status: 'completed', lessons: 6, dotIcon: '✓' },
  { title: '光线运用技法', desc: '自然光、人工光、混合光线处理', status: 'completed', lessons: 5, dotIcon: '✓' },
  { title: '人像构图精髓', desc: '三分法、对角线构图、框架构图', status: 'current', lessons: 7, dotIcon: '▶' },
  { title: '情绪捕捉与引导', desc: '与被摄者沟通、捕捉自然表情', status: 'locked', lessons: 6, dotIcon: '🔒' },
  { title: '后期修图进阶', desc: 'Lightroom/PS 人像精修技法', status: 'locked', lessons: 8, dotIcon: '🔒' },
  { title: '人像创意摆拍', desc: '场景设计、服装搭配、风格定位', status: 'locked', lessons: 5, dotIcon: '🔒' },
];

Page({
  data: {
    categoryItems: ALL_CATEGORIES,
    activePaths: [],
    showRoadmap: true,
    roadmapSteps: ROADMAP_STEPS,
  },

  onLoad() {
    this.updatePaths();
  },

  toggleCategory(e) {
    const name = e.currentTarget.dataset.name;
    const items = this.data.categoryItems.map(c => ({
      ...c,
      selected: c.name === name ? !c.selected : c.selected,
    }));
    this.setData({ categoryItems: items });
    this.updatePaths(items);
  },

  updatePaths(items) {
    const cats = items || this.data.categoryItems;
    const selected = cats.filter(c => c.selected).map(c => c.name);

    const paths = mockData.learningPaths
      .filter(p => selected.includes(p.category) || p.completedLessons > 0)
      .map(p => ({
        ...p,
        pct: Math.round((p.completedLessons / p.totalLessons) * 100),
        diffClass: helper.getDifficultyClass(p.difficulty),
      }));

    this.setData({ activePaths: paths });
  },

  toggleRoadmap() {
    this.setData({ showRoadmap: !this.data.showRoadmap });
  },
});
