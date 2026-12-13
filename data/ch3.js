/* Chapter 3 — きのうの 買い物 (Yesterday's shopping), book pp. 37–50 */
CH[3] = {
  n:3, jp:'きのうの 買（か）い物（もの）', en:"Yesterday's shopping", pages:'37–50',
  can:[
    {jp:'いつ・どこで・何（なに）を したか、過去（かこ）の 行動（こうどう）に ついて 話（はな）す ことが できる。', en:'Talk about what you did in the past: when, where and what.'},
    {jp:'交通手段（こうつうしゅだん）などに ついて、じゅんばんに 話（はな）す ことが できる。', en:'Talk about how you got somewhere, step by step.'}
  ],
  blocks:[
  /* ---------- Dialogue 1 ---------- */
  {type:'dialogue', id:'c3d1', part:'きのうの 買（か）い物（もの） (1)', partEn:"Yesterday's shopping (1)", track:'30', img:'dialogue1',
   jp:'高（たか）かったですか。', en:'Was it expensive?',
   lines:[
     {who:'Smith', jp:'おはよう ございます。', en:'Good morning.'},
     {who:'Lin', jp:'おはよう ございます。', en:'Good morning.'},
     {who:'Smith', jp:'あ、新（あたら）しい 電子辞書（でんしじしょ）ですね。', en:"Oh, that's a new electronic dictionary, isn't it?"},
     {who:'Lin', jp:'はい、きのう 買（か）いました。', en:'Yes, I bought it yesterday.'},
     {who:'Smith', jp:'高（たか）かったですか。', en:'Was it expensive?'},
     {who:'Lin', jp:'いいえ、あまり 高（たか）くなかったです。20,000円（えん）でした。', en:'No, not very. It was 20,000 yen.'},
     {who:'Smith', jp:'へえ。じゃあ、私（わたし）も ほしいです。', en:'Really? Then I want one too.'}]},

  /* ---------- Grammar 8 ---------- */
  {type:'grammar', id:'c3g8', no:8, jp:'電子辞書（でんしじしょ）ですね', en:'ね: checking with the other person', pages:'37–38',
   how:{jp:'「ね」は、自分（じぶん）が そうだと 思（おも）う ことを 相手（あいて）に たしかめたい ときに、文（ぶん）の 最後（さいご）に つける。', en:'Add ね to the end of a sentence when you want to check something you think is true with the other person.'},
   ex:[
     [{who:'A', jp:'明日（あした）の パーティーは 6時（じ）からです。', en:"Tomorrow's party starts at 6."}, {who:'B', jp:'はい、6時（じ）ですね。', en:'Right, at 6, then.'}],
     [{who:'A', jp:'今日（きょう）は、1,000円（えん）の Tシャツが 20% offです。', en:'Today the 1,000-yen T-shirts are 20% off.'}, {who:'B', jp:'じゃ、800円（えん）ですね。', en:"So that's 800 yen, right?"}],
     [{who:'A', jp:'佐藤（さとう）さんの 住所（じゅうしょ）は わかりますね。', en:"You know Ms Sato's address, don't you?"}, {who:'B', jp:'はい、わかります。', en:'Yes, I do.'}]],
   prac:[{kind:'pick', help:'Does the sentence need ね? Choose ね or × (nothing).', opts:['ね','×'], items:[
     {lines:[{who:'A', jp:'この シャツは 1,500円（えん）です。', en:'This shirt is 1,500 yen.'}, {who:'B', jp:'1,500円（えん）です＿。じゃ、これを ください。', en:"1,500 yen, right? Then I'll take it."}], a:['ね']},
     {lines:[{who:'A', jp:'これは 高橋（たかはし）さんのです＿。', en:"This is yours, Mr Takahashi, isn't it?"}, {who:'B', jp:'はい、私（わたし）のです。', en:"Yes, it's mine."}], a:['ね']},
     {lines:[{who:'A', jp:'私（わたし）は 来週（らいしゅう） 国（くに）へ 帰（かえ）ります＿。', en:"I'm going back to my country next week."}, {who:'B', jp:'そうですか。お元気（げんき）で。', en:'I see. Take care.'}], a:['×']},
     {lines:[{who:'A', jp:'いらっしゃいませ。プレゼントですか。', en:'Welcome. Is it a present?'}, {who:'B', jp:'いいえ、自分（じぶん）のです＿。', en:"No, it's for myself."}], a:['×']},
     {lines:[{who:'A', jp:'コーヒーと ケーキ、おねがいします。', en:'Coffee and cake, please.'}, {who:'B', jp:'コーヒーと ケーキです＿。', en:'Coffee and cake, right.'}], a:['ね']}]}],
   notes:[{kind:'tip', en:'ね is also used when you share a feeling and expect the other person to agree.', lines:[
     {who:'A', jp:'今日（きょう）は いい 天気（てんき）ですね。', en:'Lovely weather today, isn’t it?'}, {who:'B', jp:'本当（ほんとう）に いい 天気（てんき）ですね。', en:'It really is.'},
     {who:'A', jp:'毎日（まいにち） 宿題（しゅくだい）が たくさん ありますね。', en:'We get lots of homework every day, don’t we?'}, {who:'B', jp:'そうですね。', en:'We do.'}]}]},

  /* ---------- Grammar 9 ---------- */
  {type:'grammar', id:'c3g9', no:9, jp:'きのう 買（か）いました', en:'Past tense', pages:'39',
   how:{jp:'過去（かこ）の ことを 言（い）う ときは、「〜でした」「〜ました」を 使（つか）う。', en:'Use 〜でした / 〜ました to talk about the past.'},
   table:{head:['', 'past affirmative', 'past negative'], rows:[
     ['verb · 動詞（どうし）', 'いきました', 'いきませんでした'],
     ['い-adjective', 'おおきかったです', 'おおきく ありませんでした ／ おおきく なかったです'],
     ['な-adjective', 'しずかでした', 'しずかでは ありませんでした ／ しずかじゃ ありませんでした ／ しずかじゃ なかったです'],
     ['noun · 名詞（めいし）', 'あめでした', 'あめでは ありませんでした ／ あめじゃ ありませんでした ／ あめじゃ なかったです']]},
   ex:[
     [{who:'A', jp:'きのう、テレビを 見（み）ましたか。', en:'Did you watch TV yesterday?'}, {who:'B', jp:'いいえ、見（み）ませんでした。', en:"No, I didn't."}],
     [{jp:'おとといは 暑（あつ）くなかったです。', en:"It wasn't hot the day before yesterday."}],
     [{jp:'きのう、銀行（ぎんこう）は 休（やす）みでした。', en:'The bank was closed yesterday.'}],
     [{who:'A', jp:'きのうは、いそがしかったですか。', en:'Were you busy yesterday?'}, {who:'B', jp:'いいえ、ひまでした。', en:'No, I was free.'}]],
   prac:[{kind:'free', help:'Answer about yourself, then compare with the model answers.', items:[
     {q:{jp:'きのうは 雨（あめ）でしたか。', en:'Did it rain yesterday?'}, a:['はい、雨（あめ）でした。','いいえ、雨（あめ）じゃ ありませんでした。']},
     {q:{jp:'きのうは いそがしかったですか。', en:'Were you busy yesterday?'}, a:['はい、いそがしかったです。','いいえ、いそがしくなかったです。']},
     {q:{jp:'晩（ばん）ご飯（はん）は 何（なに）を 食（た）べましたか。', en:'What did you have for dinner?'}, a:['ラーメンを 食（た）べました。']},
     {q:{jp:'晩（ばん）ご飯（はん）は おいしかったですか。', en:'Was dinner good?'}, a:['はい、おいしかったです。','いいえ、おいしくなかったです。']},
     {q:{jp:'いつ 洗（せん）たくを しましたか。', en:'When did you do the laundry?'}, a:['きのうの 晩（ばん）、しました。']}]}]},

  /* ---------- Grammar 10 ---------- */
  {type:'grammar', id:'c3g10', no:10, jp:'ほしいです', en:'ほしい: wanting something', pages:'40–41',
   how:{jp:'「〜が ほしいです」は、話（はな）す 人（ひと）が 物（もの）を 自分（じぶん）の ものに したい ときに 使（つか）う。', en:'Use 〜が ほしいです when YOU want to have a thing. It is not used for what other people want.'},
   pattern:['noun ＋ が ＋ ほしいです'],
   ex:[
     [{jp:'私（わたし）は 新（あたら）しい パソコンが ほしいです。', en:'I want a new computer.'}],
     [{who:'A', jp:'今（いま）、何（なに）が いちばん ほしいですか。', en:'What do you want most right now?'}, {who:'B', jp:'車（くるま）が いちばん ほしいです。', en:'I want a car most of all.'}]],
   notes:[
    {kind:'warn', en:'ほしい is for things, not actions. For actions use 〜たいです (point 24).', lines:[{bad:1, jp:'ねますが ほしいです。'}, {jp:'ねたいです。', en:'I want to sleep.'}]},
    {kind:'tip', en:'ほしい changes like an い-adjective: ほしいです · ほしくないです · ほしかったです · ほしくなかったです. ほしかったです often means you wanted it but did not get it.', lines:[
      {jp:'私（わたし）は カメラが ほしかったです。でも、高（たか）かったですから、買（か）いませんでした。', en:"I wanted a camera, but it was expensive, so I didn't buy it."}]},
    {kind:'warn', en:'ほしくないです sounds blunt when you refuse. And don’t ask a teacher or older person 〜ほしいですか — offer with いかがですか.', lines:[
      {who:'A', jp:'コーヒー、飲（の）みますか。', en:'Will you have a coffee?'}, {bad:1, jp:'いいえ、ほしくないです。'}, {jp:'いいえ、けっこうです。', en:"No, thank you, I'm fine."},
      {bad:1, jp:'先生（せんせい）、お茶（ちゃ） ほしいですか。'}, {jp:'先生（せんせい）、お茶（ちゃ） いかがですか。', en:'Would you like some tea, sensei?'}]}],
   prac:[{kind:'free', help:'Answer about yourself, then compare with the model answers.', items:[
     {q:{jp:'犬（いぬ）が ほしいですか。', en:'Do you want a dog?'}, a:['はい、ほしいです。','いいえ、ほしくないです。']},
     {q:{jp:'今（いま）、何（なに）が いちばん ほしいですか。', en:'What do you want most right now?'}, a:['車（くるま）が ほしいです。']}]}]},

  /* ---------- Dialogue 2 ---------- */
  {type:'dialogue', id:'c3d2', part:'きのうの 買（か）い物（もの） (2)', partEn:"Yesterday's shopping (2)", track:'31', img:'dialogue2',
   jp:'どうやって 行（い）きましたか。', en:'How did you get there?',
   lines:[
     {who:'Smith', jp:'その 辞書（じしょ）、どこで 買（か）いましたか。', en:'Where did you buy that dictionary?'},
     {who:'Lin', jp:'新宿（しんじゅく）で 買（か）いました。', en:'I bought it in Shinjuku.'},
     {who:'Smith', jp:'新宿（しんじゅく）まで どうやって 行（い）きましたか。', en:'How did you get to Shinjuku?'},
     {who:'Lin', jp:'森下駅（もりしたえき）まで 行（い）って、地下鉄（ちかてつ）に 乗（の）りました。', en:'I went to Morishita Station and took the subway.'},
     {who:'Smith', jp:'森下駅（もりしたえき）まで バスで 行（い）きましたか。', en:'Did you go to Morishita Station by bus?'},
     {who:'Lin', jp:'いいえ、自転車（じてんしゃ）で 行（い）きました。スミスさんは きのう どこか 行（い）きましたか。', en:'No, I went by bike. Did you go anywhere yesterday, Mr Smith?'},
     {who:'Smith', jp:'いいえ。私（わたし）は どこへも 行（い）きませんでした。', en:"No. I didn't go anywhere."}]},

  /* ---------- Verb groups + て-form ---------- */
  {type:'grammar', id:'c3verbs', no:'活', jp:'動詞（どうし）の グループと て形（けい）', en:'Verb groups and the て-form', pages:'43–44',
   how:{en:'Japanese verbs fall into three groups. Look at the sound just before ます.'},
   table:{head:['group', 'how to spot it', 'examples'], rows:[
     ['I', 'イ-sound before ます', 'かきます・ぬぎます・はなします・たちます・しにます・あそびます・よみます・かえります・いいます'],
     ['II', 'エ-sound before ます', '（電話（でんわ）を）かけます・みせます・ねます・たべます・いれます'],
     ['II', 'a few イ-sound verbs', 'みます・います・できます・（服（ふく）を）きます・あびます・おきます・おります・かります'],
     ['III', 'irregular', '（学校（がっこう）へ）きます・します（勉強（べんきょう）します・さんぽします…）']]},
   table2:{head:['group', 'ます-form', 'rule', 'て-form'], rows:[
     ['I', 'いいます・たちます・かえります', 'い・ち・り → って', '*いって・*たって・*かえって'],
     ['I', 'よみます・あそびます・しにます', 'み・び・に → んで', '*よんで・*あそんで・*しんで'],
     ['I', 'かきます', 'き → いて', '*かいて'],
     ['I', 'ぬぎます', 'ぎ → いで', '*ぬいで'],
     ['I', 'はなします', 'し → して', '*はなして'],
     ['I', 'いきます', 'exception!', '*いって'],
     ['II', 'みます・たべます', 'ます → て', '*みて・*たべて'],
     ['III', 'きます・します', '', '*きて・*して']]},
   prac:[
    {kind:'pick', help:'Which group is the verb: I, II or III? (example: ひきます → I)', opts:['I','II','III'], items:[
     {lines:[{jp:'とります'}], a:['I']}, {lines:[{jp:'わすれます'}], a:['II']}, {lines:[{jp:'あります'}], a:['I']},
     {lines:[{jp:'つかいます'}], a:['I']}, {lines:[{jp:'たべます'}], a:['II']}, {lines:[{jp:'のります'}], a:['I']},
     {lines:[{jp:'おります', en:'get off'}], a:['II']}, {lines:[{jp:'こたえます'}], a:['II']}, {lines:[{jp:'います'}], a:['II']},
     {lines:[{jp:'はなします'}], a:['I']}, {lines:[{jp:'けっこんします'}], a:['III']}, {lines:[{jp:'（電話（でんわ）を）かけます'}], a:['II']},
     {lines:[{jp:'いいます'}], a:['I']}, {lines:[{jp:'（7時（じ）に）おきます'}], a:['II']}, {lines:[{jp:'ねます'}], a:['II']},
     {lines:[{jp:'（学校（がっこう）へ）きます'}], a:['III']}, {lines:[{jp:'（服（ふく）を）きます'}], a:['II']}]},
    {kind:'pick', help:'Make the て-form. (example: かきます → かいて)', items:[
     {lines:[{jp:'あけます'}], a:['あけて'], opts:['あけて','あいて','あけって']},
     {lines:[{jp:'（学校（がっこう）へ）きます'}], a:['きて'], opts:['きいて','きて','きって']},
     {lines:[{jp:'います'}], a:['いて'], opts:['いって','いて','いんで']},
     {lines:[{jp:'およぎます'}], a:['およいで'], opts:['およいて','およいで','およって']},
     {lines:[{jp:'のります'}], a:['のって'], opts:['のりて','のって','のんで']},
     {lines:[{jp:'（朝（あさ））おきます'}], a:['おきて'], opts:['おいて','おきて','おって']},
     {lines:[{jp:'かります'}], a:['かりて'], opts:['かって','かりて','かんで']},
     {lines:[{jp:'（学校（がっこう）へ）いきます'}], a:['いって'], opts:['いいて','いって','いきて']},
     {lines:[{jp:'はなします'}], a:['はなして'], opts:['はなって','はなして','はないて']},
     {lines:[{jp:'勉強（べんきょう）します'}], a:['勉強（べんきょう）して'], opts:['勉強（べんきょう）して','勉強（べんきょう）しって','勉強（べんきょう）いて']}]}]},

  /* ---------- Grammar 11 ---------- */
  {type:'grammar', id:'c3g11', no:11, jp:'駅（えき）まで 行（い）って、…', en:'Linking actions with the て-form', pages:'44–45',
   how:{en:'To say several actions in order, put every verb except the last one in the て-form. The last verb shows the tense of the whole sentence.'},
   pattern:['V-て、V-て、V-ます ／ V-ました'],
   ex:[
     [{jp:'毎朝（まいあさ） 6時（じ）に 起（お）きて、顔（かお）を 洗（あら）って、新聞（しんぶん）を 読（よ）みます。', en:'Every morning I get up at 6, wash my face and read the paper.'}],
     [{jp:'学校（がっこう）は 9時（じ）に 始（はじ）まって、3時（じ）に 終（お）わります。', en:'School starts at 9 and ends at 3.'}],
     [{jp:'今朝（けさ）、5時（じ）に 起（お）きて、さんぽしました。', en:'This morning I got up at 5 and went for a walk.'}],
     [{jp:'テストは 1時（じ）に 始（はじ）まって、3時（じ）に 終（お）わりました。', en:'The test started at 1 and finished at 3.'}]],
   prac:[{kind:'pick', help:'Choose the right verb in the て-form. (example: きっぷを 買って、中へ 入りました。)', opts:['乗（の）って','かけて','働（はたら）いて','して','行（い）って'], items:[
     {lines:[{jp:'東京（とうきょう）で しんかんせんに ＿、大阪（おおさか）で 降（お）ります。', en:'I get on the shinkansen in Tokyo and get off in Osaka.'}], a:['乗（の）って']},
     {lines:[{jp:'渡辺（わたなべ）さんは めがねを ＿、ぼうしを かぶりました。', en:'Ms Watanabe put on her glasses and then her hat.'}], a:['かけて']},
     {lines:[{jp:'山田（やまだ）さんは 昼（ひる） ＿、夜（よる） 学校（がっこう）へ 行（い）きます。', en:'Mr Yamada works during the day and goes to school at night.'}], a:['働（はたら）いて']},
     {lines:[{jp:'新宿（しんじゅく）で 友（とも）だちと 食事（しょくじ）を ＿、買（か）い物（もの）を しました。', en:'I had a meal with a friend in Shinjuku and then went shopping.'}], a:['して']},
     {lines:[{jp:'図書館（としょかん）へ ＿、本（ほん）を 借（か）りました。', en:'I went to the library and borrowed a book.'}], a:['行（い）って']}]}]},

  /* ---------- Grammar 12 ---------- */
  {type:'grammar', id:'c3g12', no:12, jp:'バスで 行（い）きました', en:'で: by, with, in', pages:'45–46',
   how:{en:'で after a noun shows the means: transport, a tool, a language, a way of doing something.'},
   pattern:['noun ＋ で'],
   ex:[
     [{jp:'私（わたし）は ふねで 沖縄（おきなわ）へ 行（い）きました。', en:'I went to Okinawa by ship.'}],
     [{jp:'日本語（にほんご）で 手紙（てがみ）を 書（か）きました。', en:'I wrote a letter in Japanese.'}],
     [{jp:'わからない ことばを 辞書（じしょ）で しらべました。', en:'I looked up the words I didn’t know in a dictionary.'}]],
   notes:[{kind:'warn', en:'“On foot” is 歩（ある）いて — a て-form, with no で.', lines:[{bad:1, jp:'毎日（まいにち） 歩（ある）いてで 学校（がっこう）へ 行（い）きます。'}, {jp:'毎日（まいにち） 歩（ある）いて 学校（がっこう）へ 行（い）きます。', en:'I walk to school every day.'}]}],
   prac:[{kind:'order', help:'Tap the words in the right order. (example: 電車で 学校へ 行きます。)', items:[
     {pre:'あの', ans:['バス','で','ホテル','まで'], post:'行（い）きます。', en:'I’ll go to the hotel on that bus.'},
     {pre:'この', ans:['ケーキ','は','スプーン','で'], post:'食（た）べます。', en:'You eat this cake with a spoon.'},
     {pre:'インターネット', ans:['で','新（あたら）しい','本（ほん）','を'], post:'注文（ちゅうもん）しました。', en:'I ordered a new book online.'}]}]},

  /* ---------- Grammar 13 ---------- */
  {type:'grammar', id:'c3g13', no:13, jp:'どこか 行（い）きましたか', en:'Question word ＋ か: somewhere, something, someone', pages:'46–48',
   how:{en:'Add か to a question word to talk about an unknown person, thing or place.'},
   pattern:['どこか · somewhere', 'なにか · something', 'だれか · someone'],
   notes:[{kind:'warn', en:'が, を and へ can be dropped after 〜か: だれか（が）, なにか（を）, どこか（へ）. Other particles stay: だれかに, だれかと.'}],
   ex:[
     [{who:'A', jp:'さっき だれか 来（き）ましたよ。', en:'Someone came a moment ago.'}, {who:'B', jp:'あ、たぶん 山田（やまだ）さんでしょう。', en:'Oh, probably Mr Yamada.'}],
     [{who:'A', jp:'鈴木（すずき）さん、どこか おいしい レストランを 知（し）って いますか。', en:'Mr Suzuki, do you know a good restaurant somewhere?'}, {who:'B', jp:'駅前（えきまえ）の イタリア料理（りょうり）の レストランが おいしいですよ。', en:'The Italian place in front of the station is good.'}],
     [{who:'A', jp:'京都（きょうと）で 何（なに）か 買（か）いましたか。', en:'Did you buy anything in Kyoto?'}, {who:'B', jp:'はい、きれいな 紙（かみ）を 買（か）いました。', en:'Yes, I bought some beautiful paper.'}],
     [{who:'A', jp:'大阪（おおさか）で だれかに 会（あ）いますか。', en:'Will you meet anyone in Osaka?'}, {who:'B', jp:'ええ、友（とも）だちに 会（あ）います。', en:"Yes, I'll meet a friend."}]],
   prac:[{kind:'pick', help:'Fill the gap. (example: 教室に だれか いますか。)', opts:['なにか','どこか','だれか','だれかと','だれかに'], items:[
     {lines:[{who:'A', jp:'朝（あさ） ＿ 食（た）べましたか。', en:'Did you eat anything this morning?'}, {who:'B', jp:'はい、パンを 食（た）べました。', en:'Yes, I had some bread.'}], a:['なにか']},
     {lines:[{who:'A', jp:'きのう ＿ 行（い）きましたか。', en:'Did you go anywhere yesterday?'}, {who:'B', jp:'はい、図書館（としょかん）へ 行（い）きました。', en:'Yes, I went to the library.'}], a:['どこか']},
     {lines:[{who:'A', jp:'今日（きょう） ＿ 来（き）ますか。', en:'Is anyone coming today?'}, {who:'B', jp:'はい、田中（たなか）さんが 来（き）ます。', en:'Yes, Ms Tanaka is coming.'}], a:['だれか']},
     {lines:[{who:'B', jp:'1人（ひとり）で 行（い）きますか。＿ いっしょに 行（い）きますか。', en:'Are you going alone? Or with someone?'}, {who:'A', jp:'友（とも）だちと 行（い）きます。', en:"I'm going with a friend."}], a:['だれかと']}]}]},

  /* ---------- Grammar 14 ---------- */
  {type:'grammar', id:'c3g14', no:14, jp:'どこへも 行（い）きません', en:'Question word ＋ も ＋ negative: nowhere, nothing, no one', pages:'48–49',
   how:{en:'Question word ＋ (particle) ＋ も with a negative verb means “nothing / nobody / nowhere”.'},
   pattern:['なにも · nothing', 'だれも · nobody', 'どこ（へ）も · nowhere'],
   notes:[{kind:'warn', en:'が and を disappear: だれも (not だれがも), なにも (not なにをも). へ can stay or go: どこ（へ）も. Other particles stay: だれとも, だれにも.'}],
   ex:[
     [{who:'A', jp:'私（わたし）は 朝（あさ） パンを 食（た）べました。佐藤（さとう）さんは？', en:'I had bread this morning. And you, Ms Sato?'}, {who:'B', jp:'私（わたし）は 何（なに）も 食（た）べませんでした。', en:"I didn't eat anything."}],
     [{who:'A', jp:'明日（あした） どこか 行（い）きますか。', en:'Are you going anywhere tomorrow?'}, {who:'B', jp:'いいえ、どこも 行（い）きません。', en:"No, I'm not going anywhere."}],
     [{jp:'きのう、だれにも 会（あ）いませんでした。', en:"I didn't meet anyone yesterday."}]],
   prac:[{kind:'pick', help:'Fill the gap. (example: いいえ、だれも 来ませんよ。)', opts:['なにも','どこへも','だれも','だれとも','だれにも'], items:[
     {lines:[{who:'A', jp:'朝（あさ）、何（なに）か 飲（の）みましたか。', en:'Did you drink anything this morning?'}, {who:'B', jp:'いいえ、＿ 飲（の）みませんでした。', en:"No, I didn't drink anything."}], a:['なにも']},
     {lines:[{who:'A', jp:'デパートで 何（なに）か 買（か）いましたか。', en:'Did you buy anything at the department store?'}, {who:'B', jp:'いいえ、＿ 買（か）いませんでした。', en:"No, I didn't buy anything."}], a:['なにも']},
     {lines:[{who:'A', jp:'日曜日（にちようび）、どこか 行（い）きますか。', en:'Are you going anywhere on Sunday?'}, {who:'B', jp:'いいえ、＿ 行（い）きません。', en:"No, I'm not going anywhere."}], a:['どこへも']},
     {lines:[{who:'A', jp:'朝（あさ）、だれかと 話（はな）しますか。', en:'Do you talk to anyone in the morning?'}, {who:'B', jp:'いいえ、＿ 話（はな）しません。', en:"No, I don't talk to anyone."}], a:['だれとも']}]}]},

  /* ---------- Review ---------- */
  {type:'review', id:'c3rev', pages:'50',
   gaps:{help:'Choose the best word for each gap 1–5.',
     text:'きのう、友（とも）だち [1] 新宿（しんじゅく）へ 行（い）きました。うちから バスで 駅（えき） [2] 行（い）って、地下鉄（ちかてつ）に 乗（の）りました。新宿（しんじゅく） [3] 電子辞書（でんしじしょ）と ケースを 買（か）いました。辞書（じしょ）は あまり [4] です。全部（ぜんぶ）で 20,000円（えん）でした。それから、友（とも）だちと 映画（えいが）を [5]、食事（しょくじ）を しました。とても 楽（たの）しかったです。',
     en:"Yesterday I went to Shinjuku with a friend. From home I took the bus to the station and got on the subway. In Shinjuku I bought an electronic dictionary and a case. The dictionary wasn't very expensive: 20,000 yen in all. After that my friend and I saw a film and had a meal. It was great fun.",
     items:[
       {opts:['に','が','と','は'], a:3},
       {opts:['から','まで','で','を'], a:2},
       {opts:['で','は','に','を'], a:1},
       {opts:['高（たか）い','高（たか）くない','高（たか）かった','高（たか）くなかった'], a:4},
       {opts:['見（み）る','見（み）た','見（み）ない','見（み）て'], a:4}]},
   listen:[
     {title:'', help:'First listen to the question, then the conversation. Choose the right answer from 1–4.', items:[
       {track:'32', a:2, imgs:['t1_bus','t1_car','t1_taxi','t1_walk'],
        q:{jp:'女（おんな）の 人（ひと）は 何（なん）で 来（き）ましたか。', en:'How did the woman come?'},
        script:[
          {jp:'女（おんな）の 人（ひと）が 男（おとこ）の 人（ひと）の うちへ 来（き）ました。', en:"A woman has come to a man's home."},
          {who:'F', jp:'こんにちは。', en:'Hello.'},
          {who:'M', jp:'いらっしゃい。歩（ある）いて きましたか。', en:'Welcome. Did you walk here?'},
          {who:'F', jp:'いいえ。', en:'No.'},
          {who:'M', jp:'この 時間（じかん）は バス、ないでしょう。タクシーで 来（き）ましたか。', en:"There are no buses at this time, are there? Did you come by taxi?"},
          {who:'F', jp:'いいえ、車（くるま）で。', en:'No, by car.'},
          {who:'M', jp:'そうですか。', en:'I see.'}]},
       {track:'33', a:2,
        opts:[{jp:'男（おとこ）の 人（ひと）が ボールペンを 買（か）います。', en:'The man buys a pen.'},{jp:'女（おんな）の 人（ひと）が ボールペンを 買（か）います。', en:'The woman buys a pen.'},{jp:'男（おとこ）の 人（ひと）が スーパーを 買（か）います。', en:'The man buys a supermarket.'},{jp:'女（おんな）の 人（ひと）が スーパーを 買（か）います。', en:'The woman buys a supermarket.'}],
        q:{jp:'明日（あした） だれが 何（なに）を 買（か）いますか。', en:'Who will buy what tomorrow?'},
        script:[
          {jp:'男（おとこ）の 人（ひと）と 女（おんな）の 人（ひと）が 話（はな）して います。', en:'A man and a woman are talking.'},
          {who:'M', jp:'この ボールペン、いいですね。どこで 買（か）いましたか。', en:'This pen is nice. Where did you buy it?'},
          {who:'F', jp:'駅（えき）の 前（まえ）の スーパーで 買（か）いました。300円（えん）でした。', en:'At the supermarket in front of the station. It was 300 yen.'},
          {who:'M', jp:'私（わたし）も ほしいです。', en:'I want one too.'},
          {who:'F', jp:'じゃあ、明日（あした） 買（か）って きますよ。', en:"Then I'll buy one for you tomorrow."},
          {who:'M', jp:'そうですか。じゃあ、おねがいします。', en:'Really? Then yes, please.'}]}]}]}
  ],

  learn:[
    {g:'Talking about yesterday', items:[
      {jp:'きのう 買（か）いました。', en:'I bought it yesterday.', when:'past tense of a verb: 〜ました', track:'30'},
      {jp:'高（たか）かったですか。', en:'Was it expensive?', when:'past of an い-adjective: 〜かったです', track:'30'},
      {jp:'あまり 高（たか）くなかったです。', en:"It wasn't very expensive.", when:'あまり + negative = not very', track:'30'},
      {jp:'20,000円（えん）でした。', en:'It was 20,000 yen.', when:'past of a noun: 〜でした', track:'30'},
      {jp:'私（わたし）も ほしいです。', en:'I want one too.', when:'wanting a thing', track:'30'},
      {jp:'新（あたら）しい 電子辞書（でんしじしょ）ですね。', en:"That's a new dictionary, isn't it?", when:'ね: checking or sharing a feeling', track:'30'}]},
    {g:'Getting there', items:[
      {jp:'どこで 買（か）いましたか。', en:'Where did you buy it?', when:'place of an action + で', track:'31'},
      {jp:'どうやって 行（い）きましたか。', en:'How did you get there?', when:'asking about the way or transport', track:'31'},
      {jp:'駅（えき）まで 行（い）って、地下鉄（ちかてつ）に 乗（の）りました。', en:'I went to the station and took the subway.', when:'て-form links actions in order', track:'31'},
      {jp:'自転車（じてんしゃ）で 行（い）きました。', en:'I went by bike.', when:'transport + で', track:'31'},
      {jp:'どこか 行（い）きましたか。', en:'Did you go anywhere?', when:'question word + か = some-', track:'31'},
      {jp:'どこへも 行（い）きませんでした。', en:"I didn't go anywhere.", when:'question word + も + negative = no-', track:'31'}]},
    {g:'Verb forms', items:[
      {jp:'かきます → かいて ／ およぎます → およいで', en:'write · swim', when:'き → いて, ぎ → いで'},
      {jp:'のります → のって ／ よみます → よんで', en:'ride · read', when:'い・ち・り → って, み・び・に → んで'},
      {jp:'いきます → いって', en:'go', when:'the one exception in group I'},
      {jp:'たべます → たべて ／ します → して ／ きます → きて', en:'eat · do · come', when:'groups II and III'}]}
  ],
  tips:[
    {jp:'ほしいです', en:'is only for things. For actions say 〜たいです.'},
    {jp:'いいえ、けっこうです', en:'is the polite way to refuse — not ほしくないです.'},
    {jp:'歩（ある）いて', en:'means “on foot” — no で after it.'},
    {jp:'いきます → いって', en:'is the exception: not いいて.'},
    {jp:'だれも・なにも', en:'drop が and を; but だれと → だれとも, だれに → だれにも.'}
  ]
};
