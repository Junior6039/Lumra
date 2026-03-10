function getScoreClass(score) {
  if (score >= 85) return 'excellent';
  if (score >= 70) return 'good';
  return 'poor';
}

function getScoreLabel(score) {
  if (score >= 90) return '优秀';
  if (score >= 80) return '良好';
  if (score >= 70) return '一般';
  if (score >= 60) return '需改进';
  return '较差';
}

function getScoreTagClass(score) {
  if (score >= 85) return 'tag-green';
  if (score >= 70) return 'tag-yellow';
  return 'tag-red';
}

function formatCount(n) {
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return String(n);
}

function getTaskTypeClass(type) {
  const map = { '拍摄': 'tag-blue', '学习': 'tag-green', '练习': 'tag-orange', '挑战': 'tag-purple' };
  return map[type] || 'tag-blue';
}

function getDifficultyClass(d) {
  const map = { '初级': 'tag-green', '中级': 'tag-yellow', '高级': 'tag-red' };
  return map[d] || 'tag-blue';
}

module.exports = { getScoreClass, getScoreLabel, getScoreTagClass, formatCount, getTaskTypeClass, getDifficultyClass };
