const mockData = require('../../utils/mockData');
const helper = require('../../utils/helper');

Page({
  data: {
    previewUrl: '',
    analyzing: false,
    analyzeProgress: 0,
    result: null,
  },

  chooseImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const url = res.tempFiles[0].tempFilePath;
        this.setData({ previewUrl: url, result: null });
        this.startAnalyze(url);
      },
    });
  },

  demoAnalysis() {
    const demo = mockData.photoHistory[0];
    this.setData({ previewUrl: demo.imageUrl, result: null });
    this.startAnalyze(demo.imageUrl);
  },

  startAnalyze(url) {
    this.setData({ analyzing: true, analyzeProgress: 0 });
    let progress = 0;
    const timer = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        clearInterval(timer);
        const raw = mockData.photoHistory[Math.floor(Math.random() * mockData.photoHistory.length)];
        const result = this.buildResult(raw, url);
        this.setData({ analyzing: false, analyzeProgress: 100, result });
      } else {
        this.setData({ analyzeProgress: Math.min(progress, 98) });
      }
    }, 200);
  },

  buildResult(raw, url) {
    return {
      ...raw,
      imageUrl: url,
      scoreClass: helper.getScoreClass(raw.overallScore),
      scoreLabel: helper.getScoreLabel(raw.overallScore),
      scoreTagClass: helper.getScoreTagClass(raw.overallScore),
      dims: [
        { label: '构图', value: raw.composition, scoreClass: helper.getScoreClass(raw.composition) },
        { label: '曝光', value: raw.exposure, scoreClass: helper.getScoreClass(raw.exposure) },
        { label: '对焦清晰度', value: raw.focus, scoreClass: helper.getScoreClass(raw.focus) },
        { label: '色彩调性', value: raw.colorGrading, scoreClass: helper.getScoreClass(raw.colorGrading) },
      ],
    };
  },

  resetAnalyze() {
    this.setData({ previewUrl: '', result: null, analyzing: false, analyzeProgress: 0 });
  },
});
