// https://www.cambridgeenglish.org/Images/wordlists-pre-a1-starters-a1-movers-and-a2-flyers.pdf pp.4–15
// https://www.cambridgeenglish.org/Images/506886-a2-key-2020-vocabulary-list.pdf (2025)
// 每级内两档为词探自分。
const words = `
1 水果 apple 苹果 ˈæpəl 🍎 banana 香蕉 bəˈnænə 🍌 pear 梨 per 🍐 grape 葡萄 ɡreɪp 🍇
1 宠物 dog 狗 dɔɡ 🐶 cat 猫 kæt 🐱 fish 鱼 fɪʃ 🐟 bird 鸟 bərd 🐦
1 动物 elephant 大象 ˈeləfənt 🐘 monkey 猴子 ˈmʌŋki 🐵 tiger 老虎 ˈtaɪɡər 🐯 giraffe 长颈鹿 dʒəˈræf 🦒
1 出行 bike 自行车 baɪk 🚲 bus 公交车 bʌs 🚌 car 汽车 kɑr 🚗 train 火车 treɪn 🚂
1 颜色 red 红色 red 🔴 blue 蓝色 bluː 🔵 green 绿色 ɡriːn 🟢 yellow 黄色 ˈjeloʊ 🟡
1 身体 nose 鼻子 noʊz 👃 ear 耳朵 ɪr 👂 eye 眼睛 aɪ 👁️ hand 手 hænd ✋
1 食物 bread 面包 bred 🍞 egg 鸡蛋 eɡ 🥚 milk 牛奶 mɪlk 🥛 cake 蛋糕 keɪk 🍰
1 用品 clock 钟 klɑk 🕒 chair 椅子 tʃer 🪑 book 书 bʊk 📕 pencil 铅笔 ˈpensəl ✏️
1 动作 run 跑 rʌn 🏃 swim 游泳 swɪm 🏊 jump 跳 dʒʌmp 🤾 sleep 睡觉 sliːp 😴
1 家庭 baby 宝宝 ˈbeɪbi 👶 grandma 奶奶 ˈgrændmɑ 👵 grandpa 爷爷 ˈgrændˌpɑ 👴 girl 女孩 gərl 👧
2 农场 cow 奶牛 kaʊ 🐄 sheep 绵羊 ʃip 🐑 duck 鸭子 dʌk 🦆 horse 马 hɔrs 🐎
2 蔬果 carrot 胡萝卜 ˈkærət 🥕 onion 洋葱 ˈʌnjən 🧅 potato 土豆 pəˈteɪtoʊ 🥔 tomato 西红柿 təˈmeɪtoʊ 🍅
2 热带 mango 芒果 ˈmæŋgoʊ 🥭 watermelon 西瓜 ˈwɔtərˌmɛlən 🍉 pineapple 菠萝 ˈpaɪˌnæpəl 🍍 coconut 椰子 ˈkoʊkənʌt 🥥
2 球类 basketball 篮球 ˈbæskətˌbɔl 🏀 tennis 网球 ˈtɛnɪs 🎾 football 足球 ˈfʊtˌbɔl ⚽ baseball 棒球 ˈbeɪsˌbɔl ⚾
2 衣着 hat 帽子 hæt 🎩 dress 连衣裙 drɛs 👗 shoe 鞋子 ʃu 👟 jacket 夹克 ˈʤækɪt 🧥
2 地点 kitchen 厨房 ˈkɪtʃən 🍳 school 学校 skuːl 🏫 beach 海滩 biːtʃ 🏖️ bedroom 卧室 ˈbedruːm 🛏️
2 表情 happy 开心 ˈhæpi 😄 sad 伤心 sæd 😢 angry 生气 ˈæŋɡri 😠 scary 吓人的 ˈskɛri 👻
2 自然 tree 树 tri 🌳 flower 花 flaʊər 🌷 sun 太阳 sʌn ☀️ sea 大海 si 🌊
2 玩具 kite 风筝 kaɪt 🪁 doll 玩偶 dɑl 🪆 robot 机器人 ˈroʊbɑt 🤖 ball 球 bɔl 🔴
2 物品 guitar 吉他 gɪˈtɑr 🎸 piano 钢琴 piˈænoʊ 🎹 camera 相机 ˈkæmərə 📷 phone 电话 foʊn ☎️
3 天气 cloudy 多云 ˈklaʊdi ☁️ sunny 晴朗 ˈsʌni ☀️ windy 刮风 ˈwɪndi 🌬️ snow 雪 snoʊ ❄️
3 衣物 scarf 围巾 skɑrf 🧣 sweater 毛衣 ˈswetər 🧥 helmet 头盔 ˈhɛlmət 🪖 swimsuit 泳衣 ˈswɪmsuːt 🩱
3 食物 soup 汤 sup 🍲 sandwich 三明治 ˈsænwɪʧ 🥪 noodles 面条 ˈnudəlz 🍜 pancake 薄煎饼 ˈpænˌkeɪk 🥞
3 饮食 tea 茶 ti 🍵 coffee 咖啡 ˈkɔfi ☕ milkshake 奶昔 ˈmɪlkˌʃeɪk 🥤 cheese 奶酪 ʧiz 🧀
3 地貌 island 岛屿 ˈaɪlənd 🏝️ forest 森林 ˈfɔrəst 🌲 mountain 高山 ˈmaʊntən ⛰️ waterfall 瀑布 ˈwɔtərfɔl 🏞️
3 自然 moon 月亮 muːn 🌙 star 星星 stɑr ⭐ rainbow 彩虹 ˈreɪnboʊ 🌈 cloud 云朵 klaʊd ☁️
3 活动 climb 攀爬 klaɪm 🧗 skate 滑冰 skeɪt ⛸️ dance 跳舞 dæns 💃 sail 驾船 seɪl ⛵
3 小动物 rabbit 兔子 ˈræbɪt 🐰 kitten 小猫 ˈkɪtən 🐱 puppy 小狗 ˈpʌpi 🐶 snail 蜗牛 sneɪl 🐌
3 餐具 bottle 瓶子 ˈbɑtəl 🍾 bowl 碗 boʊl 🥣 plate 盘子 pleɪt 🍽️ cup 杯子 kʌp ☕
3 休闲 picnic 野餐 ˈpɪknɪk 🧺 party 派对 ˈpɑrti 🎉 film 电影 fɪlm 🎬 homework 家庭作业 ˈhoʊmˌwərk 📝
4 城镇 library 图书馆 ˈlaɪbreri 📚 hospital 医院 ˈhɑspɪtəl 🏥 station 车站 ˈsteɪʃən 🚉 supermarket 超市 ˈsupərˌmɑrkɪt 🛒
4 海洋 dolphin 海豚 ˈdɑlfɪn 🐬 whale 鲸 weɪl 🐳 shark 鲨鱼 ʃɑrk 🦈 penguin 企鹅 ˈpɛŋɡwɪn 🐧
4 野生 kangaroo 袋鼠 ˌkæŋɡəˈruː 🦘 lion 狮子 ˈlaɪən 🦁 panda 熊猫 ˈpændə 🐼 bat 蝙蝠 bæt 🦇
4 生活 blanket 毯子 ˈblæŋkɪt 🛌 toothbrush 牙刷 ˈtuːθbrʌʃ 🪥 towel 毛巾 ˈtaʊəl 🧖 shower 淋浴 ʃaʊər 🚿
4 状态 hungry 肚子饿 ˈhʌŋɡri 🍽️ thirsty 口渴 ˈθɜrsti 🥤 tired 疲惫 taɪərd 😫 sick 生病 sɪk 🤒
4 职业 doctor 医生 ˈdɔktər 🧑‍⚕️ farmer 农民 ˈfɑrmər 🧑‍🌾 clown 小丑 klaʊn 🤡 pirate 海盗 ˈpaɪrət 🏴‍☠️
4 健康 cough 咳嗽 kɔf 😷 toothache 牙痛 ˈtuːθeɪk 🦷 headache 头痛 ˈhɛdeɪk 🤕 temperature 体温 ˈtemprətʃər 🌡️
4 乡村 field 田野 fiːld 🌾 tractor 拖拉机 ˈtræktər 🚜 river 河流 ˈrɪvər 🏞️ village 村庄 ˈvɪlɪdʒ 🏘️
4 交流 message 短消息 ˈmesɪdʒ 💬 laptop 笔记本电脑 ˈlæpˌtɑp 💻 map 地图 mæp 🗺️ ticket 车票 ˈtɪkɪt 🎫
4 声音 laugh 大笑 læf 😂 shout 大声喊 ʃaʊt 📢 cry 哭 kraɪ 😭 quiet 安静 ˈkwaɪət 🤫
5 旅行 suitcase 手提箱 ˈsuːtkeɪs 🧳 airport 机场 ˈerpɔrt ✈️ passenger 乘客 ˈpæsəndʒər 🧑‍💼 tent 帐篷 tent ⛺
5 交通 taxi 出租车 ˈtæksi 🚕 ambulance 救护车 ˈæmbjələns 🚑 railway 铁路 ˈreɪlweɪ 🛤️ bicycle 自行车 ˈbaɪsɪkəl 🚲
5 景点 bridge 桥 brɪdʒ 🌉 pyramid 金字塔 ˈpɪrəmɪd 🔺 museum 博物馆 mjuˈziːəm 🏛️ castle 城堡 ˈkæsəl 🏰
5 书桌 calendar 日历 ˈkæləndər 📅 dictionary 词典 ˈdɪkʃəneri 📖 envelope 信封 ˈenvəloʊp ✉️ scissors 剪刀 ˈsɪzərz ✂️
5 校园 uniform 校服 ˈjuːnɪfɔrm 👔 timetable 课程表 ˈtaɪmteɪbəl 🗓️ backpack 背包 ˈbækˌpæk 🎒 glue 胶水 glu 🧴
5 探索 flashlight 手电筒 ˈflæʃlaɪt 🔦 cave 山洞 keɪv 🕳️ desert 沙漠 ˈdɛzərt 🏜️ hill 小山 hɪl ⛰️
5 飞行动物 beetle 甲虫 ˈbitəl 🪲 butterfly 蝴蝶 ˈbʌtərflaɪ 🦋 swan 天鹅 swɔn 🦢 eagle 鹰 ˈigəl 🦅
5 生物 camel 骆驼 ˈkæməl 🐪 octopus 章鱼 ˈɑktəpəs 🐙 tortoise 陆龟 ˈtɔrtəs 🐢 dinosaur 恐龙 ˈdaɪnəˌsɔr 🦕
5 科学 planet 行星 ˈplænɪt 🪐 rocket 火箭 ˈrɑkɪt 🚀 storm 暴风雨 stɔrm ⛈️ snowman 雪人 ˈsnoʊmæn ⛄
5 学科 geography 地理 ʤiˈɑgrəfi 🌍 science 科学 saɪəns 🧪 history 历史 ˈhɪstəri 📜 maths 数学 mæθs ➗
6 职业 astronaut 宇航员 ˈæstrənɔt 🧑‍🚀 pilot 飞行员 ˈpaɪlət 🧑‍✈️ artist 艺术家 ˈɑrtɪst 🧑‍🎨 engineer 工程师 ˌendʒəˈnɪr 👷
6 工作 mechanic 机械修理工 mɪˈkænɪk 🧑‍🔧 photographer 摄影师 fəˈtɑgrəfər 📸 singer 歌手 ˈsɪŋər 🎤 waiter 服务员 ˈweɪtər 🤵
6 家务 repair 修理 rɪˈper 🔧 cut 切开 kʌt 🔪 brush 刷子 brʌʃ 🖌️ soap 肥皂 soʊp 🧼
6 厨房 fork 叉子 fɔrk 🍴 spoon 勺子 spun 🥄 chopsticks 筷子 ˈʧɑpˌstɪks 🥢 knife 刀 naɪf 🔪
6 户外 snowball 雪球 ˈsnoʊbɔl ⚪ ski 滑雪 ski 🎿 volleyball 排球 ˈvɑliˌbɔl 🏐 golf 高尔夫 gɔlf ⛳
6 体育 competition 比赛 ˌkɑmpəˈtɪʃən 🏁 winner 获胜者 ˈwɪnər 🏆 team 队伍 tiːm 👥 stadium 体育场 ˈsteɪdiəm 🏟️
6 乐趣 violin 小提琴 vaɪəˈlɪn 🎻 drum 鼓 drʌm 🥁 chess 国际象棋 ʧɛs ♟️ puzzle 拼图 ˈpʌzəl 🧩
6 配饰 necklace 项链 ˈnɛkləs 📿 ring 戒指 rɪŋ 💍 sunglasses 太阳镜 ˈsʌnɡlæsɪz 🕶️ glove 手套 ɡlʌv 🧤
6 调料 honey 蜂蜜 ˈhʌni 🍯 salt 盐 sɔlt 🧂 butter 黄油 ˈbʌtər 🧈 strawberry 草莓 ˈstrɔˌbɛri 🍓
6 节日 flag 旗帜 flæg 🚩 crown 王冠 kraʊn 👑 stamp 邮票 stæmp 🎟️ umbrella 雨伞 ʌmˈbrɛlə ☂️
7 学习 exam 考试 ɪɡˈzæm 📝 biology 生物学 baɪˈɑləʤi 🧬 notebook 笔记本 ˈnoʊtˌbʊk 📓 ruler 直尺 ˈrulər 📏
7 消费 receipt 购物小票 rɪˈsiːt 🧾 discount 打折优惠 ˈdɪskaʊnt 🏷️ cash 现金 kæʃ 💵 customer 顾客 ˈkʌstəmər 🛍️
7 健康 appointment 预约时间 əˈpɔɪntmənt 🕘 accident 意外事故 ˈæksɪdənt 💥 pharmacy 药店 ˈfɑrməsi 🏪 hotel 酒店 hoʊˈtɛl 🏨
7 服务 bank 银行 bæŋk 🏦 garage 汽车修理厂 ɡəˈrɑʒ 🛠️ medicine 药物 ˈmedɪsən 💊 restaurant 餐厅 ˈrɛstərɑnt 🍽️
7 出行 passport 护照 ˈpæspɔrt 🛂 luggage 出行的行李 ˈlʌɡɪdʒ 🧳 flight 航班 flaɪt 🛫 coach 长途客车 koʊʧ 🚌
7 餐厅 menu 点餐菜单 ˈmenjuː 📋 salad 沙拉 ˈsæləd 🥗 mushroom 蘑菇 ˈmʌʃruːm 🍄 sausage 香肠 ˈsɔsɪʤ 🌭
7 购物 wallet 钱包 ˈwɔlət 👛 price 价格 praɪs 🏷️ gift 礼物 gɪft 🎁 pound 英镑 paʊnd 💷
7 科技 keyboard 键盘 ˈkiˌbɔrd ⌨️ mouse 鼠标 maʊs 🖱️ printer 打印机 ˈprɪnər 🖨️ screen 屏幕 skrin 🖥️
7 穿搭 boot 靴子 but 👢 jeans 牛仔裤 ʤinz 👖 tie 领带 taɪ 👔 shorts 短裤 ʃɔrts 🩳
7 校园 college 学院 ˈkɑlɪʤ 🏫 magazine 杂志 ˌmæɡəˈziːn 📖 cafeteria 自助餐厅 ˌkæfəˈtɪriə 🍱 diploma 文凭 dɪˈploʊmə 📜
8 机场 tourist 游客 ˈtʊrɪst 🧳 delay 航班延误 dɪˈleɪ ⏳ helicopter 直升机 ˈhelɪkɑptər 🚁 exit 出口 ˈɛksət 🚪
8 艺术 exhibition 展览活动 ˌeksəˈbɪʃən 🖼️ theatre 剧院 ˈθiətər 🎭 concert 音乐会 ˈkɑnsərt 🎶 musician 音乐家 mjuˈzɪʃən 🎷
8 环境 rainforest 雨林 ˈreɪnfɔrəst 🌴 electricity 电力 ɪˌlɛkˈtrɪsəti ⚡ rubbish 垃圾 ˈrʌbɪʃ 🗑️ thunderstorm 雷暴 ˈθʌndərstɔrm ⛈️
8 形容词 expensive 价格昂贵 ɪkˈspensɪv 💎 crowded 人多拥挤 ˈkraʊdɪd 🚇 dangerous 有危险 ˈdeɪndʒərəs ⚠️ broken 破损的 ˈbroʊkən 💔
8 沟通 microphone 麦克风 ˈmaɪkrəˌfoʊn 🎤 address 收件地址 əˈdres 📍 email 电子邮件 ˈiːmeɪl 📧 headphones 耳机 ˈhɛdˌfoʊnz 🎧
8 日常 download 下载 ˈdaʊnˌloʊd 📥 sell 出售 sel 🏪 paint 画画 peɪnt 🎨 deliver 送货 dɪˈlɪvər 📦
8 户外 camping 露营 ˈkæmpɪŋ 🏕️ cycling 骑行 ˈsaɪkəlɪŋ 🚴 fishing 钓鱼 ˈfɪʃɪŋ 🎣 sailing 帆船运动 ˈseɪlɪŋ ⛵
8 地理 harbour 港口 ˈhɑrbər ⚓ capital 首都 ˈkæpɪtəl 🏛️ campsite 露营地 ˈkæmpˌsaɪt ⛺ countryside 乡村 ˈkʌntrisaɪd 🏡
8 运动 surfboard 冲浪板 ˈsərfˌbɔrd 🏄 racket 球拍 ˈrækɪt 🏸 rugby 橄榄球 ˈrʌɡbi 🏉 climbing 攀岩 ˈklaɪmɪŋ 🧗
8 器材 battery 电池 ˈbætəri 🔋 engine 发动机 ˈɪnʤən ⚙️ fan 扇子 fæn 🪭 wheel 车轮 wil 🛞
`.trim().split('\n').flatMap(line=>{
  const [level,category,...items]=line.split(/\s+/)
  return Array.from({length:4},(_,i)=>{
    const [word,zh,phonetic,emoji]=items.slice(i*4,i*4+4)
    return {word,zh,phonetic,emoji,category,level:+level}
  })
})
if(typeof module!=='undefined') module.exports=words
