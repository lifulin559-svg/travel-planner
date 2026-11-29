// 数据分片 E：长沙、大理、黄山
module.exports = [
  {
    slug: 'changsha', name: '长沙', icon: '🌶️', country: '中国',
    season: '10-11月与3-4月', days: '3天',
    cover: 'https://picsum.photos/seed/changsha-guide/800/450',
    intro: '历史上是「楚文化」中心，近代是革命圣地，如今以夜生活和辣味出名。湘江穿城，橘子洲头有毛泽东青年雕像，岳麓山藏着千年书院，湖南博物院有2100年前马王堆汉墓出土的文物。但多数人记住的是：小龙虾、臭豆腐、凌晨两点还满人的酒吧。',
    highlights: [
      { name: '橘子洲', ticket: '免费', desc: '湘江中央狭长岛，32米毛泽东青年雕像，地铁2号线直达，环岛可选小火车' },
      { name: '岳麓山', ticket: '免费', desc: '步行或索道上山，爱晚亭、古麓山寺，山下是千年学府岳麓书院' },
      { name: '岳麓书院', ticket: '¥40', desc: '中国古代四大书院之一，仍属湖南大学，千年文脉延续' },
      { name: '湖南博物院', ticket: '免费', desc: '马王堆汉墓2100年前文物与辛追夫人遗体，免费但需预约，周一闭馆' },
      { name: '太平老街', ticket: '免费', desc: '千年老街，贾谊故居、文创小店与小吃，傍晚热闹' },
      { name: '超级文和友', ticket: '消费', desc: '复古80年代长沙街巷的沉浸式餐厅，网红打卡地' }
    ],
    foods: [
      { name: '口味虾（小龙虾）', price: '¥80-150' },
      { name: '臭豆腐', price: '¥10-20' },
      { name: '小炒黄牛肉', price: '¥50-80' },
      { name: '糖油粑粑', price: '¥5-15' },
      { name: '长沙米粉', price: '¥15-30' }
    ],
    stays: [
      { area: '五一广场', desc: '市中心夜生活核心，¥300-700' },
      { area: '橘子洲 / 岳麓', desc: '安静近景点，¥250-600' },
      { area: '坡子街', desc: '美食集中，¥200-500' }
    ],
    transport: ['湖南博物院免费但需提前预约，周一闭馆', '地铁覆盖主要景点，湘江两岸由地铁2号线串联', '夏天火炉冬天湿冷，最佳春秋两季', '橘子洲小火车¥20可选，步行环岛约2小时'],
    budget: { range: '约 ¥650/天（中档），3天约¥1950', note: '橘子洲、岳麓山、省博都免费；主要花在餐饮（小龙虾）和住宿' },
    tips: ['湖南博物院提前预约，马王堆辛追夫人遗体在此展出', '吃辣量力而行，口味虾辣度可以跟店家说', '太平街和坡子街游客价偏高，本地人常去苍蝇馆子', '凌晨两点酒吧街仍满，注意人身和财物安全', '别喝自来水，瓶装水¥2随处可买'],
    title: '长沙3日辣味夜生活楚汉之旅',
    description: '楚汉名城、岳麓书院与火辣夜生活。最佳10-11月/3-4月。贴士：湖南博物院免费但需预约周一闭；吃辣量力而行；美食别只去游客街；夜生活到凌晨注意财物。住五一广场。中档约¥1950/人。',
    budgetNum: 1950,
    tripDays: [
      { title: '橘子洲与岳麓山', notes: '江中小岛→千年书院，湘江两岸一日', activities: [
        { title: '橘子洲', type: 'scenic', location: '橘子洲', start: '09:00', end: '11:30', cost: 0, note: '地铁2号线直达，湘江中央狭长岛，32米毛泽东青年雕像，免费' },
        { title: '午餐·长沙米粉', type: 'food', location: '粉店', start: '12:00', end: '12:45', cost: 25, note: '¥15-30，圆粉扁粉配各种码子，长沙人的一天从这碗开始' },
        { title: '岳麓山', type: 'scenic', location: '岳麓山', start: '14:00', end: '15:30', cost: 0, note: '免费，步行或索道上山，爱晚亭、古麓山寺' },
        { title: '岳麓书院', type: 'scenic', location: '岳麓书院', start: '15:30', end: '17:00', cost: 40, note: '¥40，千年学府，中国古代四大书院之一，仍属湖南大学' },
        { title: '晚餐·小炒黄牛肉', type: 'food', location: '湘菜馆', start: '18:30', end: '20:00', cost: 70, note: '猛火快炒镬气足，下饭菜代表，人均70' }
      ]},
      { title: '博物院与长沙夜生活', notes: '上午省博，晚上太平街坡子街', activities: [
        { title: '湖南博物院', type: 'scenic', location: '湖南博物院', start: '09:00', end: '12:00', cost: 0, note: '免费需预约周一闭，马王堆汉墓2100年前文物与辛追夫人遗体，3小时' },
        { title: '午餐·臭豆腐+糖油粑粑', type: 'food', location: '坡子街', start: '12:00', end: '13:00', cost: 20, note: '外焦内嫩臭豆腐¥10-20、糖油粑粑¥5-15' },
        { title: '开福寺（可选）', type: 'scenic', location: '开福寺', start: '13:30', end: '15:00', cost: 10, note: '¥10，千年古刹，市区里的清净处' },
        { title: '太平老街', type: 'scenic', location: '太平街', start: '16:00', end: '18:00', cost: 0, note: '免费，千年老街，贾谊故居、文创小店' },
        { title: '夜生活·口味虾+酒吧', type: 'food', location: '坡子街 / 解放西', start: '18:30', end: '23:00', cost: 150, note: '口味虾¥80-150配啤酒，解放西酒吧街热闹到凌晨，注意财物' }
      ]},
      { title: '深度美食与收尾', notes: '文和友打卡，买伴手礼后返程', activities: [
        { title: '超级文和友', type: 'scenic', location: '文和友', start: '10:00', end: '12:00', cost: 100, note: '复古80年代长沙街巷沉浸式餐厅，小龙虾¥100+，网红打卡' },
        { title: '午餐·米粉收尾', type: 'food', location: '老字号', start: '12:30', end: '13:15', cost: 25, note: '再来一碗长沙米粉，人均25' },
        { title: '采购伴手礼', type: 'shopping', location: '五一广场', start: '13:30', end: '15:00', cost: 80, note: '辣椒酱、酱板鸭、臭豆腐真空装' },
        { title: '返程', type: 'transport', location: '长沙南站', start: '16:00', end: '17:00', cost: 0, note: '高铁武汉1.5小时/广州2.5小时' }
      ]}
    ]
  },
  {
    slug: 'dali', name: '大理', icon: '🚲', country: '中国',
    season: '3-5月与9-11月', days: '3天',
    cover: 'https://picsum.photos/seed/dali-guide/800/450',
    intro: '白族文化的中心，洱海和苍山是永恒背景。大理古城保留明清城墙门楼，城外是白族村落、稻田和环湖公路。这里的节奏就是慢——租辆电动车环湖，在双廊看日落，在喜洲吃破酥粑粑。海拔1970米，比丽江轻松得多。',
    highlights: [
      { name: '大理古城', ticket: '免费', desc: '明清城墙门楼，人民路、洋人街，白族银器与扎染小店' },
      { name: '崇圣寺三塔', ticket: '¥75', desc: '南诏国皇家寺院，三塔倒影是经典机位，距古城近' },
      { name: '苍山索道', ticket: '¥130起', desc: '感通/中和/洗马潭三条索道，俯瞰洱海，洗马潭上4000米' },
      { name: '洱海环湖', ticket: '免费', desc: '环湖约120公里，租电动车¥30-80/天，东岸日落最美' },
      { name: '喜洲 / 周城', ticket: '免费', desc: '白族民居古镇，喜洲吃破酥粑粑，周城体验扎染' },
      { name: '双廊', ticket: '免费', desc: '洱海东岸小镇，杨丽萍太阳宫，看日落的好地方' }
    ],
    foods: [
      { name: '白族酸辣鱼', price: '¥60-100' },
      { name: '喜洲破酥粑粑', price: '¥8-15' },
      { name: '乳扇', price: '¥10-20' },
      { name: '饵丝饵块', price: '¥10-25' },
      { name: '野生菌火锅', price: '¥100-200（雨季）' }
    ],
    stays: [
      { area: '大理古城', desc: '客栈民宿集中，¥150-500' },
      { area: '洱海边 / 双廊', desc: '海景房，¥400-1500' },
      { area: '喜洲', desc: '白族民居民宿，¥200-600' }
    ],
    transport: ['洱海环湖约120公里，租电动车¥30-80/天，注意选大电池防没电', '古城到双廊有班车，也可拼车前往', '苍山三条索道价格不同：感通、中和、洗马潭', '高原紫外线强，带帽子墨镜，SPF50+防晒'],
    budget: { range: '约 ¥600/天（中档），3天约¥1800', note: '古城和环湖免费；花在三塔¥75、索道¥130、租车和住宿' },
    tips: ['洱海边民宿近年部分拆改，订房前确认仍在营业', '环海路有的路段在修，出发前问客栈最新路线', '苍山海拔高，洗马潭索道上4000米，量力而行', '野生菌火锅雨季（7-8月）最鲜，但务必煮熟防中毒', '紫外线强，SPF50+，高原干燥多喝水'],
    title: '大理3日洱海苍山白族慢游',
    description: '白族文化中心，洱海苍山的慢生活，海拔1970米比丽江轻松。最佳3-5月/9-11月。贴士：环湖租电动车注意电量；洱海边民宿订前确认营业；苍山索道量力而行；雨季野生菌确保煮熟。住古城或双廊。中档约¥1800/人。',
    budgetNum: 1800,
    tripDays: [
      { title: '古城、三塔与苍山', notes: '古城→三塔→苍山索道，傍晚野生菌', activities: [
        { title: '大理古城', type: 'scenic', location: '大理古城', start: '09:00', end: '11:30', cost: 0, note: '免费，明清城墙门楼，人民路、洋人街，逛白族银器扎染' },
        { title: '午餐·白族酸辣鱼', type: 'food', location: '古城', start: '12:30', end: '13:30', cost: 80, note: '洱海鱼配酸木瓜，酸辣开胃，¥60-100' },
        { title: '崇圣寺三塔', type: 'scenic', location: '崇圣寺三塔', start: '14:00', end: '15:30', cost: 75, note: '¥75，南诏国皇家寺院，三塔倒影经典机位' },
        { title: '苍山感通索道', type: 'scenic', location: '苍山', start: '16:00', end: '17:30', cost: 130, note: '¥130，索道上苍山俯瞰洱海，感通寺、清碧溪' },
        { title: '晚餐·野生菌火锅', type: 'food', location: '古城', start: '18:30', end: '20:00', cost: 150, note: '雨季最鲜¥100-200，务必煮熟，配蘸水' }
      ]},
      { title: '环洱海骑行与白族村落', notes: '古城→喜洲→周城→双廊，东岸方向', activities: [
        { title: '租车出发', type: 'transport', location: '古城', start: '08:30', end: '09:00', cost: 50, note: '租电动车¥30-80/天，环海约120公里，选大电池注意电量' },
        { title: '喜洲古镇', type: 'scenic', location: '喜洲', start: '09:30', end: '11:30', cost: 0, note: '免费，白族民居严家大院，吃破酥粑粑¥8-15' },
        { title: '周城扎染', type: 'scenic', location: '周城', start: '12:00', end: '13:00', cost: 0, note: '免费，白族扎染发源地，可亲手体验扎染' },
        { title: '午餐·破酥粑粑+乳扇', type: 'food', location: '喜洲', start: '13:00', end: '13:45', cost: 25, note: '破酥粑粑、烤乳扇¥10-20，路边小吃' },
        { title: '双廊观景', type: 'scenic', location: '双廊', start: '15:00', end: '18:00', cost: 0, note: '免费，洱海东岸小镇，杨丽萍太阳宫，看日落最佳' },
        { title: '晚餐·白族菜', type: 'food', location: '双廊', start: '18:30', end: '20:00', cost: 80, note: '海菜汤、酸辣鱼，人均80' }
      ]},
      { title: '双廊与东岸日落', notes: '南诏风情岛或挖色，下午返程', activities: [
        { title: '南诏风情岛（可选）', type: 'scenic', location: '南诏风情岛', start: '09:00', end: '11:00', cost: 50, note: '渡轮+门票约¥50，洱海上的小岛' },
        { title: '挖色镇与小普陀', type: 'scenic', location: '挖色', start: '11:30', end: '13:00', cost: 0, note: '免费，东岸白族渔村，小普陀岛' },
        { title: '午餐·饵丝', type: 'food', location: '挖色', start: '13:00', end: '13:45', cost: 20, note: '饵丝饵块¥10-25，大理主食' },
        { title: '返程', type: 'transport', location: '大理站', start: '14:30', end: '15:30', cost: 0, note: '高铁昆明约2小时，或去丽江约2小时' }
      ]}
    ]
  },
  {
    slug: 'huangshan', name: '黄山', icon: '🌲', country: '中国',
    season: '4-5月与9-11月', days: '3天',
    cover: 'https://picsum.photos/seed/huangshan-guide/800/450',
    intro: '中国山水画的真实版本——奇松、怪石、云海、温泉「四绝」。花岗岩峰林海拔1800米以上，悬崖边的松树从岩缝里长出。最经典路线是前山上后山下、住山顶看日出；宏村西递的徽派古村在山脚，加一天看白墙黛瓦。',
    highlights: [
      { name: '黄山风景区', ticket: '进山¥190', desc: '奇松怪石云海，门票需提前线上预约分时段，有效期3天' },
      { name: '西海大峡谷', ticket: '地轨¥100', desc: '最壮丽险峻的峡谷，地轨缆车代步，恐高或体力差慎行' },
      { name: '宏村', ticket: '¥94', desc: '画里乡村，月沼南湖，徽派建筑代表，写生者云集' },
      { name: '西递', ticket: '¥94', desc: '比宏村安静，宗族祠堂与牌坊，原汁原味徽派村落' },
      { name: '屯溪老街', ticket: '免费', desc: '宋代徽商老街，买黄山烧饼、徽墨酥和茶叶' },
      { name: '翡翠谷', ticket: '¥60', desc: '彩池群，《卧虎藏龙》取景地，山脚轻松路线' }
    ],
    foods: [
      { name: '臭鳜鱼', price: '¥80-150' },
      { name: '毛豆腐', price: '¥15-30' },
      { name: '黄山烧饼', price: '¥5-15' },
      { name: '石耳炖鸡', price: '¥100-200' },
      { name: '徽墨酥', price: '¥20-50' }
    ],
    stays: [
      { area: '黄山山顶', desc: '看日出必住，需提前1-2周订，¥800-2000' },
      { area: '汤口镇', desc: '山脚性价比高，换乘中心旁，¥150-400' },
      { area: '屯溪市区', desc: '近老街和高铁站，¥200-600' }
    ],
    transport: ['进山票¥190有效期3天，必须换乘景区巴士（往返¥38）到索道口', '前山慈光阁、后山云谷寺两条索道，建议后山上、前山下或反之', '山顶住宿贵且紧张，看日出务必提前1-2周订', '高铁到黄山北站，再转大巴/打车到汤口约50分钟'],
    budget: { range: '约 ¥850/天（中档），3天约¥2550', note: '进山¥190+巴士¥38+索道¥80-90；山顶住宿是大头；宏村¥94、西递¥94' },
    tips: ['山顶看日出要查当日日出时间和天气，带厚外套（山顶比山下低约10度）', '西海大峡谷陡峭险峻，恐高或体力差慎行', '徽菜偏咸，臭鳜鱼和毛豆腐是特色，接受度因人而异', '雨季云海概率高但路滑，穿防滑鞋', '门票需提前线上预约分时段，现场可能约不到'],
    title: '黄山3日云海奇松徽派之旅',
    description: '奇松怪石云海的山水画原型，山脚宏村西递徽派古村。最佳4-5月/9-11月。贴士：进山¥190+换乘巴士¥38，山顶住宿看日出提前订；西海大峡谷陡峭慎行；山顶冷带厚外套。住山顶或汤口。中档约¥2550/人。',
    budgetNum: 2550,
    tripDays: [
      { title: '上山与山顶步道', notes: '后山上山，始信峰北海，住山顶看日落', activities: [
        { title: '换乘景区巴士上山', type: 'transport', location: '汤口换乘中心', start: '08:00', end: '09:00', cost: 38, note: '往返¥38，从汤口到云谷寺索道口，必须换乘' },
        { title: '云谷索道上山', type: 'transport', location: '云谷索道', start: '09:00', end: '09:30', cost: 80, note: '单程¥80，后山上山省体力，7分钟到白鹅岭' },
        { title: '始信峰与北海景区', type: 'scenic', location: '始信峰', start: '10:00', end: '12:30', cost: 0, note: '含进山票，奇松集中区，黑虎松、连理松、梦笔生花' },
        { title: '山顶午餐', type: 'food', location: '山顶宾馆', start: '12:30', end: '13:30', cost: 80, note: '山顶餐饮贵，人均80，可自带干粮' },
        { title: '排云亭与飞来石', type: 'scenic', location: '排云亭', start: '15:00', end: '17:00', cost: 0, note: '含进山票，西海入口，飞来石是87版《红楼梦》片头石' },
        { title: '入住山顶看日落', type: 'hotel', location: '山顶宾馆', start: '17:00', end: '19:00', cost: 800, note: '住排云楼/白云宾馆，光明顶看日落，提前1-2周订' }
      ]},
      { title: '日出、西海大峡谷与下山', notes: '光明顶日出，走西海大峡谷，前山玉屏索道下山', activities: [
        { title: '光明顶看日出', type: 'scenic', location: '光明顶', start: '05:30', end: '07:00', cost: 0, note: '含进山票，黄山第二高峰，日出经典机位，带厚外套' },
        { title: '早餐 + 退房', type: 'food', location: '山顶', start: '07:00', end: '08:30', cost: 60, note: '山顶早餐人均60，退房寄存行李' },
        { title: '西海大峡谷', type: 'scenic', location: '西海大峡谷', start: '09:00', end: '13:00', cost: 100, note: '地轨缆车¥100，最壮丽险峻的峡谷，恐高慎行' },
        { title: '玉屏楼（迎客松）', type: 'scenic', location: '玉屏楼', start: '14:00', end: '15:30', cost: 0, note: '含进山票，黄山标志迎客松，前山' },
        { title: '玉屏索道下山', type: 'transport', location: '玉屏索道', start: '16:00', end: '16:30', cost: 90, note: '单程¥90，前山下山到慈光阁' },
        { title: '晚餐·徽菜', type: 'food', location: '汤口', start: '18:30', end: '20:00', cost: 120, note: '臭鳜鱼¥80-150、毛豆腐¥15-30，徽菜尝鲜' }
      ]},
      { title: '宏村与西递', notes: '徽派古村，下午返程', activities: [
        { title: '宏村', type: 'scenic', location: '宏村', start: '09:00', end: '12:00', cost: 94, note: '¥94，画里乡村，月沼南湖，徽派建筑代表' },
        { title: '午餐·徽菜', type: 'food', location: '宏村', start: '12:00', end: '13:00', cost: 80, note: '石耳炖鸡¥100-200、黄山烧饼，人均80' },
        { title: '西递', type: 'scenic', location: '西递', start: '13:30', end: '15:30', cost: 94, note: '¥94，比宏村安静，宗族祠堂与牌坊' },
        { title: '屯溪老街买伴手礼', type: 'shopping', location: '屯溪老街', start: '16:00', end: '17:00', cost: 50, note: '免费逛，黄山烧饼、徽墨酥、茶叶带回去' },
        { title: '返程', type: 'transport', location: '黄山北站', start: '17:30', end: '18:30', cost: 0, note: '高铁合肥约1.5小时/杭州约2小时' }
      ]}
    ]
  }
];
