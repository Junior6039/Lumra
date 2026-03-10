const mockData = require('../../utils/mockData');
const helper = require('../../utils/helper');

Page({
  data: {
    allPhotos: [],
    filteredPhotos: [],
    activeFilter: 'all',
    filterTabs: [],
    totalCount: 0,
    avgScore: 0,
    avgScoreClass: '',
    bestScore: 0,
    scoreImprove: 0,
    detailVisible: false,
    selectedPhoto: null,
  },

  onLoad() {
    this.initData();
  },

  initData() {
    const photos = mockData.photoHistory.map(p => ({
      ...p,
      scoreClass: helper.getScoreClass(p.overallScore),
      scoreTagClass: helper.getScoreTagClass(p.overallScore),
      scoreLabel: helper.getScoreLabel(p.overallScore),
      dims: [
        { label: '构图', value: p.composition, scoreClass: helper.getScoreClass(p.composition) },
        { label: '曝光', value: p.exposure, scoreClass: helper.getScoreClass(p.exposure) },
        { label: '对焦', value: p.focus, scoreClass: helper.getScoreClass(p.focus) },
        { label: '色彩', value: p.colorGrading, scoreClass: helper.getScoreClass(p.colorGrading) },
      ],
    }));

    const avg = Math.round(photos.reduce((s, p) => s + p.overallScore, 0) / photos.length);
    const best = Math.max(...photos.map(p => p.overallScore));
    const sorted = [...photos].sort((a, b) => a.uploadDate.localeCompare(b.uploadDate));
    const improve = sorted[sorted.length - 1].overallScore - sorted[0].overallScore;

    const filterTabs = [
      { key: 'all', label: '全部', count: photos.length },
      { key: 'good', label: '优秀', count: photos.filter(p => p.overallScore >= 85).length },
      { key: 'improve', label: '待改进', count: photos.filter(p => p.overallScore < 75).length },
    ];

    this.setData({
      allPhotos: photos,
      filteredPhotos: photos,
      totalCount: photos.length,
      avgScore: avg,
      avgScoreClass: helper.getScoreClass(avg),
      bestScore: best,
      scoreImprove: improve > 0 ? improve : 0,
      filterTabs,
    });
  },

  setFilter(e) {
    const key = e.currentTarget.dataset.key;
    const { allPhotos } = this.data;
    let filtered;
    if (key === 'good') filtered = allPhotos.filter(p => p.overallScore >= 85);
    else if (key === 'improve') filtered = allPhotos.filter(p => p.overallScore < 75);
    else filtered = allPhotos;
    this.setData({ activeFilter: key, filteredPhotos: filtered });
  },

  showDetail(e) {
    const id = e.currentTarget.dataset.id;
    const photo = this.data.allPhotos.find(p => p.id === id);
    this.setData({ selectedPhoto: photo, detailVisible: true });
  },

  closeDetail() {
    this.setData({ detailVisible: false });
  },

  onPopupChange(e) {
    if (!e.detail.visible) this.setData({ detailVisible: false });
  },
});
