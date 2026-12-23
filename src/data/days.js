// 24 天知識資料庫
//
// 每一天的欄位：
//   icon   門後圖示，名稱見 icons.js
//   image  自訂彈窗圖片（建議 5:2），例如 'images/day01.jpg'，檔案放在 public/images/；留空則用底圖局部
//   crop   底圖局部：x, y = 中心點、w = 寬度（單位為底圖像素 908 × 1636）
//   各語言  title 標題｜lead 導言｜body 段落陣列｜figures [數字, 說明]｜fun 冷知識
// 某天內容還沒寫好時，可用 ...todo('中文標題', '德文標題', '英文標題') 暫時佔位。
export const todo = (zh, de, en) => ({ placeholder: true, 'zh-TW': { title: zh }, de: { title: de }, en: { title: en } });

export const DAYS = {
  1: {
    icon: 'ice', image: '', crop: { x: 330, y: 1190, w: 520 },
    'zh-TW': {
      title: 'ICE 列車的誕生',
      lead: '1991 年 6 月 2 日，德國正式進入高速鐵路時代。',
      body: [
        '故事要從實驗列車 InterCityExperimental（後稱 ICE-V）說起。1988 年 5 月 1 日，它在漢諾威–符茲堡高速新線上跑出時速 406.9 公里，成為當時輪軌列車的世界紀錄。',
        '三年後，第一代 ICE 投入定期營運，首條路線由漢堡經法蘭克福開往慕尼黑。白色車身配上一道紅色腰線，從此成為德國鐵路最鮮明的形象。',
      ],
      figures: [['1991', '開始定期營運'], ['406.9 km/h', '1988 年 ICE-V 試驗紀錄'], ['280 km/h', '第一代 ICE 最高速度']],
      fun: 'ICE 是 Intercity-Express 的縮寫，所以在德國說「我搭 ICE」，跟冰一點關係都沒有。',
    },
    de: {
      title: 'Die Geburt des ICE',
      lead: 'Am 2. Juni 1991 begann in Deutschland das Zeitalter des Hochgeschwindigkeitsverkehrs.',
      body: [
        'Den Anfang machte der Versuchszug InterCityExperimental, später ICE-V genannt. Am 1. Mai 1988 erreichte er auf der Neubaustrecke Hannover–Würzburg 406,9 km/h, damals Weltrekord für Rad-Schiene-Fahrzeuge.',
        'Drei Jahre später startete der ICE 1 im Linienverkehr, zunächst von Hamburg über Frankfurt nach München. Der weiße Zug mit dem roten Streifen wurde zum Gesicht der deutschen Bahn.',
      ],
      figures: [['1991', 'Start im Linienverkehr'], ['406,9 km/h', 'Rekord des ICE-V 1988'], ['280 km/h', 'Höchstgeschwindigkeit des ICE 1']],
      fun: 'ICE steht für Intercity-Express. Mit Eis hat der Name nichts zu tun, auch wenn englischsprachige Gäste gern schmunzeln.',
    },
    en: {
      title: 'The birth of the ICE',
      lead: 'On 2 June 1991, Germany entered the high-speed rail era.',
      body: [
        'It began with a test train, the InterCityExperimental, later called ICE-V. On 1 May 1988 it reached 406.9 km/h on the new Hanover–Würzburg line, a world record for wheel-on-rail trains at the time.',
        'Three years later the ICE 1 entered regular service, first running from Hamburg via Frankfurt to Munich. The white train with its red stripe became the face of German rail.',
      ],
      figures: [['1991', 'Regular service begins'], ['406.9 km/h', 'ICE-V record in 1988'], ['280 km/h', 'Top speed of the ICE 1']],
      fun: 'ICE stands for Intercity-Express. It has nothing to do with frozen water, however wintry the ride.',
    },
  },
  2: {
    icon: 'station', image: '', crop: { x: 300, y: 720, w: 560 },
    'zh-TW': {
      title: '德國最大的中央車站',
      lead: '答案取決於你怎麼量：論面積是萊比錫，論旅客是漢堡。',
      body: [
        '萊比錫中央車站於 1915 年完工，占地約 83,000 平方公尺，正面寬 298 公尺，常被稱為歐洲面積最大的終端式車站。它當年由普魯士與薩克森兩家邦有鐵路共用，因此蓋了兩座對稱的入口大廳，各管一半。',
        '若比人潮，漢堡中央車站才是全德最繁忙的車站，每天約有五十萬人進出。首都的柏林中央車站則以 2006 年啟用的立體交叉月台聞名，南北向與東西向列車在不同樓層交會。',
      ],
      figures: [['約 83,000 m²', '萊比錫站占地面積'], ['298 m', '萊比錫站正面寬度'], ['約 50 萬人', '漢堡站每日人次']],
      fun: '萊比錫站內有一座「博物館月台」，停放著歷史列車，等車時就能免費看展。',
    },
    de: {
      title: 'Deutschlands größter Hauptbahnhof',
      lead: 'Es kommt darauf an, wie man misst: Nach Fläche gewinnt Leipzig, nach Reisenden Hamburg.',
      body: [
        'Der Leipziger Hauptbahnhof wurde 1915 vollendet. Mit rund 83.000 Quadratmetern Grundfläche und einer 298 Meter breiten Fassade gilt er als flächenmäßig größter Kopfbahnhof Europas. Weil ihn sich die preußische und die sächsische Staatsbahn teilten, bekam er zwei spiegelgleiche Eingangshallen.',
        'Die meisten Menschen zählt dagegen Hamburg: Rund eine halbe Million nutzt den Hauptbahnhof täglich. Der Berliner Hauptbahnhof, 2006 eröffnet, ist berühmt für seine Gleise auf mehreren Ebenen, auf denen sich Nord-Süd- und Ost-West-Verkehr kreuzen.',
      ],
      figures: [['ca. 83.000 m²', 'Grundfläche in Leipzig'], ['298 m', 'Breite der Fassade'], ['ca. 500.000', 'Menschen täglich in Hamburg']],
      fun: 'Leipzig hat ein Museumsgleis mit historischen Zügen. So wird das Warten zum kostenlosen Museumsbesuch.',
    },
    en: {
      title: "Germany's largest main station",
      lead: 'It depends how you measure: Leipzig wins on floor area, Hamburg on passengers.',
      body: [
        'Leipzig Hauptbahnhof was completed in 1915. With about 83,000 square metres of floor area and a façade 298 metres wide, it is often called the largest terminus in Europe by area. The Prussian and Saxon state railways shared it, so it was given two matching entrance halls.',
        'For crowds, look to Hamburg, where roughly half a million people pass through every day. Berlin Hauptbahnhof, opened in 2006, is known for its stacked platforms, where north–south and east–west trains cross on different levels.',
      ],
      figures: [['about 83,000 m²', 'Floor area in Leipzig'], ['298 m', 'Width of the façade'], ['about 500,000', 'People a day in Hamburg']],
      fun: 'Leipzig keeps historic trains on a museum track, so waiting for a connection can double as a free exhibition.',
    },
  },
  3: {
    icon: 'mug', image: '', crop: { x: 730, y: 1190, w: 356 },
    'zh-TW': {
      title: '熱紅酒與火車旅行',
      lead: '十二月的德國，搭火車追聖誕市集是一種全民運動。',
      body: [
        '許多城市的聖誕市集就在車站步行範圍內，喝了熱紅酒也不必開車，火車自然成為最理想的交通工具。德勒斯登的 Striezelmarkt 可追溯至 1434 年，紐倫堡的 Christkindlesmarkt 則是最知名的市集之一。',
        '熱紅酒（Glühwein）以紅酒加入肉桂、丁香、八角與柑橘皮慢慢加熱。祕訣是不能煮沸，因為酒精在約 78 °C 就會開始大量揮發，香料也會變苦。',
      ],
      figures: [['1434', '德勒斯登市集首次記載'], ['78 °C', '加熱時別超過這個溫度'], ['7 %', '熱紅酒的最低酒精濃度']],
      fun: '市集的馬克杯要付押金（Pfand）。退杯拿回押金，或把當年的紀念杯帶回家，都完全合乎規矩。部分區域列車禁止飲酒，上車前請先喝完。',
    },
    de: {
      title: 'Glühwein und Bahnreisen',
      lead: 'Im Dezember wird die Fahrt zum Weihnachtsmarkt zum Volkssport, am besten mit dem Zug.',
      body: [
        'Viele Weihnachtsmärkte liegen nur wenige Gehminuten vom Bahnhof entfernt. Und wer Glühwein trinkt, lässt das Auto ohnehin stehen. Der Dresdner Striezelmarkt geht auf das Jahr 1434 zurück, der Nürnberger Christkindlesmarkt zählt zu den bekanntesten überhaupt.',
        'Für Glühwein wird Rotwein mit Zimt, Nelken, Sternanis und Zitrusschalen langsam erhitzt. Kochen darf er nicht: Ab etwa 78 °C verfliegt der Alkohol, und die Gewürze werden bitter.',
      ],
      figures: [['1434', 'Erste Erwähnung des Striezelmarkts'], ['78 °C', 'Heißer sollte er nicht werden'], ['7 %', 'Mindestalkoholgehalt von Glühwein']],
      fun: 'Auf die Tasse gibt es Pfand. Zurückgeben oder als Andenken behalten, beides ist erlaubt. In manchen Regionalzügen gilt Alkoholverbot, also bitte vorher austrinken.',
    },
    en: {
      title: 'Mulled wine by rail',
      lead: 'In December, taking the train to a Christmas market is practically a national sport.',
      body: [
        'Many markets are a short walk from the station, and nobody drinking Glühwein should be driving anyway. Dresden’s Striezelmarkt dates back to 1434, and Nuremberg’s Christkindlesmarkt is among the most famous of all.',
        'Glühwein is red wine warmed slowly with cinnamon, cloves, star anise and citrus peel. The trick is never to let it boil: above about 78 °C the alcohol evaporates and the spices turn bitter.',
      ],
      figures: [['1434', 'First record of the Striezelmarkt'], ['78 °C', 'Keep it below this'], ['7 %', 'Minimum alcohol content of Glühwein']],
      fun: 'You pay a deposit, or Pfand, on the mug. Return it or keep it as a souvenir; both are fine. Some regional trains ban alcohol, so finish your drink before boarding.',
    },
  },
  4: {
    icon: 'clock', image: '', crop: { x: 190, y: 660, w: 380 },
    'zh-TW': {
      title: '德鐵準點率的幽默',
      lead: '「德國人最準時」這句話，德國乘客聽了通常會先沉默三秒。',
      body: [
        '在德鐵的統計裡，晚到不滿 6 分鐘都算準點，也就是 5 分 59 秒仍然合格；被取消的班次則不列入計算。即便如此，2024 年長途列車的準點率也只有 62.5 %。',
        '主要原因是路網老舊又過於繁忙，加上大規模整修施工。隔壁的瑞士甚至會讓誤點太久的德國列車止步於邊境的巴塞爾，請旅客換乘，以免拖累自家班表。',
      ],
      figures: [['5:59', '仍算準點的最大延誤'], ['62.5 %', '2024 年長途列車準點率'], ['60 分鐘', '延誤達此時間可退 25 % 票價']],
      fun: '德國人的經典玩笑：「我的車誤點太久，結果剛好趕上了前一班。」',
    },
    de: {
      title: 'Pünktlich wie die Bahn',
      lead: '„Deutsche sind immer pünktlich.“ Bei diesem Satz schweigen Bahnreisende erst einmal drei Sekunden.',
      body: [
        'In der Statistik der Bahn gilt ein Zug als pünktlich, wenn er weniger als sechs Minuten zu spät kommt. 5 Minuten 59 sind also noch in Ordnung, und ausgefallene Züge zählen gar nicht mit. Trotzdem waren 2024 nur 62,5 Prozent der Fernzüge pünktlich.',
        'Gründe sind vor allem das alte, stark ausgelastete Netz und die vielen Baustellen. Die Schweiz lässt stark verspätete Züge aus Deutschland mitunter in Basel enden, damit der eigene Fahrplan nicht leidet.',
      ],
      figures: [['5:59', 'So spät gilt noch als pünktlich'], ['62,5 %', 'Pünktliche Fernzüge 2024'], ['60 Minuten', 'Ab hier gibt es 25 % des Fahrpreises zurück']],
      fun: 'Ein Klassiker: „Mein Zug hatte so viel Verspätung, dass ich noch den davor erwischt habe.“',
    },
    en: {
      title: 'On time, more or less',
      lead: '“Germans are always punctual.” Say it to a German rail passenger and expect three seconds of silence.',
      body: [
        'In the official statistics, a train counts as punctual if it is less than six minutes late. So 5 minutes 59 is fine, and cancelled trains are not counted at all. Even so, only 62.5 percent of long-distance trains were on time in 2024.',
        'The main causes are an ageing, crowded network and a great deal of construction work. Switzerland sometimes ends badly delayed German trains at Basel, on the border, to protect its own timetable.',
      ],
      figures: [['5:59', 'Latest a train can be and still count'], ['62.5 %', 'Long-distance punctuality in 2024'], ['60 minutes', 'Delay that earns 25 % of the fare back']],
      fun: 'A classic joke: “My train was so late that I caught the one before it.”',
    },
  },
  5: {
    icon: 'steam', image: '', crop: { x: 600, y: 1170, w: 440 },
    'zh-TW': {
      title: '仍在奔馳的百年蒸汽火車',
      lead: '在德國，蒸汽火車不只活在博物館，有些至今仍按班表載客。',
      body: [
        '哈茨窄軌鐵路（HSB）的蒸汽列車幾乎每天噴著白煙，開上海拔 1,141 公尺的布羅肯峰，車站就設在 1,125 公尺處。路網全長約 140 公里，車隊中最年長的機車製造於 1897 年。冬季整座山覆滿白雪，是最迷人的搭乘時節。',
        '畫面上的黑色機車編號 18 201，由麥寧根機廠於 1961 年改造完成，1972 年曾跑出時速 182.4 公里。麥寧根的蒸汽機車工廠至今仍在維修來自各地的老火車。',
      ],
      figures: [['1,125 m', '布羅肯車站海拔'], ['約 140 km', '哈茨窄軌鐵路全長'], ['182.4 km/h', '18 201 號於 1972 年的速度']],
      fun: '德國的蒸汽火車迷常在鐵道旁守候數小時，只為拍下零下低溫中那道特別濃的白煙。',
    },
    de: {
      title: 'Dampfloks, die noch immer fahren',
      lead: 'In Deutschland stehen Dampfloks nicht nur im Museum. Manche fahren bis heute nach Fahrplan.',
      body: [
        'Die Harzer Schmalspurbahnen schicken fast täglich Dampfzüge auf den 1.141 Meter hohen Brocken, dessen Bahnhof auf 1.125 Metern liegt. Das Netz ist rund 140 Kilometer lang, die älteste Lok im Bestand stammt von 1897. Am schönsten ist die Fahrt im Winter, wenn der Berg tief verschneit ist.',
        'Die schwarze Lok im Bild trägt die Nummer 18 201. Sie entstand 1961 durch einen Umbau im Werk Meiningen und erreichte 1972 eine Geschwindigkeit von 182,4 km/h. Im Dampflokwerk Meiningen werden bis heute historische Lokomotiven instand gesetzt.',
      ],
      figures: [['1.125 m', 'Höhe des Bahnhofs Brocken'], ['ca. 140 km', 'Netz der Harzer Schmalspurbahnen'], ['182,4 km/h', 'Tempo der 18 201 im Jahr 1972']],
      fun: 'Dampflokfans warten oft stundenlang an der Strecke. Bei Minusgraden ist die weiße Dampffahne nämlich besonders dicht.',
    },
    en: {
      title: 'Steam engines still at work',
      lead: 'In Germany, steam locomotives are not just museum pieces. Some still run to a timetable.',
      body: [
        'The Harz Narrow Gauge Railways send steam trains almost daily up the Brocken, a 1,141-metre peak with a station at 1,125 metres. The network is about 140 kilometres long, and its oldest locomotive was built in 1897. Winter, with the mountain deep in snow, is the best time to ride.',
        'The black engine in the picture is number 18 201. It was created in a 1961 rebuild at the Meiningen works and reached 182.4 km/h in 1972. The Meiningen steam locomotive works still repairs historic engines today.',
      ],
      figures: [['1,125 m', 'Altitude of Brocken station'], ['about 140 km', 'Harz narrow-gauge network'], ['182.4 km/h', 'Speed of 18 201 in 1972']],
      fun: 'Steam fans will wait beside the track for hours, because the white plume is thickest when it is below freezing.',
    },
  },

  6: {
    icon: 'gift', image: '', crop: { x: 640, y: 780, w: 480 },
    'zh-TW': {
      title: '尼古拉斯節與蒸汽列車',
      lead: '今天早上，德國孩子起床第一件事是檢查自己的靴子。',
      body: [
        '12 月 5 日晚上，孩子們把靴子擦乾淨放在門口，等聖尼古拉斯趁夜裝進堅果、橘子和巧克力。這位聖人的原型是 4 世紀的米拉主教尼古拉斯，以樂善好施聞名。',
        '鐵道迷也有自己的慶祝方式。每到這個時節，許多保存鐵道會開出「尼古拉斯列車」（Nikolausfahrt）：老蒸汽火車拉著暖烘烘的車廂，聖尼古拉斯沿著走道發送小禮物。',
      ],
      figures: [['12 月 5 日', '擺出靴子的夜晚'], ['12 月 6 日', '聖尼古拉斯節'], ['4 世紀', '主教尼古拉斯的年代']],
      fun: '靴子一定要擦亮。據說聖尼古拉斯不在髒靴子裡放糖果，他的隨從魯普雷希特還可能留下一根樹枝。',
    },
    de: {
      title: 'Nikolaustag unter Dampf',
      lead: 'Heute Morgen schauen Kinder in ganz Deutschland zuerst in ihre Stiefel.',
      body: [
        'Am Abend des 5. Dezember stellen sie die geputzten Stiefel vor die Tür. Über Nacht füllt der Nikolaus sie mit Nüssen, Mandarinen und Schokolade. Vorbild ist Bischof Nikolaus von Myra, der im 4. Jahrhundert lebte und für seine Freigebigkeit bekannt war.',
        'Eisenbahnfans feiern auf ihre Weise. Viele Museumsbahnen bieten Nikolausfahrten an: Eine alte Dampflok zieht geheizte Wagen, und der Nikolaus geht mit kleinen Geschenken durch den Zug.',
      ],
      figures: [['5. Dezember', 'Der Abend, an dem die Stiefel rausgestellt werden'], ['6. Dezember', 'Nikolaustag'], ['4. Jahrhundert', 'Lebenszeit des Bischofs Nikolaus']],
      fun: 'Putzen lohnt sich: In schmutzige Stiefel kommt angeblich nichts hinein. Oder Knecht Ruprecht lässt eine Rute da.',
    },
    en: {
      title: 'St Nicholas Day under steam',
      lead: 'This morning, children across Germany check their boots before anything else.',
      body: [
        'On the evening of 5 December they put freshly polished boots by the door. Overnight, St Nicholas fills them with nuts, mandarins and chocolate. He is based on Nicholas, the 4th-century bishop of Myra, who was known for his generosity.',
        'Rail fans celebrate in their own way. Many heritage railways run Nikolausfahrten, or St Nicholas trains: an old steam engine pulls heated carriages while the saint walks through handing out small gifts.',
      ],
      figures: [['5 December', 'The night the boots go out'], ['6 December', 'St Nicholas Day'], ['4th century', 'When Bishop Nicholas lived']],
      fun: 'Polishing matters. Dirty boots are said to stay empty, or to receive a twig from his gruff helper, Knecht Ruprecht.',
    },
  },
  7: {
    icon: 'steam', image: '', crop: { x: 600, y: 1170, w: 440 },
    'zh-TW': {
      title: '1835 年，德國第一條鐵路',
      lead: '今天是德國鐵路的生日：1835 年 12 月 7 日，「老鷹號」從紐倫堡出發。',
      body: [
        '巴伐利亞路德維希鐵路連接紐倫堡與菲爾特，全長約 6 公里。蒸汽機車「老鷹號」（Adler）由英國史蒂芬生公司製造，拆解後從紐卡索運來，連第一位司機威廉・威爾森也是英國人。',
        '不過煤炭昂貴，老鷹號起初每天只跑少數班次，其他車廂仍由馬匹在鐵軌上拉。據說威爾森的薪水比鐵路公司的主管還高，畢竟全德國只有他會開。',
      ],
      figures: [['1835', '12 月 7 日正式通車'], ['約 6 km', '紐倫堡到菲爾特'], ['1 位', '會開火車的司機']],
      fun: '德國鐵路最早的貨運紀錄之一，是 1836 年運往菲爾特的兩桶啤酒。',
    },
    de: {
      title: '1835: die erste deutsche Eisenbahn',
      lead: 'Heute hat die Eisenbahn in Deutschland Geburtstag: Am 7. Dezember 1835 fuhr der „Adler“ in Nürnberg los.',
      body: [
        'Die Bayerische Ludwigsbahn verband Nürnberg und Fürth auf rund sechs Kilometern. Die Dampflok „Adler“ stammte aus der englischen Fabrik von Stephenson und kam in Einzelteilen aus Newcastle. Auch der erste Lokführer, William Wilson, war Engländer.',
        'Kohle war teuer, deshalb fuhr der Adler anfangs nur wenige Male am Tag. Die übrigen Wagen wurden von Pferden über die Schienen gezogen. Wilson soll mehr verdient haben als der Direktor der Bahn. Schließlich konnte nur er die Lok fahren.',
      ],
      figures: [['1835', 'Eröffnung am 7. Dezember'], ['ca. 6 km', 'Von Nürnberg nach Fürth'], ['1', 'Lokführer im ganzen Land']],
      fun: 'Zu den ersten Frachtgütern der deutschen Bahngeschichte gehörten 1836 zwei Fässer Bier für Fürth.',
    },
    en: {
      title: '1835: Germany’s first railway',
      lead: 'German rail has its birthday today: on 7 December 1835, the “Adler” set off from Nuremberg.',
      body: [
        'The Bavarian Ludwig Railway linked Nuremberg and Fürth, about six kilometres apart. Its steam engine, the Adler, or “Eagle”, was built by Stephenson’s works in England and shipped from Newcastle in parts. The first driver, William Wilson, was English too.',
        'Coal was expensive, so at first the Adler made only a few trips a day, while horses pulled the other carriages along the rails. Wilson is said to have earned more than the railway’s director. After all, nobody else could drive the engine.',
      ],
      figures: [['1835', 'Opened on 7 December'], ['about 6 km', 'Nuremberg to Fürth'], ['1', 'Train driver in the country']],
      fun: 'Among the earliest freight on German rails were two barrels of beer, sent to Fürth in 1836.',
    },
  },
  8: {
    icon: 'clock', image: '', crop: { x: 190, y: 660, w: 380 },
    'zh-TW': {
      title: '鐵路如何統一了德國時間',
      lead: '19 世紀的德國，每座城市都有自己的時間。',
      body: [
        '從前各地依太陽位置校時，正午因此各不相同：慕尼黑的鐘比柏林慢約 7 分鐘。走路或搭馬車時沒人在意，火車出現後，時刻表卻成了惡夢。',
        '1891 年，老元帥毛奇在帝國議會大力主張全國統一時間。1893 年 4 月 1 日，中歐時間成為德國的法定時間，以東經 15 度為準，這條經線正好穿過邊境城市格爾利茨。',
      ],
      figures: [['1893', '全國統一時間'], ['約 7 分鐘', '慕尼黑與柏林的舊時差'], ['東經 15°', '中歐時間的基準線']],
      fun: '新法從 4 月 1 日愚人節開始實施，但這次德國人是認真的。',
    },
    de: {
      title: 'Wie die Bahn die Uhrzeit vereinheitlichte',
      lead: 'Im 19. Jahrhundert hatte in Deutschland jede Stadt ihre eigene Zeit.',
      body: [
        'Früher richteten sich die Uhren nach dem Sonnenstand, und Mittag war überall ein wenig anders. In München gingen sie rund sieben Minuten nach der Berliner Zeit. Zu Fuß oder in der Kutsche störte das niemanden, für Fahrpläne wurde es zum Albtraum.',
        '1891 warb der alte Feldmarschall Moltke im Reichstag für eine einheitliche Zeit. Am 1. April 1893 wurde die Mitteleuropäische Zeit Gesetz. Sie richtet sich nach dem 15. Längengrad, der durch Görlitz verläuft.',
      ],
      figures: [['1893', 'Einheitliche Zeit im ganzen Reich'], ['ca. 7 Minuten', 'Alter Unterschied zwischen München und Berlin'], ['15° Ost', 'Bezugslinie der Mitteleuropäischen Zeit']],
      fun: 'Das Gesetz trat ausgerechnet am 1. April in Kraft. Es war trotzdem ernst gemeint.',
    },
    en: {
      title: 'How railways unified German time',
      lead: 'In the 19th century, every German town kept its own time.',
      body: [
        'Clocks once followed the sun, so noon came at a slightly different moment everywhere. Munich ran about seven minutes behind Berlin. On foot or by coach nobody minded, but for timetables it was a nightmare.',
        'In 1891 the elderly Field Marshal Moltke argued in the Reichstag for a single national time. On 1 April 1893, Central European Time became law. It is based on the 15th meridian east, which passes through the border town of Görlitz.',
      ],
      figures: [['1893', 'One time for the whole country'], ['about 7 minutes', 'Old gap between Munich and Berlin'], ['15° east', 'Reference line for Central European Time']],
      fun: 'The law took effect on April Fools’ Day. It was meant seriously all the same.',
    },
  },
  9: {
    icon: 'mug', image: '', crop: { x: 330, y: 1190, w: 520 },
    'zh-TW': {
      title: '列車餐車裡的德國味',
      lead: '窗外雪景飛馳，桌上一盤咖哩香腸，這是德式旅行的小確幸。',
      body: [
        '德國的餐車歷史可追溯到 1880 年，當時柏林到貝布拉之間出現了第一節餐車。1916 年，知名的 Mitropa 公司成立，數十年間供應列車上的餐點與臥鋪，戰後在東德仍沿用這個名字。',
        '今天的 ICE 多半設有餐車（Bordrestaurant）或簡餐吧（Bordbistro）。最具代表性的咖哩香腸，相傳是赫塔・霍伊維爾於 1949 年在柏林發明的。',
      ],
      figures: [['1880', '德國第一節餐車'], ['1916', 'Mitropa 成立'], ['1949', '柏林咖哩香腸誕生']],
      fun: '訂不到座位時，不少老乘客會直接走向餐車。不過禮貌上請記得點餐，別只占位子。',
    },
    de: {
      title: 'Zu Gast im Bordrestaurant',
      lead: 'Draußen fliegt der Schnee vorbei, auf dem Tisch steht eine Currywurst: kleines Reiseglück auf Schienen.',
      body: [
        'Der erste Speisewagen in Deutschland fuhr 1880 zwischen Berlin und Bebra. 1916 wurde die Mitropa gegründet, die jahrzehntelang Speise- und Schlafwagen betrieb. In der DDR blieb der Name auch nach dem Krieg erhalten.',
        'Heute haben die meisten ICE ein Bordrestaurant oder ein Bordbistro. Der Klassiker auf der Karte, die Currywurst, soll 1949 von Herta Heuwer in Berlin erfunden worden sein.',
      ],
      figures: [['1880', 'Erster Speisewagen in Deutschland'], ['1916', 'Gründung der Mitropa'], ['1949', 'Geburtsjahr der Berliner Currywurst']],
      fun: 'Wer keinen Sitzplatz findet, geht gern ins Bordrestaurant. Der Anstand gebietet allerdings, auch etwas zu bestellen.',
    },
    en: {
      title: 'Dining on board',
      lead: 'Snow rushing past the window, a currywurst on the table: one of the small joys of German rail travel.',
      body: [
        'Germany’s first dining car ran between Berlin and Bebra in 1880. In 1916 the famous Mitropa company was founded, and for decades it ran dining and sleeping cars. The name lived on in East Germany after the war.',
        'Most ICE trains today have a Bordrestaurant or a smaller Bordbistro. The star of the menu, the currywurst, is said to have been invented by Herta Heuwer in Berlin in 1949.',
      ],
      figures: [['1880', 'First dining car in Germany'], ['1916', 'Mitropa founded'], ['1949', 'Berlin’s currywurst is born']],
      fun: 'Passengers without a seat often head for the restaurant car. It is good manners to order something, though.',
    },
  },
  10: {
    icon: 'ticket', image: '', crop: { x: 330, y: 1190, w: 520 },
    'zh-TW': {
      title: 'BahnCard：德國人的省錢神卡',
      lead: '打開德國通勤族的皮夾或手機，很可能會看到這張卡。',
      body: [
        'BahnCard 於 1992 年 10 月 1 日推出，買一張年卡，全年購票都能享折扣。名稱裡的數字就是答案：BahnCard 25 打 75 折，BahnCard 50 的彈性票半價，BahnCard 100 則一整年幾乎不必再買票。',
        '2002 年票價改革時，德鐵取消了 BahnCard 50，結果引發強烈反彈，隔年只好恢復。這段往事至今仍是「千萬別惹德國乘客」的經典案例。',
      ],
      figures: [['1992', '首次推出'], ['25／50／100', '三種折扣等級'], ['2003', 'BahnCard 50 回歸']],
      fun: '德國人的旅行對話常從這句開始：「你有 BahnCard 嗎？」回答幾乎等於自我介紹。',
    },
    de: {
      title: 'Die BahnCard',
      lead: 'Ein Blick in deutsche Geldbörsen oder Handys, und schon ist sie da: die BahnCard.',
      body: [
        'Seit dem 1. Oktober 1992 gibt es mit der BahnCard ein Jahr lang Rabatt. Die Zahl im Namen verrät, wie viel: 25 Prozent mit der BahnCard 25, die Hälfte auf den Flexpreis mit der BahnCard 50. Mit der BahnCard 100 braucht man ein Jahr lang fast keine Fahrkarte mehr.',
        'Bei der Preisreform 2002 schaffte die Bahn die BahnCard 50 ab. Der Protest war so groß, dass sie im Jahr darauf zurückkam. Bis heute gilt das als Lehrstück darüber, womit man Fahrgäste besser nicht verärgert.',
      ],
      figures: [['1992', 'Einführung'], ['25 / 50 / 100', 'Die drei Varianten'], ['2003', 'Rückkehr der BahnCard 50']],
      fun: '„Hast du eine BahnCard?“ So beginnt in Deutschland manches Reisegespräch. Die Antwort sagt viel über einen Menschen aus.',
    },
    en: {
      title: 'The BahnCard',
      lead: 'Look into a German wallet or phone, and there is a good chance you will find one.',
      body: [
        'Introduced on 1 October 1992, the BahnCard gives a year of discounts. The number tells you how much: 25 percent off with the BahnCard 25, half off flexible fares with the BahnCard 50. With the BahnCard 100 you hardly need another ticket all year.',
        'In a 2002 fare reform, the railway scrapped the BahnCard 50. The protests were so fierce that it returned the following year, and the episode is still a lesson in what not to take away from passengers.',
      ],
      figures: [['1992', 'Launched'], ['25 / 50 / 100', 'The three versions'], ['2003', 'BahnCard 50 returns']],
      fun: '“Do you have a BahnCard?” is how many German travel chats begin. The answer says a lot about a person.',
    },
  },
  11: {
    icon: 'star', image: '', crop: { x: 454, y: 420, w: 700 },
    'zh-TW': {
      title: '夜車復興：在夢中越過國界',
      lead: '在漢堡入睡，在維也納醒來，夜車正在重新流行。',
      body: [
        '2016 年 12 月，德鐵停駛了自家的臥鋪列車，許多人以為夜車時代就此落幕。奧地利聯邦鐵路（ÖBB）卻接手了部分路線，以 Nightjet 品牌繼續營運，德國也成為這張夜間路網的重要樞紐。',
        '2023 年 12 月起，新一代 Nightjet 陸續上路，首批行駛於漢堡與維也納、因斯布魯克之間。車上的迷你艙讓獨自旅行的人也能擁有一個可以關上門的小天地。',
      ],
      figures: [['2016', '德鐵結束自營臥鋪列車'], ['2023', '新一代 Nightjet 上路'], ['3 種', '座位、簡易臥鋪、臥鋪']],
      fun: '半夜停在陌生車站時，別急著以為誤點。夜車的時刻表本來就安排了長時間停靠，免得清晨四點就把你送到目的地。',
    },
    de: {
      title: 'Die Rückkehr der Nachtzüge',
      lead: 'In Hamburg einschlafen, in Wien aufwachen: Nachtzüge sind wieder gefragt.',
      body: [
        'Im Dezember 2016 stellte die Deutsche Bahn ihre eigenen Schlafwagenzüge ein. Viele hielten die Zeit der Nachtzüge für beendet. Doch die Österreichischen Bundesbahnen übernahmen einen Teil der Strecken und fahren dort seither als Nightjet. Deutschland ist ein wichtiger Knoten in diesem Netz.',
        'Seit Dezember 2023 kommt der Nightjet der neuen Generation zum Einsatz, zuerst zwischen Hamburg, Wien und Innsbruck. In den Mini Cabins haben auch Alleinreisende ein eigenes kleines Reich mit Tür.',
      ],
      figures: [['2016', 'Ende der DB-eigenen Schlafwagen'], ['2023', 'Start des neuen Nightjet'], ['3', 'Sitz-, Liege- und Schlafwagen']],
      fun: 'Steht der Zug nachts lange an einem Bahnhof, ist das oft Absicht. So kommt niemand schon um vier Uhr früh am Ziel an.',
    },
    en: {
      title: 'The return of the night train',
      lead: 'Fall asleep in Hamburg, wake up in Vienna: night trains are back in demand.',
      body: [
        'In December 2016 Deutsche Bahn ended its own sleeper trains, and many thought the era was over. But Austria’s ÖBB took over some of the routes and has run them since under the Nightjet name, with Germany as a key hub in the network.',
        'New-generation Nightjets have been entering service since December 2023, first between Hamburg, Vienna and Innsbruck. Their mini cabins give solo travellers a small space of their own, with a door that shuts.',
      ],
      figures: [['2016', 'DB ends its own sleepers'], ['2023', 'New Nightjet enters service'], ['3', 'Seat, couchette or sleeper']],
      fun: 'A long stop at a station in the middle of the night is often deliberate. It keeps you from arriving at four in the morning.',
    },
  },
  12: {
    icon: 'candle', image: '', crop: { x: 300, y: 720, w: 560 },
    'zh-TW': {
      title: '厄爾士山脈：燈飾與窄軌火車',
      lead: '十二月的厄爾士山脈，家家戶戶的窗邊都亮著燈。',
      body: [
        '這裡曾是採礦重鎮。礦工冬天天未亮就下井，天黑了才回家，對光格外渴望，於是發展出拱形燭台（Schwibbogen）、旋轉的木製聖誕塔與胡桃鉗等工藝。',
        '蒸汽火車則為這幅景色添上最後一筆。菲希特爾山鐵路從克蘭察爾出發，沿著 17.3 公里的窄軌爬上上維森塔爾。這座小鎮海拔 914 公尺，是德國地勢最高的城鎮。',
      ],
      figures: [['1897', '菲希特爾山鐵路通車'], ['750 mm', '窄軌軌距'], ['914 m', '上維森塔爾海拔']],
      fun: '當地傳統的木製小煙人（Räuchermännchen）肚子裡放著薰香，會從嘴巴吐煙，看起來就像一台小小的蒸汽火車。',
    },
    de: {
      title: 'Erzgebirge: Lichterglanz und Schmalspurbahn',
      lead: 'Im Dezember leuchtet im Erzgebirge in fast jedem Fenster ein Licht.',
      body: [
        'Die Region lebte lange vom Bergbau. Im Winter fuhren die Bergleute vor Sonnenaufgang ein und kamen erst im Dunkeln nach Hause. Aus der Sehnsucht nach Licht entstanden Schwibbögen und Weihnachtspyramiden, dazu kam die Kunst der Nussknacker.',
        'Zum perfekten Winterbild gehört die Dampflok. Die Fichtelbergbahn fährt von Cranzahl 17,3 Kilometer hinauf nach Oberwiesenthal, das auf 914 Metern liegt und als höchstgelegene Stadt Deutschlands gilt.',
      ],
      figures: [['1897', 'Eröffnung der Fichtelbergbahn'], ['750 mm', 'Spurweite'], ['914 m', 'Höhe von Oberwiesenthal']],
      fun: 'Das Räuchermännchen hat eine Räucherkerze im Bauch und pafft aus dem Mund, fast wie eine kleine Dampflok.',
    },
    en: {
      title: 'The Ore Mountains: lights and narrow-gauge steam',
      lead: 'In December, almost every window in the Ore Mountains is lit.',
      body: [
        'This was mining country. In winter, miners went underground before sunrise and came home after dark. Their longing for light gave rise to candle arches, called Schwibbögen, and revolving wooden pyramids, alongside the region’s famous nutcrackers.',
        'A steam engine completes the scene. The Fichtelberg Railway climbs 17.3 kilometres from Cranzahl to Oberwiesenthal, which lies at 914 metres and is regarded as Germany’s highest town.',
      ],
      figures: [['1897', 'Fichtelberg Railway opens'], ['750 mm', 'Track gauge'], ['914 m', 'Altitude of Oberwiesenthal']],
      fun: 'The local wooden “smoking men” hold an incense cone in their bellies and puff from the mouth, much like tiny steam engines.',
    },
  },
  13: {
    icon: 'station', image: '', crop: { x: 300, y: 980, w: 560 },
    'zh-TW': {
      title: '萊茵河谷：最美的鐵道風景',
      lead: '有些路線值得故意搭慢車，萊茵河谷就是其中之一。',
      body: [
        '賓根到科布倫茲之間的中上游萊茵河谷，2002 年列入世界遺產。鐵路緊貼河岸蜿蜒前行，約 65 公里的路程中，古堡、葡萄園與木造小鎮接連出現，還會經過傳說中有女妖歌唱的羅蕾萊岩。',
        '同樣在 2002 年，科隆到法蘭克福的高速新線通車，趕時間的旅客從此走新線。留在河谷裡的列車慢得多，風景卻美得多。從美茵茲往科布倫茲走左岸線時，記得坐右側靠河的位子。',
      ],
      figures: [['約 65 km', '世界遺產河谷長度'], ['2002', '列入世界遺產'], ['132 m', '羅蕾萊岩高度']],
      fun: '羅蕾萊的歌聲曾讓船夫分心撞上礁石。如今分心的多半是忙著拍照、差點坐過站的乘客。',
    },
    de: {
      title: 'Die Bahnstrecke im Rheintal',
      lead: 'Auf manchen Strecken nimmt man gern den langsamen Zug. Das Rheintal gehört dazu.',
      body: [
        'Das Obere Mittelrheintal zwischen Bingen und Koblenz ist seit 2002 Welterbe. Die Bahn folgt dem Ufer dicht am Wasser. Auf rund 65 Kilometern reihen sich Burgen, Weinberge und Fachwerkstädtchen aneinander, und natürlich kommt man an der sagenumwobenen Loreley vorbei.',
        'Im selben Jahr wurde die Schnellfahrstrecke zwischen Köln und Frankfurt eröffnet. Wer es eilig hat, nimmt seitdem die neue Trasse. Im Tal geht es langsamer und schöner voran. Auf der linken Rheinstrecke von Mainz nach Koblenz sitzt man am besten rechts.',
      ],
      figures: [['ca. 65 km', 'Länge des Welterbetals'], ['2002', 'Aufnahme ins Welterbe'], ['132 m', 'Höhe der Loreley']],
      fun: 'Früher lenkte die Loreley mit ihrem Gesang die Schiffer ab. Heute verpassen Fahrgäste beim Fotografieren fast ihren Halt.',
    },
    en: {
      title: 'The Rhine Valley line',
      lead: 'Some routes are worth taking the slow train for, and the Rhine Valley is one of them.',
      body: [
        'The Upper Middle Rhine Valley, between Bingen and Koblenz, has been a World Heritage Site since 2002. The railway hugs the riverbank for about 65 kilometres of castles, vineyards and half-timbered towns, passing the legendary Lorelei rock.',
        'That same year, the high-speed line between Cologne and Frankfurt opened, and travellers in a hurry have used it ever since. Trains in the valley are slower, with far better views. From Mainz to Koblenz on the left-bank line, sit on the right.',
      ],
      figures: [['about 65 km', 'Length of the World Heritage valley'], ['2002', 'World Heritage listing'], ['132 m', 'Height of the Lorelei rock']],
      fun: 'The Lorelei’s song once distracted boatmen. These days it is passengers taking photos who nearly miss their stop.',
    },
  },
  14: {
    icon: 'ice', image: '', crop: { x: 330, y: 1190, w: 520 },
    'zh-TW': {
      title: '時速 300 公里的 ICE 3',
      lead: '畫面上那輛圓鼻子的白色列車，正是 ICE 3 家族的模樣。',
      body: [
        'ICE 3 於 2000 年投入營運。它沒有獨立的機車頭，馬達分散裝在整列車的車廂下方，因此起步更有力，也爬得上更陡的坡。',
        '2002 年通車的科隆–萊茵/美茵高速線正是為它量身打造：最大坡度達 40‰，營運時速 300 公里，比傳統高速線陡峭許多。早期車型的駕駛室後方還有觀景區，乘客能隔著玻璃越過司機的肩膀看鐵軌迎面而來。',
      ],
      figures: [['300 km/h', '德國境內營運時速'], ['40‰', '科隆–萊茵/美茵線最大坡度'], ['2000', '開始營運']],
      fun: '科隆到法蘭克福的高速線與高速公路平行。看著無限速公路上的跑車被火車超越，是這段路最大的樂趣。',
    },
    de: {
      title: 'Mit 300 km/h: der ICE 3',
      lead: 'Der weiße Zug mit der runden Nase in unserem Bild sieht aus wie ein Mitglied der ICE-3-Familie.',
      body: [
        'Der ICE 3 fährt seit 2000. Einen eigenen Triebkopf hat er nicht, die Motoren sitzen verteilt unter den Wagen. Dadurch beschleunigt er kräftiger und schafft steilere Strecken.',
        'Genau dafür wurde die 2002 eröffnete Schnellfahrstrecke Köln–Rhein/Main gebaut: bis zu 40 Promille Steigung bei 300 km/h. In den ersten Baureihen gibt es hinter dem Führerstand eine Lounge, aus der man durch eine Glasscheibe über die Schulter des Lokführers auf die Strecke blickt.',
      ],
      figures: [['300 km/h', 'Höchsttempo im deutschen Netz'], ['40 ‰', 'Größte Steigung Köln–Rhein/Main'], ['2000', 'Start im Linienverkehr']],
      fun: 'Zwischen Köln und Frankfurt verläuft die Strecke neben der Autobahn. Das größte Vergnügen: vom Sitz aus Sportwagen überholen.',
    },
    en: {
      title: 'The ICE 3 at 300 km/h',
      lead: 'The round-nosed white train in our picture has the look of the ICE 3 family.',
      body: [
        'The ICE 3 has been running since 2000. It has no separate locomotive: its motors are spread out beneath the carriages, so it accelerates harder and can climb steeper lines.',
        'The Cologne–Rhine/Main high-speed line, opened in 2002, was built with this in mind, with gradients of up to 4 percent at 300 km/h. On early versions, a lounge behind the cab lets passengers look through a glass screen, over the driver’s shoulder, at the track ahead.',
      ],
      figures: [['300 km/h', 'Top speed in German service'], ['4 %', 'Steepest gradient, Cologne–Rhine/Main'], ['2000', 'Entered service']],
      fun: 'Between Cologne and Frankfurt the line runs beside the autobahn. The great pleasure is overtaking sports cars from your seat.',
    },
  },
  15: {
    icon: 'steam', image: '', crop: { x: 600, y: 1170, w: 440 },
    'zh-TW': {
      title: '聖誕樹下的模型火車',
      lead: '對許多德國家庭來說，繞著聖誕樹跑的小火車，才是過節的聲音。',
      body: [
        '德國的模型火車傳奇始於格平根的梅爾克林（Märklin）。這家 1859 年創立的玩具商，1891 年在萊比錫展會推出可持續擴充的鐵道系統，並採用統一軌距。於是每年聖誕節，都有理由再添一節車廂。',
        '最受歡迎的 H0 比例為 1:87。漢堡的「微縮景觀世界」（Miniatur Wunderland）更把興趣發揮到極致：超過 16 公里的軌道上，約有 1,200 列小火車奔馳，是金氏世界紀錄認證的全球最大模型鐵道。',
      ],
      figures: [['1:87', 'H0 模型比例'], ['16 km 以上', '微縮景觀世界軌道長度'], ['約 1,200 列', '微縮景觀世界的列車']],
      fun: '傳統分工是這樣的：禮物送給孩子，組裝由爸爸或爺爺負責，孩子則等著輪到自己玩。',
    },
    de: {
      title: 'Die Modelleisenbahn unterm Weihnachtsbaum',
      lead: 'In vielen Familien klingt Weihnachten nach einer kleinen Bahn, die um den Baum fährt.',
      body: [
        'Die Erfolgsgeschichte begann bei Märklin in Göppingen. Der 1859 gegründete Spielzeughersteller stellte 1891 auf der Leipziger Messe eine Bahn mit genormter Spurweite vor, die sich immer weiter ausbauen ließ. So gab es jedes Jahr zu Weihnachten einen Grund für einen neuen Wagen.',
        'Am beliebtesten ist heute die Baugröße H0 im Maßstab 1:87. Das Miniatur Wunderland in Hamburg treibt die Leidenschaft auf die Spitze: Auf mehr als 16 Kilometern Gleis fahren rund 1.200 Züge. Laut Guinness ist es die größte Modelleisenbahn der Welt.',
      ],
      figures: [['1:87', 'Maßstab der Baugröße H0'], ['über 16 km', 'Gleise im Miniatur Wunderland'], ['ca. 1.200', 'Züge im Miniatur Wunderland']],
      fun: 'Die klassische Aufgabenteilung: Das Kind bekommt die Bahn, Papa oder Opa baut sie auf, und das Kind wartet, bis es auch mal darf.',
    },
    en: {
      title: 'Model trains under the tree',
      lead: 'In many German homes, Christmas sounds like a little train circling the tree.',
      body: [
        'The story began with Märklin in Göppingen. Founded in 1859, the toy maker presented a railway with a standard track gauge at the Leipzig fair in 1891. It could be extended again and again, so every Christmas brought a reason to add another carriage.',
        'The most popular size today is H0, at a scale of 1:87. Hamburg’s Miniatur Wunderland takes the hobby to its limit, with about 1,200 trains on more than 16 kilometres of track. Guinness lists it as the largest model railway in the world.',
      ],
      figures: [['1:87', 'H0 scale'], ['over 16 km', 'Track at Miniatur Wunderland'], ['about 1,200', 'Trains at Miniatur Wunderland']],
      fun: 'The traditional division of labour: the child gets the train, Dad or Grandpa sets it up, and the child waits for a turn.',
    },
  },
  16: {
    icon: 'signal', image: '', crop: { x: 500, y: 1330, w: 560 },
    'zh-TW': {
      title: '德國鐵路號誌怎麼看',
      lead: '下次站在月台尾端，你也能看懂司機看到的訊息。',
      body: [
        '老式的臂木號誌最直觀：橫臂水平代表停車，斜向上揚代表通行。現代燈號則以顏色表示：紅燈停車，綠燈通行，黃燈提醒前方的號誌可能要求停車。',
        '火車煞車距離很長，所以主號誌前方通常約 1,000 公尺處設有預告號誌。時速超過 160 公里時，司機來不及可靠辨識路旁燈號，因此高速列車會把行車指示直接顯示在駕駛台上。',
      ],
      figures: [['紅色', '停車'], ['約 1,000 m', '預告號誌的常見距離'], ['160 km/h', '超過此速度需駕駛室號誌']],
      fun: '這個月曆也遵守號誌規則：門上亮綠燈可以開，亮紅燈就請在月台稍候。',
    },
    de: {
      title: 'Signale richtig lesen',
      lead: 'Wer das nächste Mal am Ende des Bahnsteigs steht, kann mitlesen, was der Lokführer sieht.',
      body: [
        'Am anschaulichsten sind die alten Formsignale: Steht der Flügel waagerecht, heißt das Halt. Zeigt er schräg nach oben, ist die Fahrt frei. Lichtsignale arbeiten mit Farben: Rot bedeutet Halt, Grün Fahrt, und Gelb kündigt an, dass am nächsten Signal Halt zu erwarten ist.',
        'Züge haben lange Bremswege. Deshalb steht meist rund 1.000 Meter vor dem Hauptsignal ein Vorsignal. Über 160 km/h lassen sich Signale am Gleis nicht mehr zuverlässig erkennen. Schnelle Züge bekommen ihre Anweisungen darum direkt auf den Führerstand.',
      ],
      figures: [['Rot', 'Halt'], ['ca. 1.000 m', 'Üblicher Abstand des Vorsignals'], ['160 km/h', 'Darüber gilt die Anzeige im Führerstand']],
      fun: 'Auch dieser Kalender hält sich an die Regeln: Bei Grün darf geöffnet werden, bei Rot heißt es am Bahnsteig warten.',
    },
    en: {
      title: 'Reading German railway signals',
      lead: 'Next time you stand at the end of a platform, you can read what the driver sees.',
      body: [
        'The old semaphore signals are the easiest: a horizontal arm means stop, an arm pointing up at an angle means go. Light signals use colours. Red is stop, green is go, and yellow warns that the next signal may be at stop.',
        'Trains need a long distance to brake, so a distant signal usually stands about 1,000 metres before the main one. Above 160 km/h, drivers cannot reliably read signals beside the track, so fast trains show the instructions in the cab.',
      ],
      figures: [['Red', 'Stop'], ['about 1,000 m', 'Usual distance of the advance signal'], ['160 km/h', 'Above this, signals appear in the cab']],
      fun: 'This calendar follows the rules too: open on green, and wait on the platform on red.',
    },
  },
  17: {
    icon: 'ticket', image: '', crop: { x: 300, y: 980, w: 560 },
    'zh-TW': {
      title: '德國票：一張票遊遍全國',
      lead: '從北海到阿爾卑斯山，只要不趕時間，一張月票就夠了。',
      body: [
        '2022 年夏天，德國推出為期三個月的 9 歐元票，大受歡迎。2023 年 5 月 1 日，正式的「德國票」（Deutschlandticket）登場，可搭乘全國的區域列車、地鐵、電車與公車，結束了各地票價規則難懂的困擾。',
        '起初月費為 49 歐元，2026 年為 63 歐元，2027 年 1 月起調整為 66.80 歐元。它以訂閱方式販售，可按月取消，但不適用於 ICE、IC 與 EC 等長途列車。',
      ],
      figures: [['2023', '5 月 1 日上路'], ['63 €', '2026 年月費'], ['66.80 €', '2027 年 1 月起月費']],
      fun: '有人專門用這張票挑戰只搭慢車橫越德國。需要的裝備是耐心、行動電源，以及很多麵包。',
    },
    de: {
      title: 'Das Deutschlandticket',
      lead: 'Von der Nordsee bis zu den Alpen: Wer Zeit hat, braucht nur ein einziges Ticket.',
      body: [
        'Im Sommer 2022 war das 9-Euro-Ticket drei Monate lang ein riesiger Erfolg. Am 1. Mai 2023 folgte das Deutschlandticket. Es gilt bundesweit in Regionalzügen, U-Bahnen, Straßenbahnen und Bussen und erspart das Rätseln über örtliche Tarifzonen.',
        'Zum Start kostete es 49 Euro im Monat, 2026 sind es 63 Euro, ab Januar 2027 66,80 Euro. Verkauft wird es als monatlich kündbares Abo. In Fernzügen wie ICE, IC und EC gilt es nicht.',
      ],
      figures: [['2023', 'Start am 1. Mai'], ['63 €', 'Monatspreis 2026'], ['66,80 €', 'Monatspreis ab Januar 2027']],
      fun: 'Manche durchqueren damit das ganze Land nur in Regionalzügen. Zur Ausrüstung gehören Geduld, eine Powerbank und viele belegte Brote.',
    },
    en: {
      title: 'The Deutschlandticket',
      lead: 'From the North Sea to the Alps: if you have the time, one ticket is all you need.',
      body: [
        'In the summer of 2022, a three-month 9-euro ticket was a huge success. The Deutschlandticket followed on 1 May 2023. It covers regional trains, underground lines, trams and buses nationwide, sparing travellers the puzzle of local fare zones.',
        'It cost 49 euros a month at launch, costs 63 euros in 2026 and will cost 66.80 euros from January 2027. It is a subscription that can be cancelled monthly, and it is not valid on long-distance ICE, IC and EC trains.',
      ],
      figures: [['2023', 'Launched on 1 May'], ['€63', 'Monthly price in 2026'], ['€66.80', 'Monthly price from January 2027']],
      fun: 'Some people cross the entire country on regional trains alone. Essential kit: patience, a power bank and plenty of sandwiches.',
    },
  },
  18: {
    icon: 'bell', image: '', crop: { x: 190, y: 660, w: 380 },
    'zh-TW': {
      title: '車站廣播：全德國最熟悉的聲音',
      lead: '「請注意，第 5 月台……」這個聲音，每天陪著無數旅客回家。',
      body: [
        '2020 年起，愈來愈多車站響起配音員海科・格勞爾（Heiko Grauel）的聲音。他從數百位專業人選中脫穎而出，錄下約 14,000 句話，再由電腦組合成各種廣播，連臨時改道也能即時播報。',
        '德國人對廣播的感情很複雜。最怕聽到的兩個詞是「Verspätung」（誤點）與「Gleiswechsel」（更換月台），後者往往引發整群人拖著行李箱同時奔跑的壯觀場面。',
      ],
      figures: [['2020', '新聲音開始啟用'], ['約 14,000 句', '錄音素材'], ['數百位', '參加選角的專業人士']],
      fun: '早年列車上的德式英語廣播太經典，「Senk ju for träwelling」甚至成了一本暢銷幽默書的書名。',
    },
    de: {
      title: 'Bahnhofsdurchsagen: die vertrauteste Stimme im Land',
      lead: '„Achtung an Gleis 5 …“ Diese Stimme begleitet täglich unzählige Menschen nach Hause.',
      body: [
        'Seit 2020 ist an immer mehr Bahnhöfen der Sprecher Heiko Grauel zu hören. Er setzte sich unter Hunderten Profis durch und sprach rund 14.000 Sätze ein. Daraus setzt ein Computer die Ansagen zusammen, auch wenn sich kurzfristig etwas ändert.',
        'Das Verhältnis der Deutschen zu Durchsagen ist kompliziert. Besonders gefürchtet sind zwei Wörter: „Verspätung“ und „Gleiswechsel“. Letzteres setzt regelmäßig einen ganzen Bahnsteig samt Rollkoffern in Bewegung.',
      ],
      figures: [['2020', 'Start der neuen Stimme'], ['ca. 14.000', 'Eingesprochene Sätze'], ['Hunderte', 'Profis beim Casting']],
      fun: 'Die englischen Ansagen im Zug waren lange Kult. „Senk ju for träwelling“ wurde sogar zum Titel eines humorvollen Bestsellers.',
    },
    en: {
      title: 'Station announcements: a voice everyone knows',
      lead: '“Attention on platform 5…” Every day, this voice sees countless people home.',
      body: [
        'Since 2020, more and more stations have used the voice of Heiko Grauel. Chosen from hundreds of professionals, he recorded about 14,000 lines. A computer assembles them into announcements, even when plans change at short notice.',
        'Germans have a complicated relationship with these messages. Two words are especially feared: “Verspätung”, a delay, and “Gleiswechsel”, a platform change. The second regularly sends a whole crowd running with its suitcases.',
      ],
      figures: [['2020', 'New voice introduced'], ['about 14,000', 'Lines recorded'], ['Hundreds', 'Professionals at the casting']],
      fun: 'English announcements with a strong German accent became a legend. “Senk ju for träwelling” was even the title of a comic bestseller.',
    },
  },
  19: {
    icon: 'snow', image: '', crop: { x: 500, y: 1330, w: 560 },
    'zh-TW': {
      title: '冬季的鐵道除雪大作戰',
      lead: '下雪時的鐵道美如明信片，背後卻是一場大規模的後勤戰。',
      body: [
        '最脆弱的地方是道岔。雪和冰一旦卡進可動的鐵軌之間，列車就無法轉換軌道，因此德鐵有四萬八千多組道岔裝了加熱設備，天冷時會自動啟動。',
        '真正下大雪時，除雪列車與約 18,000 名除雪人員隨時待命，用鏟子和掃帚清理設備顧不到的角落。高速列車遇到嚴重積雪也可能降速，避免車底掉落的冰塊打起道碴、損壞車輛。',
      ],
      figures: [['48,000+', '裝有加熱設備的道岔'], ['約 18,000 人', '冬季除雪人力'], ['24 小時', '天冷時隨時待命']],
      fun: '1966 年的聯邦鐵路廣告自豪地說：「大家都在聊天氣，我們不聊。」這句話後來每到下雪天，都會被乘客翻出來重溫一次。',
    },
    de: {
      title: 'Winterdienst auf der Schiene',
      lead: 'Verschneite Gleise sehen aus wie auf einer Postkarte. Dahinter steckt viel Arbeit.',
      body: [
        'Am empfindlichsten sind die Weichen. Setzen sich Schnee und Eis zwischen die beweglichen Schienen, kann kein Zug mehr das Gleis wechseln. Deshalb sind mehr als 48.000 Weichen beheizt. Die Heizungen springen bei Kälte automatisch an.',
        'Bei starkem Schneefall stehen Räumfahrzeuge und rund 18.000 Einsatzkräfte bereit, die mit Schaufel und Besen dorthin gehen, wo die Technik nicht hinkommt. Schnelle Züge fahren bei viel Schnee mitunter langsamer, damit herabfallende Eisbrocken keinen Schotter aufwirbeln und Schäden anrichten.',
      ],
      figures: [['über 48.000', 'Beheizte Weichen'], ['ca. 18.000', 'Einsatzkräfte im Winterdienst'], ['24 Stunden', 'Bereitschaft bei Kälte']],
      fun: '„Alle reden vom Wetter. Wir nicht.“ So warb die Bundesbahn 1966. Bei jedem Schneefall erinnern sich Fahrgäste gern daran.',
    },
    en: {
      title: 'Keeping the tracks clear of snow',
      lead: 'Snowy tracks look like a postcard, but a great deal of work goes on behind the scenes.',
      body: [
        'Points are the weak spot. If snow and ice pack between the moving rails, trains cannot change track. That is why more than 48,000 sets of points in Germany are heated, with systems that switch on automatically in the cold.',
        'In heavy snow, clearing vehicles and about 18,000 workers stand ready, using shovels and brooms wherever machines cannot reach. High-speed trains may also slow down, so that ice falling from beneath them does not throw up ballast and cause damage.',
      ],
      figures: [['48,000+', 'Heated sets of points'], ['about 18,000', 'Winter service workers'], ['24 hours', 'On call in cold weather']],
      fun: '“Everyone talks about the weather. We don’t,” boasted a 1966 railway advert. Passengers fondly recall it whenever it snows.',
    },
  },
  20: {
    icon: 'snow', image: '', crop: { x: 454, y: 420, w: 700 },
    'zh-TW': {
      title: '楚格峰齒軌鐵路',
      lead: '德國最高峰不必攀登，搭火車就能抵達雪線之上。',
      body: [
        '巴伐利亞楚格峰鐵路於 1930 年通車，從加爾米施–帕滕基興出發，全程約 19 公里。過了山腳後坡度愈來愈陡，列車改用齒輪咬住軌道中央的齒條，最陡處達 25 %。',
        '最後一段穿越山體內部的長隧道，終點楚格峰冰原站海拔 2,588 公尺，是德國最高的火車站。從那裡再換乘纜車，就能登上 2,962 公尺的山頂，天氣好時可遠眺四個國家。',
      ],
      figures: [['2,588 m', '楚格峰冰原站海拔'], ['約 19 km', '路線全長'], ['25 %', '最大坡度']],
      fun: '山頂上有德國海拔最高的啤酒花園。火車把你送上去，啤酒決定你什麼時候下來。',
    },
    de: {
      title: 'Mit der Zahnradbahn auf die Zugspitze',
      lead: 'Auf Deutschlands höchsten Berg muss man nicht klettern. Es fährt eine Bahn in den Schnee.',
      body: [
        'Die Bayerische Zugspitzbahn wurde 1930 eröffnet und fährt von Garmisch-Partenkirchen rund 19 Kilometer weit. Wo es steil wird, greift ein Zahnrad in die Zahnstange zwischen den Schienen. Bis zu 25 Prozent Steigung schafft der Zug so.',
        'Das letzte Stück führt durch einen langen Tunnel im Berg. Der Bahnhof Zugspitzplatt liegt auf 2.588 Metern und ist der höchste Deutschlands. Von dort bringt eine Seilbahn die Gäste zum 2.962 Meter hohen Gipfel, der bei klarem Wetter Ausblick auf vier Länder bietet.',
      ],
      figures: [['2.588 m', 'Höhe des Bahnhofs Zugspitzplatt'], ['ca. 19 km', 'Länge der Strecke'], ['25 %', 'Größte Steigung']],
      fun: 'Oben wartet Deutschlands höchstgelegener Biergarten. Die Bahn bringt einen hinauf, das Bier entscheidet über die Rückfahrt.',
    },
    en: {
      title: 'The Zugspitze rack railway',
      lead: 'You do not have to climb Germany’s highest mountain. A train will take you up into the snow.',
      body: [
        'The Bavarian Zugspitze Railway opened in 1930 and runs about 19 kilometres from Garmisch-Partenkirchen. Where the slope steepens, a cogwheel grips a toothed rail between the tracks, letting the train climb gradients of up to 25 percent.',
        'The last stretch runs through a long tunnel inside the mountain. Zugspitzplatt station, at 2,588 metres, is the highest in Germany. A cable car continues to the 2,962-metre summit, where a clear day offers views of four countries.',
      ],
      figures: [['2,588 m', 'Altitude of Zugspitzplatt station'], ['about 19 km', 'Length of the line'], ['25 %', 'Steepest gradient']],
      fun: 'At the top is Germany’s highest beer garden. The train takes you up; the beer decides when you come down.',
    },
  },
  21: {
    icon: 'heart', image: '', crop: { x: 730, y: 1190, w: 356 },
    'zh-TW': {
      title: '史多倫與薑餅：車上的聖誕點心',
      lead: '十二月的德國列車上，總有人的行李袋飄出肉桂與奶油香。',
      body: [
        '德勒斯登史多倫（Stollen）撒滿糖霜，象徵襁褓中的聖嬰。中世紀的齋戒期不准使用奶油，薩克森諸侯向教宗求情，1491 年終於獲得許可，史稱「奶油信」。1730 年，薩克森選侯「強者」奧古斯特更下令烤出一個重約 1.8 噸的巨無霸。',
        '紐倫堡薑餅（Lebkuchen）則靠香料貿易起家。最高等級的 Elisenlebkuchen 規定堅果含量至少 25 %，麵粉不得超過 10 %。兩者都很耐放，是最適合帶上火車的伴手禮。',
      ],
      figures: [['1491', '教宗的「奶油信」'], ['約 1.8 噸', '1730 年的巨型史多倫'], ['25 %', 'Elisenlebkuchen 最低堅果含量']],
      fun: '正統吃法是從史多倫中間切開，吃完再把兩半合起來保存，切面才不會變乾。',
    },
    de: {
      title: 'Stollen und Lebkuchen im Reisegepäck',
      lead: 'Im Dezember duftet es im Zug fast immer irgendwo nach Zimt und Butter.',
      body: [
        'Der Dresdner Stollen mit seiner Schicht aus Puderzucker soll an das gewickelte Christkind erinnern. In der Fastenzeit war Butter lange verboten, bis der Papst sie 1491 mit dem sogenannten Butterbrief erlaubte. 1730 ließ August der Starke einen Riesenstollen von rund 1,8 Tonnen backen.',
        'Nürnberg verdankt seine Lebkuchen dem Gewürzhandel. Für die feinste Sorte, die Elisenlebkuchen, sind mindestens 25 Prozent Nüsse und höchstens 10 Prozent Mehl vorgeschrieben. Beide Gebäcke halten lange und sind damit ideale Mitbringsel.',
      ],
      figures: [['1491', 'Der päpstliche Butterbrief'], ['ca. 1,8 t', 'Riesenstollen von 1730'], ['25 %', 'Mindestanteil Nüsse in Elisenlebkuchen']],
      fun: 'Kenner schneiden den Stollen in der Mitte an und schieben die Hälften wieder zusammen. So trocknet er nicht aus.',
    },
    en: {
      title: 'Stollen and gingerbread for the journey',
      lead: 'On a German train in December, someone’s bag always smells of cinnamon and butter.',
      body: [
        'Dresden’s Stollen, under its thick layer of icing sugar, is said to represent the swaddled Christ Child. Butter was long banned during the fast before Christmas, until the pope allowed it in 1491 in the so-called Butter Letter. In 1730 Augustus the Strong had a giant loaf baked that weighed about 1.8 tonnes.',
        'Nuremberg owes its Lebkuchen, or gingerbread, to the spice trade. The finest kind, Elisenlebkuchen, must contain at least 25 percent nuts and no more than 10 percent flour. Both keep for weeks, which makes them ideal gifts to carry by train.',
      ],
      figures: [['1491', 'The pope’s Butter Letter'], ['about 1.8 t', 'Giant Stollen of 1730'], ['25 %', 'Minimum nuts in Elisenlebkuchen']],
      fun: 'Connoisseurs cut a Stollen in the middle, then push the halves back together so that it does not dry out.',
    },
  },
  22: {
    icon: 'signal', image: '', crop: { x: 500, y: 1330, w: 560 },
    'zh-TW': {
      title: '穿越海堤，前往敘爾特島',
      lead: '有一段德國鐵路，兩側都是大海。',
      body: [
        '北海的敘爾特島以沙丘、強風和茅草屋聞名，卻沒有公路通往大陸。1927 年 6 月 1 日，全長約 11 公里的興登堡海堤通車，火車從此可以直接穿越瓦登海。',
        '想開車上島的人，得在尼比爾把車開上雙層運車列車。乘客留在自己的車裡，看著海水與泥灘從窗外掠過，約 35 分鐘後抵達韋斯特蘭。冬天風大浪急時，這趟旅程格外壯觀。',
      ],
      figures: [['1927', '海堤通車'], ['約 11 km', '海堤全長'], ['約 35 分鐘', '運車列車車程']],
      fun: '坐在上層的車裡吹著側風過海，是少數你人在汽車裡、車在火車上、火車又在海上的時刻。',
    },
    de: {
      title: 'Über den Damm nach Sylt',
      lead: 'Es gibt eine Bahnstrecke in Deutschland, auf der links und rechts das Meer liegt.',
      body: [
        'Sylt ist für Dünen, Wind und Reetdachhäuser bekannt, eine Straße zum Festland gibt es nicht. Am 1. Juni 1927 wurde der rund elf Kilometer lange Hindenburgdamm eröffnet. Seitdem fahren Züge direkt durch das Wattenmeer.',
        'Wer mit dem Auto auf die Insel will, fährt in Niebüll auf einen doppelstöckigen Autozug. Man bleibt im eigenen Wagen sitzen, sieht Wasser und Watt vorbeiziehen und erreicht nach etwa 35 Minuten Westerland. Bei Wintersturm ist die Fahrt besonders eindrucksvoll.',
      ],
      figures: [['1927', 'Eröffnung des Damms'], ['ca. 11 km', 'Länge des Damms'], ['ca. 35 Minuten', 'Fahrzeit des Autozugs']],
      fun: 'Oben auf dem Autozug sitzt man in einem Auto, das auf einem Zug steht, der durchs Meer fährt. Das gibt es nicht oft.',
    },
    en: {
      title: 'Across the causeway to Sylt',
      lead: 'There is one stretch of German railway with the sea on both sides.',
      body: [
        'The North Sea island of Sylt is known for dunes, wind and thatched houses, but no road connects it to the mainland. On 1 June 1927 the Hindenburgdamm opened, a causeway about 11 kilometres long, and trains have crossed the Wadden Sea ever since.',
        'To bring a car, you drive onto a double-deck car train at Niebüll. You stay in your own seat while water and mudflats slide past, and reach Westerland in about 35 minutes. In a winter storm the crossing is especially dramatic.',
      ],
      figures: [['1927', 'Causeway opens'], ['about 11 km', 'Length of the causeway'], ['about 35 minutes', 'Car train journey']],
      fun: 'On the upper deck you are sitting in a car, on a train, in the sea. That does not happen often.',
    },
  },
  23: {
    icon: 'gift', image: '', crop: { x: 640, y: 780, w: 480 },
    'zh-TW': {
      title: '返鄉列車：回家過聖誕',
      lead: '平安夜前一天，整個德國彷彿都在路上。',
      body: [
        '聖誕節是德國人最重視的家庭節日，因此節前幾天的長途列車總是特別擁擠。行李架上塞滿包裝好的禮物，走道上有人抱著睡著的孩子，手機裡傳來同一句話：「我大概七點到。」',
        '帶孩子回家不必多花錢：14 歲以下的孩子只要有 15 歲以上的人陪同，並在訂票時登記，搭長途列車就免費。很多人也會提早訂位，畢竟站著迎接聖誕節，浪漫程度有限。',
      ],
      figures: [['0 €', '14 歲以下孩童隨行票價'], ['12 月 24 日', '傍晚起全國安靜下來'], ['2 天', '25、26 日連續國定假日']],
      fun: '月台上最溫暖的一幕，是有人舉著保溫瓶等在寒風裡。列車晚到幾分鐘，那時沒有人會計較。好吧，幾乎沒有人。',
    },
    de: {
      title: 'Mit dem Zug nach Hause zu Weihnachten',
      lead: 'Am Tag vor Heiligabend scheint ganz Deutschland unterwegs zu sein.',
      body: [
        'Weihnachten ist das wichtigste Familienfest des Jahres, und in den Tagen davor sind die Fernzüge besonders voll. In der Gepäckablage stapeln sich Geschenke, im Gang schläft ein Kind auf dem Arm, und am Telefon fällt immer derselbe Satz: „Ich bin so gegen sieben da.“',
        'Mit Kindern wird die Heimfahrt nicht teurer: Bis einschließlich 14 Jahre reisen sie im Fernverkehr kostenlos mit, wenn eine Begleitperson ab 15 Jahren dabei ist und sie bei der Buchung angegeben sind. Eine Reservierung lohnt sich, denn im Stehen ist die Vorfreude nur halb so schön.',
      ],
      figures: [['0 €', 'Für mitreisende Kinder bis 14 Jahre'], ['24. Dezember', 'Ab dem Nachmittag wird es still im Land'], ['2', 'Feiertage hintereinander']],
      fun: 'Das schönste Bild am Bahnsteig: Jemand wartet mit der Thermoskanne in der Kälte. Ein paar Minuten Verspätung nimmt dann niemand übel. Na gut, fast niemand.',
    },
    en: {
      title: 'The train home for Christmas',
      lead: 'On the day before Christmas Eve, all of Germany seems to be travelling.',
      body: [
        'Christmas is the most important family holiday of the year, and long-distance trains are especially full in the days before. Wrapped presents fill the luggage racks, a child sleeps on someone’s shoulder, and every phone call includes the same line: “I’ll be there around seven.”',
        'Bringing children costs nothing extra. Up to and including age 14, they travel free on long-distance trains with someone aged 15 or over, as long as they are entered when booking. A seat reservation is wise too, since standing takes some of the magic out of it.',
      ],
      figures: [['€0', 'For accompanied children up to 14'], ['24 December', 'The country falls quiet by evening'], ['2', 'Public holidays in a row']],
      fun: 'The loveliest sight on any platform is someone waiting in the cold with a flask of tea. Nobody minds a few minutes’ delay then. Well, almost nobody.',
    },
  },

  /* ── 第 24 天：特別版。sections 可增減；icon 對應 [4] ICONS ── */
  24: {
    icon: 'tree', final: true, image: '', crop: { x: 570, y: 760, w: 676 },
    'zh-TW': {
      title: '聖誕節的由來',
      lead: '最後一班列車已經進站。在平安夜，我們回到起點，看看這個節日如何誕生，又如何在德國長成今天的模樣。',
      sections: [
        { icon: 'star', title: '為什麼是 12 月 25 日？', body: [
          '聖誕節紀念耶穌誕生，但《聖經》並沒有記載確切日期。現存最早把 12 月 25 日列為基督誕生日的文獻，是西元 354 年的羅馬曆書，其內容可追溯至 336 年。',
          '日期的由來有兩種主要說法：一是與羅馬冬至前後的慶典、「無敵太陽神」誕辰相呼應；二是早期教會推算耶穌於 3 月 25 日受孕，九個月後便是 12 月 25 日。學者至今仍無定論。' ] },
        { icon: 'candle', title: 'Weihnachten：神聖的夜晚', body: [
          '德文的聖誕節 Weihnachten 源自中古高地德語 ze den wîhen nahten，意思是「在那些神聖的夜晚」，約於 12 世紀出現在文字記載中。',
          '宗教改革時期，馬丁・路德提倡由「聖嬰」（Christkind）在聖誕節帶來禮物，取代 12 月 6 日的聖尼古拉斯。直到今天，德國南部與西部的孩子多半等待聖嬰，北部與東部則等待聖誕老人（Weihnachtsmann）。' ] },
        { icon: 'tree', title: '聖誕樹、花圈與倒數月曆', body: [
          '在室內擺放裝飾樅樹的習俗，早期記載多來自萊茵河上游一帶，例如 1605 年的史特拉斯堡：樹上掛著紙玫瑰、蘋果與糖果。19 世紀起，這項傳統傳遍全世界。',
          '將臨期花圈由神學家維歇恩（Johann Hinrich Wichern）於 1839 年在漢堡創製，讓孩子們數著蠟燭等待聖誕。20 世紀初，格哈德・朗（Gerhard Lang）在慕尼黑推出印刷版倒數月曆，也就是你正在打開的這一種。' ] },
        { icon: 'mug', title: '聖誕市集', body: [
          '聖誕市集起源於中世紀晚期的冬季市集，讓居民在嚴冬前採買肉品與日用品。德勒斯登的 Striezelmarkt 首次記載於 1434 年，名稱來自聖誕蛋糕史多倫的古稱 Striezel。',
          '如今市集通常從 11 月下旬開到 12 月 23 日或 24 日，空氣中飄著熱紅酒、烤杏仁與薑餅的香氣，木屋裡則擺滿厄爾士山脈的胡桃鉗與木製燭台。' ] },
        { icon: 'gift', title: '平安夜怎麼過？', body: [
          '在德國，12 月 24 日的 Heiligabend 才是重頭戲。商店多在下午 2 點前打烊，城市忽然安靜下來。許多家庭這天才點亮聖誕樹，傍晚到教堂參加禮拜，在燭光中合唱〈平安夜〉。',
          '晚餐往往出奇簡單，最常見的是馬鈴薯沙拉配香腸。飯後鈴聲響起，孩子們衝進客廳拆禮物，稱為 Bescherung。真正的大餐留到 25 日，烤鵝配紫甘藍與馬鈴薯丸子；25、26 日兩天都是國定假日。' ] },
      ],
      timeline: [['336', '羅馬已於 12 月 25 日慶祝基督誕生'], ['1434', '德勒斯登 Striezelmarkt 首次記載'], ['1605', '史特拉斯堡留下裝飾聖誕樹的記錄'], ['1818', '〈平安夜〉在奧地利奧本多夫首次演唱'], ['1839', '第一個將臨期花圈在漢堡亮起']],
      wish: '聖誕快樂，一路平安！',
    },
    de: {
      title: 'Der Ursprung des Weihnachtsfests',
      lead: 'Der letzte Zug ist eingefahren. An Heiligabend kehren wir an den Anfang zurück: Wie entstand dieses Fest, und wie wurde es in Deutschland zu dem, was es heute ist?',
      sections: [
        { icon: 'star', title: 'Warum der 25. Dezember?', body: [
          'Weihnachten feiert die Geburt Jesu, doch die Bibel nennt kein Datum. Der älteste erhaltene Beleg für den 25. Dezember steht in einem römischen Kalender aus dem Jahr 354, dessen Angaben bis 336 zurückreichen.',
          'Zur Herkunft des Datums gibt es zwei wichtige Erklärungen. Die eine verweist auf römische Feste um die Wintersonnenwende und den Geburtstag des „unbesiegten Sonnengottes“. Die andere geht davon aus, dass frühe Christen die Empfängnis auf den 25. März legten und neun Monate weiterrechneten. Endgültig geklärt ist die Frage nicht.' ] },
        { icon: 'candle', title: 'Die geweihten Nächte', body: [
          'Das Wort Weihnachten geht auf das mittelhochdeutsche „ze den wîhen nahten“ zurück, „in den heiligen Nächten“. Schriftlich belegt ist es seit dem 12. Jahrhundert.',
          'In der Reformationszeit warb Martin Luther dafür, dass das Christkind zu Weihnachten die Gaben bringt und nicht mehr der heilige Nikolaus am 6. Dezember. Bis heute warten Kinder im Süden und Westen eher auf das Christkind, im Norden und Osten auf den Weihnachtsmann.' ] },
        { icon: 'tree', title: 'Baum, Kranz und Kalender', body: [
          'Frühe Berichte über geschmückte Tannen in der Stube stammen vom Oberrhein, etwa 1605 aus Straßburg: Daran hingen Papierrosen, Äpfel und Zuckerwerk. Im 19. Jahrhundert verbreitete sich der Brauch in alle Welt.',
          'Den Adventskranz erfand der Theologe Johann Hinrich Wichern 1839 in Hamburg, damit Kinder die Tage bis Weihnachten an Kerzen abzählen konnten. Anfang des 20. Jahrhunderts brachte Gerhard Lang in München gedruckte Adventskalender heraus, die Vorfahren dieses Kalenders.' ] },
        { icon: 'mug', title: 'Weihnachtsmärkte', body: [
          'Weihnachtsmärkte gehen auf spätmittelalterliche Wintermärkte zurück, auf denen man sich vor der Kälte mit Fleisch und Alltagswaren eindeckte. Der Dresdner Striezelmarkt wurde 1434 erstmals erwähnt. Sein Name kommt vom Striezel, einer alten Bezeichnung für den Stollen.',
          'Heute öffnen die Märkte meist Ende November und schließen am 23. oder 24. Dezember. Es duftet nach Glühwein, gebrannten Mandeln und Lebkuchen, und in den Buden stehen Nussknacker und Schwibbögen aus dem Erzgebirge.' ] },
        { icon: 'gift', title: 'Heiligabend', body: [
          'In Deutschland ist der 24. Dezember der Höhepunkt. Die Geschäfte schließen meist bis 14 Uhr, und die Städte werden still. In vielen Familien leuchtet der Baum an diesem Tag zum ersten Mal. Am späten Nachmittag geht es in die Kirche, wo bei Kerzenlicht „Stille Nacht“ erklingt.',
          'Das Essen ist oft erstaunlich schlicht: Kartoffelsalat mit Würstchen ist der Klassiker. Danach läutet ein Glöckchen zur Bescherung. Das große Festmahl folgt am 25. Dezember, gern mit Gans, Rotkohl und Klößen. Der 25. und der 26. Dezember sind Feiertage.' ] },
      ],
      timeline: [['336', 'Rom feiert die Geburt Christi am 25. Dezember'], ['1434', 'Erste Erwähnung des Dresdner Striezelmarkts'], ['1605', 'Bericht über geschmückte Bäume in Straßburg'], ['1818', '„Stille Nacht“ erklingt erstmals in Oberndorf, Österreich'], ['1839', 'Der erste Adventskranz leuchtet in Hamburg']],
      wish: 'Frohe Weihnachten und gute Reise!',
    },
    en: {
      title: 'The origins of Christmas',
      lead: 'The last train has arrived. On Christmas Eve we return to the beginning: how this festival came about, and how Germany made it what it is today.',
      sections: [
        { icon: 'star', title: 'Why 25 December?', body: [
          'Christmas celebrates the birth of Jesus, but the Bible gives no date. The oldest surviving source for 25 December is a Roman calendar from the year 354, containing information that goes back to 336.',
          'There are two main explanations for the date. One points to Roman festivals around the winter solstice and the birthday of the “Unconquered Sun”. The other holds that early Christians placed the conception on 25 March and counted forward nine months. Scholars have not settled the question.' ] },
        { icon: 'candle', title: 'Weihnachten: the holy nights', body: [
          'The German word Weihnachten comes from the Middle High German “ze den wîhen nahten”, meaning “in the holy nights”. It appears in writing from the 12th century.',
          'During the Reformation, Martin Luther encouraged the idea that the Christ Child, or Christkind, brought gifts at Christmas, instead of St Nicholas on 6 December. Children in the south and west still tend to wait for the Christkind, those in the north and east for the Weihnachtsmann.' ] },
        { icon: 'tree', title: 'Tree, wreath and calendar', body: [
          'Early accounts of decorated fir trees indoors come from the Upper Rhine, such as Strasbourg in 1605, where they were hung with paper roses, apples and sweets. In the 19th century the custom spread around the world.',
          'The Advent wreath was created in Hamburg in 1839 by the theologian Johann Hinrich Wichern, so that children could count down the days with candles. In the early 20th century Gerhard Lang published printed Advent calendars in Munich, the ancestors of the one you are opening now.' ] },
        { icon: 'mug', title: 'Christmas markets', body: [
          'Christmas markets grew out of late medieval winter markets, where townspeople stocked up on meat and household goods before the cold set in. Dresden’s Striezelmarkt was first recorded in 1434. It is named after Striezel, an old word for Stollen, the Christmas fruit loaf.',
          'Today most markets open in late November and close on 23 or 24 December. The air smells of mulled wine, roasted almonds and gingerbread, and the stalls are full of nutcrackers and candle arches from the Ore Mountains.' ] },
        { icon: 'gift', title: 'Christmas Eve', body: [
          'In Germany, 24 December, or Heiligabend, is the main event. Most shops close by 2 pm and the cities fall quiet. Many families light the tree for the first time that day, then go to church in the late afternoon and sing “Silent Night” by candlelight.',
          'Dinner is often surprisingly simple, and potato salad with sausages is the classic. Then a little bell rings for the Bescherung, the giving of presents. The feast comes on the 25th, often roast goose with red cabbage and dumplings. Both 25 and 26 December are public holidays.' ] },
      ],
      timeline: [['336', 'Rome marks the birth of Christ on 25 December'], ['1434', 'First record of Dresden’s Striezelmarkt'], ['1605', 'An account of decorated trees in Strasbourg'], ['1818', '“Silent Night” is first sung in Oberndorf, Austria'], ['1839', 'The first Advent wreath is lit in Hamburg']],
      wish: 'Merry Christmas, and safe travels!',
    },
  },
};
