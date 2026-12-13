/* Chapter 4 — 上野の 町 (The town of Ueno), book pp. 51–65 */
CH[4] = {
  n:4, jp:'上野（うえの）の 町（まち）', en:'The town of Ueno', pages:'51–65',
  can:[
    {jp:'人（ひと）を さそったり、人（ひと）や 物（もの）の そんざいを 説明（せつめい）したり する ことが できる。', en:'Invite people, and say where people and things are.'},
    {jp:'場所（ばしょ）の ようすや とくちょうを 説明（せつめい）する ことが できる。', en:'Explain what a place is like.'}
  ],
  blocks:[
  {type:'dialogue', id:'c4d1', part:'上野（うえの）の 町（まち） (1)', partEn:'The town of Ueno (1)', track:'34', img:'dialogue1',
   jp:'上野（うえの）へ 行（い）きませんか。', en:"Why don't we go to Ueno?",
   lines:[
     {who:'Yamada', jp:'スミスさん、今度（こんど）の 日曜日（にちようび）、上野（うえの）へ 行（い）きませんか。', en:"Mr Smith, why don't we go to Ueno this Sunday?"},
     {who:'Smith', jp:'上野（うえの）は どんな ところですか。', en:'What kind of place is Ueno?'},
     {who:'Yamada', jp:'おもしろい ところですよ。', en:"It's an interesting place."},
     {who:'Smith', jp:'へえ。何（なに）が ありますか。', en:'Oh? What is there?'},
     {who:'Yamada', jp:'駅（えき）の 前（まえ）に 大（おお）きい 公園（こうえん）が あります。公園（こうえん）の 中（なか）に びじゅつ館（かん）や 動物園（どうぶつえん）などが ありますよ。', en:'There is a big park in front of the station. In the park there are an art museum, a zoo and so on.'},
     {who:'Smith', jp:'そうですか。', en:'Really.'},
     {who:'Yamada', jp:'パンダも いますよ。', en:'There are pandas too!'},
     {who:'Smith', jp:'いいですね。', en:'Sounds great.'},
     {who:'Yamada', jp:'じゃあ、今度（こんど）の 日曜日（にちようび）に 行（い）きましょう。', en:"Then let's go this Sunday."}]},

  {type:'grammar', id:'c4g15', no:15, jp:'行（い）きませんか', en:'〜ませんか: inviting someone', pages:'51–52',
   how:{jp:'「〜ませんか」は、人（ひと）を さそう ときに 使（つか）う。', en:'Use 〜ませんか to invite someone: “Won’t you …? / Why don’t we …?”'},
   pattern:['V-ます → 〜ませんか'],
   ex:[
     [{who:'A', jp:'今（いま）から 映画（えいが）を 見（み）ませんか。', en:"Why don't we watch a film now?"}, {who:'B', jp:'ええ、いいですね。', en:'Yes, good idea.'}],
     [{who:'A', jp:'土曜日（どようび）、テニスを しませんか。', en:'Would you like to play tennis on Saturday?'}, {who:'B', jp:'すみません。土曜日（どようび）は ちょっと……。', en:"Sorry, Saturday's a bit…"}],
     [{who:'A', jp:'この ケーキ、おいしいですよ。いっしょに 食（た）べませんか。', en:"This cake is delicious. Won't you have some with me?"}, {who:'B', jp:'ありがとう ございます。いただきます。', en:'Thank you. I will.'}]],
   notes:[{kind:'tip', en:'To say no politely, don’t say いいえ — say 〜は ちょっと…… and let the sentence trail off.'}],
   prac:[{kind:'pick', help:'Invite the other person. (example: 外で 昼ご飯を 食べませんか。)', opts:['飲（の）みませんか','休（やす）みませんか','行（い）きませんか','しませんか'], items:[
     {lines:[{who:'A', jp:'あの きっさ店（てん）で コーヒーを ＿。', en:'Shall we have a coffee in that café?'}, {who:'B', jp:'いいですね。', en:'Good idea.'}], a:['飲（の）みませんか']},
     {lines:[{who:'A', jp:'つかれましたね。少（すこ）し ＿。', en:"We're tired. Shall we take a little rest?"}, {who:'B', jp:'そうですね。', en:'Yes, let’s.'}], a:['休（やす）みませんか']},
     {lines:[{who:'A', jp:'今日（きょう）は 暑（あつ）いですね。いっしょに プールへ ＿。', en:"It's hot today. Why don't we go to the pool together?"}, {who:'B', jp:'ええ、いいですね。', en:'Yes, great.'}], a:['行（い）きませんか']},
     {lines:[{who:'A', jp:'私（わたし）たちは 公園（こうえん）で サッカーを します。Bさんも いっしょに ＿。', en:"We're playing football in the park. Won't you join us?"}, {who:'B', jp:'サッカーは ちょっと……。', en:'Football is not really my thing…'}], a:['しませんか']}]}]},

  {type:'grammar', id:'c4g16', no:16, jp:'おもしろい ところですよ', en:'よ: telling someone something new', pages:'52–53',
   how:{jp:'「よ」は、自分（じぶん）が 知（し）って いる ことを、知（し）らない 相手（あいて）に 伝（つた）える とき、文（ぶん）の 最後（さいご）に つける。', en:'Add よ when you tell someone something you know and they don’t. Compare ね (point 8): checking something you both know.'},
   ex:[
     [{who:'A', jp:'佐藤（さとう）さんは どんな 人（ひと）ですか。', en:'What is Ms Sato like?'}, {who:'B', jp:'明（あか）るい 人（ひと）ですよ。', en:"She's a cheerful person."}],
     [{jp:'ほら、あそこに 鳥（とり）が いますよ。', en:'Look, there’s a bird over there!'}],
     [{jp:'あの レストランの カレー、おいしいですよ。今度（こんど） いっしょに 行（い）きませんか。', en:'The curry at that restaurant is good. Shall we go together sometime?'}]],
   prac:[{kind:'pick', help:'ね or よ? (example: いいえ、5時からですよ。)', opts:['ね','よ'], items:[
     {lines:[{who:'A', jp:'いい 天気（てんき）ですから、かさは いりませんね。', en:"It's nice weather, so we don't need umbrellas, right?"}, {who:'B', jp:'今日（きょう）は、午後（ごご）から 雨（あめ）が 降（ふ）ります＿。', en:"It's going to rain this afternoon, you know."}], a:['よ']},
     {lines:[{who:'A', jp:'明日（あした）は テストですから、えんぴつと けしゴムを 持（も）って きて ください。', en:"Tomorrow is the test, so bring a pencil and an eraser."}, {who:'B', jp:'えんぴつと けしゴムです＿。', en:'A pencil and an eraser, right.'}], a:['ね']},
     {lines:[{who:'A', jp:'これは 何（なん）ですか。', en:'What is this?'}, {who:'B', jp:'日本（にほん）の おかしです。おいしいです＿。', en:"They're Japanese sweets. They're tasty!"}], a:['よ']}]}]},

  {type:'grammar', id:'c4g17', no:17, jp:'駅（えき）の 前（まえ）', en:'Place words: on, in, in front of …', pages:'53–56',
   how:{jp:'ある 物（もの）の 場所（ばしょ）を 説明（せつめい）する ときは、基準（きじゅん）に する 物（もの）の あとに 場所（ばしょ）の ことばを 言（い）う。', en:'To say where something is, put a place word after the thing you measure from: はこの 中 (inside the box), いすの 下 (under the chair).'},
   pattern:['thing ＋ の ＋ place word'],
   img:'places', imgCap:'Place words, book p. 54',
   table:{head:['', 'Japanese', 'meaning'], rows:[
     ['上（うえ）', 'テーブルの 上（うえ）', 'on the table'], ['下（した）', 'いすの 下（した）', 'under the chair'],
     ['中（なか）', 'はこの 中（なか）', 'in the box'], ['外（そと）', 'はこの 外（そと）', 'outside the box'],
     ['前（まえ）', '車（くるま）の 前（まえ）', 'in front of the car'], ['うしろ', '車（くるま）の うしろ', 'behind the car'],
     ['そば', '車（くるま）の そば', 'by the car'], ['となり', 'ゆうびんきょくの となり', 'next to the post office'],
     ['左（ひだり） ／ 右（みぎ）', 'ゆうびんきょくの 左（ひだり） ／ 右（みぎ）', 'left / right of the post office'],
     ['間（あいだ）', 'レストランと 病院（びょういん）の 間（あいだ）', 'between the restaurant and the hospital'],
     ['左（ひだり）がわ ／ 右（みぎ）がわ', '道（みち）の 左（ひだり）がわ', 'the left side of the road'],
     ['向（む）こう', '木（き）の 向（む）こう', 'beyond the tree, across'],
     ['近（ちか）く', '駅（えき）の 近（ちか）く', 'near the station'],
     ['北（きた）・南（みなみ）・東（ひがし）・西（にし）', '', 'north · south · east · west'],
     ['ここ ／ この へん', '', 'here / around here']]},
   prac:[{kind:'pick', help:'Look at the picture and choose. (example: かばんは いすの 上です。)', items:[
     {img:'ex17_q12', lines:[{jp:'病院（びょういん）は ゆうびんきょくの ＿です。', en:'The hospital is … the post office.'}], a:['左（ひだり）'], opts:['右（みぎ）','左（ひだり）','向（む）こう','間（あいだ）']},
     {img:'ex17_q12', lines:[{jp:'ゆうびんきょくは 学校（がっこう）と 病院（びょういん）の ＿です。', en:'The post office is … the school and the hospital.'}], a:['間（あいだ）'], opts:['間（あいだ）','前（まえ）','中（なか）','左（ひだり）']},
     {img:'ex17_q3', lines:[{jp:'犬（いぬ）は 木（き）の ＿です。', en:'The dog is … the tree.'}], a:['下（した）'], opts:['下（した）','上（うえ）','うしろ','間（あいだ）']},
     {img:'ex17_q4', lines:[{jp:'リンさんは スミスさんの ＿です。', en:'Lin is … Mr Smith.'}], a:['前（まえ）'], opts:['前（まえ）','うしろ','下（した）','左（ひだり）']},
     {img:'ex17_q56', lines:[{jp:'えんぴつは 本（ほん）の ＿です。', en:'The pencil is … the book.'}], a:['上（うえ）'], opts:['間（あいだ）','中（なか）','上（うえ）','下（した）']},
     {img:'ex17_q56', lines:[{jp:'はさみは 本（ほん）の ＿です。', en:'The scissors are … the book.'}], a:['下（した）'], opts:['間（あいだ）','中（なか）','上（うえ）','下（した）']},
     {img:'ex17_q7', lines:[{jp:'高（たか）い ビルは 駅（えき）の ＿です。', en:'The tall building is … the station.'}], a:['向（む）こう'], opts:['上（うえ）','向（む）こう','となり','前（まえ）']},
     {img:'ex17_q8', lines:[{jp:'神戸（こうべ）は 大阪（おおさか）の ＿です。', en:'Kobe is … of Osaka.'}], a:['西（にし）'], opts:['東（ひがし）','西（にし）','南（みなみ）','北（きた）']}]}]},

  {type:'grammar', id:'c4g18', no:18, jp:'公園（こうえん）が あります', en:'あります / います: there is …', pages:'56–57',
   how:{jp:'人（ひと）や 物（もの）が ある 場所（ばしょ）に あるか ないか、どこに あるか 言（い）う ときに 使（つか）う。', en:'Use these to say whether a person or thing is in a place, or where it is.'},
   notes:[{kind:'warn', en:'For people and animals use います. For things (and plants) use あります.'}],
   table:{head:['pattern', 'example', 'meaning'], rows:[
     ['place に thing が あります', 'れいぞうこの 中（なか）に 牛乳（ぎゅうにゅう）が あります。', 'There is milk in the fridge.'],
     ['place に person ／ animal が います', 'あそこに 山田（やまだ）さんが います。', 'Mr Yamada is over there.'],
     ['thing は place に あります', 'カメラは かばんの 中（なか）に あります。', 'The camera is in the bag.'],
     ['person ／ animal は place に います', 'ねこは 木（き）の 上（うえ）に います。', 'The cat is up the tree.']]},
   ex:[
     [{who:'A', jp:'れいぞうこの 中（なか）に 何（なに）が ありますか。', en:"What's in the fridge?"}, {who:'B', jp:'牛乳（ぎゅうにゅう）や たまごなどが あります。', en:'There is milk, eggs and so on.'}],
     [{who:'A', jp:'はこの 中（なか）に 何（なに）か ありますか。', en:'Is there anything in the box?'}, {who:'B', jp:'いいえ、何（なに）も ありません。', en:"No, there's nothing."}],
     [{who:'A', jp:'この 動物園（どうぶつえん）に パンダが いますか。', en:'Are there pandas at this zoo?'}, {who:'B', jp:'いいえ、いません。', en:'No, there aren’t.'}],
     [{who:'A', jp:'かぎは どこですか。', en:'Where are the keys?'}, {who:'B', jp:'テレビの 上（うえ）に あります。', en:"They're on the TV."}],
     [{who:'A', jp:'山田（やまだ）さんは どこに いますか。', en:'Where is Mr Yamada?'}, {who:'B', jp:'あそこに います。', en:"He's over there."}]],
   prac:[
    {kind:'pick', help:'あります or います?', opts:['あります','います'], items:[
     {lines:[{who:'A', jp:'学校（がっこう）の となりに 何（なに）が ＿か。', en:"What's next to the school?"}, {who:'B', jp:'公園（こうえん）が ＿。', en:"There's a park."}], a:['あります','あります']},
     {lines:[{who:'A', jp:'中村（なかむら）さんは どこですか。', en:'Where is Ms Nakamura?'}, {who:'B', jp:'今（いま）、ロビーに ＿。', en:"She's in the lobby now."}], a:['います']},
     {lines:[{who:'A', jp:'ねこが いません。', en:"The cat isn't here."}, {who:'B', jp:'つくえの 下（した）に ＿よ。', en:"It's under the desk."}], a:['います']},
     {lines:[{who:'A', jp:'こうばんは どこですか。', en:'Where is the police box?'}, {who:'B', jp:'駅（えき）の 前（まえ）に ＿。', en:"It's in front of the station."}], a:['あります']},
     {lines:[{who:'A', jp:'すみません、えんぴつ……。', en:'Excuse me, my pencil…'}, {who:'B', jp:'その 本（ほん）の 間（あいだ）に ＿よ。', en:"It's between those books."}], a:['あります']}]},
    {kind:'pick', help:'Choose the particle. (example: コンビニは、駅の 中に ありますよ。)', opts:['は','が','に','の','も'], items:[
     {lines:[{who:'A', jp:'にわ＿ だれか いますか。', en:'Is anyone in the garden?'}, {who:'B', jp:'はい、佐藤（さとう）さん＿ います。', en:'Yes, Ms Sato is.'}], a:['に','が']},
     {lines:[{who:'A', jp:'先生（せんせい）＿ どこ＿ いますか。', en:'Where is the teacher?'}, {who:'B', jp:'教室（きょうしつ）＿ います。', en:"In the classroom."}], a:['は','に','に']},
     {lines:[{who:'A', jp:'そこ＿ 何（なに）か ありますか。', en:'Is there anything there?'}, {who:'B', jp:'いいえ、何（なに）＿ ありません。', en:"No, there's nothing."}], a:['に','も']},
     {lines:[{who:'A', jp:'かさ＿ どこ＿ ありますか。', en:'Where is the umbrella?'}, {who:'B', jp:'かばん＿ 中（なか）です。', en:"It's in the bag."}], a:['は','に','の']}]}]},

  {type:'grammar', id:'c4g19', no:19, jp:'行（い）きましょう', en:'〜ましょう: let’s …', pages:'57–58',
   how:{jp:'「〜ましょう」は、ほかの 人（ひと）に いっしょに する ように よびかける ときに 使（つか）う。', en:'Use 〜ましょう to say “let’s do it” together.'},
   pattern:['V-ます → 〜ましょう'],
   ex:[
     [{jp:'9時（じ）ですよ。仕事（しごと）を 始（はじ）めましょう。', en:"It's nine. Let's start work."}],
     [{who:'A', jp:'もう 5時（じ）ですよ。', en:"It's already five."}, {who:'B', jp:'そうですね。じゃ、終（お）わりましょう。', en:"So it is. Let's finish, then."}],
     [{who:'A', jp:'晩（ばん）ご飯（はん）、どう しますか。', en:'What shall we do for dinner?'}, {who:'B', jp:'あの レストランで 食（た）べましょう。', en:"Let's eat at that restaurant."}]],
   notes:[{kind:'tip', en:'〜ませんか asks what the other person wants (an invitation). 〜ましょう is for something already decided, or to urge “let’s!”.', lines:[
     {who:'A', jp:'つかれましたね。少（すこ）し 休（やす）みませんか。', en:"We're tired. Shall we rest a little?"}, {who:'B', jp:'そうですね。じゃ、ちょっと 休（やす）みましょう。', en:"Yes, let's rest a bit."}]}],
   prac:[{kind:'pick', help:'Invite with 〜ませんか, agree with 〜ましょう.', opts:['見（み）ませんか','会（あ）いましょう','食（た）べませんか','行（い）きましょう'], items:[
     {lines:[{who:'A', jp:'土曜日（どようび） いっしょに 映画（えいが）を ＿。', en:'Shall we see a film together on Saturday?'}, {who:'B', jp:'ええ、いいですね。', en:'Yes, good.'}, {who:'A', jp:'何時（なんじ）に どこで 会（あ）いますか。', en:'What time and where shall we meet?'}, {who:'B', jp:'じゃ、9時（じ）に 駅（えき）で ＿。', en:"Let's meet at the station at nine."}], a:['見（み）ませんか','会（あ）いましょう']},
     {lines:[{who:'A', jp:'いい 天気（てんき）ですね。外（そと）で 昼（ひる）ご飯（はん）を ＿。', en:'Lovely weather. Shall we have lunch outside?'}, {who:'B', jp:'ええ、いいですね。じゃ、あそこの 公園（こうえん）へ ＿。', en:"Yes. Let's go to that park, then."}], a:['食（た）べませんか','行（い）きましょう']}]}]},

  {type:'dialogue', id:'c4d2', part:'上野（うえの）の 町（まち） (2)', partEn:'The town of Ueno (2)', track:'35', img:'dialogue2',
   jp:'安（やす）くて おいしいですよ。', en:'Cheap and tasty!',
   lines:[
     {who:'Smith', jp:'ここが 上野（うえの）ですね。', en:'So this is Ueno.'},
     {who:'Yamada', jp:'ええ、そうですよ。', en:'Yes, that’s right.'},
     {who:'Smith', jp:'あそこに 人（ひと）が たくさん いますね。', en:'There are lots of people over there.'},
     {who:'Yamada', jp:'あそこは 「アメ横（よこ）」と いう ところです。', en:'That’s a place called “Ameyoko”.'},
     {who:'Smith', jp:'へえ。「アメ横（よこ）」……？', en:'Oh? “Ameyoko”…?'},
     {who:'Yamada', jp:'「アメ横（よこ）」は 安（やす）い 店（みせ）が 多（おお）いですよ。', en:'Ameyoko has lots of cheap shops.'},
     {who:'Smith', jp:'どんな 店（みせ）が ありますか。', en:'What kind of shops are there?'},
     {who:'Yamada', jp:'食（た）べ物（もの）や 洋服（ようふく）などの 店（みせ）が あります。食（た）べ物（もの）は 安（やす）くて おいしいですよ。', en:'Food shops, clothes shops and so on. The food is cheap and tasty.'},
     {who:'Smith', jp:'へえ。いいですね。', en:'Wow, sounds good.'}]},

  {type:'grammar', id:'c4g20', no:20, jp:'「アメ横（よこ）」と いう ところ', en:'A と いう B: a B called A', pages:'60–61',
   how:{jp:'「A と いう B」は、聞（き）き手（て）が よく 知（し）らない 人（ひと）や 物（もの）、場所（ばしょ）の 名前（なまえ）を 言（い）う ときに 使（つか）う。', en:'Use A という B for a name the listener (or you) may not know: “a place called Ameyoko”.'},
   notes:[{kind:'warn', en:'Don’t use it for things everyone knows.', lines:[{bad:1, jp:'富士山（ふじさん）と いう 山（やま）に のぼりたいです。'}, {jp:'富士山（ふじさん）に のぼりたいです。', en:'I want to climb Mt Fuji.'}]}],
   ex:[
     [{jp:'「わさび」と いう 食（た）べ物（もの）を 知（し）って いますか。', en:'Do you know a food called “wasabi”?'}],
     [{jp:'私（わたし）は 長野（ながの）の 「戸隠（とがくし）」と いう ところで 生（う）まれました。', en:'I was born in a place called Togakushi, in Nagano.'}],
     [{jp:'「トマト銀行（ぎんこう）」と いう 銀行（ぎんこう）は どこに ありますか。', en:'Where is the bank called “Tomato Bank”?'}],
     [{jp:'「小林（こばやし）さん」と いう 人（ひと）が 来（き）ました。', en:'Someone called Kobayashi came.'}]],
   prac:[{kind:'free', help:'Talk about yourself: fill in your own names. Then see the model answers.', items:[
     {q:{jp:'私（わたし）は（ ＿ ）と いう ところで 生（う）まれました。', en:'I was born in a place called …'}, a:['私（わたし）は チェンマイと いう ところで 生（う）まれました。']},
     {q:{jp:'私（わたし）は（ ＿ ）と いう 学校（がっこう）で 勉強（べんきょう）しました。', en:'I studied at a school called …'}, a:['私（わたし）は ABKと いう 学校（がっこう）で 勉強（べんきょう）しました。']},
     {q:{jp:'私（わたし）の 国（くに）の 有名（ゆうめい）な（ ＿ ）と いう 人（ひと）を 知（し）って いますか。', en:'Do you know a famous person from my country called …?'}, a:['アウンサンスーチーと いう 人（ひと）を 知（し）って いますか。']},
     {q:{jp:'私（わたし）の 友（とも）だちは、今（いま）（ ＿ ）と いう 学校（がっこう）で 勉強（べんきょう）して います。', en:'My friend now studies at a school called …'}, a:['ABKカレッジと いう 学校（がっこう）で 勉強（べんきょう）して います。']}]}]},

  {type:'grammar', id:'c4g21', no:21, jp:'アメ横（よこ）は 安（やす）い 店（みせ）が 多（おお）いです', en:'A は B が …: describing one part of something', pages:'61–62',
   how:{jp:'「A は B が 〜」は、「A と いう 全体（ぜんたい）の 中（なか）の B と いう 部分的（ぶぶんてき）な とくちょう」を 言（い）う ときに 使（つか）う。', en:'A は B が … describes B, a part of A: “That person has big eyes” = あの 人は 目が 大きいです.'},
   ex:[
     [{jp:'あの 人（ひと）は 目（め）が 大（おお）きいです。', en:'That person has big eyes.'}],
     [{jp:'鈴木（すずき）さんは ピアノが 上手（じょうず）です。', en:'Mr Suzuki is good at the piano.'}],
     [{jp:'この 川（かわ）は 水（みず）が きれいですね。', en:'The water in this river is clean, isn’t it?'}],
     [{jp:'この 本（ほん）は えが 多（おお）いです。', en:'This book has lots of pictures.'}]],
   prac:[{kind:'free', help:'Describe your own family, school and country. (example: 私の 父は せが 高いです。 My father is tall.)', items:[
     {q:{jp:'私（わたし）の 母（はは）は（ ＿ ）が（ ＿ ）です。', en:'My mother is … at / has …'}, a:['私（わたし）の 母（はは）は 料理（りょうり）が 上手（じょうず）です。']},
     {q:{jp:'私（わたし）の 学校（がっこう）は（ ＿ ）が（ ＿ ）です。', en:'My school has …'}, a:['私（わたし）の 学校（がっこう）は 建物（たてもの）が きれいです。']},
     {q:{jp:'私（わたし）の 国（くに）は（ ＿ ）が（ ＿ ）です。', en:'My country has …'}, a:['私（わたし）の 国（くに）は 山（やま）が 多（おお）いです。']}]}]},

  {type:'grammar', id:'c4g22', no:22, jp:'安（やす）くて おいしいです', en:'The て-form of adjectives and nouns: “and”', pages:'62–63',
   how:{jp:'形容詞（けいようし）や 名詞（めいし）を 2つ 以上（いじょう） つづけて 言（い）う ときは、て形（けい）を 使（つか）う。', en:'To join two or more adjectives or nouns (“cheap and tasty”), use the て-form. It works for the past too.'},
   table:{head:['', 'polite form', 'て-form'], rows:[
     ['い-adjective', 'おおきいです', '*おおきくて'], ['', 'いいです', '*よくて'], ['', 'おおきくないです', '*おおきくなくて'],
     ['な-adjective', 'しずかです', '*しずかで'], ['', 'しずかじゃ ありません', '*しずかじゃ なくて'],
     ['noun', 'あめです', '*あめで'], ['', 'あめじゃ ありません', '*あめじゃ なくて']]},
   ex:[
     [{jp:'山田（やまだ）さんは 明（あか）るくて 親切（しんせつ）な 人（ひと）です。', en:'Mr Yamada is cheerful and kind.'}],
     [{who:'A', jp:'ここは けしきが きれいで しずかな ところですよ。', en:'This place has lovely scenery and is quiet.'}, {who:'B', jp:'そうですか。', en:'Really?'}],
     [{jp:'リンさんは 大学（だいがく） 1年生（ねんせい）で、去年（きょねん） 日本（にほん）へ 来（き）ました。', en:'Lin is a first-year university student; she came to Japan last year.'}],
     [{jp:'渡辺（わたなべ）さんの うちは、広（ひろ）くて きれいでした。', en:"Ms Watanabe's house was big and nice."}]],
   notes:[{kind:'warn', en:'Use the て-form only for two good things or two bad things. For good + bad, use が (but).', lines:[{bad:1, jp:'鈴木（すずき）さんの うちは、せまくて きれいです。'}, {jp:'鈴木（すずき）さんの うちは、せまいですが きれいです。', en:"Mr Suzuki's house is small but nice."}]}],
   prac:[{kind:'pick', help:'Join the sentences. (example: この 部屋は 広くて きれいです。/ 広いですが 古いです。)', opts:['長（なが）くて','小（ちい）さくて','にぎやかで','5日（いつか）で','おいしいですが'], items:[
     {lines:[{jp:'ゾウは はなが ＿ 耳（みみ）が 大（おお）きいです。', en:'Elephants have long trunks and big ears.'}], a:['長（なが）くて']},
     {lines:[{jp:'この カメラは ＿ 軽（かる）いです。', en:'This camera is small and light.'}], a:['小（ちい）さくて']},
     {lines:[{jp:'パーティーは ＿ 楽（たの）しかったです。', en:'The party was lively and fun.'}], a:['にぎやかで']},
     {lines:[{jp:'今日（きょう）は 5月（がつ） ＿ こどもの 日（ひ）です。', en:"Today is May 5th, Children's Day."}], a:['5日（いつか）で']},
     {lines:[{jp:'あの レストランは ＿ 店（みせ）の 人（ひと）が 親切（しんせつ）じゃ ありません。', en:"That restaurant is tasty, but the staff aren't kind."}], a:['おいしいですが']}]}]},

  {type:'review', id:'c4rev', pages:'64–65',
   gaps:{help:'Choose the best word for each gap 1–4.',
     text:'日曜日（にちようび）、山田（やまだ）さんと 上野（うえの）へ 行（い）きました。上野（うえの）は にぎやか [1] おもしろい ところでした。駅（えき）の 前（まえ）に 大（おお）きい 公園（こうえん）が あって、公園（こうえん）の 中（なか）に びじゅつ館（かん）や 動物園（どうぶつえん）などが ありました。駅（えき）の 近（ちか）くに 「アメ横（よこ）」 [2] ところが ありました。アメ横（よこ）には 人（ひと）が たくさん [3]。食（た）べ物（もの）や 洋服（ようふく）などの 店（みせ）が たくさん ありました。私（わたし）は おかしを 買（か）いました。[4] おいしい おかしでした。',
     en:'On Sunday I went to Ueno with Mr Yamada. Ueno was a lively, interesting place. There was a big park in front of the station, and in the park there were an art museum, a zoo and more. Near the station was a place called Ameyoko. There were lots of people there, and lots of food and clothes shops. I bought some sweets. They were cheap and tasty.',
     items:[
       {opts:['と','て','が','で'], a:4},
       {opts:['から','ぐらい','と いう','や'], a:3},
       {opts:['買（か）いました','いました','ありました','会（あ）いました'], a:2},
       {opts:['安（やす）くて','安（やす）いです','安（やす）かった','安（やす）かったです'], a:1}]},
   listen:[
     {label:'文章の文法 · Grammar in a text', title:'もんだい 2', help:'Which map matches the text? Choose 1–4.', items:[
       {a:1, tall:1, imgs:['map1','map2','map3','map4'], q:{jp:'文章（ぶんしょう）と 合（あ）って いる 地図（ちず）は どれですか。', en:'Which map matches the text?'},
        explain:'The art museum and the zoo are both inside the park, in front of the station; Ameyoko is near the station.'}]},
     {title:'もんだい 1', help:'First listen to the question, then the conversation. Choose the right answer from 1–4.', items:[
       {track:'36', a:1, pic:'t36', n:4, q:{jp:'銀行（ぎんこう）は どこに ありますか。', en:'Where is the bank?'},
        script:[
          {jp:'女（おんな）の 人（ひと）と 男（おとこ）の 人（ひと）が 話（はな）して います。', en:'A woman and a man are talking.'},
          {who:'F', jp:'すみません。銀行（ぎんこう）は どこに ありますか。', en:'Excuse me. Where is the bank?'},
          {who:'M', jp:'銀行（ぎんこう）ですか。あそこに 大（おお）きい ビルが ありますね。', en:'The bank? You see the big building over there?'},
          {who:'F', jp:'あ、はい。あの ビルの となりですか。', en:'Oh, yes. Is it next to that building?'},
          {who:'M', jp:'いいえ、ビルの となりは ゆうびんきょくです。銀行（ぎんこう）は ビルの 中（なか）です。', en:'No, next to the building is the post office. The bank is inside the building.'},
          {who:'F', jp:'そうですか。ありがとう ございます。', en:'I see. Thank you.'}]},
       {track:'37', a:3, q:{jp:'男（おとこ）の 人（ひと）の 家族（かぞく）は どこに いますか。', en:"Where is the man's family?"},
        opts:[{jp:'ご両親（りょうしん）は 北京（ペキン）に います。', en:'His parents are in Beijing.'},{jp:'みんな 北京（ペキン）に います。', en:'They are all in Beijing.'},{jp:'ご両親（りょうしん）は ニューヨークに います。', en:'His parents are in New York.'},{jp:'みんな ニューヨークに います。', en:'They are all in New York.'}],
        script:[
          {jp:'女（おんな）の 人（ひと）と 男（おとこ）の 人（ひと）が 話（はな）して います。', en:'A woman and a man are talking.'},
          {who:'F', jp:'はじめまして。リンです。', en:"Nice to meet you. I'm Lin."},
          {who:'M', jp:'はじめまして。スミスです。リンさんは 中国人（ちゅうごくじん）ですか。', en:"Nice to meet you. I'm Smith. Are you Chinese, Lin?"},
          {who:'F', jp:'はい、中国人（ちゅうごくじん）です。家族（かぞく）は 北京（ペキン）に います。スミスさんの ご家族（かぞく）は？', en:'Yes, I am. My family is in Beijing. And your family, Mr Smith?'},
          {who:'M', jp:'父（ちち）と 母（はは）は ニューヨークに います。でも、兄（あに）は 日本（にほん）に います。', en:'My father and mother are in New York. But my older brother is in Japan.'},
          {who:'F', jp:'そうですか。', en:'I see.'}]}]},
     {title:'もんだい 2', help:'No pictures. Listen to the sentence and choose the best reply from 1–3.', items:[
       {track:'38', a:3, q:{who:'M', jp:'今（いま）から カラオケに 行（い）きませんか。', en:'Shall we go to karaoke now?'},
        opts:[{jp:'いいえ、行（い）きませんでした。', en:"No, I didn't go."},{jp:'はい、カラオケに 行（い）って ください。', en:'Yes, please go to karaoke.'},{jp:'すみません、カラオケは ちょっと……。', en:"Sorry, karaoke's not really…"}]},
       {track:'39', a:2, q:{who:'F', jp:'タクシーで 帰（かえ）りませんか。', en:'Shall we go home by taxi?'},
        opts:[{jp:'ええ、今（いま） タクシーに 乗（の）って います。', en:"Yes, I'm in a taxi now."},{jp:'ええ、そう しましょう。', en:"Yes, let's do that."},{jp:'いいえ、もう 帰（かえ）りました。', en:'No, I already went home.'}]}]}]}
  ],

  learn:[
    {g:'Inviting and agreeing', items:[
      {jp:'上野（うえの）へ 行（い）きませんか。', en:"Why don't we go to Ueno?", when:'inviting: 〜ませんか', track:'34'},
      {jp:'いいですね。', en:'Sounds good.', when:'accepting an invitation', track:'34'},
      {jp:'土曜日（どようび）は ちょっと……。', en:"Saturday's a bit… (no)", when:'saying no politely'},
      {jp:'行（い）きましょう。', en:"Let's go.", when:'〜ましょう: let’s', track:'34'}]},
    {g:'Where things are', items:[
      {jp:'駅（えき）の 前（まえ）に 公園（こうえん）が あります。', en:"There's a park in front of the station.", when:'place に thing が あります', track:'34'},
      {jp:'パンダも いますよ。', en:'There are pandas too!', when:'います for people and animals; よ = news for you', track:'34'},
      {jp:'かぎは テレビの 上（うえ）に あります。', en:'The keys are on the TV.', when:'thing は place に あります'},
      {jp:'上（うえ）・下（した）・中（なか）・外（そと）・前（まえ）・うしろ・となり・間（あいだ）', en:'on · under · in · outside · in front · behind · next to · between', when:'place words after の'}]},
    {g:'Describing a place', items:[
      {jp:'「アメ横（よこ）」と いう ところです。', en:"It's a place called Ameyoko.", when:'A と いう B', track:'35'},
      {jp:'アメ横（よこ）は 安（やす）い 店（みせ）が 多（おお）いです。', en:'Ameyoko has lots of cheap shops.', when:'A は B が …', track:'35'},
      {jp:'安（やす）くて おいしいです。', en:"It's cheap and tasty.", when:'い-adj くて, な-adj / noun で', track:'35'}]}
  ],
  tips:[
    {jp:'います ／ あります', en:'— います for people and animals, あります for things.'},
    {jp:'〜ませんか ／ 〜ましょう', en:'— ませんか asks what the other person wants; ましょう is “let’s!”.'},
    {jp:'よ ／ ね', en:'— よ tells news the listener doesn’t know; ね checks what you both know.'},
    {jp:'いい → よくて', en:'is irregular, like いい → よく.'},
    {jp:'せまいですが きれいです', en:'— good + bad needs が, not the て-form.'}
  ]
};
