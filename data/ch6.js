/* Chapter 6 — 空港で (At the airport), book pp. 78–87 */
CH[6] = {
  n:6, jp:'空港（くうこう）で', en:'At the airport', pages:'78–87',
  can:[
    {jp:'人（ひと）や 自分（じぶん）が 今（いま） して いる ことを 説明（せつめい）する ことが できる。', en:'Explain what you and other people are doing now.'},
    {jp:'して ほしい こと、して ほしくない ことを 伝（つた）える ことが できる。', en:'Say what you want, or don’t want, someone to do.'}
  ],
  blocks:[
  {type:'dialogue', id:'c6d1', part:'空港（くうこう）で (1)', partEn:'At the airport (1)', track:'44', img:'dialogue1',
   jp:'ちょっと 待（ま）って ください。', en:'Wait a moment, please.',
   lines:[
     {who:'Yamada', jp:'リンさ〜ん。こっち、こっちですよ。', en:'Lin! Over here, over here!'},
     {who:'Lin', jp:'あ、山田（やまだ）さん。キムさんは？', en:'Oh, Mr Yamada. Where is Kim?'},
     {who:'Yamada', jp:'キムさんは 今（いま） あそこの 店（みせ）で 買（か）い物（もの）を して います。私（わたし）たちも 行（い）きましょう。', en:"Kim is shopping in that shop over there now. Let's go too."},
     {who:'Lin', jp:'ちょっと 待（ま）って ください。私（わたし）は チェックイン して から 行（い）きます。山田（やまだ）さんは 先（さき）に 行（い）って ください。', en:"Wait a moment, please. I'll come after I check in. You go on ahead."},
     {who:'Yamada', jp:'じゃあ、あの 店（みせ）で 待（ま）って いますね。', en:"OK, I'll wait for you in that shop."}]},

  {type:'grammar', id:'c6g29', no:29, jp:'買（か）い物（もの）を して います', en:'〜て います: doing right now', pages:'78–80',
   how:{jp:'「〜て います」は、ある 動作（どうさ）が 進行中（しんこうちゅう）だと 言（い）う ときに 使（つか）う。', en:'Use 〜て います for an action going on now: “is reading”, “is raining”.'},
   pattern:['V-て ＋ います'],
   ex:[
     [{who:'A', jp:'小林（こばやし）さんは どこですか。', en:'Where is Mr Kobayashi?'}, {who:'B', jp:'小林（こばやし）さんは あそこで 本（ほん）を 読（よ）んで いますよ。', en:"He's reading a book over there."}],
     [{jp:'佐藤（さとう）さんは ゲームを して います。', en:'Ms Sato is playing a game.'}],
     [{who:'A', jp:'もしもし、今（いま）、そちらは 雨（あめ）が 降（ふ）って いますか。', en:'Hello? Is it raining there now?'}, {who:'B', jp:'いいえ、降（ふ）って いませんよ。いい 天気（てんき）です。', en:"No, it isn't. It's lovely weather."}]],
   notes:[{kind:'tip', en:'〜て います also describes habits and jobs.', lines:[
     {jp:'私（わたし）は 毎朝（まいあさ）、牛乳（ぎゅうにゅう）を 飲（の）んで います。', en:'I drink milk every morning.'},
     {jp:'姉（あね）は 北海道（ほっかいどう）に 住（す）んで います。', en:'My older sister lives in Hokkaido.'},
     {jp:'父（ちち）は 銀行（ぎんこう）で 働（はたら）いて います。', en:'My father works at a bank.'}]}],
   prac:[
    {kind:'pick', help:'Choose the verb in the て-form. (example: コーヒーを 飲んで います。)', opts:['ひいて','話（はな）して','歌（うた）って','見（み）て','作（つく）って'], items:[
     {lines:[{jp:'今（いま）、鈴木（すずき）さんは ピアノを ＿ います。', en:'Mr Suzuki is playing the piano now.'}], a:['ひいて']},
     {lines:[{jp:'山田（やまだ）さんは 電話（でんわ）で 友（とも）だちと ＿ います。', en:'Mr Yamada is talking with a friend on the phone.'}], a:['話（はな）して']},
     {lines:[{jp:'佐藤（さとう）さんは 歌（うた）を ＿ います。', en:'Ms Sato is singing a song.'}], a:['歌（うた）って']},
     {lines:[{jp:'高橋（たかはし）さんは テレビを ＿ います。', en:'Mr Takahashi is watching TV.'}], a:['見（み）て']},
     {lines:[{jp:'チンさんは 料理（りょうり）を ＿ います。', en:'Chin is cooking.'}], a:['作（つく）って']}]},
    {kind:'pick', help:'Look at the park. What is everyone doing? (example: キムさんは りんごを 食べて います。)', opts:['読（よ）んで','して','とって','話（はな）して','ねて'], items:[
     {img:'park', lines:[{jp:'タンさんは 新聞（しんぶん）を ＿ います。', en:'Tan is reading a newspaper.'}], a:['読（よ）んで']},
     {img:'park', lines:[{jp:'佐藤（さとう）さんは スケートを ＿ います。', en:'Ms Sato is skating.'}], a:['して']},
     {img:'park', lines:[{jp:'鈴木（すずき）さんは 写真（しゃしん）を ＿ います。', en:'Mr Suzuki is taking photos.'}], a:['とって']},
     {img:'park', lines:[{jp:'スミスさんは リンさんと ＿ います。', en:'Smith is talking with Lin.'}], a:['話（はな）して']},
     {img:'park', lines:[{jp:'高橋（たかはし）さんは 木（き）の 下（した）で ＿ います。', en:'Mr Takahashi is sleeping under the tree. (休んで is also right.)'}], a:['ねて']}]}]},

  {type:'grammar', id:'c6g30', no:30, jp:'待（ま）って ください', en:'〜て ください: please do …', pages:'80',
   how:{jp:'「〜て ください」は、ほかの 人（ひと）に 何（なに）かを する ように たのんだり、すすめたり する ときに 使（つか）う。', en:'Use 〜て ください to ask someone to do something, or to offer: “please sit down”.'},
   pattern:['V-て ＋ ください'],
   ex:[
     [{jp:'すみません。けしゴムを かして ください。', en:'Excuse me, please lend me an eraser.'}],
     [{jp:'私（わたし）の 家（いえ）へ 遊（あそ）びに 来（き）て ください。', en:'Please come and visit my house.'}],
     [{jp:'どうぞ ここに すわって ください。', en:'Please sit here.'}]],
   notes:[{kind:'tip', en:'For a more polite request, use 〜て くださいませんか.', lines:[
     {jp:'いっしょに 高橋（たかはし）さんの 会社（かいしゃ）へ 行（い）って くださいませんか。', en:"Would you come to Mr Takahashi's company with me?"},
     {jp:'すみませんが、ちょっと 手伝（てつだ）って くださいませんか。', en:'Excuse me, could you help me a little?'}]}],
   prac:[{kind:'pick', help:'Choose. (example: ちょっと 立って ください。)', opts:['来（き）て','歌（うた）って','見（み）せて','持（も）って','おぼえて'], items:[
     {lines:[{jp:'明日（あした） 10時（じ）に ここへ ＿ ください。', en:'Please come here at ten tomorrow.'}], a:['来（き）て']},
     {lines:[{jp:'鈴木（すずき）さん、好（す）きな 歌（うた）を ＿ くださいませんか。', en:'Mr Suzuki, would you sing your favourite song?'}], a:['歌（うた）って']},
     {lines:[{jp:'家族（かぞく）の 写真（しゃしん）を ＿ ください。', en:'Please show me a photo of your family.'}], a:['見（み）せて']},
     {lines:[{jp:'すみません、この 荷物（にもつ）を ＿ くださいませんか。', en:'Excuse me, could you hold this bag?'}], a:['持（も）って']},
     {lines:[{jp:'ことばを たくさん ＿ ください。', en:'Please learn lots of words.'}], a:['おぼえて']}]}]},

  {type:'grammar', id:'c6g31', no:31, jp:'チェックイン して から、……', en:'〜て から: after doing …', pages:'81',
   how:{jp:'「〜て から、……」は、物事（ものごと）の じゅんばんを 言（い）う ときに 使（つか）う。先（さき）に する ことを 強調（きょうちょう）する ときにも 使（つか）う。', en:'Use 〜て から to give the order: first A, then B. It stresses that A comes first.'},
   pattern:['V-て ＋ から、…'],
   ex:[
     [{jp:'毎晩（まいばん） おふろに 入（はい）って から ねます。', en:'Every night I have a bath and then go to bed.'}],
     [{jp:'うちへ 帰（かえ）って、少（すこ）し 休（やす）んで から、宿題（しゅくだい）を します。', en:'I go home, rest a little, and then do my homework.'}],
     [{jp:'この 野菜（やさい）は 切（き）って から、洗（あら）って ください。', en:'Cut these vegetables first, then wash them.'}],
     [{jp:'先（さき）に 体（からだ）を 洗（あら）って から、おんせんに 入（はい）って ください。', en:'Wash your body first, then get into the hot spring.'}]],
   prac:[{kind:'pick', help:'Choose. (example: 宿題を して から、テレビを 見ます。)', opts:['かけて','見（み）て','洗（あら）って','読（よ）んで','休（やす）んで'], items:[
     {lines:[{jp:'電話（でんわ）を ＿ から、友（とも）だちの 家（いえ）へ 行（い）きます。', en:"I'll phone, then go to my friend's house."}], a:['かけて']},
     {lines:[{jp:'映画（えいが）を ＿ から、お茶（ちゃ）を 飲（の）みました。', en:'After the film we had tea.'}], a:['見（み）て']},
     {lines:[{jp:'手（て）を ＿ から、ご飯（はん）を 食（た）べましょう。', en:"Let's wash our hands, then eat."}], a:['洗（あら）って']},
     {lines:[{jp:'問題（もんだい）を よく ＿ から、答（こた）えを 書（か）きましょう。', en:'Read the question carefully, then write the answer.'}], a:['読（よ）んで']},
     {lines:[{jp:'少（すこ）し ＿ から、出（で）かけましょう。', en:"Let's rest a little, then go out."}], a:['休（やす）んで']}]}]},

  {type:'dialogue', id:'c6d2', part:'空港（くうこう）で (2)', partEn:'At the airport (2)', track:'45', img:'dialogue2',
   jp:'それは 入（い）れないで ください。', en:"Please don't put that one in.",
   lines:[
     {who:'Clerk', jp:'いらっしゃいませ。', en:'Welcome.'},
     {who:'Lin', jp:'すみません。これと その 赤（あか）いの、ください。', en:'Excuse me. This one and that red one, please.'},
     {who:'Clerk', jp:'はい、ありがとう ございます。', en:'Certainly, thank you.'},
     {who:'Lin', jp:'これは、ふくろに 入（い）れて ください。それは 入（い）れないで ください。すぐ 使（つか）いますから。', en:"Please put this in a bag. Please don't put that one in — I'll use it right away."},
     {who:'Clerk', jp:'はい、わかりました。', en:'Certainly.'},
     {who:'Yamada', jp:'リンさん、早（はや）く 行（い）きましょう。あと 10分（ぷん）ですよ。', en:"Lin, let's hurry. Only ten minutes left."},
     {who:'Lin', jp:'すみません。すぐ 行（い）きます。', en:"Sorry. I'm coming."}]},

  {type:'grammar', id:'c6nai', no:'活', jp:'動詞（どうし）の ない形（けい）', en:'The ない-form of verbs', pages:'83',
   how:{en:'The ない-form is the plain “not” form. Group I: the last sound moves from the ウ-row to the ア-row, then add ない (う → わ). Group II: る → ない. Group III is irregular.'},
   table:{head:['group', 'dictionary form', 'ない-form'], rows:[
     ['I', 'かく・はなす・たつ', '*かかない・*はなさない・*たたない'],
     ['I', 'しぬ・よむ・かえる', '*しなない・*よまない・*かえらない'],
     ['I', 'いう・ぬぐ・あそぶ', '*いわない・*ぬがない・*あそばない'],
     ['II', 'たべる・ねる・おきる・みる', '*たべない・*ねない・*おきない・*みない'],
     ['III', 'くる・する', '*こない・*しない']]},
   tableNote:'いう → いわない (not いあない).',
   prac:[{kind:'free', help:'Say the ない-form, then check. (example: のむ → のまない)', items:[
     {q:{jp:'およぐ'}, a:['およがない']}, {q:{jp:'だす'}, a:['ださない']}, {q:{jp:'のる'}, a:['のらない']},
     {q:{jp:'もつ'}, a:['もたない']}, {q:{jp:'よむ'}, a:['よまない']}, {q:{jp:'すう'}, a:['すわない']},
     {q:{jp:'ならぶ'}, a:['ならばない']}, {q:{jp:'はく'}, a:['はかない']}, {q:{jp:'あびる'}, a:['あびない']},
     {q:{jp:'くる'}, a:['こない']}]}]},

  {type:'grammar', id:'c6g32', no:32, jp:'入（い）れないで ください', en:'〜ないで ください: please don’t …', pages:'84',
   how:{jp:'「〜ないで ください」は、ほかの 人（ひと）に、しない ように たのむ ときに 使（つか）う。', en:'Use 〜ないで ください to ask someone not to do something.'},
   pattern:['V-ない ＋ で ください'],
   ex:[
     [{jp:'ここで およがないで ください。', en:"Please don't swim here."}],
     [{jp:'テストですから、本（ほん）を 見（み）ないで ください。', en:"It's a test, so please don't look at your books."}],
     [{jp:'心配（しんぱい）しないで ください。', en:"Please don't worry."}]],
   notes:[{kind:'tip', en:'With 〜ない verbs, は is often used.', lines:[
     {jp:'ここでは、およがないで ください。', en:'Please don’t swim here.'},
     {jp:'テストですから、本（ほん）は 見（み）ないで ください。', en:'It’s a test, so don’t look at your books.'}]}],
   prac:[{kind:'pick', help:'Choose. (example: この ケーキは 食べないで ください。)', opts:['帰（かえ）らないで','練習（れんしゅう）しないで','見（み）せないで','休（やす）まないで','話（はな）さないで'], items:[
     {lines:[{jp:'まだ うちへ ＿ ください。', en:"Please don't go home yet."}], a:['帰（かえ）らないで']},
     {lines:[{jp:'夜（よる）は ピアノを ＿ ください。', en:"Please don't practise the piano at night."}], a:['練習（れんしゅう）しないで']},
     {lines:[{jp:'へたな えですから、ほかの 人（ひと）に ＿ ください。', en:"It's a bad drawing, so please don't show it to anyone."}], a:['見（み）せないで']},
     {lines:[{jp:'明日（あした）は 試験（しけん）が ありますから、学校（がっこう）を ＿ ください。', en:"There's an exam tomorrow, so please don't miss school."}], a:['休（やす）まないで']},
     {lines:[{jp:'日本語（にほんご）の 教室（きょうしつ）では 中国語（ちゅうごくご）で ＿ ください。', en:"Please don't speak Chinese in the Japanese class."}], a:['話（はな）さないで']}]}]},

  {type:'grammar', id:'c6g33', no:33, jp:'早（はや）く 行（い）きましょう', en:'〜く / 〜に ＋ verb: how you do it', pages:'85',
   how:{jp:'動作（どうさ）の ようすを くわしく 説明（せつめい）したい ときは、「大（おお）きく」「しずかに」などの 形（かたち）で 動詞（どうし）の 前（まえ）に 言（い）う。', en:'To say how you do something, put the adjective before the verb: い-adj → く (大きく 書く), な-adj → に (しずかに 歩く).'},
   pattern:['い-adj: 〜い → 〜く ＋ verb', 'な-adj ＋ に ＋ verb'],
   ex:[
     [{jp:'先生（せんせい）は 漢字（かんじ）を 大（おお）きく 書（か）きます。', en:'The teacher writes kanji big.'}],
     [{jp:'あの 学生（がくせい）は いつも おそく 来（き）ます。', en:'That student always comes late.'}],
     [{jp:'佐々木（ささき）さんは 毎朝（まいあさ） 元気（げんき）に 走（はし）って います。', en:'Ms Sasaki runs energetically every morning.'}],
     [{jp:'部屋（へや）を きれいに そうじします。', en:'I clean the room nicely.'}]],
   prac:[{kind:'pick', help:'Choose. (example: ちょっと 古いですから、安く 売ります。)', opts:['大切（たいせつ）に','しずかに','小（ちい）さく','早（はや）く'], items:[
     {lines:[{jp:'友（とも）だちの カメラですから、＿ 使（つか）います。', en:"It's my friend's camera, so I use it carefully."}], a:['大切（たいせつ）に']},
     {lines:[{jp:'病院（びょういん）では ＿ 歩（ある）きます。', en:'In a hospital you walk quietly.'}], a:['しずかに']},
     {lines:[{jp:'紙（かみ）を ＿ 切（き）りました。', en:'I cut the paper small.'}], a:['小（ちい）さく']},
     {lines:[{jp:'つかれましたから、今日（きょう）は ＿ ねます。', en:"I'm tired, so I'll go to bed early today."}], a:['早（はや）く']}]}]},

  {type:'grammar', id:'c6len', no:'表', jp:'時間（じかん）の 長（なが）さ', en:'How long: years, months, weeks, days', pages:'86',
   how:{en:'To say how long something lasts: 〜年 (years), 〜か月 (months), 〜週間 (weeks), 〜日 (days), 〜時間 (hours), 〜分 (minutes).'},
   table:{head:['', '〜年', '〜か月', '〜週間', '〜日', '〜時間', '〜分'], rows:[
     ['1', 'いちねん', '*いっかげつ', '*いっしゅうかん', 'いちにち', 'いちじかん', '*いっぷん'],
     ['2', 'にねん', 'にかげつ', 'にしゅうかん', '*ふつか', 'にじかん', 'にふん'],
     ['3', 'さんねん', 'さんかげつ', 'さんしゅうかん', '*みっか', 'さんじかん', '*さんぷん'],
     ['4', '*よねん', 'よんかげつ', 'よんしゅうかん', '*よっか', '*よじかん', '*よんぷん'],
     ['5', 'ごねん', 'ごかげつ', 'ごしゅうかん', '*いつか', 'ごじかん', 'ごふん'],
     ['6', 'ろくねん', '*ろっかげつ', 'ろくしゅうかん', '*むいか', 'ろくじかん', '*ろっぷん'],
     ['7', 'しちねん', 'ななかげつ', 'ななしゅうかん', '*なのか', 'しちじかん', 'ななふん'],
     ['8', 'はちねん', '*はっかげつ', '*はっしゅうかん', '*ようか', 'はちじかん', '*はっぷん'],
     ['9', 'きゅうねん', 'きゅうかげつ', 'きゅうしゅうかん', '*ここのか', '*くじかん', 'きゅうふん'],
     ['10', 'じゅうねん', '*じゅっかげつ', '*じゅっしゅうかん', '*とおか', 'じゅうじかん', '*じゅっぷん'],
     ['?', 'なんねん', 'なんかげつ', 'なんしゅうかん', 'なんにち', 'なんじかん', 'なんぷん']]},
   tableNote:'You can also say 〜年間, 〜か月間, 〜日間, 〜分間.',
   prac:[{kind:'free', help:'How long is it? Count both the first and the last day. (example: 3:00 – 5:00 → にじかん)', items:[
     {q:{jp:'3月（がつ） 5日（いつか） 〜 3月（がつ） 8日（ようか）', en:'March 5 – March 8'}, a:['よっか']},
     {q:{jp:'11月（がつ） 10日（とおか） 〜 11月（がつ） 16日（にち）', en:'November 10 – November 16'}, a:['いっしゅうかん ／ なのか']},
     {q:{jp:'1月（がつ） 12日（にち） 〜 3月（がつ） 11日（にち）', en:'January 12 – March 11'}, a:['にかげつ']},
     {q:{jp:'2013年（ねん） 3月（がつ） 〜 2016年（ねん） 2月（がつ）', en:'March 2013 – February 2016'}, a:['さんねん']}]}]},

  {type:'review', id:'c6rev', pages:'87',
   gaps:{help:'Choose the best word for each gap 1–4.',
     text:'私（わたし）は 先週（せんしゅう） 山田（やまだ）さんと 北海道（ほっかいどう）へ 旅行（りょこう）に 行（い）きました。キムさん [1] いっしょに 行（い）きました。帰（かえ）る とき、空港（くうこう）で チェックイン [2]、山田（やまだ）さんと 買（か）い物（もの） [3] 行（い）きました。おかしや お酒（さけ）などを 買（か）いました。荷物（にもつ）が とても 重（おも）かったです [4]、大変（たいへん）でした。',
     en:'Last week I went on a trip to Hokkaido with Mr Yamada. Kim came too. On the way home, after checking in at the airport, I went shopping with Mr Yamada. I bought sweets, sake and so on. The luggage was very heavy, so it was hard work.',
     items:[
       {opts:['を','に','で','も'], a:4},
       {opts:['するから','しないから','してから','しなかったから'], a:3},
       {opts:['を','に','で','が'], a:2},
       {opts:['が','と','から','まで'], a:3}]},
   listen:[{title:'もんだい', help:'First listen to the question, then the conversation. Choose the right answer from 1–4.', items:[
     {track:'46', a:3, imgs:['t46_1','t46_2','t46_3','t46_4'], q:{jp:'男（おとこ）の 人（ひと）は 朝（あさ）、どの 薬（くすり）を 飲（の）みますか。', en:'Which medicine does the man take in the morning?'},
      script:[
        {who:'F', jp:'大山（おおやま）さん、お薬（くすり）です。', en:'Mr Oyama, here is your medicine.'},
        {who:'M', jp:'はい。', en:'Yes.'},
        {who:'F', jp:'この 白（しろ）い 薬（くすり）は 朝（あさ）、昼（ひる）、晩（ばん）、食事（しょくじ）を して から 飲（の）んで ください。', en:'Take this white medicine morning, noon and night, after meals.'},
        {who:'M', jp:'はい。朝（あさ）、昼（ひる）、晩（ばん）、1つずつですね。', en:'OK. One each in the morning, at noon and at night.'},
        {who:'F', jp:'はい。この 青（あお）い 薬（くすり）は、夜（よる）だけ 飲（の）んで ください。朝（あさ）と 昼（ひる）は 飲（の）まないで くださいね。', en:"Yes. Take this blue one only at night. Please don't take it in the morning or at noon."},
        {who:'M', jp:'はい、わかりました。', en:'Yes, I understand.'},
        {who:'F', jp:'おだいじに。', en:'Get well soon.'}]},
     {track:'47', a:1, q:{jp:'2人（ふたり）は もう 映画（えいが）を 見（み）ましたか。', en:'Have the two of them seen the film yet?'},
      opts:[{jp:'男（おとこ）の 人（ひと）は 見（み）ましたが、女（おんな）の 人（ひと）は まだです。', en:'The man has seen it, but the woman not yet.'},{jp:'女（おんな）の 人（ひと）は 見（み）ましたが、男（おとこ）の 人（ひと）は まだです。', en:'The woman has seen it, but the man not yet.'},{jp:'男（おとこ）の 人（ひと）も 女（おんな）の 人（ひと）も 見（み）ました。', en:'Both have seen it.'},{jp:'男（おとこ）の 人（ひと）も 女（おんな）の 人（ひと）も まだです。', en:'Neither has seen it yet.'}],
      script:[
        {who:'M', jp:'吉田（よしだ）さん、この 映画（えいが）、もう 見（み）ましたか。', en:'Ms Yoshida, have you seen this film yet?'},
        {who:'F', jp:'いいえ、まだです。加藤（かとう）さんは？', en:'No, not yet. And you, Mr Kato?'},
        {who:'M', jp:'きのう 見（み）ました。とても おもしろかったです。水曜日（すいようび）まで やって いますよ。', en:"I saw it yesterday. It was really good. It's on until Wednesday."},
        {who:'F', jp:'そうですか。じゃあ、明日（あした） 見（み）に 行（い）きます。', en:"Really? Then I'll go and see it tomorrow."}]}]}]}
  ],

  learn:[
    {g:'Now and requests', items:[
      {jp:'キムさんは 買（か）い物（もの）を して います。', en:'Kim is shopping.', when:'V-て います: doing now', track:'44'},
      {jp:'ちょっと 待（ま）って ください。', en:'Wait a moment, please.', when:'V-て ください', track:'44'},
      {jp:'手伝（てつだ）って くださいませんか。', en:'Could you help me?', when:'more polite request'},
      {jp:'それは 入（い）れないで ください。', en:"Please don't put that in.", when:'V-ない で ください', track:'45'}]},
    {g:'Order and manner', items:[
      {jp:'チェックイン して から 行（い）きます。', en:"I'll come after I check in.", when:'V-て から: first A, then B', track:'44'},
      {jp:'早（はや）く 行（い）きましょう。', en:"Let's hurry.", when:'い-adj く ＋ verb', track:'45'},
      {jp:'しずかに 歩（ある）きます。', en:'I walk quietly.', when:'な-adj に ＋ verb'}]},
    {g:'Verb forms', items:[
      {jp:'かく → かかない、いう → いわない', en:'write → not write, say → not say', when:'Group I ない-form'},
      {jp:'たべる → たべない、くる → こない、する → しない', en:'eat, come, do → not', when:'Groups II and III'},
      {jp:'いっしゅうかん・にかげつ・さんねん', en:'one week, two months, three years', when:'length of time'}]}
  ],
  tips:[
    {jp:'〜て います', en:'is “doing now”, but also habits and jobs: 銀行で 働いて います.'},
    {jp:'〜て くださいませんか', en:'is softer than 〜て ください.'},
    {jp:'いう → いわない', en:'— う-verbs take わ, not あ.'},
    {jp:'くる → こない', en:'is irregular.'},
    {jp:'いっかげつ・いっしゅうかん・いっぷん', en:'— 1, 6, 8, 10 often double the consonant.'}
  ]
};
