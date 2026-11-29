// 数据分片 D：三亚、丽江、深圳
module.exports = [
  {
    slug: 'sanya', name: '三亚', icon: '🏖️', country: '中国',
    season: '10-4月（干季）', days: '4天',
    cover: 'https://picsum.photos/seed/sanya-guide/800/450',
    intro: '中国冬天唯一可靠的热带海滩度假地，冬季气温稳定在18-28°C，全国人像候鸟一样南飞。不是文化目的地，是海、阳光、泳池和慢节奏——选哪片海滩取决于预算和想不想人挤人。',
    highlights: [
      { name: '亚龙湾', ticket: '免费', desc: '7公里银白沙滩，水质全市最好，高端五星酒店集中，度假核心' },
      { name: '大东海', ticket: '免费', desc: '离市区最近的海滩，热闹，适合浮潜和日光浴' },
      { name: '蜈支洲岛', ticket: '¥180含船', desc: '玻璃海与白沙滩，水上项目另计，被称中国马尔代夫，提前线上订' },
      { name: '南山寺', ticket: '¥120', desc: '108米海上观音像与佛教文化园，上午去光线好' },
      { name: '三亚湾椰梦长廊', ticket: '免费', desc: '20公里椰林海岸，看中国南海日落的免费最佳地' },
      { name: '呀诺达雨林', ticket: '可选', desc: '热带雨林步道观鸟，距市区约1小时，不想逛海时的备选' }
    ],
    foods: [
      { name: '椰子鸡', price: '¥80-150' },
      { name: '海南粉', price: '¥15-25' },
      { name: '清补凉', price: '¥10-20' },
      { name: '和乐蟹 / 按斤海鲜', price: '¥100-300' },
      { name: '抱罗粉', price: '¥12-20' }
    ],
    stays: [
      { area: '亚龙湾', desc: '高端五星一线海景，¥1000-3000' },
      { area: '大东海 / 三亚湾', desc: '性价比高、近市区，¥300-800' },
      { area: '海棠湾', desc: '新度假村与免税城，¥800-2000' }
    ],
    transport: ['景点分散，打车/网约车为主，好叫车', '水上项目提前线上比价，现场价格翻倍', '海鲜去第一市场买了加工，别在沙滩餐厅点按斤海鲜', '10-4月干季最舒服，5-9月台风季航班可能受影响'],
    budget: { range: '约 ¥900/天（中档），4天约¥3600', note: '冬季住宿占大头；海滩免费；花在蜈支洲岛¥180和海鲜，1-2月住宿翻倍' },
    tips: ['1-2月全国最暖，住宿价格最高，务必提前订', '海鲜市场加工问清楚加工费再下锅，避免账单争议', '水上摩托、拖伞等项目先谈好全程价，别被中途加价', '热带紫外线极强，SPF50+防晒霜与墨镜必备', '三亚湾日落免费且最美，椰梦长廊别错过'],
    title: '三亚4日热带海岛度假之旅',
    description: '中国冬天唯一可靠的热带海滩度假地。最佳10-4月干季。贴士：1-2月最暖住宿最贵提前订；海鲜去第一市场买后加工；水上项目先谈好全程价；强防晒。住亚龙湾或大东海。中档约¥3600/人。',
    budgetNum: 3600,
    tripDays: [
      { title: '抵达与亚龙湾', notes: '落地后直奔海滩，进入度假节奏', activities: [
        { title: '入住酒店', type: 'hotel', location: '亚龙湾', start: '12:00', end: '14:00', cost: 500, note: '放行李换泳衣，亚龙湾高端五星集中' },
        { title: '亚龙湾海滩', type: 'scenic', location: '亚龙湾', start: '14:00', end: '17:30', cost: 0, note: '7公里银白沙滩，水质全市最好，免费，度假核心' },
        { title: '晚餐·椰子鸡', type: 'food', location: '椰子鸡', start: '18:30', end: '20:00', cost: 120, note: '椰青水做汤底煮文昌鸡，清甜不腻，¥80-150' }
      ]},
      { title: '蜈支洲岛一日', notes: '中国马尔代夫，水上项目集中', activities: [
        { title: '蜈支洲岛', type: 'scenic', location: '蜈支洲岛', start: '08:30', end: '16:00', cost: 180, note: '¥180含船，玻璃海白沙滩，水上项目另计；提前线上订更便宜' },
        { title: '午餐·岛上简餐', type: 'food', location: '蜈支洲岛', start: '12:00', end: '13:00', cost: 80, note: '岛上物价偏高，人均80，可自带零食' },
        { title: '椰梦长廊日落', type: 'scenic', location: '三亚湾', start: '17:30', end: '18:30', cost: 0, note: '免费，三亚湾20公里椰林海岸，看中国南海日落' },
        { title: '晚餐·海鲜加工', type: 'food', location: '第一市场', start: '19:00', end: '20:30', cost: 200, note: '第一市场买海鲜找店加工，和乐蟹、虾、石斑，人均200' }
      ]},
      { title: '南山寺与文化', notes: '海上观音，上午游览，下午海滩', activities: [
        { title: '南山文化旅游区', type: 'scenic', location: '南山寺', start: '09:00', end: '12:30', cost: 120, note: '¥120，108米海上观音像与佛教文化园' },
        { title: '午餐·素斋', type: 'food', location: '南山寺', start: '12:30', end: '13:30', cost: 50, note: '寺内素斋，人均50' },
        { title: '大东海海滩', type: 'scenic', location: '大东海', start: '14:30', end: '17:00', cost: 0, note: '免费，近市区，热闹，适合浮潜和日光浴' },
        { title: '晚餐·海南粉+清补凉', type: 'food', location: '市区', start: '18:30', end: '19:30', cost: 30, note: '海南粉¥15-25、清补凉¥10-20，本地小吃收尾' }
      ]},
      { title: '雨林 / 购物与离岛', notes: '呀诺达或免税店，下午返程', activities: [
        { title: '呀诺达雨林或免税店（二选一）', type: 'scenic', location: '呀诺达 / 海棠湾', start: '09:00', end: '12:00', cost: 168, note: '热带雨林步道观鸟¥168；或去海棠湾免税城购物，离岛免税额度10万元' },
        { title: '午餐·抱罗粉', type: 'food', location: '市区', start: '12:30', end: '13:30', cost: 20, note: '抱罗粉¥12-20，海南另一碗经典粉' },
        { title: '返程', type: 'transport', location: '凤凰机场 / 三亚站', start: '14:00', end: '15:00', cost: 0, note: '凤凰机场国内线多；高铁海口约1.5小时' }
      ]}
    ]
  },
  {
    slug: 'lijiang', name: '丽江', icon: '🏘️', country: '中国',
    season: '3-5月与9-11月', days: '3天',
    cover: 'https://picsum.photos/seed/lijiang-guide/800/450',
    intro: '海拔2400米的纳西古城，背靠玉龙雪山，脚下是青藏高原和云贵高原的分界线。古城本身免费可逛，多数第一次来的人会安排至少一天上雪山，从缆车站看冰川。丽江是云南最适合停留、慢下来的地方。',
    highlights: [
      { name: '丽江古城', ticket: '免费（维护费¥50）', desc: '800年纳西古城，四方街、木府、大水车，维护费多数客栈代收' },
      { name: '玉龙雪山', ticket: '进山¥100+大索道¥140', desc: '大索道登4680米冰川公园，票紧张需提前1-2天抢' },
      { name: '蓝月谷', ticket: '含进山票', desc: '冰川融水呈蓝绿色，被称小九寨沟，雪山脚下' },
      { name: '束河古镇', ticket: '¥30', desc: '茶马古道驿站，比丽江古城安静商业化轻' },
      { name: '白沙古镇', ticket: '免费', desc: '最原生态的纳西古镇，正对雪山无遮挡' },
      { name: '虎跳峡', ticket: '¥65', desc: '金沙江切穿雪山的世界级峡谷，单程约1.5小时车程' }
    ],
    foods: [
      { name: '腊排骨火锅', price: '¥60-120' },
      { name: '纳西烤鱼', price: '¥50-80' },
      { name: '鸡豆凉粉', price: '¥10-20' },
      { name: '酥油茶', price: '¥15-30' },
      { name: '牦牛肉干', price: '¥30-80' }
    ],
    stays: [
      { area: '丽江古城', desc: '客栈民宿集中，¥200-800' },
      { area: '束河古镇', desc: '更安静，¥150-500' },
      { area: '白沙 / 雪山脚', desc: '度假酒店看雪山，¥500-1500' }
    ],
    transport: ['雪山大索道票紧张，提前1-2天在官方小程序抢，旺季几乎秒杀', '海拔古城2400米起、雪山4680米，别剧烈跑跳，备红景天和氧气瓶', '古城石板路拖行李难走，让客栈接或住古城边缘', '去虎跳峡单程1.5小时，可拼车或包车一日游'],
    budget: { range: '约 ¥750/天（中档），3天约¥2250', note: '古城免费；玉龙雪山进山¥100+索道¥140+环保车是大头；住宿选古城客栈' },
    tips: ['雪山大索道票提前1-2天抢，旺季一放票就空', '高反：古城2400米、雪山4680米，慢走别跑，山上买氧气瓶', '古城晚上酒吧一条街很吵，住偏一点的巷子睡得好', '维护费¥50多数客栈代收，出示凭证免重复收取', '5-10月雨季雪山云雾多，看天气灵活安排'],
    title: '丽江3日雪山古城慢游之旅',
    description: '纳西古城背靠玉龙雪山，海拔2400米的慢生活。最佳3-5月/9-11月。贴士：雪山大索道票提前1-2天抢；高反慢走备氧气瓶；古城晚上酒吧吵住偏巷；维护费¥50。住丽江古城或束河。中档约¥2250/人。',
    budgetNum: 2250,
    tripDays: [
      { title: '丽江古城漫步', notes: '古城免费逛，适应海拔', activities: [
        { title: '丽江古城', type: 'scenic', location: '丽江古城', start: '09:30', end: '12:00', cost: 0, note: '800年纳西古城，四方街、木府、大水车，免费；维护费¥50多数客栈代收' },
        { title: '午餐·腊排骨火锅', type: 'food', location: '古城', start: '12:30', end: '13:30', cost: 90, note: '纳西腊排骨¥60-120，本地招牌' },
        { title: '黑龙潭公园', type: 'scenic', location: '黑龙潭', start: '14:00', end: '15:30', cost: 0, note: '免费，拍玉龙雪山倒影的经典机位' },
        { title: '狮子山万古楼', type: 'scenic', location: '万古楼', start: '16:00', end: '17:30', cost: 50, note: '登万古楼俯瞰古城全景，傍晚金顶' },
        { title: '晚餐·纳西烤鱼', type: 'food', location: '古城', start: '18:30', end: '20:00', cost: 70, note: '纳西烤鱼¥50-80，配酥油茶¥15-30' }
      ]},
      { title: '玉龙雪山与蓝月谷', notes: '大索道登顶，下午蓝月谷', activities: [
        { title: '玉龙雪山大索道', type: 'scenic', location: '玉龙雪山', start: '08:00', end: '12:00', cost: 240, note: '进山¥100+大索道¥140+环保车，登4680米冰川公园，提前1-2天抢票' },
        { title: '午餐·雪山简餐', type: 'food', location: '雪山', start: '12:30', end: '13:30', cost: 60, note: '景区简餐人均60，带巧克力补充能量' },
        { title: '蓝月谷', type: 'scenic', location: '蓝月谷', start: '14:00', end: '16:30', cost: 0, note: '含在进山票，冰川融水呈蓝绿色，被称小九寨沟' },
        { title: '晚餐·鸡豆凉粉', type: 'food', location: '古城', start: '18:30', end: '19:30', cost: 30, note: '鸡豆凉粉¥10-20，纳西特色小吃' }
      ]},
      { title: '束河白沙与离丽江', notes: '古镇慢逛，下午返程或去虎跳峡', activities: [
        { title: '束河古镇', type: 'scenic', location: '束河', start: '09:00', end: '11:30', cost: 30, note: '¥30，比丽江古城安静，茶马古道驿站' },
        { title: '白沙古镇', type: 'scenic', location: '白沙', start: '12:00', end: '13:30', cost: 0, note: '免费，最原生态纳西古镇，正对雪山无遮挡' },
        { title: '午餐·牦牛肉', type: 'food', location: '白沙', start: '13:30', end: '14:30', cost: 80, note: '牦牛肉火锅/干巴，人均80' },
        { title: '返程 / 虎跳峡', type: 'transport', location: '丽江站', start: '15:30', end: '16:30', cost: 0, note: '高铁昆明约3小时；虎跳峡¥65一日游需包车' }
      ]}
    ]
  },
  {
    slug: 'shenzhen', name: '深圳', icon: '🏙️', country: '中国',
    season: '10月至次年4月（干爽温和）', days: '3天',
    cover: 'https://picsum.photos/seed/shenzhen-guide/800/450',
    intro: '中国的科技实验室——40年前的渔村，如今的制造与互联网之都。天际线、巨型电子市场、设计博物馆和面向香港的海湾。不是「古老中国」目的地，是看中国往哪走；从这里过关一小时就到香港。',
    highlights: [
      { name: '平安金融中心云际观光层', ticket: '¥180', desc: '599米高、116层，是深圳天际线的顶端，通透天气去' },
      { name: '莲花山公园', ticket: '免费', desc: '15分钟登顶俯瞰福田CBD与邓小平铜像，全市最好视角' },
      { name: '深圳湾公园', ticket: '免费', desc: '13公里海岸绿道，看红树林与对岸香港天际线，傍晚看候鸟' },
      { name: 'OCT-LOFT华侨城创意园', ticket: '免费', desc: '旧厂房改造，设计店、画廊、咖啡馆，最有设计感的区域' },
      { name: '华强北电子市场', ticket: '免费逛', desc: '全球最大电子市场，会砍价、先比价，淘零件或新奇小物' },
      { name: '大梅沙海滨', ticket: '免费', desc: '免费公共海滩，夏天可游泳，沙质一般但免费' }
    ],
    foods: [
      { name: '潮汕牛肉火锅', price: '¥100-200' },
      { name: '广式早茶', price: '¥40-80' },
      { name: '肠粉', price: '¥10-20' },
      { name: '椰子鸡', price: '¥80-150' },
      { name: '海鲜', price: '¥100-250' }
    ],
    stays: [
      { area: '福田CBD', desc: '商务核心、近口岸，¥400-900' },
      { area: '南山 / 华侨城', desc: '设计文创区，¥300-700' },
      { area: '罗湖 / 东门', desc: '性价比高、近香港口岸，¥200-500' }
    ],
    transport: ['全国最电子友好的城市，几乎无现金，提前设好微信支付宝', '地铁覆盖主要景点，福田口岸/罗湖口岸过关到香港', '夏天5-9月湿热多雷雨，10月至次年4月最舒服', '想看香港就住罗湖/福田，过关约一小时到香港市区'],
    budget: { range: '约 ¥800/天（中档），3天约¥2400', note: '多数景点免费；花在平安观光层¥180和餐饮住宿，住宿夏季便宜冬季贵' },
    tips: ['去香港要提前办好港澳通行证和有效签注', '华强北买电子产品先比价、会砍价，注意辨别', '夏天雷阵雨说来就来，随身带折叠伞', '深圳湾公园傍晚看候鸟和香港天际线，免费体验', '别喝自来水，瓶装水到处都有'],
    title: '深圳3日科技海湾都市之旅',
    description: '40年渔村变科技之都，天际线、电子市场与香港一湾之隔。最佳10月至次年4月。贴士：去香港提前办港澳通行证和签注；华强北先比价会砍价；夏天雷阵雨带伞；深圳湾傍晚看候鸟。住福田或南山。中档约¥2400/人。',
    budgetNum: 2400,
    tripDays: [
      { title: '福田天际线与创意园', notes: '莲花山→平安云际→OCT-LOFT', activities: [
        { title: '莲花山公园', type: 'scenic', location: '莲花山', start: '09:00', end: '10:30', cost: 0, note: '免费，15分钟登顶俯瞰福田CBD与邓小平铜像，全市最好视角' },
        { title: '平安金融中心云际观光层', type: 'scenic', location: '平安金融中心', start: '10:30', end: '12:00', cost: 180, note: '¥180，599米高、116层，深圳天际线的顶端' },
        { title: '午餐·潮汕牛肉火锅', type: 'food', location: '福田', start: '12:30', end: '13:30', cost: 150, note: '现切黄牛肉按部位涮，蘸沙茶酱，人均150' },
        { title: 'OCT-LOFT华侨城创意园', type: 'scenic', location: 'OCT-LOFT', start: '14:00', end: '17:00', cost: 0, note: '旧厂房改造，设计店画廊咖啡馆，免费，最有设计感区域' },
        { title: '晚餐·椰子鸡', type: 'food', location: '椰子鸡', start: '18:00', end: '19:30', cost: 120, note: '三个椰青做汤底煮文昌鸡，深圳发明的流行菜，人均120' }
      ]},
      { title: '滨海公园与电子市场', notes: '深圳湾看香港，华强北淘宝', activities: [
        { title: '深圳湾公园', type: 'scenic', location: '深圳湾', start: '08:30', end: '11:00', cost: 0, note: '免费，13公里海岸绿道，看红树林与对岸香港天际线' },
        { title: '午餐·肠粉+早茶', type: 'food', location: '南山', start: '12:00', end: '13:00', cost: 30, note: '肠粉¥10-20，广式早茶¥40-80' },
        { title: '华强北电子市场', type: 'shopping', location: '华强北', start: '14:00', end: '17:00', cost: 0, note: '免费逛，全球最大电子市场，会砍价、先比价' },
        { title: '深圳湾大桥夜景', type: 'scenic', location: '深圳湾', start: '18:00', end: '19:30', cost: 0, note: '免费，傍晚看大桥亮灯连接深港' }
      ]},
      { title: '香港一日往返或东海岸', notes: '过关去香港，或留深圳逛大梅沙', activities: [
        { title: '过关到香港（可选）', type: 'shopping', location: '香港', start: '08:30', end: '17:00', cost: 0, note: '福田/罗湖口岸过关约1小时到香港市区，需港澳通行证+签注' },
        { title: '大梅沙海滨', type: 'scenic', location: '大梅沙', start: '09:00', end: '12:00', cost: 0, note: '免费公共海滩，夏天可游泳，沙质一般但免费' },
        { title: '午餐·海鲜', type: 'food', location: '盐田', start: '12:30', end: '13:30', cost: 150, note: '海鲜¥100-250，盐田海鲜街' },
        { title: '返程', type: 'transport', location: '深圳北站', start: '15:00', end: '16:00', cost: 0, note: '高铁广州30分钟/香港西九龙15分钟' }
      ]}
    ]
  }
];
