(function () {
  "use strict";

  // 2027 深度马背旅行 18 期精准数据
  const EXPEDITIONS = [
    { no: "01", season: "early-summer", route: "north", gather: "5.31", ret6: "6.5",  ret7: "6.6",  p6: "¥7,960", p7: "¥8,820" },
    { no: "02", season: "early-summer", route: "south", gather: "6.7",  ret6: "6.12", ret7: "6.13", p6: "¥7,960", p7: "¥8,820" },
    { no: "03", season: "early-summer", route: "north", gather: "6.14", ret6: "6.19", ret7: "6.20", p6: "¥7,960", p7: "¥8,820" },
    { no: "04", season: "early-summer", route: "south", gather: "6.21", ret6: "6.26", ret7: "6.27", p6: "¥7,960", p7: "¥8,820" },
    { no: "05", season: "summer",       route: "north", gather: "6.28", ret6: "7.3",  ret7: "7.4",  p6: "¥8,800", p7: "¥9,800" },
    { no: "06", season: "summer",       route: "south", gather: "7.5",  ret6: "7.10", ret7: "7.11", p6: "¥8,800", p7: "¥9,800" },
    { no: "07", season: "summer",       route: "north", gather: "7.12", ret6: "7.17", ret7: "7.18", p6: "¥8,800", p7: "¥9,800" },
    { no: "08", season: "summer",       route: "south", gather: "7.19", ret6: "7.24", ret7: "7.25", p6: "¥8,800", p7: "¥9,800" },
    { no: "09", season: "summer",       route: "north", gather: "7.26", ret6: "7.31", ret7: "8.1",  p6: "¥8,800", p7: "¥9,800" },
    { no: "10", season: "summer",       route: "south", gather: "8.2",  ret6: "8.7",  ret7: "8.8",  p6: "¥8,800", p7: "¥9,800" },
    { no: "11", season: "summer",       route: "north", gather: "8.9",  ret6: "8.14", ret7: "8.15", p6: "¥8,800", p7: "¥9,800" },
    { no: "12", season: "summer",       route: "south", gather: "8.16", ret6: "8.21", ret7: "8.22", p6: "¥8,800", p7: "¥9,800" },
    { no: "13", season: "early-autumn", route: "north", gather: "8.23", ret6: "8.28", ret7: "8.29", p6: "¥7,960", p7: "¥8,820" },
    { no: "14", season: "early-autumn", route: "south", gather: "8.30", ret6: "9.4",  ret7: "9.5",  p6: "¥7,960", p7: "¥8,820" },
    { no: "15", season: "early-autumn", route: "north", gather: "9.6",  ret6: "9.11", ret7: "9.12", p6: "¥7,960", p7: "¥8,820" },
    { no: "16", season: "golden-autumn",route: "south", gather: "9.13", ret6: "9.18", ret7: "9.19", p6: "¥8,800", p7: "¥9,800" },
    { no: "17", season: "golden-autumn",route: "north", gather: "9.20", ret6: "9.25", ret7: "9.26", p6: "¥8,800", p7: "¥9,800" },
    { no: "18", season: "golden-autumn",route: "south", gather: "10.1", ret6: "10.6", ret7: "10.7", p6: "¥8,800", p7: "¥9,800" },
  ];

  // 2027 0基础草原骑术班 22 期精准数据
  const ACADEMY = [
    { no: "01", season: "spring",        gather: "5.1",  ret5: "5.5",  ret6: "5.6",  p5: "¥8,300",  p6: "¥9,900" },
    { no: "02", season: "spring",        gather: "5.10", ret5: "5.14", ret6: "5.15", p5: "¥8,300",  p6: "¥9,900" },
    { no: "03", season: "spring",        gather: "5.17", ret5: "5.21", ret6: "5.22", p5: "¥8,300",  p6: "¥9,900" },
    { no: "04", season: "spring",        gather: "5.24", ret5: "5.28", ret6: "5.29", p5: "¥8,300",  p6: "¥9,900" },
    { no: "05", season: "early-summer",  gather: "5.31", ret5: "6.4",  ret6: "6.5",  p5: "¥9,200",  p6: "¥10,800" },
    { no: "06", season: "early-summer",  gather: "6.7",  ret5: "6.11", ret6: "6.12", p5: "¥9,200",  p6: "¥10,800" },
    { no: "07", season: "early-summer",  gather: "6.14", ret5: "6.18", ret6: "6.19", p5: "¥9,200",  p6: "¥10,800" },
    { no: "08", season: "early-summer",  gather: "6.21", ret5: "6.25", ret6: "6.26", p5: "¥9,200",  p6: "¥10,800" },
    { no: "09", season: "summer",        gather: "6.28", ret5: "7.2",  ret6: "7.3",  p5: "¥10,100", p6: "¥11,700" },
    { no: "10", season: "summer",        gather: "7.5",  ret5: "7.9",  ret6: "7.10", p5: "¥10,100", p6: "¥11,700" },
    { no: "11", season: "summer",        gather: "7.12", ret5: "7.16", ret6: "7.17", p5: "¥10,100", p6: "¥11,700" },
    { no: "12", season: "summer",        gather: "7.19", ret5: "7.23", ret6: "7.24", p5: "¥10,100", p6: "¥11,700" },
    { no: "13", season: "summer",        gather: "7.26", ret5: "7.30", ret6: "7.31", p5: "¥10,100", p6: "¥11,700" },
    { no: "14", season: "summer",        gather: "8.2",  ret5: "8.6",  ret6: "8.7",  p5: "¥10,100", p6: "¥11,700" },
    { no: "15", season: "summer",        gather: "8.9",  ret5: "8.13", ret6: "8.14", p5: "¥10,100", p6: "¥11,700" },
    { no: "16", season: "summer",        gather: "8.16", ret5: "8.20", ret6: "8.21", p5: "¥10,100", p6: "¥11,700" },
    { no: "17", season: "early-autumn",  gather: "8.23", ret5: "8.27", ret6: "8.28", p5: "¥9,200",  p6: "¥10,800" },
    { no: "18", season: "early-autumn",  gather: "8.30", ret5: "9.3",  ret6: "9.4",  p5: "¥9,200",  p6: "¥10,800" },
    { no: "19", season: "early-autumn",  gather: "9.6",  ret5: "9.10", ret6: "9.11", p5: "¥9,200",  p6: "¥10,800" },
    { no: "20", season: "golden-autumn", gather: "9.13", ret5: "9.17", ret6: "9.18", p5: "¥10,100", p6: "¥11,700" },
    { no: "21", season: "golden-autumn", gather: "9.20", ret5: "9.24", ret6: "9.25", p5: "¥10,100", p6: "¥11,700" },
    { no: "22", season: "golden-autumn", gather: "9.27", ret5: "10.1", ret6: "10.2", p5: "¥10,100", p6: "¥11,700" },
  ];

  // 6 条草原野骑线路
  const TRAILS = [
    {
      nameZh: "01 Phoenix",
      nameEn: "01 Phoenix",
      dist: "31 km",
      diff: "★",
      descZh: "入门友好线：沙丘、树林与草甸过渡平缓，首次体验草原野骑最轻松顺畅。",
      descEn: "Beginner-friendly trail blending gentle sand dunes, woods, and meadows.",
    },
    {
      nameZh: "02 地下森林",
      nameEn: "02 Underground Forest",
      dist: "28 km",
      diff: "★★★",
      descZh: "里程最短但林间起伏与复杂路段较多，难度反高于 01，对控马精度有要求。",
      descEn: "Shortest mileage yet more technical woodland terrain; demands steady control.",
    },
    {
      nameZh: "03 希格希日",
      nameEn: "03 Xigexiri",
      dist: "47 km",
      diff: "★★★★+",
      descZh: "丰富草原地貌与开阔跑道，适合体能在线、想一次看全多彩草原风光的骑手。",
      descEn: "Diverse steppe terrain and open stretches for fit intermediate riders.",
    },
    {
      nameZh: "04 世界尽头",
      nameEn: "04 World's End",
      dist: "60 km",
      diff: "★★★★★+",
      descZh: "经蛤蟆坝穿越，马场最长最硬核的冒险线，建议留足全天体力。",
      descEn: "Via Hamaba; our longest and most challenging full-day expedition route.",
    },
    {
      nameZh: "05 莫斯莫多",
      nameEn: "05 Mosimodo",
      dist: "40 km",
      diff: "★★★★",
      descZh: "主打峡谷河流与山巅开阔视野，地形变化丰富、骑行节奏感极强。",
      descEn: "Canyons, streams, and ridgeline panoramas with dynamic riding rhythm.",
    },
    {
      nameZh: "06 花咕噜台",
      nameEn: "06 Huagulutai",
      dist: "50 km",
      diff: "★★★★★",
      descZh: "穿越欧式草原与白桦林直达琪琪格湖，风景出片率极高。",
      descEn: "Through alpine meadows and birch forests to Qiqige Lake; highly scenic.",
    },
  ];

  // FAQ
  const FAQS = {
    zh: [
      {
        q: "零基础可以报 2027 深度马背旅行吗？",
        a: "不可以。深度马背旅行（6天70km / 7天100km）仅面向至少 20 小时马背时长、能独立控马、具备起坐或跑步推浪能力的骑手，报名须提交骑行视频核对。零基础朋友请选择「0 基础草原骑术班」或马场「场地马术课」。同行不骑马的亲友可选全程坐车随行（6天 ¥4,980 / 7天 ¥5,800）。"
      },
      {
        q: "马背旅行露营能洗热水澡吗？住什么帐篷？",
        a: "全程为酒店与 3 晚金字塔帐篷结合（无房车），帐篷和双床睡眠系统由后勤团队提前搭好。营地配备全程热水淋浴（因属私密洗浴空间不拍实景），大件行李由硬派越野保障车全程运送，累了随时换乘。"
      },
      {
        q: "返程机票和高铁应该订几点之后？",
        a: "三档返程时间请严格核对：马背旅行 7 天团 08:30 从马场出发，建议订 15:00 之后；马背旅行 6 天团 09:30 出发，建议订 16:00 之后；0 基础草原骑术班结业日 12:30 出发（约 16:30 抵赤峰），建议订 19:00 之后或次日返程。"
      },
      {
        q: "参加骑马需要自己带哪些装备？",
        a: "骑手需自备马靴、马术袜、马裤或牛仔裤、马术手套、身份证件及防风保暖衣物（草原早晚温差大，5月底与9月下旬夜里可降至个位数）。马场免费提供头盔、护甲、护腿、风镜、护脸、雨衣与随队医药箱。"
      },
      {
        q: "年龄、身高、体重以及未成年人参团有什么规定？",
        a: "参与者须 8–60 岁、身高 140cm 以上、体重 100kg 以下。未满 12 周岁须监护人陪同；12–17 周岁经监护人书面同意并代签合同可独立参团。"
      },
      {
        q: "不自驾怎么去内蒙古九星天际马场？",
        a: "骑术班与马背旅行均包含赤峰集合与往返接驳；自驾可直接导航「赤峰市克什克腾旗红山子乡天太永村」，距赤峰市区约 200km / 3.5–4 小时。散客单项预约如需接送，可提前预约赤峰单程包车 ¥500。"
      },
      {
        q: "2027 年早鸟价、多人价与永久会员折扣怎么算？",
        a: "仅适用于档期产品（0基础草原骑术班 22 期 / 深度马背旅行 18 期，不含单日马场灵活预约）：银会员（参加过 1 次）9 折；金会员（参加过 2 次及以上）8 折；早鸟价（每年 5.1 之前报名）9 折；多人价（2 人及以上同行）9 折。参加过驭动驰风任意马背档期活动即为永久会员；以上折扣不可叠加使用，最终解释权归内蒙古九星天际马场所有。"
      }
    ],
    en: [
      {
        q: "Can complete beginners join the multi-day Horseback Expedition?",
        a: "No. Our 2027 Horseback Expedition (6D/70km or 7D/100km) requires at least 20 hours of riding experience, independent horse control, and posting trot or canter ability. Riders must submit a short riding video before booking. Beginners should choose our 5/6-day Beginner Riding Academy or Ranch Arena Lessons. Non-riding companions can join by support vehicle (6D ¥4,980 / 7D ¥5,800)."
      },
      {
        q: "Are there hot showers during the 3-night grassland camp?",
        a: "Yes. We use a hotel + 3-night pyramid bell tent setup (no RVs). Tents with twin bedding are pre-pitched by our logistics crew before you arrive. Camp features hot showers (unphotographed for privacy), and our 4x4 support vehicle carries all heavy luggage so tired riders can hop in anytime."
      },
      {
        q: "What time should I book my return flight or high-speed train?",
        a: "7-day Expedition departs the ranch at 08:30 (book after 15:00). 6-day Expedition departs at 09:30 (book after 16:00). Beginner Riding Academy departs at 12:30, arriving in Chifeng around 16:30 (book after 19:00 or the next day)."
      },
      {
        q: "What riding gear should I bring myself?",
        a: "Please bring your own riding boots, riding socks, breeches or jeans, riding gloves, ID/passport, and windproof warm layers (evenings on the 1,100–1,200m steppe get chilly even in summer). The ranch provides helmets, protective vests, half-chaps, goggles, face covers, raincoats, and first-aid kits."
      },
      {
        q: "What are the age, height, weight, and minor participation rules?",
        a: "Riders must be aged 8–60, at least 140 cm tall, and under 100 kg. Children under 12 must be accompanied by a guardian. Teens aged 12–17 may join independently with written parental consent and a guardian-signed contract."
      },
      {
        q: "How do I get to Nine-Star Horizon Ranch from Chifeng?",
        a: "All multi-day expeditions and academy cohorts include Chifeng round-trip transfers. Self-drivers can navigate to Tiantaiyong Village, Hongshanzi Township, Hexigten Banner, Chifeng (approx. 200 km / 3.5–4 hrs from downtown Chifeng). Private one-way transfer is available at ¥500."
      },
      {
        q: "What are the 2027 early-bird, group, and permanent membership discounts?",
        a: "Valid on scheduled cohorts ONLY (Beginner Riding Academy & Horseback Expedition; excludes flexible single-day ranch rides): Silver Member (1 past cohort) 10% off (9折); Gold Member (2+ past cohorts) 20% off (8折); Early-Bird (booked before May 1 each year) 10% off; Group Rate (2+ riders booking together) 10% off. Joining any scheduled cohort grants permanent membership. Discounts cannot be combined. Final interpretation belongs to Nine-Star Horizon Ranch."
      }
    ]
  };

  // 全站中英文本词典
  const I18N = {
    zh: {
      pageTitle: "驭动驰风马背旅行 Freedom Paradise | 2027 乌兰布统骑马与草原马背旅行 · 内蒙古九星天际马场",
      "nav.programs": "三大产品",
      "nav.schedule": "2027 档期与价格",
      "nav.camp": "营地与保障",
      "nav.gallery": "实拍画廊",
      "nav.rules": "出行须知",
      "nav.faq": "常见问答",
      "nav.contact": "联系咨询",
      "hero.eyebrow": "FREEDOM PARADISE · 自有实体基地：内蒙古九星天际马场（2021年创立）",
      "hero.title": "别人只能将你带来草原<br />而我们将草原永远带入你的生命",
      "hero.subtitle": "内蒙古赤峰克什克腾旗 · 乌兰布统草原｜2027 全年 18 期深度马背穿越 · 22 期 0 基础草原骑术班 · 6 条单日野骑线",
      "hero.btnPrimary": "查看 2027 档期与价格",
      "hero.btnSecondary": "微信 / 邮箱咨询",
      "stats.founded": "实体马场创立年份",
      "stats.unit1": "期",
      "stats.expedition": "2027 马背旅行（≥20h）",
      "stats.unit2": "期",
      "stats.academy": "2027 0基础骑术班",
      "stats.unit3": "万",
      "stats.insuranceVal": "¥100<small>万</small>",
      "stats.insurance": "全线标配马术专项险",
      "about.tag": "OFFICIAL BRAND & BASE",
      "about.title": "一个正规实体基地，分流三种专业玩法",
      "about.desc": "驭动驰风马背旅行（Freedom Paradise）绝非临时拼团中介。我们在赤峰市克什克腾旗红山子乡天太永村建有自有实体基地「内蒙古九星天际马场」（导航直达，距赤峰市区约 200km / 3.5–4h）。为了对每一匹马与每一位骑手的安全负责，2027 年我们严格区分「有基础多日穿越」「零基础系统骑术班」与「马场灵活预约」。",
      "prog.tag": "2027 PROGRAMS",
      "prog.title": "按你的骑行基础，选对最适合的草原骑马方式",
      "prog.sub": "零基础不硬冲穿越，有经验不绕圈受限。点击对应档期按钮直达全年排期表。",
      "p1.badge": "需 ≥20h 基础 · 18 期",
      "p1.title": "深度马背旅行",
      "p1.meta": "5.31 – 10.7 · 北线琪琪格湖 / 南线桦木沟交替",
      "p1.price": "¥7,960 – ¥9,800 <span>/ 人</span>",
      "p1.list": [
        "<strong>行程规格：</strong>6天5晚（70km） / 7天6晚（100km）",
        "<strong>骑手门槛：</strong>≥20h 马背时长、能独立控马及起坐/推浪，报名须交骑行视频核对",
        "<strong>随行友好：</strong>不骑马亲友可选全程坐车随行（6天 ¥4,980 / 7天 ¥5,800）",
        "<strong>住宿后勤：</strong>酒店 + 3 晚金字塔帐篷、营地热水淋浴、越野保障车、无人机跟拍、100万马术险"
      ],
      "p1.btn": "查看 18 期档期表",
      "p2.badge": "零基础首选 · 22 期",
      "p2.title": "0 基础草原骑术班",
      "p2.meta": "5.1 – 10.2 · 全程住酒店不露营",
      "p2.price": "¥8,300 – ¥11,700 <span>/ 人</span>",
      "p2.list": [
        "<strong>行程规格：</strong>5天4晚（24h课+35km） / 6天5晚（32h课+55km）",
        "<strong>教学模式：</strong>上午白围栏场地拆解 + 下午野外实战（河谷牧场/地下森林/白桦秘境）",
        "<strong>专属复盘：</strong>白天全程跟拍，每晚 20:30 教练 1v1 视频逐帧复盘 + 结业证书",
        "<strong>酒店住宿：</strong>赤峰亚朵酒店 + 萨林河星闱度假中心（距训练场约 200 米）"
      ],
      "p2.btn": "查看 22 期档期表",
      "p3.badge": "提前 1 天预约",
      "p3.title": "九星天际马场灵活预约",
      "p3.meta": "自驾 1–2 天 · 单程赤峰包车 ¥500",
      "p3.price": "¥100 – ¥800 <span>/ 项</span>",
      "p3.list": [
        "<strong>场地马术课：</strong>零基础首选，3h ¥500 / 全天 ¥700",
        "<strong>6 条草原野骑：</strong>28–60km（有基础），3h ¥400 / 全天 ¥600（保障车 ¥500/天、¥300/半天）",
        "<strong>特色体验：</strong>冬日雪骑全天 ¥800；草原射箭含教学 30m ¥100 / 1h ¥180",
        "<strong>统一标配：</strong>马匹鞍具、头盔护甲护腿、马术险、无限饮用水与视频拍摄"
      ],
      "p3.btn": "查看 6 条野骑线路",
      "sch.tag": "2027 SCHEDULE & PRICING",
      "sch.title": "2027 全年透明档期与价格表",
      "sch.sub": "所有期次均为集合日 → 返程日（开骑日为集合次日）。币种为人民币（CNY）。",
      "tab.expedition": "深度马背旅行（18 期）",
      "tab.academy": "0 基础草原骑术班（22 期）",
      "tab.ranch": "马场单项与 6 条野骑",
      "flt.all": "全部 18 期",
      "flt.all22": "全部 22 期",
      "flt.spring": "春季 (5月)",
      "flt.earlySummer": "初夏 (5.31–6.27)",
      "flt.summer": "夏季 (6.28–8.22)",
      "flt.earlyAutumn": "初秋 (8.23–9.12)",
      "flt.goldenAutumn": "金秋 (9.13–10.7)",
      "flt.north": "北线 · 琪琪格湖",
      "flt.south": "南线 · 桦木沟",
      "th.no": "期次",
      "th.season": "季节档期",
      "th.route": "路线方向",
      "th.gather": "集合日",
      "th.ret6": "6天70km 返程",
      "th.ret7": "7天100km 返程",
      "th.ret5": "5天班 返程",
      "th.ret6a": "6天班 返程",
      "th.priceExp": "价格（6天 / 7天）",
      "th.priceAca": "价格（5天 / 6天）",
      "th.trailCode": "编号与线路",
      "th.dist": "里程",
      "th.diff": "难度评级",
      "th.highlight": "地貌亮点与骑行体感",
      "note.exp": "注：同行不骑马亲友全程坐车随行统一价：6天 ¥4,980 / 人，7天 ¥5,800 / 人。报名马背骑手须提交近期骑行视频核对。",
      "note.aca": "注：全程住酒店不露营（赤峰亚朵酒店 + 萨林河星闱度假中心）。结业日 12:30 从马场出发、约 16:30 抵赤峰，请预订 19:00 之后航班/高铁或次日返程。",
      "note.ranch": "注：以上项目均需提前 1 天预约，统一含马匹鞍具、头盔护甲护腿、马术险、无限饮用水及视频拍摄。赤峰市区 ↔ 马场单程包车 ¥500。",
      "rp1.title": "场地马术课（零基础首选）",
      "rp1.val": "3h ¥500 · 全天 ¥700",
      "rp2.title": "草原野骑（有基础骑手）",
      "rp2.val": "3h ¥400 · 全天 ¥600",
      "rp2.sub": "随行保障车：¥500/天 · ¥300/半天",
      "rp3.title": "冬日雪骑（有基础）",
      "rp3.val": "全天 ¥800",
      "rp4.title": "草原射箭练习课（含教学）",
      "rp4.val": "30m ¥100 · 1h ¥180",
      "trails.title": "6 条草原野骑实测线路（28–60km）",
      "ben.title": "2027 官方早鸟、同行与永久会员权益",
      "ben.silver.title": "银会员（参加过 1 次）",
      "ben.silver.val": "9 折",
      "ben.gold.title": "金会员（参加过 2 次及以上）",
      "ben.gold.val": "8 折",
      "ben.early.title": "早鸟价（每年 5.1 之前报名）",
      "ben.early.val": "9 折",
      "ben.group.title": "多人价（2 人及以上同行）",
      "ben.group.val": "9 折",
      "ben.note": "注：以上优惠仅适用于档期产品（0基础草原骑术班 22 期 / 深度马背旅行 18 期），不含单日马场预约项目。参加过驭动驰风任意马背档期活动即为永久会员；以上折扣不可叠加使用，最终解释权归内蒙古九星天际马场所有。",
      "camp.tag": "CAMP & LOGISTICS",
      "camp.title": "草原露营真不是受罪：金字塔帐篷、热水澡与硬派托底",
      "camp.sub": "提前搭营、大件托运、现烹热菜、全程随行越野保障车与 100 万马术专项险。",
      "c1.title": "金字塔帐篷与双床睡眠系统",
      "c1.desc": "野外 3 晚统一使用金字塔帐篷（无房车）。由后勤团队提前赶到营地搭好并铺妥双床睡眠系统，骑手进营地即可直接休息。",
      "c2.title": "硬派越野保障车 + 热水淋浴",
      "c2.desc": "大件行李随车托运，轻装上马；中途体力透支随时换乘。营地配备全程热水淋浴（私密空间不拍实景，稳定出热水是底线）。",
      "c3.title": "现烹热菜晚宴与马头琴夜聊",
      "c3.desc": "现烹草原特色与川菜大厨热菜，配进口酒水与现磨咖啡；含马头琴晚宴与草坪社交（防火期篝火烟花以现场规定为准）。",
      "c4.title": "草原星空与 100 万专项保险",
      "c4.desc": "远离城市光污染的 1100–1200 米高原星空；全线标配 100 万马术专项保险与无人机跟拍，安全与影像双保障。",
      "gal.tag": "REAL MOMENTS · 2025–2026",
      "gal.title": "四季草原实拍画廊",
      "gal.sub": "所有图片均为 2025–2026 真实带队与马场实景拍摄（点击放大预览）。",
      "g1": "金秋白桦林穿越",
      "g2": "阳光密林穿越",
      "g3": "草原射箭体验",
      "g4": "开阔河谷与牧群",
      "rule.tag": "ESSENTIAL RULES",
      "rule.title": "出发前必看的三条硬标准",
      "r1.title": "个人必带装备",
      "r1.desc": "<strong>骑手自备：</strong>马靴、马术袜、马裤或牛仔裤、马术手套、身份证件及防风保暖衣物（草原昼夜温差大，建议备厚外套/轻薄羽绒）。",
      "r1.sub": "马场免费提供：头盔、护甲、护腿、风镜、护脸、雨衣与随队医药箱。",
      "r2.title": "三档精准返程时间",
      "r2.list": [
        "<strong>马背旅行 7 天团：</strong>08:30 马场发车 → 订 <strong>15:00&nbsp;后</strong>",
        "<strong>马背旅行 6 天团：</strong>09:30 马场发车 → 订 <strong>16:00&nbsp;后</strong>",
        "<strong>0 基础骑术班：</strong>12:30 发车（约16:30抵赤峰）→ 订 <strong>19:00&nbsp;后</strong>或次日"
      ],
      "r3.title": "年龄与未成年规则",
      "r3.desc": "参与范围：<strong>8–60 岁</strong>，身高 <strong>140cm 以上</strong>，体重 <strong>100kg 以下</strong>。",
      "r3.sub": "未满 12 周岁须监护人陪同；12–17 周岁经监护人书面同意并代签合同可独立参团。",
      "faq.tag": "FAQ",
      "faq.title": "常见疑问解答",
      "ct.tag": "BOOKING & CONTACT",
      "ct.title": "查询 2027 余位、发骑行视频评估",
      "ct.desc": "报名马背旅行请附上近期骑行视频核对基础；查询骑术班或马场单项预约，请说明预期月份与人数。我们通常在工作时间快速回复。",
      "ct.emailLabel": "官方邮箱 Email",
      "ct.imLabel": "微信 / WhatsApp",
      "ct.phoneLabel": "咨询电话 Phone",
      "ct.addrLabel": "基地导航 Base",
      "ct.addr": "内蒙古赤峰市克什克腾旗红山子乡天太永村 · 内蒙古九星天际马场（距赤峰约 200km / 3.5–4h，单程包车 ¥500）",
      "ct.copy": "复制",
      "ct.copied": "已复制：",
      "ct.qr1": "马场主微信",
      "ct.qr2": "官方公众号",
      "ct.qrZoom": "点击放大扫码",
      "ft.copy": "© 2021–2027 驭动驰风马背旅行（Freedom Paradise）· 内蒙古九星天际马场（Nine-Star Horizon Ranch）",
      "ft.top": "返回顶部 ↑",
      seasonLabels: {
        spring: "春季",
        "early-summer": "初夏",
        summer: "夏季",
        "early-autumn": "初秋",
        "golden-autumn": "金秋"
      },
      routeLabels: {
        north: "北线 · 琪琪格湖",
        south: "南线 · 桦木沟"
      }
    },
    en: {
      pageTitle: "Freedom Paradise | 2027 Inner Mongolia Horseback Riding & Academy · Nine-Star Horizon Ranch",
      "nav.programs": "Programs",
      "nav.schedule": "2027 Dates & Rates",
      "nav.camp": "Camp & Safety",
      "nav.gallery": "Gallery",
      "nav.rules": "Rules",
      "nav.faq": "FAQ",
      "nav.contact": "Contact",
      "hero.eyebrow": "FREEDOM PARADISE · OWN BASE: NINE-STAR HORIZON RANCH (EST. 2021)",
      "hero.title": "Others can only bring you to the grassland<br />We bring the grassland into your life forever",
      "hero.subtitle": "Wulan Butong & Hexigten, Inner Mongolia · 18 Multi-Day Expeditions · 22 Beginner Academy Cohorts · 6 Day Trails",
      "hero.btnPrimary": "2027 Dates & Pricing",
      "hero.btnSecondary": "WeChat / Email Inquiry",
      "stats.founded": "Ranch Founded",
      "stats.unit1": "",
      "stats.expedition": "2027 Expeditions (≥20h)",
      "stats.unit2": "",
      "stats.academy": "2027 Beginner Cohorts",
      "stats.unit3": "M",
      "stats.insuranceVal": "¥1<small>M</small>",
      "stats.insurance": "CNY Equestrian Insurance",
      "about.tag": "OFFICIAL BRAND & BASE",
      "about.title": "One Licensed Ranch, Three Clear Riding Tracks",
      "about.desc": "Freedom Paradise operates directly from our own Nine-Star Horizon Ranch (est. 2021) in Tiantaiyong Village, Hongshanzi Township, Hexigten Banner, Chifeng (approx. 200 km / 3.5–4 hrs from downtown Chifeng). For rider and horse safety, our 2027 season strictly separates experienced expeditions, beginner academy cohorts, and flexible day rides.",
      "prog.tag": "2027 PROGRAMS",
      "prog.title": "Choose the Right Ride for Your Experience Level",
      "prog.sub": "No beginners rushed into backcountry treks; no experienced riders stuck in circles.",
      "p1.badge": "≥20h Required · 18 Cohorts",
      "p1.title": "Horseback Expedition",
      "p1.meta": "May 31 – Oct 7 · North (Qiqige Lake) / South (Huamugou)",
      "p1.price": "¥7,960 – ¥9,800 <span>/ rider</span>",
      "p1.list": [
        "<strong>Options:</strong> 6D/5N (70 km) or 7D/6N (100 km)",
        "<strong>Skill Requirement:</strong> ≥20h riding hours, independent control & posting trot/canter (video check required)",
        "<strong>Non-Riding Companions:</strong> Ride along in our 4x4 support car (6D ¥4,980 / 7D ¥5,800)",
        "<strong>Stay & Support:</strong> Hotels + 3 nights pyramid bell tents, hot camp showers, 4x4 crew, drone filming, ¥1M insurance"
      ],
      "p1.btn": "View 18 Expedition Dates",
      "p2.badge": "Best for Beginners · 22 Cohorts",
      "p2.title": "Beginner Riding Academy",
      "p2.meta": "May 1 – Oct 2 · Full Hotel Stay (No Camping)",
      "p2.price": "¥8,300 – ¥11,700 <span>/ rider</span>",
      "p2.list": [
        "<strong>Options:</strong> 5D/4N (24h lessons + 35 km) or 6D/5N (32h lessons + 55 km)",
        "<strong>Curriculum:</strong> Morning fenced-arena drills + afternoon trail riding (valley, forest & birch groves)",
        "<strong>Daily Coaching:</strong> 20:30 1-on-1 video review every night + graduation certificate",
        "<strong>Hotels:</strong> Atour Hotel Chifeng + Salin River Xingwei Resort (~200 m from arena)"
      ],
      "p2.btn": "View 22 Academy Dates",
      "p3.badge": "Book 1 Day Ahead",
      "p3.title": "Flexible Ranch Rides",
      "p3.meta": "Self-Drive 1–2 Days · Chifeng Transfer ¥500/way",
      "p3.price": "¥100 – ¥800 <span>/ item</span>",
      "p3.list": [
        "<strong>Arena Lessons:</strong> For beginners · 3h ¥500 / Full day ¥700",
        "<strong>6 Steppe Trails:</strong> 28–60 km · 3h ¥400 / Full day ¥600 (support car ¥500/day, ¥300/half)",
        "<strong>Extras:</strong> Winter snow ride ¥800/day; archery with coaching 30m ¥100 / 1h ¥180",
        "<strong>Included:</strong> Horse & tack, helmet, vest, half-chaps, insurance, drinking water & video clips"
      ],
      "p3.btn": "View 6 Day Trails",
      "sch.tag": "2027 SCHEDULE & PRICING",
      "sch.title": "2027 Transparent Dates & Rates",
      "sch.sub": "Dates indicate Chifeng arrival day → return day (first riding day is Day 2). Prices in CNY.",
      "tab.expedition": "Horseback Expedition (18)",
      "tab.academy": "Beginner Academy (22)",
      "tab.ranch": "Day Rides & 6 Trails",
      "flt.all": "All 18",
      "flt.all22": "All 22",
      "flt.spring": "Spring (May)",
      "flt.earlySummer": "Early Summer",
      "flt.summer": "Summer",
      "flt.earlyAutumn": "Early Autumn",
      "flt.goldenAutumn": "Golden Autumn",
      "flt.north": "North · Qiqige Lake",
      "flt.south": "South · Huamugou",
      "th.no": "No.",
      "th.season": "Season",
      "th.route": "Route",
      "th.gather": "Arrival",
      "th.ret6": "6D (70km) Return",
      "th.ret7": "7D (100km) Return",
      "th.ret5": "5D Return",
      "th.ret6a": "6D Return",
      "th.priceExp": "Price (6D / 7D)",
      "th.priceAca": "Price (5D / 6D)",
      "th.trailCode": "Trail Name",
      "th.dist": "Distance",
      "th.diff": "Difficulty",
      "th.highlight": "Terrain & Riding Feel",
      "note.exp": "Note: Non-riding support-vehicle companion rate: ¥4,980 (6D) / ¥5,800 (7D). Riding video check is mandatory for all riders.",
      "note.aca": "Note: 100% hotel stay (no camping). Departs ranch at 12:30 on final day (~16:30 Chifeng); book flights/trains after 19:00 or next day.",
      "note.ranch": "Note: Book at least 1 day in advance. Includes horse, tack, helmet, vest, half-chaps, insurance, unlimited water & filming. Private Chifeng transfer ¥500/way.",
      "rp1.title": "Arena Lesson (Beginners)",
      "rp1.val": "3h ¥500 · Full Day ¥700",
      "rp2.title": "Trail Ride (Experienced)",
      "rp2.val": "3h ¥400 · Full Day ¥600",
      "rp2.sub": "Support vehicle: ¥500/day · ¥300/half",
      "rp3.title": "Winter Snow Ride",
      "rp3.val": "Full Day ¥800",
      "rp4.title": "Archery Coaching",
      "rp4.val": "30m ¥100 · 1h ¥180",
      "trails.title": "6 Signature Steppe Day Trails (28–60 km)",
      "ben.title": "2027 Early-Bird, Group & Permanent Membership Rates",
      "ben.silver.title": "Silver Member (1 past cohort)",
      "ben.silver.val": "10% OFF",
      "ben.gold.title": "Gold Member (2+ past cohorts)",
      "ben.gold.val": "20% OFF",
      "ben.early.title": "Early-Bird (before May 1)",
      "ben.early.val": "10% OFF",
      "ben.group.title": "Group Rate (2+ riders)",
      "ben.group.val": "10% OFF",
      "ben.note": "Note: Valid on scheduled cohorts ONLY (Beginner Riding Academy & Horseback Expedition; excludes flexible single-day ranch rides). Joining any scheduled Freedom Paradise cohort grants permanent membership. Discounts cannot be combined. Final interpretation belongs to Nine-Star Horizon Ranch.",
      "camp.tag": "CAMP & LOGISTICS",
      "camp.title": "Real Comfort on the Wild Steppe",
      "camp.sub": "Pre-pitched pyramid tents, hot showers, 4x4 support crew, hot chef meals & ¥1M insurance.",
      "c1.title": "Pyramid Bell Tents & Twin Beds",
      "c1.desc": "3 nights in spacious pyramid bell tents (no RVs), pre-pitched with twin sleep systems by our advance crew before riders arrive.",
      "c2.title": "4x4 Support & Hot Camp Showers",
      "c2.desc": "Heavy luggage travels by 4x4 so you ride light and can rest inside anytime. Hot showers are provided daily (private area, unphotographed).",
      "c3.title": "Fresh Hot Dinners & Morin Khuur Music",
      "c3.desc": "Freshly cooked Mongolian & Sichuan hot dishes, imported drinks, coffee, and morin khuur evenings (bonfire/fireworks subject to fire bans).",
      "c4.title": "Dark Skies & ¥1M Insurance",
      "c4.desc": "Stargazing at 1,100–1,200 m elevation far from city lights, backed by ¥1,000,000 equestrian insurance and drone videography.",
      "gal.tag": "REAL MOMENTS · 2025–2026",
      "gal.title": "Four Seasons on the Grassland",
      "gal.sub": "All images captured on our real 2025–2026 rides and ranch grounds (click to zoom).",
      "g1": "Autumn Birch Forest Ride",
      "g2": "Sunlit Woodland Trail",
      "g3": "Steppe Archery",
      "g4": "Open Valley & Herds",
      "rule.tag": "ESSENTIAL RULES",
      "rule.title": "Three Key Standards Before You Pack",
      "r1.title": "Personal Gear to Bring",
      "r1.desc": "<strong>Bring your own:</strong> riding boots, riding socks, breeches or jeans, riding gloves, ID/passport & warm windproof layers.",
      "r1.sub": "Provided free: helmet, safety vest, half-chaps, goggles, face mask, raincoat & medical kit.",
      "r2.title": "Return Flight/Train Cutoffs",
      "r2.list": [
        "<strong>7D Expedition:</strong> departs 08:30 → book <strong>after 15:00</strong>",
        "<strong>6D Expedition:</strong> departs 09:30 → book <strong>after 16:00</strong>",
        "<strong>Beginner Academy:</strong> departs 12:30 (~16:30 Chifeng) → book <strong>after 19:00</strong> or next day"
      ],
      "r3.title": "Age & Minor Policy",
      "r3.desc": "Eligible: ages <strong>8–60</strong>, height <strong>140 cm+</strong>, weight <strong>under 100 kg</strong>.",
      "r3.sub": "Under 12 must ride with a guardian; ages 12–17 may join independently with written parental consent & signed contract.",
      "faq.tag": "FAQ",
      "faq.title": "Frequently Asked Questions",
      "ct.tag": "BOOKING & CONTACT",
      "ct.title": "Check 2027 Availability & Video Assessment",
      "ct.desc": "For Horseback Expeditions, please attach a short riding video for skill verification. For Academy or day rides, share your preferred month and group size.",
      "ct.emailLabel": "Official Email",
      "ct.imLabel": "WhatsApp / WeChat",
      "ct.phoneLabel": "Phone / Inquiry",
      "ct.addrLabel": "Ranch Location",
      "ct.addr": "Tiantaiyong Village, Hongshanzi Township, Hexigten Banner, Chifeng, Inner Mongolia (Nine-Star Horizon Ranch · ~200 km from Chifeng, private transfer ¥500/way)",
      "ct.copy": "Copy",
      "ct.copied": "Copied: ",
      "ct.qr1": "Founder WeChat",
      "ct.qr2": "Official WeChat MP",
      "ct.qrZoom": "Tap to enlarge",
      "ft.copy": "© 2021–2027 Freedom Paradise (驭动驰风马背旅行) · Nine-Star Horizon Ranch (内蒙古九星天际马场)",
      "ft.top": "Back to Top ↑",
      seasonLabels: {
        spring: "Spring",
        "early-summer": "Early Summer",
        summer: "Summer",
        "early-autumn": "Early Autumn",
        "golden-autumn": "Golden Autumn"
      },
      routeLabels: {
        north: "North · Qiqige Lake",
        south: "South · Huamugou"
      }
    }
  };

  let currentLang = "zh";
  let expFilter = "all";
  let acaFilter = "all";

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q === "en" || q === "zh") return q;
    const saved = localStorage.getItem("fp_lang");
    if (saved === "en" || saved === "zh") return saved;
    return "zh";
  }

  function renderExpeditions() {
    const tbody = document.getElementById("expTableBody");
    const dict = I18N[currentLang];
    const rows = EXPEDITIONS.filter((item) => {
      if (expFilter === "all") return true;
      if (expFilter === "north" || expFilter === "south") return item.route === expFilter;
      return item.season === expFilter;
    });
    tbody.innerHTML = rows
      .map((it) => {
        const routeCls = it.route === "north" ? "route-north" : "route-south";
        return `
          <tr>
            <td><strong>#${it.no}</strong></td>
            <td><span class="season-tag">${dict.seasonLabels[it.season]}</span></td>
            <td><span class="route-pill ${routeCls}">${dict.routeLabels[it.route]}</span></td>
            <td>${it.gather}</td>
            <td>${it.ret6}</td>
            <td>${it.ret7}</td>
            <td><strong>${it.p6} / ${it.p7}</strong></td>
          </tr>
        `;
      })
      .join("");
  }

  function renderAcademy() {
    const tbody = document.getElementById("acaTableBody");
    const dict = I18N[currentLang];
    const rows = ACADEMY.filter((item) => acaFilter === "all" || item.season === acaFilter);
    tbody.innerHTML = rows
      .map(
        (it) => `
          <tr>
            <td><strong>#${it.no}</strong></td>
            <td><span class="season-tag">${dict.seasonLabels[it.season]}</span></td>
            <td>${it.gather}</td>
            <td>${it.ret5}</td>
            <td>${it.ret6}</td>
            <td><strong>${it.p5} / ${it.p6}</strong></td>
          </tr>
        `
      )
      .join("");
  }

  function renderTrails() {
    const tbody = document.getElementById("trailsTableBody");
    tbody.innerHTML = TRAILS.map(
      (t) => `
        <tr>
          <td><strong>${currentLang === "zh" ? t.nameZh : t.nameEn}</strong></td>
          <td>${t.dist}</td>
          <td><span class="stars">${t.diff}</span></td>
          <td>${currentLang === "zh" ? t.descZh : t.descEn}</td>
        </tr>
      `
    ).join("");
  }

  function renderFaqs() {
    const list = document.getElementById("faqList");
    const items = FAQS[currentLang];
    list.innerHTML = items
      .map(
        (f, i) => `
          <div class="faq-item${i === 0 ? " open" : ""}">
            <button type="button" class="faq-q" aria-expanded="${i === 0 ? "true" : "false"}">${f.q}</button>
            <div class="faq-a">${f.a}</div>
          </div>
        `
      )
      .join("");
    list.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem("fp_lang", lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const dict = I18N[lang];
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-list]").forEach((el) => {
      const key = el.getAttribute("data-i18n-list");
      if (Array.isArray(dict[key])) {
        el.innerHTML = dict[key].map((li) => `<li>${li}</li>`).join("");
      }
    });

    document.querySelectorAll(".lang-opt").forEach((opt) => {
      opt.classList.toggle("active", opt.dataset.lang === lang);
    });

    const insEl = document.getElementById("statInsurance");
    if (insEl && dict["stats.insuranceVal"]) insEl.innerHTML = dict["stats.insuranceVal"];

    renderExpeditions();
    renderAcademy();
    renderTrails();
    renderFaqs();
  }

  function switchTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      const act = b.dataset.tab === tabName;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", String(act));
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `panel-${tabName}`);
    });
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2400);
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightboxImg");
    const cap = document.getElementById("lightboxCaption");
    img.src = src;
    img.alt = caption || "";
    cap.textContent = caption || "";
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  }

  // 事件绑定
  document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("siteHeader");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 语言切换
    document.getElementById("langSwitch").addEventListener("click", () => {
      applyLang(currentLang === "zh" ? "en" : "zh");
    });

    // 移动菜单
    const menuBtn = document.getElementById("menuToggle");
    const nav = document.getElementById("siteNav");
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Tab 切换与产品卡片跳转
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.dataset.jumpTab);
        document.getElementById("schedule").scrollIntoView({ behavior: "smooth" });
      });
    });

    // 筛选芯片
    document.querySelectorAll("#expFilters .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#expFilters .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        expFilter = chip.dataset.filter;
        const insEl = document.getElementById("statInsurance");
    if (insEl && dict["stats.insuranceVal"]) insEl.innerHTML = dict["stats.insuranceVal"];

    renderExpeditions();
      });
    });
    document.querySelectorAll("#acaFilters .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#acaFilters .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        acaFilter = chip.dataset.filter;
        renderAcademy();
      });
    });

    // 画廊灯箱
    document.querySelectorAll(".gallery-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cap = currentLang === "zh" ? btn.dataset.captionZh : btn.dataset.captionEn;
        openLightbox(btn.dataset.full, cap);
      });
    });

    // 二维码放大
    document.querySelectorAll(".qr-box").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cap = currentLang === "zh" ? btn.dataset.qrLabelZh : btn.dataset.qrLabelEn;
        openLightbox(btn.dataset.qr, cap);
      });
    });

    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    // 一键复制
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(val);
        } catch (_) {
          const inp = document.createElement("input");
          inp.value = val;
          document.body.appendChild(inp);
          inp.select();
          document.execCommand("copy");
          inp.remove();
        }
        showToast(I18N[currentLang]["ct.copied"] + val);
      });
    });

    applyLang(detectInitialLang());
  });
})();
