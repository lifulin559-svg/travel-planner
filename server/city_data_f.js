// 数据分片 F：武汉
module.exports = [
  {
    slug: 'wuhan', name: '武汉', icon: '🏯', country: '中国',
    season: '3-5月 & 9-11月', days: '3天',
    cover: 'https://picsum.photos/seed/wuhan-guide/800/450',
    intro: '长江与汉江交汇处的九省通衢，由武昌、汉口、汉阳三镇合成。黄鹤楼是招牌，但真正让城市有活力的是大学、「过早」早餐文化、长江轮渡和夏夜的小龙虾。城市烟火气十足，江边的风尤其舒服。',
    highlights: [
      { name: '黄鹤楼', ticket: '¥70', desc: '城市招牌，登楼俯瞰长江与长江大桥，地铁5号线直达' },
      { name: '湖北省博物馆', ticket: '免费', desc: '越王勾践剑、曾侯乙编钟，免费但需预约，周一闭馆' },
      { name: '东湖', ticket: '免费', desc: '中国最大城中湖，绿道骑行或步行，傍晚最美' },
      { name: '户部巷', ticket: '免费', desc: '小吃一条街，热干面豆皮面窝，体验「过早」文化' },
      { name: '江汉路与黎黄陂路', ticket: '免费', desc: '百年商业街与原俄租界老洋房，近代建筑博物馆' },
      { name: '归元寺', ticket: '¥10', desc: '汉阳古刹，数罗汉求签，香火旺盛' }
    ],
    foods: [
      { name: '热干面', price: '¥8-15' },
      { name: '三鲜豆皮', price: '¥8-15' },
      { name: '小龙虾', price: '¥80-150' },
      { name: '武昌鱼', price: '¥50-90' },
      { name: '面窝 / 糊汤粉', price: '¥5-15' }
    ],
    stays: [
      { area: '武昌 / 中南路', desc: '近黄鹤楼与省博，¥300-700' },
      { area: '汉口 / 江汉路', desc: '老租界江景，¥300-800' },
      { area: '光谷 / 街道口', desc: '大学区性价比高，¥200-500' }
    ],
    transport: ['省博免费但需提前预约，周一闭馆', '长江轮渡¥1.5过江，比地铁更有味道，看两岸风景', '夏天火炉（7-8月）、冬天湿冷，最佳春秋两季', '地铁覆盖三镇，过江可走大桥或乘轮渡'],
    budget: { range: '中档 ¥1470-2800 / 人（3天）', note: '黄鹤楼¥70、归元寺¥10；省博、东湖免费；过早便宜，住宿中档' },
    tips: ['省博需提前预约，越王勾践剑和曾侯乙编钟在此', '武汉早餐叫「过早」，种类丰富，去居民区而非只去户部巷', '夏天极热，7-8月白天尽量安排室内', '长江轮渡¥1.5过江，体验江风比地铁好得多', '别喝自来水，瓶装水随处可买'],
    title: '武汉3日江城过早楚文化之旅',
    description: '长江汉水交汇处的九省通衢，黄鹤楼、过早文化与楚文物。最佳3-5月/9-11月。贴士：省博免费需预约周一闭；过早去居民区别只去户部巷；夏天极热；长江轮渡¥1.5过江有味道。住武昌或汉口。中档约¥1470-2800/人。',
    budgetNum: 2100,
    tripDays: [
      { title: '武昌：那座楼', notes: '黄鹤楼→户部巷→东湖，晚餐小龙虾', activities: [
        { title: '黄鹤楼', type: 'scenic', location: '黄鹤楼', start: '09:00', end: '11:30', cost: 70, note: '地铁5号线司门口站，¥70，城市招牌，登楼俯瞰长江与大桥' },
        { title: '午餐·三鲜豆皮', type: 'food', location: '户部巷', start: '12:00', end: '12:45', cost: 15, note: '豆皮¥8-15，糯米豆皮薄脆，武汉过早经典' },
        { title: '户部巷小吃', type: 'food', location: '户部巷', start: '13:00', end: '14:00', cost: 30, note: '热干面¥8-15、面窝¥5、糊汤粉，一站式过早' },
        { title: '东湖绿道', type: 'scenic', location: '东湖', start: '15:00', end: '17:30', cost: 0, note: '免费，中国最大城中湖，骑行或步行绿道，傍晚最美' },
        { title: '晚餐·小龙虾', type: 'food', location: '小龙虾', start: '18:30', end: '20:30', cost: 130, note: '油焖大虾/蒜蓉虾¥80-150，武汉夏夜招牌' }
      ]},
      { title: '武昌：青铜与水', notes: '省博+武大，傍晚长江轮渡过江', activities: [
        { title: '湖北省博物馆', type: 'scenic', location: '湖北省博物馆', start: '09:00', end: '12:00', cost: 0, note: '免费需预约周一闭，越王勾践剑、曾侯乙编钟，3小时' },
        { title: '午餐·热干面+糊汤粉', type: 'food', location: '居民区', start: '12:00', end: '12:45', cost: 15, note: '热干面¥8-15、糊汤粉¥8-12，本地人过早店' },
        { title: '武汉大学', type: 'scenic', location: '武汉大学', start: '13:30', end: '15:30', cost: 0, note: '免费，民国建筑校园，3月樱花季最美' },
        { title: '长江轮渡', type: 'transport', location: '武汉关码头', start: '16:30', end: '17:30', cost: 2, note: '¥1.5-2，武昌到汉口轮渡，过长江看两岸，比地铁有味道' },
        { title: '晚餐·武昌鱼', type: 'food', location: '汉口', start: '18:00', end: '19:30', cost: 90, note: '清蒸武昌鱼¥50-90，才饮长沙水又食武昌鱼' }
      ]},
      { title: '汉口：商埠', notes: '老租界建筑、江汉路，下午返程', activities: [
        { title: '江汉路步行街', type: 'scenic', location: '江汉路', start: '09:30', end: '11:30', cost: 0, note: '免费，百年商业街，近代建筑博物馆' },
        { title: '黎黄陂路与街头博物馆', type: 'scenic', location: '黎黄陂路', start: '11:30', end: '13:00', cost: 0, note: '免费，原俄租界，老洋房与街头博物馆' },
        { title: '午餐·过早收尾', type: 'food', location: '汉口', start: '12:30', end: '13:15', cost: 20, note: '面窝、糯米鸡、烧梅，武汉过早最后一顿' },
        { title: '归元寺（可选）', type: 'scenic', location: '归元寺', start: '13:30', end: '15:00', cost: 10, note: '¥10，汉阳古刹，数罗汉求签' },
        { title: '返程', type: 'transport', location: '武汉站 / 汉口站', start: '16:00', end: '17:00', cost: 0, note: '高铁长沙1.5小时/郑州2小时，三站分清' }
      ]}
    ]
  }
];
