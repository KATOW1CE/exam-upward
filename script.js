const tips = [
  '行测刷题，正确率UP', '申论积累，素材为王', '错题复盘，查漏补缺', '坚持到底，上岸可期',
  '晨读背诵，加深记忆', '合理规划，高效备考', '心态放平，稳扎稳打', '拒绝内耗，专注自身',
  '刷题百遍，其义自见', '时政热点，每日积累', '行测提速，技巧牢记', '申论练字，卷面加分',
  '累了就歇，张弛有度', '相信自己，你超靠谱', '星光不负，考公人', '披荆斩棘，终成公',
  '今日付出，明日回报', '脚踏实地，步步为营', '不骄不躁，稳步前行', '熬夜刷题，未来可期',
  '常识积累，滴水穿石', '数量攻坚，突破瓶颈', '言语理解，语感培养', '判断推理，逻辑为王',
  '资料分析，精准计算', '申论小题，要点抓全', '大作文体，结构清晰', '字迹工整，印象加分',
  '模考实战，适应节奏', '查漏补缺，补齐短板', '调整作息，精力充沛', '拒绝焦虑，稳步向前',
  '考公之路，贵在坚持', '不忘初心，方得始终', '全力以赴，不负韶华', '厚积薄发，一战成公',
  '相信努力，终有回响', '攻坚克难，无畏无惧', '专注当下，莫问前程', '劳逸结合，效率翻倍',
  '错题整理，温故知新', '时政热点，重点标记', '答题技巧，灵活运用', '心态稳定，超常发挥',
  '你只管努力，时间自有答案', '每一次刷题，都是向目标靠近', '不放弃，就有希望', '坚持住，岸上见',
  '考公不易，但你更棒', '今日挑灯夜读，明日金榜题名', '沉淀积累，静待花开', '心无旁骛，专心备考',
  '行测多练，手感常在', '申论多写，下笔有神', '拒绝拖延，即刻行动', '保持热爱，奔赴山海',
  '上岸不是终点，而是新起点', '备考虽苦，未来很甜', '相信自己，你能行', '全力以赴，不留遗憾',
  '砥砺前行，不负韶华', '积少成多，聚沙成塔', '精准发力，突破难点', '保持耐心，稳扎稳打',
  '考公之路，你不是一个人', '调整心态，轻松应考', '每日进步，终将上岸', '刷题不止，上岸不息',
  '时政要闻，烂熟于心', '答题规范，分数稳拿', '克服畏难，勇往直前', '脚踏实地，终会成功',
  '星光不问赶路人，时光不负有心人', '备考路上，贵在坚持', '一次上岸，未来可期', '加油，考公人！',
  '天天开心', '照顾好自己', '记得多穿衣服', '记得开心', '一切顺利',
  '你要好好的', '阳光会来的', '早点休息', '多喝热水', '出门带伞',
  '按时吃饭', '不怕 有我呢', '今天也要元气满满', '你是最棒的', '小心感冒',
  '路上注意安全', '相信自己', '一切都会好起来', '慢慢来不着急', '笑一笑',
  '好梦常在', '别熬夜啦',
  '记得吃早餐', '今天会更好', '你值得被肯定', '努力会有回响', '别怕我在',
  '愿你心情晴朗', '天气冷了加衣', '温柔以待自己', '保持状态',
  '平安喜乐', '星河为你闪烁', '遇见都是礼物', '热爱就在此刻', '心怀浪漫宇宙',
  '点亮今天', '给你满分运气', '继续加油', '梦想就在不远处', '你一定行',
  '希望永远在', '不要害怕', '风会带走烦恼', '你是独一无二的', '微笑面对一切',
  '心情好效率更高', '加油啊未来可期', '你的努力会发光', '生活慢一点没关系', '放轻松',
  '善待自己', '别忘了呼吸', '深夜也会有星光', '你值得最好的', '愿世界温柔待你',
  '感谢并肩同行', '每一天都新的开始', '一起向阳', '未来在等你',
  '继续前进', '没有过不去的坎', '爱自己', '记得吃水果', '要开心噢',
  '星光不问赶路人', '明天会更好', '放下焦虑', '风会告诉你方向', '幸福就在身边',
  '你已经做得很好', '善良的人最幸运', '时间会治愈一切', '温暖永不缺席', '每一次坚持都值得',
  '别忘记初心', '每一步都算数', '你本身就是光', '世界很大慢慢闯',
  '相信奇迹', '心中有梦', '保持热爱', '有梦就去追', '勇敢一点',
  '别怕犯错', '雨后会晴', '你值得所有美好', '星辰大海属于你', '别忘了休息',
  '喝杯热饮', '开心每一天', '心若向阳无畏悲伤', '好运连连', '笑容最有力量',
  '你很棒！', '温柔又坚定', '做个发光的人', '风吹来的都是好运', '生活要有小惊喜',
  '期待明天', '珍惜现在', '梦会实现', '保持热情', '去感受风和自由',
  '今天也要闪闪发光', '明天见～'
];

const stage = document.getElementById('stage');
const replay = document.getElementById('replay');
const bgMusic = document.getElementById('bgMusic');
// 修复1：声明 isDarkMode 变量（默认false，无暗黑模式）
let isDarkMode = false;
// 修复2：声明 petalInterval 变量（用于控制花瓣定时器）
let petalInterval;

const directions = [
  { dx: '0vw', dy: '-80vh' },   // 上
  { dx: '0vw', dy: '80vh' },    // 下
  { dx: '-80vw', dy: '0vh' },   // 左
  { dx: '80vw', dy: '0vh' },    // 右
  { dx: '-70vw', dy: '-70vh' }, // 左上
  { dx: '70vw', dy: '-70vh' },  // 右上
  { dx: '-70vw', dy: '70vh' },  // 左下
  { dx: '70vw', dy: '70vh' },   // 右下
  { dx: '0vw', dy: '-60vh' },   // 中上
  { dx: '0vw', dy: '60vh' },    // 中下
  { dx: '-60vw', dy: '0vh' },   // 中左
  { dx: '60vw', dy: '0vh' }     // 中右
];

function rand(min, max) { return Math.random() * (max - min) + min; }
function randomColor() {
  const colors = [
    ['#ff758c', '#ff7eb3'],
    ['#a18cd1', '#fbc2eb'],
    ['#f6d365', '#fda085'],
    ['#84fab0', '#8fd3f4'],
    ['#f093fb', '#f5576c'],
    ['#4facfe', '#00f2fe'],
    ['#43e97b', '#38f9d7'],
    ['#fa709a', '#fee140'],
    ['#30cfd0', '#330867'],
    ['#5ee7df', '#b490ca']
  ];
  const c = colors[Math.floor(Math.random() * colors.length)];
  return `linear-gradient(135deg,${c[0]},${c[1]})`;
}

function createMsg(i) {
  const el = document.createElement('div');
  el.className = 'msg';
  const d = directions[Math.floor(Math.random() * directions.length)];
  el.style.setProperty('--dx', d.dx);
  el.style.setProperty('--dy', d.dy);
  el.style.setProperty('--rot', rand(-60, 60) + 'deg');
  el.style.setProperty('--dur', (rand(6.5, 9)) + 's');
  el.style.setProperty('--delay', (i * 0.13 + rand(0, 0.5)) + 's');
  el.style.background = randomColor();
  el.textContent = tips[Math.floor(Math.random() * tips.length)];
  el.addEventListener('animationend', () => el.remove());
  stage.appendChild(el);
}

function play() {
  stage.querySelectorAll('.msg').forEach(m => m.remove());
  for (let i = 0; i < 300; i++) createMsg(i);
  // 尝试播放音乐
  bgMusic.play().catch(e => console.log("等待用户交互后播放音乐:", e));
}

// 解决浏览器自动播放限制，用户首次点击页面时播放音乐
document.body.addEventListener('click', () => {
  bgMusic.play().catch(e => console.log("播放音乐失败:", e));
}, { once: true });

// 创建单个花瓣
function createPetal() {
  if (isDarkMode) return;
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.textContent = '🌸';
  petal.style.left = rand(0, 100) + 'vw'; // 水平随机位置
  petal.style.animationDuration = rand(8, 15) + 's'; // 飘落时长（8-15秒）
  // 修复3：JS中设置随机透明度，补充CSS的不足
  petal.style.opacity = rand(0.6, 0.9);

  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 15000); // 15秒后移除，避免DOM堆积
}


// 启动/停止花瓣生成
function startPetals() {
  // 每隔300-800毫秒生成一个花瓣（随机间隔，更自然）
  petalInterval = setInterval(() => {
    if (!isDarkMode) createPetal();
  }, rand(300, 800));
}


function stopPetals() {
  clearInterval(petalInterval);
  document.querySelectorAll('.petal').forEach(p => p.remove());
}
// 初始化：播放文字动画 + 启动花瓣（修复4：调用startPetals()）
play();
startPetals();

replay.onclick = () => {
  play();
  // 重放时重启花瓣（避免重复定时器）
  stopPetals();
  startPetals();
};
