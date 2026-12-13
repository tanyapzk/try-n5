/* Chapter 5 — まんが (Manga), book pp. 66–77 */
CH[5] = {
  n:5, jp:'まんが', en:'Manga', pages:'66–77',
  can:[
    {jp:'好（す）きな ものや しゅみに ついて 話（はな）す ことが できる。', en:'Talk about hobbies and things you like.'},
    {jp:'家族（かぞく）や しゅみに ついて 話（はな）す ことが できる。', en:'Talk about your family and hobbies.'}
  ],
  blocks:[
  {type:'dialogue', id:'c5d1', part:'まんが (1)', partEn:'Manga (1)', track:'40', img:'dialogue1',
   jp:'日本語（にほんご）で まんがが 読（よ）みたいです。', en:'I want to read manga in Japanese.',
   lines:[
     {who:'Yamada', jp:'スミスさん、日本語（にほんご）が 上手（じょうず）に なりましたね。', en:'Mr Smith, your Japanese has got good.'},
     {who:'Smith', jp:'ありがとう ございます。でも、日本語（にほんご）で まんがが 読（よ）みたいですから、もっと 上手（じょうず）に なりたいです。', en:'Thank you. But I want to read manga in Japanese, so I want to get even better.'},
     {who:'Yamada', jp:'そうですか。どんな まんがが 好（す）きですか。', en:'Really? What kind of manga do you like?'},
     {who:'Smith', jp:'何（なん）でも 好（す）きです。', en:'I like anything.'},
     {who:'Yamada', jp:'へえ。じゃあ、8月（がつ） 15日（にち）に まんがの てんらん会（かい）を 見（み）に 行（い）きませんか。', en:"Oh? Then why don't we go and see a manga exhibition on August 15th?"},
     {who:'Smith', jp:'え？ まんがの てんらん会（かい）ですか。', en:'What? A manga exhibition?'},
     {who:'Yamada', jp:'ええ。兄（あに）に チケットを 2まい もらいましたから。', en:'Yes. My older brother gave me two tickets.'}]},

  {type:'grammar', id:'c5g23', no:23, jp:'上手（じょうず）に なりました', en:'〜く / 〜に なります: to become', pages:'67–68',
   how:{jp:'「〜く／に なります」は、じょうたいが 自然（しぜん）に 変化（へんか）する ことを 言（い）う ときに 使（つか）う。', en:'Use 〜く / 〜に なります for a change that happens by itself: “it got warm”, “it became 10 o’clock”.'},
   pattern:['い-adj: 〜い → 〜く ＋ なります', 'な-adj ＋ に ＋ なります', 'noun ＋ に ＋ なります'],
   notes:[{kind:'warn', en:'いい → よく なります.'}],
   ex:[
     [{jp:'あたたかく なりましたね。もう 春（はる）ですね。', en:"It's got warm, hasn't it? It's spring already."}],
     [{jp:'まだ 日本語（にほんご）が 上手（じょうず）に なりません。', en:"My Japanese still isn't getting good."}],
     [{jp:'今日（きょう）は 午後（ごご）から 雨（あめ）に なります。', en:'It will turn to rain this afternoon.'}]],
   prac:[
    {kind:'pick', help:'Choose the right form. (example: 映画が 好きに なりました。)', opts:['よく','10時（じ）に','便利（べんり）に','大（おお）きく'], items:[
     {lines:[{jp:'天気（てんき）が ＿ なりました。', en:'The weather got better.'}], a:['よく']},
     {lines:[{jp:'もう ＿ なりましたから、ねましょう。', en:"It's already ten, so let's go to bed."}], a:['10時（じ）に']},
     {lines:[{jp:'来月（らいげつ） 地下鉄（ちかてつ）が できますから、＿ なります。', en:'A subway line opens next month, so it will become convenient.'}], a:['便利（べんり）に']},
     {lines:[{jp:'にわの さくらの 木（き）が ＿ なりました。', en:'The cherry tree in the garden has grown big.'}], a:['大（おお）きく']}]}]},

  {type:'grammar', id:'c5g23p', no:'＋', jp:'部屋（へや）を あたたかく します', en:'〜く / 〜に します: making a change', pages:'68',
   how:{jp:'「〜く／に します」は、人（ひと）の いしで じょうたいを 変化（へんか）させる ことを 言（い）う ときに 使（つか）う。', en:'なります = it changes by itself. します = someone changes it on purpose.'},
   ex:[
     [{jp:'ストーブを つけて、部屋（へや）を あたたかく しましょう。', en:"Let's turn on the heater and warm the room up."}],
     [{jp:'つくえの 上（うえ）を きれいに しました。', en:'I tidied the top of the desk.'}],
     [{jp:'この 魚（さかな）を さしみに して 食（た）べましょう。', en:"Let's make this fish into sashimi and eat it."}]],
   prac:[{kind:'pick', help:'〜く / 〜に します = you change something on purpose. (example: 字が 小さいですから、大きくして ください。)', opts:['きれいにし','みじかくして','1時（じ）にし','しずかにして'], items:[
     {lines:[{jp:'部屋（へや）が きたないですね。＿ましょう。', en:"The room is dirty. Let's tidy it."}], a:['きれいにし']},
     {lines:[{jp:'この ズボン、ちょっと 長（なが）いですから、＿ ください。', en:'These trousers are a bit long, so please shorten them.'}], a:['みじかくして']},
     {lines:[{jp:'会議（かいぎ）の 時間（じかん）を ＿ました。', en:'I made the meeting one o’clock.'}], a:['1時（じ）にし']},
     {lines:[{jp:'ちょっと うるさいですよ。＿ ください。', en:"It's a bit noisy. Please be quiet."}], a:['しずかにして']}]}]},

  {type:'grammar', id:'c5g24', no:24, jp:'読（よ）みたいです', en:'〜たいです: I want to …', pages:'68–69',
   how:{jp:'「〜たいです」は、よっきゅうや きぼうを 言（い）う ときに 使（つか）う。', en:'Use 〜たいです to say what you want to do. The object can take が or を.'},
   pattern:['V-ます ＋ たいです'],
   ex:[
     [{who:'A', jp:'何（なに）が 食（た）べたいですか。', en:'What do you want to eat?'}, {who:'B', jp:'ベトナム料理（りょうり）が 食（た）べたいです。', en:'I want to eat Vietnamese food.'}],
     [{who:'A', jp:'日曜日（にちようび）、何（なに）を したいですか。', en:'What do you want to do on Sunday?'}, {who:'B', jp:'映画（えいが）を 見（み）たいです。', en:'I want to see a film.'}]],
   table:{head:['', 'form', 'meaning'], rows:[
     ['now, yes', '*〜たいです', 'I want to'], ['now, no', '*〜たくないです', "I don't want to"],
     ['past, yes', '*〜たかったです', 'I wanted to'], ['past, no', '*〜たくなかったです', "I didn't want to"]]},
   tableNote:'〜たい changes like an い-adjective.',
   notes:[
     {kind:'tip', en:'〜たかったです often means “I wanted to, but couldn’t”.', lines:[{jp:'私（わたし）は ラーメンが 食（た）べたかったです。でも、レストランに ラーメンが ありませんでした。', en:'I wanted ramen, but the restaurant had none.'}, {jp:'私（わたし）は 子（こ）どもの とき、ピアノを 習（なら）いたかったです。', en:'As a child I wanted to learn the piano.'}]},
     {kind:'warn', en:'〜たくないです is a strong “no” and can sound rude. Say ちょっと…… instead.', lines:[{who:'A', jp:'いっしょに 映画（えいが）を 見（み）ませんか。', en:'Shall we watch a film together?'}, {who:'B', bad:1, jp:'見（み）たくないです。'}, {who:'B', jp:'すみません。映画（えいが）は ちょっと……。', en:"Sorry, films aren't really…"}]},
     {kind:'warn', en:'Asking 〜たいですか to someone senior can be rude. Offer instead.', lines:[{bad:1, jp:'先生（せんせい）、お茶（ちゃ） 飲（の）みたいですか。'}, {jp:'先生（せんせい）、お茶（ちゃ） いかがですか。', en:'Would you like some tea?'}]}],
   prac:[{kind:'pick', help:'Choose the verb. (example: 私は 牛乳が 飲みたいです。)', opts:['とり','食（た）べ','住（す）み','のぼり'], items:[
     {lines:[{jp:'私（わたし）は 花（はな）の 写真（しゃしん）を ＿たいです。', en:'I want to take photos of flowers.'}], a:['とり']},
     {lines:[{jp:'いい 天気（てんき）の 日（ひ）は、外（そと）で ご飯（はん）を ＿たいです。', en:'On nice days I want to eat outside.'}], a:['食（た）べ']},
     {lines:[{jp:'私（わたし）は 広（ひろ）い 家（いえ）に ＿たいです。', en:'I want to live in a big house.'}], a:['住（す）み']},
     {lines:[{jp:'私（わたし）は 富士山（ふじさん）に ＿たいです。', en:'I want to climb Mt Fuji.'}], a:['のぼり']}]}]},

  {type:'grammar', id:'c5g25', no:25, jp:'読（よ）みたいですから、……', en:'〜から: because …', pages:'69–70',
   how:{jp:'「〜から、……」は、げんいんや 理由（りゆう）を 言（い）いたい ときに 使（つか）う。理由（りゆう）は、「から」の 前（まえ）に 言（い）う。', en:'Use から for a reason. The reason comes first, before から.'},
   pattern:['reason ＋ から、result'],
   ex:[
     [{jp:'外（そと）は 寒（さむ）いですから、コートを 着（き）て ください。', en:"It's cold outside, so please wear a coat."}],
     [{jp:'来月（らいげつ） 外国（がいこく）へ 行（い）きますから、大（おお）きい かばんを 買（か）いました。', en:"I'm going abroad next month, so I bought a big bag."}],
     [{who:'A', jp:'夏休（なつやす）み、どう しますか。', en:'What are you doing in the summer holidays?'}, {who:'B', jp:'京都（きょうと）へ 行（い）きたいです。古（ふる）い お寺（てら）が 好（す）きですから。', en:'I want to go to Kyoto. Because I like old temples.'}]],
   prac:[{kind:'pick', help:'Match the reason with the result. (example: もう 12時ですから、昼ご飯を 食べましょう。)', opts:['急（いそ）ぎましょう','朝（あさ） 早（はや）く 起（お）きます','たくさん 食（た）べました','買（か）い物（もの）に 行（い）きたくないです'], items:[
     {lines:[{jp:'時間（じかん）が ありませんから、＿。', en:"We don't have time, so …"}], a:['急（いそ）ぎましょう']},
     {lines:[{jp:'旅行（りょこう）に 行（い）きますから、＿。', en:"I'm going on a trip, so …"}], a:['朝（あさ） 早（はや）く 起（お）きます']},
     {lines:[{jp:'おいしかったですから、＿。', en:'It was delicious, so …'}], a:['たくさん 食（た）べました']},
     {lines:[{jp:'寒（さむ）いですから、＿。', en:"It's cold, so …"}], a:['買（か）い物（もの）に 行（い）きたくないです']}]}]},

  {type:'grammar', id:'c5g26', no:26, jp:'まんがが 好（す）きです', en:'〜が 好きです: I like …', pages:'70',
   how:{jp:'「〜が 好（す）きです」は、自分（じぶん）が 気（き）に 入（い）って いる ものを 言（い）う ときに 使（つか）う。「好（す）き」は な形容詞（けいようし）で、動詞（どうし）では ない。', en:'Use 〜が 好きです for what you like. 好き is a な-adjective, not a verb, so the particle is が.'},
   pattern:['noun ＋ が ＋ 好きです'],
   ex:[
     [{jp:'私（わたし）は 犬（いぬ）が 好（す）きです。', en:'I like dogs.'}],
     [{jp:'私（わたし）は この 本（ほん）が 好（す）きです。', en:'I like this book.'}],
     [{jp:'私（わたし）は 勉強（べんきょう）が あまり 好（す）きじゃ ありません。', en:"I don't like studying very much."}]],
   prac:[{kind:'free', help:'Answer about yourself, then see the model answers. (example: 野菜が 好きですか。— いいえ、好きじゃ ありません。)', items:[
     {q:{jp:'スポーツが 好（す）きですか。', en:'Do you like sports?'}, a:['はい、好（す）きです。／ いいえ、好（す）きじゃ ありません。']},
     {q:{jp:'どんな 食（た）べ物（もの）が 好（す）きですか。', en:'What food do you like?'}, a:['メロンが 好（す）きです。']},
     {q:{jp:'どんな 色（いろ）が 好（す）きですか。', en:'What colour do you like?'}, a:['青（あお）が 好（す）きです。']}]}]},

  {type:'grammar', id:'c5g27', no:27, jp:'見（み）に 行（い）きませんか', en:'〜に 行きます: go (somewhere) to do …', pages:'71',
   how:{jp:'「〜に 行（い）きます」は、ある 場所（ばしょ）へ 何（なに）かの 目的（もくてき）で 「行（い）く」と 言（い）う ときに 使（つか）う。「〜に 来（き）ます」「〜に 帰（かえ）ります」も 同（おな）じ。', en:'Use 〜に 行きます to say why you go somewhere: “go to see”, “go to buy”. 〜に 来ます and 〜に 帰ります work the same way.'},
   pattern:['V-ます ／ noun ＋ に ＋ 行きます・来ます・帰ります'],
   ex:[
     [{jp:'北海道（ほっかいどう）へ スキーに 行（い）きました。', en:'I went skiing in Hokkaido.'}],
     [{jp:'図書館（としょかん）へ 本（ほん）を 返（かえ）しに 行（い）きます。', en:"I'm going to the library to return a book."}],
     [{jp:'うちへ 昼（ひる）ご飯（はん）を 食（た）べに 帰（かえ）りました。', en:'I went home for lunch.'}],
     [{jp:'日本（にほん）へ 日本語（にほんご）の 勉強（べんきょう）に 来（き）ました。', en:'I came to Japan to study Japanese.'}]],
   prac:[{kind:'pick', help:'Choose. (example: 八百屋へ 野菜を 買いに 行きます。)', opts:['出（だ）し','旅行（りょこう）','見（み）','さんぽ'], items:[
     {lines:[{jp:'ゆうびんきょくへ 手紙（てがみ）を ＿に 行（い）きます。', en:"I'm going to the post office to send a letter."}], a:['出（だ）し']},
     {lines:[{jp:'日本（にほん）へ ＿に 来（き）ました。', en:'I came to Japan to travel.'}], a:['旅行（りょこう）']},
     {lines:[{jp:'映画館（えいがかん）へ 映画（えいが）を ＿に 行（い）きます。', en:"I'm going to the cinema to see a film."}], a:['見（み）']},
     {lines:[{jp:'公園（こうえん）へ ＿に 行（い）きます。', en:"I'm going to the park for a walk."}], a:['さんぽ']}]}]},

  {type:'grammar', id:'c5cal', no:'表', jp:'カレンダー', en:'Months and dates', pages:'72',
   how:{en:'Months are number ＋ 月（がつ）. Days 1–10, 14, 20 and 24 have special readings — learn them by heart.'},
   table:{head:['〜月', 'reading', '〜月', 'reading'], rows:[
     ['1', 'いちがつ', '7', '*しちがつ'], ['2', 'にがつ', '8', 'はちがつ'], ['3', 'さんがつ', '9', '*くがつ'],
     ['4', '*しがつ', '10', 'じゅうがつ'], ['5', 'ごがつ', '11', 'じゅういちがつ'], ['6', 'ろくがつ', '12', 'じゅうにがつ'],
     ['?', 'なんがつ', '', '']]},
   table2:{head:['〜日', 'reading', '〜日', 'reading', '〜日', 'reading'], rows:[
     ['1', '*ついたち', '11', 'じゅういちにち', '21', 'にじゅういちにち'],
     ['2', '*ふつか', '12', 'じゅうににち', '22', 'にじゅうににち'],
     ['3', '*みっか', '13', 'じゅうさんにち', '23', 'にじゅうさんにち'],
     ['4', '*よっか', '14', '*じゅうよっか', '24', '*にじゅうよっか'],
     ['5', '*いつか', '15', 'じゅうごにち', '25', 'にじゅうごにち'],
     ['6', '*むいか', '16', 'じゅうろくにち', '26', 'にじゅうろくにち'],
     ['7', '*なのか', '17', 'じゅうしちにち', '27', 'にじゅうしちにち'],
     ['8', '*ようか', '18', 'じゅうはちにち', '28', 'にじゅうはちにち'],
     ['9', '*ここのか', '19', 'じゅうくにち', '29', 'にじゅうくにち'],
     ['10', '*とおか', '20', '*はつか', '30', 'さんじゅうにち'],
     ['?', 'なんにち', '', '', '31', 'さんじゅういちにち']]}},

  {type:'dialogue', id:'c5d2', part:'まんが (2)', partEn:'Manga (2)', track:'41', img:'dialogue2',
   jp:'兄（あに）の しゅみは まんがを かく ことです。', en:"My brother's hobby is drawing manga.",
   lines:[
     {who:'Smith', jp:'お兄（にい）さんも まんがが 好（す）きですか。', en:'Does your older brother like manga too?'},
     {who:'Yamada', jp:'ええ、兄（あに）の しゅみは まんがを かく ことです。兄（あに）も 行（い）きますから、いっしょに 行（い）きましょう。', en:"Yes, his hobby is drawing manga. He's coming too, so let's go together."},
     {who:'Smith', jp:'はい、ぜひ 行（い）きたいです。', en:"Yes, I'd love to go."},
     {who:'Yamada', jp:'じゃあ、8時（じ）に 駅（えき）で……。', en:'Then, at eight at the station…'},
     {who:'Smith', jp:'わかりました。', en:'Got it.'}]},

  {type:'grammar', id:'c5dict', no:'活', jp:'動詞（どうし）の 辞書形（じしょけい）', en:'The dictionary form of verbs', pages:'73–74',
   how:{en:'The dictionary form is the plain “-u” form you find in a dictionary. Group I: the sound before ます moves from the イ-row to the ウ-row. Group II: ます → る. Group III is irregular.'},
   table:{head:['group', 'ます-form', 'dictionary form'], rows:[
     ['I', 'かきます・はなします・たちます', '*かく・*はなす・*たつ'],
     ['I', 'しにます・よみます・かえります', '*しぬ・*よむ・*かえる'],
     ['I', 'いいます・ぬぎます・あそびます', '*いう・*ぬぐ・*あそぶ'],
     ['II', 'たべます・ねます・おきます・みます', '*たべる・*ねる・*おきる・*みる'],
     ['III', 'きます・します', '*くる・*する']]},
   prac:[{kind:'free', help:'Say the dictionary form, then check. (example: あらいます → あらう)', items:[
     {q:{jp:'あびます'}, a:['あびる']}, {q:{jp:'旅行（りょこう）します'}, a:['旅行（りょこう）する']},
     {q:{jp:'およぎます'}, a:['およぐ']}, {q:{jp:'います'}, a:['いる']},
     {q:{jp:'かえります'}, a:['かえる']}, {q:{jp:'もちます'}, a:['もつ']},
     {q:{jp:'やすみます'}, a:['やすむ']}, {q:{jp:'ききます'}, a:['きく']},
     {q:{jp:'はなします'}, a:['はなす']}, {q:{jp:'あそびます'}, a:['あそぶ']}]}]},

  {type:'grammar', id:'c5g28', no:28, jp:'まんがを かく ことです', en:'V-る ＋ こと: turning a verb into a noun', pages:'74–75',
   how:{jp:'動詞（どうし）の 辞書形（じしょけい）に 「こと」を つけると、名詞（めいし）に なる。', en:'Dictionary form ＋ こと makes a verb into a noun: かく こと = drawing.'},
   pattern:['V-る ＋ こと'],
   ex:[
     [{jp:'山田（やまだ）さんの しゅみは 写真（しゃしん）を とる ことです。', en:"Mr Yamada's hobby is taking photos."}],
     [{jp:'私（わたし）は 歩（ある）く ことが 好（す）きです。', en:'I like walking.'}]],
   prac:[{kind:'pick', help:'Choose. (example: 私の しゅみは 本を 読む ことです。)', opts:['泳（およ）ぐ','する','話（はな）す','食（た）べる'], items:[
     {lines:[{jp:'佐藤（さとう）さんは 海（うみ）で ＿ ことが 好（す）きです。', en:'Ms Sato likes swimming in the sea.'}], a:['泳（およ）ぐ']},
     {lines:[{jp:'鈴木（すずき）さんの しゅみは 旅行（りょこう）を ＿ ことです。', en:"Mr Suzuki's hobby is travelling."}], a:['する']},
     {lines:[{jp:'日本語（にほんご）で ＿ ことは むずかしいですが、おもしろいです。', en:'Speaking in Japanese is hard but fun.'}], a:['話（はな）す']},
     {lines:[{jp:'私（わたし）は おいしい 料理（りょうり）を ＿ ことが 好（す）きです。', en:'I like eating delicious food.'}], a:['食（た）べる']}]}]},

  {type:'grammar', id:'c5fam', no:'表', jp:'家族（かぞく）の よび方（かた）', en:'Family words: mine and yours', pages:'75–76',
   how:{en:'Japanese has two sets of family words: plain ones for your own family, and polite ones for someone else’s family.'},
   img:'family', imgCap:'My family and Mr Yamada’s family, book pp. 75–76',
   table:{head:['', 'my family', "someone else's family"], rows:[
     ['grandfather', '祖父（そふ）', '*おじいさん'], ['grandmother', '祖母（そぼ）', '*おばあさん'],
     ['parents', '両親（りょうしん）', '*ご両親（りょうしん）'], ['father', '父（ちち）', '*お父（とう）さん'], ['mother', '母（はは）', '*お母（かあ）さん'],
     ['older brother', '兄（あに）', '*お兄（にい）さん'], ['older sister', '姉（あね）', '*お姉（ねえ）さん'],
     ['younger brother', '弟（おとうと）', '*弟（おとうと）さん'], ['younger sister', '妹（いもうと）', '*妹（いもうと）さん'],
     ['brothers and sisters', '兄弟（きょうだい）', '*ご兄弟（きょうだい）'],
     ['husband', '夫（おっと）', '*ご主人（しゅじん）'], ['wife', '妻（つま）', '*奥（おく）さん'], ['children', '子（こ）ども', '*子（こ）どもさん']]}},

  {type:'grammar', id:'c5time', no:'表', jp:'時間（じかん）', en:'Telling the time', pages:'76',
   how:{en:'Hours are number ＋ 時（じ）; minutes are number ＋ 分（ふん / ぷん）. Watch the highlighted readings.'},
   table:{head:['', '〜時 (o’clock)', '〜分 (minutes)'], rows:[
     ['1', 'いちじ', '*いっぷん'], ['2', 'にじ', 'にふん'], ['3', 'さんじ', '*さんぷん'], ['4', '*よじ', '*よんぷん'],
     ['5', 'ごじ', 'ごふん'], ['6', 'ろくじ', '*ろっぷん'], ['7', '*しちじ', 'ななふん'], ['8', 'はちじ', '*はっぷん'],
     ['9', '*くじ', 'きゅうふん'], ['10', 'じゅうじ', '*じゅっぷん'], ['11', 'じゅういちじ', ''], ['12', 'じゅうにじ', ''],
     ['?', 'なんじ', '*なんぷん']]},
   tableNote:'15分 = じゅうごふん · 30分 = さんじゅっぷん or はん (half past)'},

  {type:'review', id:'c5rev', pages:'77',
   gaps:{help:'Choose the best word for each gap 1–4.',
     text:'私（わたし）は まんが [1] 好（す）きです。日本語（にほんご）で まんがが 読（よ）みたいですから、日本語（にほんご）が もっと [2]。日曜日（にちようび）、山田（やまだ）さんと まんがの てんらん会（かい）を [3] 行（い）きます。山田（やまだ）さんは お兄（にい）さんに チケットを [4] もらいましたから、私（わたし）も いっしょに 行（い）きます。とても 楽（たの）しみです。',
     en:"I like manga. I want to read manga in Japanese, so I want my Japanese to get better. On Sunday I'm going to see a manga exhibition with Mr Yamada. He got two tickets from his older brother, so I'm going with him. I'm really looking forward to it.",
     items:[
       {opts:['を','に','と','が'], a:4},
       {opts:['上手（じょうず）に なりました','上手（じょうず）に なりたいです','上手（じょうず）です','上手（じょうず）に 読（よ）みました'], a:2},
       {opts:['見（み）に','見（み）て','見（み）','見（み）る'], a:1},
       {opts:['2こ','2ほん','2だい','2まい'], a:4}]},
   listen:[{title:'もんだい', help:'First listen to the question, then the conversation. Choose the right answer from 1–4.', items:[
     {track:'42', a:3, q:{jp:'女（おんな）の 人（ひと）は 来週（らいしゅう） 何（なに）を しますか。', en:'What will the woman do next week?'},
      opts:[{jp:'男（おとこ）の 人（ひと）と 病院（びょういん）へ 行（い）きます。', en:'Go to the hospital with the man.'},{jp:'男（おとこ）の 人（ひと）と サッカーを します。', en:'Play football with the man.'},{jp:'サッカーを 見（み）に 行（い）きます。', en:'Go to watch football.'},{jp:'テレビで サッカーを 見（み）ます。', en:'Watch football on TV.'}],
      script:[
        {who:'M', jp:'ああ、足（あし）が いたい。', en:'Ow, my leg hurts.'},
        {who:'F', jp:'だいじょうぶ？', en:'Are you OK?'},
        {who:'M', jp:'きのう、たくさん サッカーの 練習（れんしゅう）を したから……。', en:'I did a lot of football practice yesterday…'},
        {who:'F', jp:'サッカーは おもしろいよね。私（わたし）も よく テレビで 見（み）るよ。', en:'Football is fun. I often watch it on TV too.'},
        {who:'M', jp:'サッカー、好（す）き？', en:'Do you like football?'},
        {who:'F', jp:'うん、大好（だいす）き。', en:'Yes, I love it.'},
        {who:'M', jp:'じゃあ、来週（らいしゅう）、試合（しあい）が あるから、見（み）に 来（き）て。', en:"Then come and watch — there's a match next week."},
        {who:'F', jp:'うん、行（い）く。', en:"OK, I'll come."}]},
     {track:'43', a:2, q:{jp:'女（おんな）の 人（ひと）は どうして 山（やま）へ 行（い）きたくないですか。', en:"Why doesn't the woman want to go to the mountains?"},
      opts:[{jp:'人（ひと）が 多（おお）いですから', en:'Because there are many people.'},{jp:'つかれますから', en:"Because it's tiring."},{jp:'暑（あつ）く なりましたから', en:"Because it's got hot."},{jp:'すずしいですから', en:"Because it's cool."}],
      script:[
        {who:'M', jp:'みんなと いっしょに どこか 行（い）きたいですね。', en:"I'd like to go somewhere with everyone."},
        {who:'F', jp:'いいですね。私（わたし）は プールへ 行（い）きたいです。', en:'Good idea. I want to go to the pool.'},
        {who:'M', jp:'でも、プールは 人（ひと）が 多（おお）いですから……。', en:'But the pool is crowded…'},
        {who:'F', jp:'じゃあ、海（うみ）へ 行（い）きましょう。', en:"Then let's go to the sea."},
        {who:'M', jp:'う〜ん。海（うみ）も 人（ひと）が 多（おお）いですよ。私（わたし）は 山（やま）が 好（す）きです。山（やま）は いいですよ。', en:"Hmm. The sea is crowded too. I like the mountains. They're great."},
        {who:'F', jp:'でも、山（やま）は つかれますから……。', en:'But mountains are tiring…'},
        {who:'M', jp:'そうですか……。', en:'I see…'}]}]}]}
  ],

  learn:[
    {g:'Changes and wishes', items:[
      {jp:'日本語（にほんご）が 上手（じょうず）に なりましたね。', en:'Your Japanese has got good.', when:'な-adj に なります', track:'40'},
      {jp:'あたたかく なりました。', en:"It's got warm.", when:'い-adj く なります'},
      {jp:'部屋（へや）を きれいに しました。', en:'I tidied the room.', when:'〜に します: on purpose'},
      {jp:'日本語（にほんご）で まんがが 読（よ）みたいです。', en:'I want to read manga in Japanese.', when:'V-ます ＋ たいです', track:'40'}]},
    {g:'Reasons, likes, purpose', items:[
      {jp:'読（よ）みたいですから、もっと 上手（じょうず）に なりたいです。', en:'Because I want to read, I want to get better.', when:'reason ＋ から', track:'40'},
      {jp:'どんな まんがが 好（す）きですか。', en:'What manga do you like?', when:'〜が 好きです', track:'40'},
      {jp:'てんらん会（かい）を 見（み）に 行（い）きませんか。', en:"Shall we go to see the exhibition?", when:'V-ます ＋ に 行きます', track:'40'},
      {jp:'兄（あに）の しゅみは まんがを かく ことです。', en:"My brother's hobby is drawing manga.", when:'V-る ＋ こと', track:'41'}]},
    {g:'Family and dates', items:[
      {jp:'兄（あに） ／ お兄（にい）さん', en:'my older brother / your older brother', when:'own family vs someone else’s'},
      {jp:'8月（がつ） 15日（にち）', en:'August 15th', when:'dates', track:'40'},
      {jp:'ついたち・ふつか・みっか・よっか・いつか', en:'1st, 2nd, 3rd, 4th, 5th', when:'special date readings'}]}
  ],
  tips:[
    {jp:'好（す）き', en:'is a な-adjective, so it takes が: まんがが 好きです.'},
    {jp:'〜たくないです', en:'sounds rude as a reply. Say ちょっと…… instead.'},
    {jp:'なります ／ します', en:'— なります: it changes by itself; します: you change it.'},
    {jp:'兄（あに） ／ お兄（にい）さん', en:'— plain words for my family, polite ones for yours.'},
    {jp:'4時（じ） ＝ よじ, 9時（じ） ＝ くじ', en:'— not よんじ, not きゅうじ.'}
  ]
};
