// 数据分片 A：重庆、杭州、广州
module.exports = [
  {
    slug: 'chongqing', name: '重庆', icon: '🌉', country: '中国',
    season: '3-5月 & 10-11月', days: '3天',
    cover: 'https://picsum.photos/seed/chongqing-guide/800/450',
    intro: '8D魔幻山城——轻轨穿过居民楼8楼、电梯是公共交通、「一楼」是个流动概念。导航在这里会精神崩溃，至于吃？中国最辣，没有之一。',
    highlights: [
      { name: '洪崖洞', ticket: '免费', desc: '崖壁吊脚楼入夜金光，现实版千与千寻；最佳视角在千厮门大桥' },
      { name: '李子坝轻轨', ticket: '免费', desc: '列车从居民楼中部穿行，观景台约20分钟看完' },
      { name: '长江索道', ticket: '往返约¥30', desc: '仍在运营的长江客运索道，约4分钟跨江，旺季提前订时段票' },
      { name: '南山夜景', ticket: '¥30', desc: '一棵树观景台，渝中半岛亮如金色战舰劈开两江' },
      { name: '来福士 & 朝天门', ticket: '免费', desc: '长江与嘉陵江交汇处，250米水平天桥连接四塔' },
      { name: '磁器口古镇', ticket: '免费', desc: '明清古镇，手工酸辣粉与陈麻花，清晨人少' }
    ],
    foods: [
      { name: '九宫格火锅', price: '¥70-120' },
      { name: '重庆小面', price: '¥10-18' },
      { name: '万州烤鱼', price: '¥50-80' },
      { name: '歌乐山辣子鸡', price: '¥58-88' },
      { name: '酸辣粉', price: '¥10-15' },
      { name: '冰汤圆', price: '¥8-12' }
    ],
    stays: [
      { area: '解放碑 / 洪崖洞', desc: '渝中区核心，近景点交通最便利，¥350-1200' },
      { area: '南滨路', desc: '南岸江景房，俯瞰渝中夜景，¥300-900' },
      { area: '观音桥', desc: '江北区性价比高，商圈美食集中，¥200-700' }
    ],
    transport: ['建在45°斜坡山上，务必穿平底运动鞋', '导航说走500米可能是悬崖或台阶，找电梯楼或打车', '长江索道旺季提前订时段票并尽量早去', '地铁+打车为主，支付宝乘车码通用'],
    budget: { range: '¥2200-4100 / 人（3天中档）', note: '住宿2晚1200-2400，餐饮700-1200，交通门票300-500' },
    tips: ['穿平底运动鞋，高跟拖鞋会在斜坡上毁脚', '微辣胜过别处特辣，一定点鸳鸯锅', '导航失灵时找公共电梯或打车，别硬走', '拍洪崖洞去千厮门大桥，洞里视角一般', '别喝自来水，瓶装水¥2-3到处都有'],
    title: '重庆3日8D魔幻山城之旅',
    description: '8D魔幻山城，轻轨穿楼、长江索道与中国最辣火锅。最佳3-5月/10-11月。贴士：穿平底运动鞋；微辣=特辣务必点鸳鸯锅；导航说走500米可能是悬崖，找电梯或打车；拍洪崖洞去千厮门大桥。住解放碑/洪崖洞或南滨路江景。中档约¥2200-4100/人。',
    budgetNum: 3200,
    tripDays: [
      { title: '赛博朋克地标', notes: '解放碑→好吃街→洪崖洞，渝中区步行即可', activities: [
        { title: '解放碑', type: 'scenic', location: '渝中区解放碑', start: '10:00', end: '10:30', cost: 0, note: '地铁1/2号线较场口站，抗战胜利纪念碑，拍照5分钟' },
        { title: '八一好吃街', type: 'food', location: '八一好吃街', start: '10:30', end: '11:30', cost: 30, note: '酸辣粉¥10-15、烤猪蹄¥18、生煎¥12，边走边吃1小时' },
        { title: '罗汉寺', type: 'scenic', location: '罗汉寺', start: '11:30', end: '12:00', cost: 10, note: '¥10，被高楼包围的千年古寺，约20分钟' },
        { title: '午餐·第一顿重庆火锅', type: 'food', location: '佩姐 / 周师兄', start: '13:00', end: '14:30', cost: 100, note: '必点鸳鸯锅！毛肚鸭肠，蘸料蒜泥香油别加芝麻酱' },
        { title: '戴家巷 & 山城巷', type: 'scenic', location: '戴家巷', start: '15:00', end: '16:30', cost: 0, note: '崖边步道吊脚楼贴在岩壁，低头看长江，1小时' },
        { title: '千厮门大桥看洪崖洞', type: 'scenic', location: '千厮门大桥', start: '18:30', end: '21:00', cost: 0, note: '现实版千与千寻，最佳视角在桥上19:00-22:00' }
      ]},
      { title: '8D交通与打破物理', notes: '穿楼轻轨、跨江索道、电梯交通，傍晚南山全景', activities: [
        { title: '李子坝轻轨穿楼', type: 'scenic', location: '李子坝站', start: '09:00', end: '09:30', cost: 0, note: '观景台免费，看列车穿居民楼8楼，20分钟' },
        { title: '皇冠大扶梯', type: 'transport', location: '皇冠大扶梯', start: '09:45', end: '10:15', cost: 2, note: '¥2，连接两路口与菜园坝的陡坡电梯，是公共交通' },
        { title: '长江索道', type: 'transport', location: '长江索道', start: '10:30', end: '11:30', cost: 30, note: '往返约¥30，4分钟跨江，旺季提前订时段票' },
        { title: '来福士 & 朝天门', type: 'scenic', location: '朝天门', start: '11:45', end: '13:00', cost: 0, note: '两江交汇处，250米水平天桥连四塔，纯赛博朋克' },
        { title: '午餐·万州烤鱼', type: 'food', location: '万州烤鱼', start: '13:00', end: '14:00', cost: 70, note: '¥50-80，脆皮整鱼埋香料里，加宽粉土豆吸汤汁' },
        { title: '南山一棵树夜景', type: 'scenic', location: '南山一棵树', start: '18:00', end: '20:30', cost: 30, note: '¥30，终极全景：渝中半岛亮如金色战舰劈开两江' }
      ]},
      { title: '古镇与全城视野', notes: '磁器口古镇 + 涂鸦街 + 文创园，返程前吃顿江湖菜', activities: [
        { title: '磁器口古镇', type: 'scenic', location: '磁器口', start: '09:30', end: '11:30', cost: 0, note: '明清古镇，手工酸辣粉与陈麻花，2小时' },
        { title: '四川美院涂鸦街', type: 'scenic', location: '黄桷坪涂鸦街', start: '13:00', end: '14:00', cost: 0, note: '整街楼体涂鸦，免费，1小时' },
        { title: '鹅岭二厂文创园', type: 'scenic', location: '鹅岭二厂', start: '14:30', end: '16:00', cost: 0, note: '老印刷厂改造的文创咖啡区，可看江景' },
        { title: '晚餐·歌乐山辣子鸡', type: 'food', location: '歌乐山', start: '17:30', end: '19:00', cost: 80, note: '¥58-88，一整盘干辣椒里翻找鸡块' }
      ]}
    ]
  },
  {
    slug: 'hangzhou', name: '杭州', icon: '🍃', country: '中国',
    season: '3-5月、9-11月', days: '3天',
    cover: 'https://picsum.photos/seed/hangzhou-guide/800/450',
    intro: '马可·波罗称杭州为「世界上最美丽华贵之城」。西湖是一切的中心，杭州也是中国的茶都（龙井）和阿里巴巴总部——地球上最彻底无现金的城市之一。',
    highlights: [
      { name: '西湖', ticket: '免费', desc: '世界遗产，城市灵魂；走或骑苏堤，湖岸免费全天开放' },
      { name: '龙井茶村', ticket: '免费', desc: '离湖20分钟的梯田茶山，坐农家院喝头采龙井' },
      { name: '灵隐寺', ticket: '飞来峰¥45+灵隐¥30', desc: '1700年古刹与飞来峰石窟，需要两张票，需预约' },
      { name: '西溪湿地', ticket: '¥80', desc: '中国首个国家湿地公园，摇橹船穿行芦苇水道' },
      { name: '断桥 & 雷峰塔', ticket: '雷峰塔¥40', desc: '湖上最有故事的两处，黄昏登塔看经典湖景' },
      { name: '河坊街', ticket: '免费', desc: '老城步行街，丝绸茶叶剪刀扇子，适合买伴手礼' }
    ],
    foods: [
      { name: '东坡肉', price: '¥50-90' },
      { name: '西湖醋鱼', price: '¥80-160' },
      { name: '龙井虾仁', price: '¥80-150' },
      { name: '片儿川', price: '¥15-25' },
      { name: '龙井茶', price: '¥100-800/斤' }
    ],
    stays: [
      { area: '湖滨 / 吴山', desc: '近西湖步行可达，商务酒店¥400-800' },
      { area: '南山路', desc: '湖边青旅与经济选择，¥150-280' },
      { area: '龙井村', desc: '茶山民宿，安静有风味，¥600-1200' }
    ],
    transport: ['西湖本身免费且24小时开放，只有园林寺庙塔要票', '租共享单车环湖约15公里，基本平路', '上午10点后苏堤断桥人挤人，尽量早去', '高铁上海1小时、苏州1.5小时，适合连游'],
    budget: { range: '约 ¥900/天（中档），3天约¥2700', note: '西湖免费拉低开销：住宿2晚1200-2400，餐饮600-1050，门票150-250，交通150-240' },
    tips: ['别在湖边被拉着买龙井，去茶村农家或正规茶店', '法定假期西湖极度拥挤，避开5.1和10.1', '部分湖边餐厅是游客价，坐下前先看菜单', '私人游船报虚高价，官方船票是固定价', '杭州几乎全无现金，提前设好支付宝'],
    title: '杭州3日西湖龙井雅致之旅',
    description: '上有天堂下有苏杭，湖光、茶山与东方雅致。最佳3-5月/9-11月。贴士：西湖免费但园林寺庙要票；环湖骑共享单车约15公里；别在湖边买拉客龙井；法定假避开。住湖滨/吴山或龙井村民宿。中档约¥2700/人。',
    budgetNum: 2700,
    tripDays: [
      { title: '西湖环湖', notes: '断桥→苏堤→雷峰塔，西湖经典一圈，基本免费', activities: [
        { title: '断桥残雪', type: 'scenic', location: '断桥', start: '08:30', end: '09:30', cost: 0, note: '白堤起点，早去人少，免费' },
        { title: '苏堤春晓', type: 'scenic', location: '苏堤', start: '09:30', end: '11:30', cost: 0, note: '骑行或步行，六桥烟柳，免费' },
        { title: '花港观鱼', type: 'scenic', location: '花港观鱼', start: '11:30', end: '12:00', cost: 0, note: '免费，红鱼池，30分钟' },
        { title: '午餐·楼外楼', type: 'food', location: '楼外楼', start: '12:00', end: '13:30', cost: 150, note: '东坡肉¥50-90、西湖醋鱼¥80-160，人均150' },
        { title: '雷峰塔', type: 'scenic', location: '雷峰塔', start: '14:00', end: '15:30', cost: 40, note: '¥40，黄昏登塔看经典湖景' },
        { title: '河坊街晚餐', type: 'food', location: '河坊街', start: '18:00', end: '20:00', cost: 60, note: '老城步行街，片儿川、定胜糕，可买伴手礼' }
      ]},
      { title: '灵隐与茶山', notes: '飞来峰石窟+千年古刹，下午龙井村喝茶', activities: [
        { title: '灵隐寺 + 飞来峰', type: 'scenic', location: '灵隐寺', start: '08:30', end: '11:30', cost: 75, note: '两张票：飞来峰¥45+灵隐¥30，1700年古刹，需预约' },
        { title: '午餐·素面 / 农家', type: 'food', location: '灵隐附近', start: '11:30', end: '12:30', cost: 40, note: '寺内素面或附近农家菜，人均40' },
        { title: '龙井茶村', type: 'scenic', location: '龙井村', start: '13:30', end: '16:00', cost: 0, note: '梯田茶山，坐农家院喝当年头采龙井，免费逛' },
        { title: '中国茶叶博物馆', type: 'scenic', location: '茶叶博物馆', start: '16:00', end: '17:00', cost: 0, note: '免费，了解龙井与中国茶，1小时' },
        { title: '晚餐·龙井虾仁', type: 'food', location: '杭帮菜馆', start: '18:00', end: '19:30', cost: 120, note: '龙井虾仁¥80-150，清雅地道' }
      ]},
      { title: '西溪湿地与离杭', notes: '摇橹船芦苇水道，另一种节奏；下午返程', activities: [
        { title: '西溪湿地', type: 'scenic', location: '西溪湿地', start: '09:00', end: '12:00', cost: 80, note: '¥80，摇橹船穿行芦苇水道，中国首个国家湿地公园' },
        { title: '午餐·杭帮菜', type: 'food', location: '西溪附近', start: '12:00', end: '13:00', cost: 70, note: '景区外餐厅，人均70' },
        { title: '南宋御街', type: 'shopping', location: '南宋御街', start: '14:00', end: '16:00', cost: 30, note: '老街逛吃，城隍阁¥30可选' },
        { title: '返程', type: 'transport', location: '杭州东站', start: '17:00', end: '18:00', cost: 0, note: '高铁上海1小时，留足时间' }
      ]}
    ]
  },
  {
    slug: 'guangzhou', name: '广州', icon: '🥟', country: '中国',
    season: '10-12月', days: '3天',
    cover: 'https://picsum.photos/seed/guangzhou-guide/800/450',
    intro: '如果说北京讲历史、上海讲天际线，广州讲的就是吃。粤菜发源地，「食在广州」——早茶是三小时的社交仪式，最好的景点是早餐桌、老茶楼和黄昏的烧鹅铺。',
    highlights: [
      { name: '早茶饮茶', ticket: '¥40-80', desc: '三小时仪式而非早餐，陶陶居(1880)或广州酒家，10:30前到' },
      { name: '沙面岛', ticket: '免费', desc: '19世纪欧洲租界岛，150+栋殖民建筑藏在榕树下' },
      { name: '陈家祠', ticket: '¥10', desc: '岭南建筑教科书，27米陶塑屋脊，票价低但需预约' },
      { name: '广州塔 & 珠江', ticket: '花城广场免费', desc: '小蛮腰，花城广场视角最佳，夜游船看它亮灯' },
      { name: '永庆坊', ticket: '免费', desc: '西关改造文创区，李小龙祖居、镬耳墙、月亮桥' },
      { name: '东山口', ticket: '免费', desc: '20-30年代红砖洋楼与三角梅，小众安静街区' }
    ],
    foods: [
      { name: '早茶', price: '¥40-80' },
      { name: '烧鹅', price: '¥120-200' },
      { name: '煲仔饭', price: '¥25-45' },
      { name: '云吞面', price: '¥15-25' },
      { name: '双皮奶', price: '¥12-20' },
      { name: '陈添记鱼皮', price: '¥25' }
    ],
    stays: [
      { area: '天河 / 体育西路', desc: '现代商圈，地铁交汇，¥400-1200' },
      { area: '荔湾 / 永庆坊', desc: '老广州西关风情，¥250-800' },
      { area: '北京路 / 公园前', desc: '市中心性价比高，¥200-700' }
    ],
    transport: ['地铁为王，发达干净，支付宝乘车码通用', '早茶10:30前到，好点心下午1点就卖完', '高铁到香港1小时、深圳30分钟', '夏季极闷热，穿轻便带把折扇'],
    budget: { range: '¥2250-4150 / 人（3天中档）', note: '住宿2晚1200-2400，餐饮700-1200，交通门票350-550' },
    tips: ['早茶只在上午，多数茶楼下午2点收市', '粤菜清淡不辣，想吃辣这座城不合适', '陈家祠和省博微信提前1-3天预约', '夏季6-9月湿热，多补水带扇子', '别喝自来水，瓶装水¥2到处都有'],
    title: '广州3日美食早茶岭南之旅',
    description: '世界点心之都，岭南门户。最佳10-12月。贴士：早茶10:30前到；粤菜清淡不辣；陈家祠需预约；地铁+支付宝乘车码；夏季闷热带折扇。住天河或荔湾。中档约¥2250-4150/人。',
    budgetNum: 3200,
    tripDays: [
      { title: '老广州：殖民与岭南', notes: '沙面·陈家祠·永庆坊·上下九', activities: [
        { title: '沙面岛', type: 'scenic', location: '沙面岛', start: '09:00', end: '10:00', cost: 0, note: '地铁6号线黄沙站，19世纪欧洲租界岛，晨光最美，免费1小时' },
        { title: '陈家祠', type: 'scenic', location: '陈家祠', start: '10:30', end: '12:00', cost: 10, note: '¥10需预约，岭南建筑教科书，27米陶塑屋脊，1.5小时' },
        { title: '午餐·八珍煎饺+双皮奶', type: 'food', location: '上下九', start: '12:30', end: '13:30', cost: 35, note: '脆底煎饺¥18-25+双皮奶¥12-20' },
        { title: '永庆坊', type: 'scenic', location: '永庆坊', start: '14:00', end: '15:30', cost: 0, note: '西关文创区，月亮桥、李小龙祖居、镬耳墙，1.5小时' },
        { title: '上下九步行街', type: 'shopping', location: '上下九', start: '16:00', end: '18:00', cost: 40, note: '骑楼街，南信双皮奶¥15、陈添记鱼皮¥25' },
        { title: '晚餐·烧鹅+叉烧', type: 'food', location: '泮溪酒家附近', start: '19:00', end: '20:30', cost: 80, note: '玻璃脆皮烧鹅+蜜汁叉烧，¥60-100' }
      ]},
      { title: '现代广州', notes: '省博+广州塔，傍晚花城广场与珠江夜游', activities: [
        { title: '广东省博物馆', type: 'scenic', location: '广东省博物馆', start: '09:30', end: '12:00', cost: 0, note: '免费需预约，珠江新城，2.5小时' },
        { title: '午餐·茶楼', type: 'food', location: '珠江新城', start: '12:00', end: '13:30', cost: 70, note: '虾饺烧卖肠粉配一壶茶，人均70' },
        { title: '广州塔', type: 'scenic', location: '广州塔', start: '14:30', end: '16:00', cost: 150, note: '¥150登小蛮腰俯瞰，通透天气再去' },
        { title: '花城广场', type: 'scenic', location: '花城广场', start: '16:30', end: '18:00', cost: 0, note: '免费，拍广州塔最佳视角与CBD天际线' },
        { title: '珠江夜游', type: 'scenic', location: '珠江', start: '19:30', end: '21:00', cost: 80, note: '夜游船看两岸亮灯，提前一天订比现场便宜30%' }
      ]},
      { title: '早茶仪式与离穗', notes: '老字号早茶，买伴手礼后返程', activities: [
        { title: '早茶·陶陶居/广州酒家', type: 'food', location: '陶陶居', start: '08:30', end: '11:00', cost: 80, note: '10:30前到，虾饺烧卖叉烧包凤爪，两小时人均80' },
        { title: '北京路步行街', type: 'shopping', location: '北京路', start: '11:30', end: '13:00', cost: 50, note: '千年古道遗址，买伴手礼' },
        { title: '午餐·煲仔饭', type: 'food', location: '煲仔饭', start: '13:00', end: '14:00', cost: 35, note: '¥25-45，腊味煲仔饭，锅底金黄饭焦是奖赏' },
        { title: '返程', type: 'transport', location: '广州南站', start: '15:00', end: '16:00', cost: 0, note: '高铁香港1小时/深圳30分钟' }
      ]}
    ]
  }
];
