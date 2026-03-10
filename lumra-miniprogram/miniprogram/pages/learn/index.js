const mockData = require('../../utils/mockData');
const helper = require('../../utils/helper');

const CATEGORIES = [
  { key: 'all', label: '全部' },
  { key: '人像摄影', label: '人像摄影' },
  { key: '风光摄影', label: '风光摄影' },
  { key: '街头摄影', label: '街头摄影' },
  { key: '微距摄影', label: '微距摄影' },
  { key: '夜景摄影', label: '夜景摄影' },
];

Page({
  data: {
    searchVal: '',
    activeCategory: 'all',
    categories: CATEGORIES,
    allList: [],
    filteredList: [],
    featuredList: [],
  },

  onLoad() {
    const allList = mockData.tutorials.map(t => ({
      ...t,
      diffClass: helper.getDifficultyClass(t.difficulty),
      viewsStr: helper.formatCount(t.views),
      likesStr: helper.formatCount(t.likes),
    }));

    this.setData({
      allList,
      filteredList: allList,
      featuredList: allList.slice(0, 3),
    });
  },

  onSearchChange(e) {
    const val = e.detail.value;
    this.setData({ searchVal: val });
    this.doFilter(val, this.data.activeCategory);
  },

  onSearchClear() {
    this.setData({ searchVal: '' });
    this.doFilter('', this.data.activeCategory);
  },

  setCategory(e) {
    const key = e.currentTarget.dataset.key;
    this.setData({ activeCategory: key });
    this.doFilter(this.data.searchVal, key);
  },

  doFilter(search, category) {
    let list = this.data.allList;
    if (category && category !== 'all') {
      list = list.filter(t => t.category === category);
    }
    if (search) {
      list = list.filter(t =>
        t.title.includes(search) || t.tags.some(tag => tag.includes(search))
      );
    }
    this.setData({ filteredList: list });
  },
});
