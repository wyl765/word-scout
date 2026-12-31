const words = `
1 水果 apple 苹果 ˈæpəl 🍎 banana 香蕉 bəˈnænə 🍌 pear 梨 per 🍐 grape 葡萄 ɡreɪp 🍇
1 宠物 dog 狗 dɔɡ 🐶 cat 猫 kæt 🐱 fish 鱼 fɪʃ 🐟 rabbit 兔子 ˈræbɪt 🐰
1 动物 elephant 大象 ˈeləfənt 🐘 monkey 猴子 ˈmʌŋki 🐵 tiger 老虎 ˈtaɪɡər 🐯 giraffe 长颈鹿 dʒəˈræf 🦒
1 出行 bike 自行车 baɪk 🚲 bus 公交车 bʌs 🚌 car 汽车 kɑr 🚗 train 火车 treɪn 🚂
1 颜色 red 红色 red 🔴 blue 蓝色 bluː 🔵 green 绿色 ɡriːn 🟢 yellow 黄色 ˈjeloʊ 🟡
1 身体 nose 鼻子 noʊz 👃 ear 耳朵 ɪr 👂 eye 眼睛 aɪ 👁️ hand 手 hænd ✋
1 食物 bread 面包 bred 🍞 egg 鸡蛋 eɡ 🥚 milk 牛奶 mɪlk 🥛 cake 蛋糕 keɪk 🍰
1 用品 clock 钟 klɑk 🕒 chair 椅子 tʃer 🪑 book 书 bʊk 📕 pencil 铅笔 ˈpensəl ✏️
1 动作 run 跑 rʌn 🏃 swim 游泳 swɪm 🏊 jump 跳 dʒʌmp 🤾 sleep 睡觉 sliːp 😴
1 感受 happy 开心 ˈhæpi 😄 sad 伤心 sæd 😢 angry 生气 ˈæŋɡri 😠 cold 寒冷 koʊld 🥶
1 地点 kitchen 厨房 ˈkɪtʃən 🍳 school 学校 skuːl 🏫 beach 海滩 biːtʃ 🏖️ bedroom 卧室 ˈbedruːm 🛏️
2 地貌 island 岛屿 ˈaɪlənd 🏝️ forest 森林 ˈfɔrəst 🌲 mountain 高山 ˈmaʊntən ⛰️ waterfall 瀑布 ˈwɔtərfɔl 🏞️
2 城镇 bridge 桥 brɪdʒ 🌉 library 图书馆 ˈlaɪbreri 📚 hospital 医院 ˈhɑspɪtəl 🏥 castle 城堡 ˈkæsəl 🏰
2 海洋 dolphin 海豚 ˈdɑlfɪn 🐬 whale 鲸 weɪl 🐳 shark 鲨鱼 ʃɑrk 🦈 octopus 章鱼 ˈɑktəpəs 🐙
2 天气 cloudy 多云 ˈklaʊdi ☁️ sunny 晴朗 ˈsʌni ☀️ windy 刮风 ˈwɪndi 🌬️ snowy 下雪 ˈsnoʊi 🌨️
2 衣物 scarf 围巾 skɑrf 🧣 sweater 毛衣 ˈswetər 🧥 gloves 手套 ɡlʌvz 🧤 socks 袜子 sɑks 🧦
2 生活 blanket 毯子 ˈblæŋkɪt 🛌 toothbrush 牙刷 ˈtuːθbrʌʃ 🪥 towel 毛巾 ˈtaʊəl 🧖 soap 肥皂 soʊp 🧼
2 活动 climb 攀爬 klaɪm 🧗 skate 滑冰 skeɪt ⛸️ dance 跳舞 dæns 💃 sail 驾船 seɪl ⛵
2 野生动物 kangaroo 袋鼠 ˌkæŋɡəˈruː 🦘 lion 狮子 ˈlaɪən 🦁 panda 熊猫 ˈpændə 🐼 bear 熊 ber 🐻
2 蔬菜 carrot 胡萝卜 ˈkærət 🥕 onion 洋葱 ˈʌnjən 🧅 potato 土豆 pəˈteɪtoʊ 🥔 tomato 西红柿 təˈmeɪtoʊ 🍅
2 状态 hungry 肚子饿 ˈhʌŋɡri 🍽️ thirsty 口渴 ˈθɜrsti 🥤 scared 害怕 skerd 😱 sick 生病 sɪk 🤒
2 户外 weather 天气 ˈweðər 🌦️ picnic 野餐 ˈpɪknɪk 🧺 tent 帐篷 tent ⛺ rainbow 彩虹 ˈreɪnboʊ 🌈
3 探索 compass 指南针 ˈkʌmpəs 🧭 telescope 望远镜 ˈteləskoʊp 🔭 flashlight 手电筒 ˈflæʃlaɪt 🔦 map 地图 mæp 🗺️
3 职业 astronaut 宇航员 ˈæstrənɔt 🧑‍🚀 pilot 飞行员 ˈpaɪlət 🧑‍✈️ dentist 牙医 ˈdentɪst 🦷 scientist 科学家 ˈsaɪəntɪst 🧑‍🔬
3 景点 volcano 火山 vɑlˈkeɪnoʊ 🌋 pyramid 金字塔 ˈpɪrəmɪd 🔺 museum 博物馆 mjuˈziːəm 🏛️ stadium 体育场 ˈsteɪdiəm 🏟️
3 旅行 suitcase 手提箱 ˈsuːtkeɪs 🧳 passport 护照 ˈpæspɔrt 🛂 ticket 车票 ˈtɪkɪt 🎫 camera 相机 ˈkæmərə 📷
3 书桌 calendar 日历 ˈkæləndər 📅 dictionary 词典 ˈdɪkʃəneri 📖 envelope 信封 ˈenvəloʊp ✉️ scissors 剪刀 ˈsɪzərz ✂️
3 声音 whisper 说悄悄话 ˈwɪspər 🤫 shout 大声喊 ʃaʊt 📢 laugh 大笑 læf 😂 sneeze 打喷嚏 sniːz 🤧
3 天空 planet 行星 ˈplænɪt 🪐 rocket 火箭 ˈrɑkɪt 🚀 storm 暴风雨 stɔrm ⛈️ moon 月亮 muːn 🌙
3 交通 helicopter 直升机 ˈhelɪkɑptər 🚁 ambulance 救护车 ˈæmbjələns 🚑 motorcycle 摩托车 ˈmoʊtərsaɪkəl 🏍️ truck 卡车 trʌk 🚚
3 乡村 field 田野 fiːld 🌾 railway 铁路 ˈreɪlweɪ 🛤️ factory 工厂 ˈfæktəri 🏭 village 村庄 ˈvɪlɪdʒ 🏘️
3 家务 repair 修理 rɪˈper 🔧 sweep 扫地 swiːp 🧹 wash 清洗 wɑʃ 🫧 cut 切开 kʌt 🔪
3 运动 competition 比赛 ˌkɑmpəˈtɪʃən 🏁 winner 获胜者 ˈwɪnər 🏆 team 队伍 tiːm 👥 practice 练习 ˈpræktɪs 🎯
4 机场 passenger 乘客 ˈpæsəndʒər 🧑‍💼 luggage 出行的行李 ˈlʌɡɪdʒ 🧳 departure 航班出发 dɪˈpɑrtʃər 🛫 delay 航班延误 dɪˈleɪ ⏳
4 消费 receipt 购物小票 rɪˈsiːt 🧾 discount 打折优惠 ˈdɪskaʊnt 🏷️ cash 现金 kæʃ 💵 customer 顾客 ˈkʌstəmər 🛍️
4 艺术 exhibition 展览活动 ˌeksəˈbɪʃən 🖼️ sculpture 雕塑作品 ˈskʌlptʃər 🗿 artist 艺术家 ˈɑrtɪst 🧑‍🎨 entrance 入口 ˈentrəns 🚪
4 餐厅 ingredient 烹饪原料 ɪnˈɡriːdiənt 🧈 reservation 提前订位 ˌrezərˈveɪʃən 📆 menu 点餐菜单 ˈmenjuː 📋 waiter 服务员 ˈweɪtər 🤵
4 服务 pharmacy 药店 ˈfɑrməsi 💊 bank 银行 bæŋk 🏦 garage 汽车修理厂 ɡəˈrɑʒ 🛠️ airport 机场 ˈerpɔrt ✈️
4 学习 subject 学科 ˈsʌbdʒekt 📘 exam 考试 ɪɡˈzæm 📝 uniform 校服 ˈjuːnɪfɔrm 👔 timetable 课程表 ˈtaɪmteɪbəl 🗓️
4 通讯 message 短消息 ˈmesɪdʒ 💬 address 收件地址 əˈdres 📍 stamp 邮票 stæmp 🎟️ signature 本人签名 ˈsɪɡnətʃər 🖋️
4 健康 appointment 预约时间 əˈpɔɪntmənt 🕘 temperature 体温 ˈtemprətʃər 🌡️ medicine 药物 ˈmedɪsən 💊 accident 意外事故 ˈæksɪdənt 💥
4 购物 borrow 借入 ˈbɑroʊ 🤲 sell 出售 sel 🏪 compare 比较价格 kəmˈper ⚖️ deliver 送货 dɪˈlɪvər 📦
4 形容词 expensive 价格昂贵 ɪkˈspensɪv 💎 crowded 人多拥挤 ˈkraʊdɪd 🚇 dangerous 有危险 ˈdeɪndʒərəs ⚠️ quiet 安静 ˈkwaɪət 🤫
4 环境 pollution 环境污染 pəˈluːʃən 🏭 energy 能源 ˈenərdʒi ⚡ rubbish 垃圾 ˈrʌbɪʃ 🗑️ recycle 回收利用 ˌriːˈsaɪkəl ♻️
`.trim().split('\n').flatMap(line=>{
  const [level,category,...items]=line.split(/\s+/)
  return Array.from({length:4},(_,i)=>{
    const [word,zh,phonetic,emoji]=items.slice(i*4,i*4+4)
    return {word,zh,phonetic,emoji,category,level:+level}
  })
})
if(typeof module!=='undefined') module.exports=words
