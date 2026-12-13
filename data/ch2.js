/* Chapter 2 — 電気屋で (At the electronics store), book pp. 20–36.
   Japanese: 漢字（かな） for furigana; spaces between phrases as in the book. */
CH[2] = {
  n:2, jp:'電気屋（でんきや）で', en:'At the electronics store', pages:'20–36',
  can:[
    {jp:'店（みせ）の 人（ひと）に 商品（しょうひん）の 場所（ばしょ）や ねだんを 聞（き）いて、答（こた）えを 理解（りかい）する ことが できる。', en:'Ask a store clerk where an item is and how much it costs, and understand the answer.'},
    {jp:'店（みせ）の 人（ひと）に 商品（しょうひん）に ついて 質問（しつもん）したり、ほかの 商品（しょうひん）を さがして もらったり する ことが できる。', en:'Ask a clerk about a product and get them to find a different one for you.'}
  ],
  blocks:[
  /* ---------- Dialogue 1 ---------- */
  {type:'dialogue', id:'c2d1', part:'電気屋（でんきや）で (1)', partEn:'At the electronics store (1)', track:'25', img:'dialogue1',
   jp:'電子辞書（でんしじしょ）、ありますか。', en:'Do you have electronic dictionaries?',
   lines:[
     {who:'Clerk', jp:'いらっしゃいませ。', en:'Welcome!'},
     {who:'Lin', jp:'すみません。電子辞書（でんしじしょ）、ありますか。', en:'Excuse me. Do you have electronic dictionaries?'},
     {who:'Clerk', jp:'はい、ございます。', en:'Yes, we do.'},
     {who:'Lin', jp:'どこですか。', en:'Where are they?'},
     {who:'Clerk', jp:'あちらです。どうぞ。', en:'Over there. This way, please.'}]},

  /* ---------- Grammar 1 ---------- */
  {type:'grammar', id:'c2g1', no:1, jp:'あります', en:'Present tense: affirmative and negative', pages:'20–21',
   how:{jp:'今（いま）や 未来（みらい）の ことを 言（い）う ときは、「〜です」「〜ます」を 使（つか）う。', en:'Use 〜です / 〜ます to talk about the present, the future and habits.'},
   table:{head:['', 'affirmative', 'negative'], rows:[
     ['verb · 動詞（どうし）', 'いきます', 'いきません'],
     ['い-adjective', 'おおきいです', 'おおきく ありません ／ おおきく ないです'],
     ['な-adjective', 'きれいです', 'きれいでは ありません ／ きれいじゃ ありません ／ きれいじゃ ないです'],
     ['noun · 名詞（めいし）', 'あめです', 'あめでは ありません ／ あめじゃ ありません ／ あめじゃ ないです']]},
   ex:[
     [{jp:'毎朝（まいあさ）、コーヒーを 飲（の）みます。', en:'I drink coffee every morning.'}],
     [{jp:'今日（きょう）は 暑（あつ）いです。', en:"It's hot today."}],
     [{jp:'鈴木（すずき）さんは 親切（しんせつ）です。', en:'Mr Suzuki is kind.'}],
     [{jp:'今日（きょう）、銀行（ぎんこう）は 休（やす）みじゃ ありません。', en:'The bank is not closed today.'}]],
   prac:[{kind:'order', help:'Tap the words in the right order to make a sentence.', items:[
     {ans:['リン','さん','は','中国人（ちゅうごくじん）','です'], en:'Lin is Chinese.'},
     {ans:['これ','は','ノート','じゃ ありません'], en:'This is not a notebook.'},
     {ans:['今日（きょう）','は','いそがしい','です'], en:"I'm busy today."},
     {ans:['毎晩（まいばん）','音楽（おんがく）','を','聞（き）きます'], en:'I listen to music every evening.'}]}]},

  /* ---------- Grammar 2 ---------- */
  {type:'grammar', id:'c2g2', no:2, jp:'ありますか', en:'Questions with か', pages:'21–23',
   how:{jp:'質問（しつもん）する ときは、文（ぶん）の 最後（さいご）に「か」を つける。', en:'To ask a question, add か to the end of the sentence.'},
   ex:[
     [{who:'A', jp:'鈴木（すずき）さんですか。', en:'Are you Mr Suzuki?'}, {who:'B', jp:'はい、鈴木（すずき）です。', en:"Yes, I'm Suzuki."}],
     [{who:'A', jp:'この 本（ほん）、おもしろいですか。', en:'Is this book interesting?'}, {who:'B', jp:'はい、とても おもしろいです。', en:"Yes, it's very interesting."}],
     [{who:'A', jp:'明日（あした）、学校（がっこう）へ 行（い）きますか。', en:'Are you going to school tomorrow?'}, {who:'B', jp:'いいえ、行（い）きません。', en:"No, I'm not."}]],
   prac:[
    {kind:'free', help:'Answer the questions yes and no, out loud or on paper. Then check the model answers.', items:[
     {q:{jp:'毎日（まいにち）、新聞（しんぶん）を 読（よ）みますか。', en:'Do you read a newspaper every day?'}, a:['はい、読（よ）みます。','いいえ、読（よ）みません。']},
     {q:{jp:'日本（にほん）の カメラは 高（たか）いですか。', en:'Are Japanese cameras expensive?'}, a:['はい、高（たか）いです。','いいえ、高（たか）くないです。']},
     {q:{jp:'明日（あした）、ひまですか。', en:'Are you free tomorrow?'}, a:['はい、ひまです。','いいえ、ひまじゃ ありません。']},
     {q:{jp:'土曜日（どようび）、会社（かいしゃ）は 休（やす）みですか。', en:'Is the office closed on Saturday?'}, a:['はい、休（やす）みです。','いいえ、休（やす）みじゃ ありません。']}]},
    {kind:'ox', help:'Is B’s answer right (○) or wrong (×)? If it is wrong, see the correct answer.', items:[
     {lines:[{who:'A', jp:'毎日（まいにち） さんぽしますか。', en:'Do you take a walk every day?'}, {who:'B', jp:'はい、そうです。'}], ok:false, fix:'はい、さんぽします。'},
     {lines:[{who:'A', jp:'ここは 日本語学校（にほんごがっこう）ですか。', en:'Is this a Japanese language school?'}, {who:'B', jp:'いいえ、ちがいます。'}], ok:true},
     {lines:[{who:'A', jp:'日本（にほん）の 冬（ふゆ）は 寒（さむ）いですか。', en:'Are winters in Japan cold?'}, {who:'B', jp:'はい、そうです。'}], ok:false, fix:'はい、寒（さむ）いです。'},
     {lines:[{who:'A', jp:'明日（あした） 田中（たなか）さんに 会（あ）いますか。', en:'Will you meet Ms Tanaka tomorrow?'}, {who:'B', jp:'いいえ、ちがいます。'}], ok:false, fix:'いいえ、会（あ）いません。'}]}],
   notes:[
    {kind:'warn', en:'そうです / ちがいます answer only questions about a NOUN. For adjectives and verbs, repeat the word.', lines:[
      {who:'A', jp:'日本語（にほんご）は むずかしいですか。', en:'Is Japanese difficult?'},
      {bad:1, jp:'はい、そうです。'}, {jp:'はい、むずかしいです。', en:"Yes, it's difficult."},
      {bad:1, jp:'いいえ、ちがいます。'}, {jp:'いいえ、むずかしくないです。', en:"No, it isn't difficult."}]},
    {kind:'warn', en:'Do not start with はい / いいえ when the question is “A or B?”.', lines:[
      {who:'A', jp:'山本（やまもと）さんは 先生（せんせい）ですか、学生（がくせい）ですか。', en:'Is Ms Yamamoto a teacher or a student?'},
      {bad:1, jp:'はい、学生（がくせい）です。'}, {jp:'学生（がくせい）です。', en:"She's a student."}]}]},

  /* ---------- Grammar 3 ---------- */
  {type:'grammar', id:'c2g3', no:3, jp:'どこですか', en:'Question words', pages:'23–26',
   how:{jp:'名前（なまえ）や 場所（ばしょ）、理由（りゆう）などが わからない ときは、疑問詞（ぎもんし）を 使（つか）う。', en:"When you don't know a name, a place, a reason and so on, use a question word."},
   table:{head:['word', 'meaning', 'word', 'meaning'], rows:[
     ['だれ ／ どなた', 'who (どなた is polite)', 'どこ ／ どちら', 'where (どちら is polite)'],
     ['なに ／ なん', 'what', 'どうして ／ なぜ', 'why'],
     ['どれ', 'which one (of 3 or more)', 'どの ＋ noun', 'which …'],
     ['どちら ／ どっち', 'which one (of 2)', 'どう ／ いかが', 'how (いかが is polite)'],
     ['いつ', 'when', 'なんで', 'by what / with what'],
     ['どんな ＋ noun', 'what kind of …', 'どうやって', 'how, in what way'],
     ['いくら', 'how much (price)', '', '']]},
   ex:[
     [{who:'A', jp:'それは 何（なん）の ざっしですか。', en:'What magazine is that?'}, {who:'B', jp:'車（くるま）の ざっしです。', en:"It's a car magazine."}],
     [{who:'A', jp:'テストは いつですか。', en:'When is the test?'}, {who:'B', jp:'来週（らいしゅう）の 木曜日（もくようび）です。', en:"It's next Thursday."}],
     [{who:'A', jp:'あの 方（かた）は どなたですか。', en:'Who is that person?'}, {who:'B', jp:'西川（にしかわ）さんです。', en:"That's Mr Nishikawa."}],
     [{who:'A', jp:'日本（にほん）の おかしは どうですか。', en:'How do you like Japanese sweets?'}, {who:'B', jp:'おいしいです。', en:"They're delicious."}]],
   prac:[
    {kind:'pick', help:'Choose the question word that fits.', opts:['どれ','どんな','どう','だれ','どこ','いくら'], items:[
     {lines:[{who:'A', jp:'日本語（にほんご）の CDは ＿ですか。', en:'Which one is the Japanese CD?'}, {who:'B', jp:'これです。', en:'This one.'}], a:['どれ']},
     {lines:[{who:'A', jp:'大阪（おおさか）は ＿ 町（まち）ですか。', en:'What kind of city is Osaka?'}, {who:'B', jp:'にぎやかな 町（まち）です。', en:"It's a lively city."}], a:['どんな']},
     {lines:[{who:'A', jp:'学校（がっこう）は ＿ですか。', en:'How is school?'}, {who:'B', jp:'楽（たの）しいです。', en:"It's fun."}], a:['どう']},
     {lines:[{who:'A', jp:'＿と 昼（ひる）ご飯（はん）を 食（た）べますか。', en:'Who do you eat lunch with?'}, {who:'B', jp:'佐藤（さとう）さんと 食（た）べます。', en:'With Ms Sato.'}], a:['だれ']},
     {lines:[{who:'A', jp:'日曜日（にちようび）、＿へ 行（い）きますか。', en:'Where are you going on Sunday?'}, {who:'B', jp:'公園（こうえん）へ 行（い）きます。', en:"I'm going to the park."}], a:['どこ']},
     {lines:[{who:'A', jp:'これは ＿ですか。', en:'How much is this?'}, {who:'B', jp:'350円（えん）です。', en:"It's 350 yen."}], a:['いくら']}]},
    {kind:'pick', help:'は or が? Use the same particle in the question and the answer.', opts:['は','が'], items:[
     {lines:[{who:'A', jp:'この かさ＿ だれのですか。', en:'Whose umbrella is this?'}, {who:'B', jp:'佐藤（さとう）さんのです。', en:"It's Ms Sato's."}], a:['は']},
     {lines:[{who:'A', jp:'どれ＿ 伊藤（いとう）さんの 車（くるま）ですか。', en:'Which one is your car, Mr Ito?'}, {who:'B', jp:'あれ＿ 私（わたし）のです。', en:"That one's mine."}], a:['が','が']},
     {lines:[{who:'A', jp:'だれ＿ パーティーに 行（い）きますか。', en:'Who is going to the party?'}, {who:'B', jp:'佐藤（さとう）さんと 鈴木（すずき）さん＿ 行（い）きます。', en:'Ms Sato and Mr Suzuki are going.'}], a:['が','が']},
     {lines:[{who:'A', jp:'日本語（にほんご）の 勉強（べんきょう）＿ どうですか。', en:'How are your Japanese studies going?'}, {who:'B', jp:'とても おもしろいです。', en:"It's very interesting."}], a:['は']}]}],
   notes:[
    {kind:'warn', en:'何 is read なん before a counter (何人, 何時) and before words starting with n, t, d: 何（なん）の, 何（なん）と, 何（なん）で, 何（なん）だ. Otherwise なに.'},
    {kind:'warn', en:'The question word goes with the same particle in the answer: question word in the predicate → は; question word as the subject → が.', lines:[
      {who:'A', jp:'あの 人（ひと）は だれですか。', en:'Who is that person?'}, {who:'B', jp:'あの 人（ひと）は 高橋（たかはし）さんです。', en:"That's Mr Takahashi."},
      {who:'A', jp:'どの 人（ひと）が 田中（たなか）さんですか。', en:'Which person is Ms Tanaka?'}, {who:'B', jp:'あの 人（ひと）が 田中（たなか）さんです。', en:'That person is Ms Tanaka.'}]},
    {kind:'tip', en:'いかがですか is the polite way to say どうですか.', lines:[
      {who:'A', jp:'日本（にほん）の せいかつは いかがですか。', en:'How is life in Japan?'}, {who:'B', jp:'とても 楽（たの）しいです。', en:'It’s great fun.'}]},
    {kind:'tip', en:'どうですか / いかがですか is also used to offer something.', lines:[
      {who:'A', jp:'お茶（ちゃ）、どうですか ／ いかがですか。', en:'Would you like some tea?'}, {who:'B', jp:'ありがとう ございます。いただきます。', en:'Thank you. I will.'}]}]},

  /* ---------- Grammar 4 ---------- */
  {type:'grammar', id:'c2g4', no:4, jp:'あちらです', en:'こ・そ・あ・ど: this, that, that over there, which', pages:'26–28',
   how:{jp:'物（もの）や 場所（ばしょ）、方向（ほうこう）などを さす ときは、「これ」「それ」「あれ」を 使（つか）う。', en:'Use これ, それ and あれ to point at things, places and directions.'},
   img:'kosoado', imgCap:'こ: near the speaker · そ: near the listener · あ: far from both',
   table:{head:['', 'こ · near me', 'そ · near you', 'あ · far from both', 'ど · question'], rows:[
     ['thing', 'これ', 'それ', 'あれ', 'どれ？'],
     ['thing + noun', 'この ＋ noun', 'その ＋ noun', 'あの ＋ noun', 'どの ＋ noun？'],
     ['place', 'ここ', 'そこ', 'あそこ', 'どこ？'],
     ['direction (polite ／ casual)', 'こちら ／ こっち', 'そちら ／ そっち', 'あちら ／ あっち', 'どちら ／ どっち？']]},
   ex:[
     [{who:'A', jp:'これは だれの かばんですか。', en:'Whose bag is this?', img:'kosoado_ex1'}, {who:'B', jp:'それは 田中（たなか）さんの かばんです。', en:"That's Ms Tanaka's bag."}],
     [{who:'A', jp:'あれは 日本（にほん）の 車（くるま）ですか。', en:'Is that a Japanese car over there?', img:'kosoado_ex2'}, {who:'B', jp:'はい。あれは 日本（にほん）の 車（くるま）です。', en:"Yes, that's a Japanese car."}]],
   prac:[{kind:'pick', help:'Look at where A and B are. Choose the right word.', opts:['これ','それ','あれ','この','その','あの','ここ','そこ','あそこ'], items:[
     {img:'ex4_q1', lines:[{who:'A', jp:'＿は だれの かさですか。', en:'Whose umbrella is this?'}, {who:'B', jp:'＿は 私（わたし）の かさです。', en:"That's my umbrella."}], a:['これ','それ']},
     {img:'ex4_q2', lines:[{who:'A', jp:'＿は 何（なん）ですか。', en:'What is that building?'}, {who:'B', jp:'＿は 電話（でんわ）の 会社（かいしゃ）です。', en:"That's a phone company."}], a:['あれ','あれ']},
     {img:'ex4_q3', lines:[{who:'A', jp:'＿ かばんは いくらですか。', en:'How much is this bag?'}, {who:'B', jp:'48,000円（えん）です。', en:"It's 48,000 yen."}], a:['この']},
     {img:'ex4_q4', lines:[{who:'A', jp:'ゆうびんきょくは どこですか。', en:'Where is the post office?'}, {who:'B', jp:'＿です。', en:"It's over there."}], a:['あそこ']},
     {img:'ex4_q5', lines:[{who:'A', jp:'Bさんの かばんは どれですか。', en:'Which one is your bag?'}, {who:'B', jp:'＿です。あの 白（しろ）い かばんです。', en:"That one. The white bag over there."}], a:['あれ']}]}],
   notes:[{kind:'tip', en:'こちら is also used to introduce someone who is not family.', lines:[{jp:'こちらは 鈴木（すずき）さんです。', en:'This is Mr Suzuki.'}]}]},

  /* ---------- Dialogue 2 ---------- */
  {type:'dialogue', id:'c2d2', part:'電気屋（でんきや）で (2)', partEn:'At the electronics store (2)', track:'26', img:'dialogue2',
   jp:'もっと 安（やす）いの、ありませんか。', en:"Don't you have a cheaper one?",
   lines:[
     {who:'Clerk', jp:'こちらは いかがですか。新（あたら）しい 電子辞書（でんしじしょ）です。', en:'How about this one? It’s a new electronic dictionary.'},
     {who:'Lin', jp:'日本（にほん）のですか。', en:'Is it a Japanese one?'},
     {who:'Clerk', jp:'はい、カシオのです。23,800円（えん）です。', en:"Yes, it's a Casio. It's 23,800 yen."},
     {who:'Lin', jp:'もっと 安（やす）いの、ありませんか。', en:"Don't you have a cheaper one?"},
     {who:'Clerk', jp:'はい。こちらは 18,500円（えん）です。', en:'Yes. This one is 18,500 yen.'},
     {who:'Lin', jp:'ケースは いくらですか。', en:'How much is the case?'},
     {who:'Clerk', jp:'1,500円（えん）です。', en:'1,500 yen.'},
     {who:'Lin', jp:'じゃあ、この 電子辞書（でんしじしょ）と ケースを ください。', en:"Then I'll take this dictionary and the case, please."},
     {who:'Clerk', jp:'ありがとう ございます。', en:'Thank you very much.'}],
   note:{jp:'店（みせ）で 質問（しつもん）する とき、「ありませんか」と 聞（き）く ことも 多（おお）い。', en:'In a shop people often ask「〜、ありませんか」(“don’t you have …?”).'}},

  /* ---------- Grammar 5 ---------- */
  {type:'grammar', id:'c2g5', no:5, jp:'新（あたら）しい 電子辞書（でんしじしょ）', en:'Describing a noun', pages:'29–30',
   how:{jp:'どんな 人（ひと）か、どんな ものか などを くわしく 説明（せつめい）する ときは、名詞（めいし）の 前（まえ）に 説明（せつめい）の ことばを 言（い）う。', en:'To describe a person or thing in detail, put the describing word before the noun.'},
   pattern:['い-adj ＋ noun · 新（あたら）しい 電子辞書（でんしじしょ）', 'な-adj な ＋ noun · きれいな くつ', 'noun の ＋ noun · 日本（にほん）の 車（くるま）'],
   ex:[
     [{who:'A', jp:'これは だれの かさですか。', en:'Whose umbrella is this?'}, {who:'B', jp:'あ、すみません。私（わたし）の かさです。', en:"Oh, sorry. It's my umbrella."}],
     [{who:'A', jp:'毎日（まいにち）、インターネットで おもしろい ゲームを します。', en:'Every day I play a fun game online.'}, {who:'B', jp:'そうですか。', en:'Really?'}],
     [{who:'A', jp:'きれいな くつですね。', en:'What nice shoes!'}, {who:'B', jp:'ありがとう ございます。', en:'Thank you.'}]],
   notes:[{kind:'warn', en:'Never put の after an い-adjective.', lines:[{bad:1, jp:'大（おお）きいの かばんを 買（か）います。'}, {jp:'大（おお）きい かばんを 買（か）います。', en:"I'll buy a big bag."}]}],
   prac:[{kind:'order', help:'Tap the words in the right order.', items:[
     {pre:'いつも', ans:['かんたん','な','料理（りょうり）','を','作（つく）ります'], en:'I always make simple dishes.'},
     {pre:'SONY', ans:['の','テレビ','は','いくら','です','か'], en:'How much is the Sony TV?'},
     {pre:'さくら', ans:['は','きれい','な','花（はな）','です'], en:'Cherry blossoms are beautiful flowers.'},
     {pre:'これ', ans:['は','来年（らいねん）','の','カレンダー','です'], en:"This is next year's calendar."},
     {pre:'鈴木（すずき）さん、', ans:['つめたい','ジュース','を','飲（の）みます','か'], en:'Mr Suzuki, will you have a cold juice?'}]}]},

  /* ---------- Grammar 6 ---------- */
  {type:'grammar', id:'c2g6', no:6, jp:'日本（にほん）のです', en:'の instead of a noun', pages:'31–32',
   how:{jp:'「〜の」は 名詞（めいし）を しゅうしょくする 文（ぶん）で、名詞（めいし）の 代（か）わりに 使（つか）う。', en:'〜の can stand in for a noun that you have already mentioned: “a Japanese one”, “the black one”.'},
   pattern:['noun ＋ の', 'い-adj ＋ の', 'な-adj な ＋ の'],
   notes:[{kind:'tip', en:'“noun ＋ の ＋ noun” becomes simply “noun ＋ の”.', lines:[{bad:1, jp:'これは 日本（にほん）の のです。'}, {jp:'これは 日本（にほん）のです。', en:"This is a Japanese one."}]}],
   ex:[
     [{who:'A', jp:'これは どこの 車（くるま）ですか。', en:'Where is this car from?'}, {who:'B', jp:'イタリアのです。', en:"It's an Italian one."}],
     [{who:'A', jp:'この 黒（くろ）いのは だれの かさですか。', en:'Whose umbrella is this black one?'}, {who:'B', jp:'鈴木（すずき）さんのです。', en:"It's Mr Suzuki's."}],
     [{who:'A', jp:'どんな くつが いいですか。', en:'What kind of shoes would you like?'}, {who:'B', jp:'じょうぶなのを ください。', en:'A strong pair, please.'}]],
   prac:[{kind:'pick', help:'Look at the picture and choose the answer.', items:[
     {img:'ex6_q1', lines:[{who:'A', jp:'それは どこの シャツですか。', en:'Where is that shirt from?'}, {who:'B', jp:'＿です。'}], a:['日本（にほん）の'], opts:['日本（にほん）の','日本（にほん）','日本（にほん）の シャツの']},
     {img:'ex6_q2', lines:[{who:'A', jp:'Bさんの かさは どれですか。', en:'Which one is your umbrella?'}, {who:'B', jp:'＿です。'}], a:['黒（くろ）いの'], opts:['黒（くろ）いの','黒（くろ）い','白（しろ）いの']},
     {img:'ex6_q3', lines:[{who:'A', jp:'あれは だれの 自転車（じてんしゃ）ですか。', en:'Whose bicycle is that?'}, {who:'B', jp:'＿です。'}], a:['リンさんの'], opts:['リンさんの','リンさん','私（わたし）の']},
     {img:'ex6_q4', lines:[{who:'A', jp:'この ぼうしは Bさんのですか。', en:'Is this hat yours?'}, {who:'B', jp:'はい、＿です。'}], a:['私（わたし）の'], opts:['私（わたし）の','Bさんの','あなたの']}]}]},

  /* ---------- Numbers ---------- */
  {type:'grammar', id:'c2num', no:'数', jp:'数（かず）', en:'Numbers', pages:'32–33',
   table:{head:['', 'reading', '', 'reading'], rows:[
     ['0','れい ／ ゼロ','11','じゅういち'], ['1','いち','12','じゅうに'], ['2','に','13','じゅうさん'], ['3','さん','14','じゅうよん ／ じゅうし'],
     ['4','よん ／ し','15','じゅうご'], ['5','ご','16','じゅうろく'], ['6','ろく','17','じゅうなな ／ じゅうしち'], ['7','なな ／ しち','18','じゅうはち'],
     ['8','はち','19','じゅうきゅう ／ じゅうく'], ['9','きゅう ／ く','20','にじゅう'], ['10','じゅう','','']]},
   table2:{head:['', '× 10', '× 100', '× 1,000', '× 10,000'], rows:[
     ['1','じゅう','ひゃく','せん','いちまん'], ['2','にじゅう','にひゃく','にせん','にまん'], ['3','さんじゅう','*さんびゃく','*さんぜん','さんまん'],
     ['4','よんじゅう','よんひゃく','よんせん','よんまん'], ['5','ごじゅう','ごひゃく','ごせん','ごまん'], ['6','ろくじゅう','*ろっぴゃく','ろくせん','ろくまん'],
     ['7','ななじゅう','ななひゃく','ななせん','ななまん'], ['8','はちじゅう','*はっぴゃく','*はっせん','はちまん'], ['9','きゅうじゅう','きゅうひゃく','きゅうせん','きゅうまん'],
     ['?','なんじゅう','なんびゃく','なんぜん','なんまん']]},
   tableNote:'Highlighted: the sound changes — さんびゃく, さんぜん, ろっぴゃく, はっぴゃく, はっせん.',
   prac:[{kind:'pick', help:'How do you read the number? (example: 53 → ごじゅうさん)', items:[
     {lines:[{jp:'284'}], a:['にひゃくはちじゅうよん'], opts:['にひゃくはちじゅうよん','にびゃくはちじゅうよん','にひゃくはっじゅうよん']},
     {lines:[{jp:'369'}], a:['さんびゃくろくじゅうきゅう'], opts:['さんひゃくろくじゅうきゅう','さんびゃくろくじゅうきゅう','さんぴゃくろくじゅうきゅう']},
     {lines:[{jp:'612'}], a:['ろっぴゃくじゅうに'], opts:['ろくひゃくじゅうに','ろっぴゃくじゅうに','ろっぴゃくにじゅう']},
     {lines:[{jp:'1,450'}], a:['せんよんひゃくごじゅう'], opts:['いちせんよんひゃくごじゅう','せんよんひゃくごじゅう','せんよんびゃくごじゅう']},
     {lines:[{jp:'8,764'}], a:['はっせんななひゃくろくじゅうよん'], opts:['はちせんななひゃくろくじゅうよん','はっせんななひゃくろくじゅうよん','はっぜんななひゃくろくじゅうよん']}]}]},

  /* ---------- Grammar 7 ---------- */
  {type:'grammar', id:'c2g7', no:7, jp:'23,800円（えん）です', en:'Counters', pages:'33–35',
   how:{jp:'物（もの）を 数（かぞ）える ときは、数（かず）の 後（あと）に 助数詞（じょすうし）を つける。', en:'When you count things, put a counter after the number. Which counter depends on the shape or kind of thing. Some numbers change their sound before a counter.'},
   table:{head:['', '〜ばん · number', '〜円（えん） · yen', '〜さい · age', '〜さつ · books', '〜まい · flat things', '〜台（だい） · machines'], bold:true, rows:[
     ['1','いちばん','いちえん','*いっさい','*いっさつ','いちまい','いちだい'],
     ['2','にばん','にえん','にさい','にさつ','にまい','にだい'],
     ['3','さんばん','さんえん','さんさい','さんさつ','さんまい','さんだい'],
     ['4','よんばん','*よえん','よんさい','よんさつ','よんまい','よんだい'],
     ['5','ごばん','ごえん','ごさい','ごさつ','ごまい','ごだい'],
     ['6','ろくばん','ろくえん','ろくさい','ろくさつ','ろくまい','ろくだい'],
     ['7','ななばん','ななえん','ななさい','ななさつ','ななまい','ななだい'],
     ['8','はちばん','はちえん','*はっさい','*はっさつ','はちまい','はちだい'],
     ['9','きゅうばん','きゅうえん','きゅうさい','きゅうさつ','きゅうまい','きゅうだい'],
     ['10','じゅうばん','じゅうえん','*じゅっさい','*じゅっさつ','じゅうまい','じゅうだい'],
     ['?','なんばん','なんえん','なんさい','なんさつ','なんまい','なんだい']]},
   table2:{head:['', '〜はい · cups', '〜人（にん） · people', '〜つ · things', '〜こ · small things', '〜かい · times, floors', '〜本（ほん） · long things'], bold:true, rows:[
     ['1','*いっぱい','*ひとり','*ひとつ','*いっこ','*いっかい','*いっぽん'],
     ['2','にはい','*ふたり','*ふたつ','にこ','にかい','にほん'],
     ['3','*さんばい','さんにん','*みっつ','さんこ','さんかい','*さんぼん'],
     ['4','よんはい','*よにん','*よっつ','よんこ','よんかい','よんほん'],
     ['5','ごはい','ごにん','*いつつ','ごこ','ごかい','ごほん'],
     ['6','*ろっぱい','ろくにん','*むっつ','*ろっこ','*ろっかい','*ろっぽん'],
     ['7','ななはい','しちにん ／ ななにん','*ななつ','ななこ','ななかい','ななほん'],
     ['8','*はっぱい','はちにん','*やっつ','*はっこ','*はっかい','*はっぽん'],
     ['9','きゅうはい','きゅうにん','*ここのつ','きゅうこ','きゅうかい','きゅうほん'],
     ['10','*じゅっぱい','じゅうにん','*とお','*じゅっこ','*じゅっかい','*じゅっぽん'],
     ['?','*なんばい','なんにん','*いくつ','なんこ','なんかい','*なんぼん']]},
   tableNote:'Highlighted: readings that change — learn these by heart.',
   ex:[
     [{jp:'私（わたし）は 毎朝（まいあさ）、パンを 2まい 食（た）べます。', en:'I eat two slices of bread every morning.'}],
     [{jp:'つくえの 上（うえ）に 本（ほん）が 3さつ あります。', en:'There are three books on the desk.'}],
     [{who:'A', jp:'すみません。この りんご、3つ ください。', en:'Excuse me. Three of these apples, please.'}, {who:'B', jp:'はい、ありがとう ございます。', en:'Certainly, thank you.'}]],
   prac:[{kind:'pick', help:'How many? Choose the right counter. (example: two umbrellas → にほん)', items:[
     {img:'ex7_q1', lines:[{jp:'＿', en:'cups of coffee'}], a:['さんばい'], opts:['さんはい','さんばい','さんぱい','みっつ']},
     {img:'ex7_q2', lines:[{jp:'＿', en:'oranges'}], a:['よっつ'], opts:['よっつ','よんつ','よにん','よんほん']},
     {img:'ex7_q3', lines:[{jp:'＿', en:'children'}], a:['ふたり'], opts:['ににん','ふたり','ふたつ','にまい']},
     {img:'ex7_q4', lines:[{jp:'＿', en:'CD'}], a:['いちまい'], opts:['いっこ','いちまい','いっぽん','いちだい']},
     {img:'ex7_q5', lines:[{jp:'＿', en:'coins: 500 + 10 + 10 yen'}], a:['ごひゃくにじゅうえん'], opts:['ごひゃくにじゅうえん','ごびゃくにじゅうえん','ごひゃくじゅうえん','ごせんにじゅうえん']}]}]},

  /* ---------- Review ---------- */
  {type:'review', id:'c2rev', pages:'36',
   gaps:{help:'Choose the best word for each gap 1–4.',
     text:'私（わたし）は [1] 新宿（しんじゅく）へ 行（い）きます。新宿（しんじゅく）の 店（みせ）は 大（おお）きいです。いろいろな ものが あります。店（みせ）の 人（ひと）は [2] 親切（しんせつ）です。[3]、明日（あした）も 私（わたし）は 友（とも）だちと 新宿（しんじゅく）へ 行（い）きます。日本（にほん） [4] 電子辞書（でんしじしょ）を 買（か）います。高（たか）いですが、とても いいです。',
     en:"I often go to Shinjuku. The shops in Shinjuku are big; they have all sorts of things. The shop staff are very kind. And tomorrow I'm going to Shinjuku with a friend again. I'm going to buy a Japanese electronic dictionary. It's expensive, but very good.",
     items:[
       {opts:['あまり','たいへん','たくさん','よく'], a:4},
       {opts:['とても','まっすぐ','はじめて','まだ'], a:1},
       {opts:['それでは','しかし','でも','そして'], a:4},
       {opts:['に','の','へ','から'], a:2}]},
   listen:[
     {title:'もんだい 1', help:'First listen to the question, then the conversation. Choose the right answer from 1–4.', items:[
       {track:'27', opts:[{jp:'300円（えん）'},{jp:'400円（えん）'},{jp:'600円（えん）'},{jp:'700円（えん）'}], a:3,
        q:{jp:'女（おんな）の 人（ひと）の 買（か）い物（もの）は いくらですか。', en:'How much does the woman pay?'},
        script:[
          {jp:'女（おんな）の 人（ひと）が 店（みせ）の 人（ひと）と 話（はな）して います。', en:'A woman is talking to a shop assistant.'},
          {who:'F', jp:'これ、いくらですか。', en:'How much is this?'},
          {who:'M', jp:'赤（あか）いのは 400円（えん）で、白（しろ）いのは 300円（えん）です。', en:'The red one is 400 yen and the white one is 300 yen.'},
          {who:'F', jp:'そうですか。2つで 700円（えん）……。', en:'I see. 700 yen for the two…'},
          {who:'M', jp:'じゃあ、2つで 600円（えん）で いかがですか。', en:'Well, how about 600 yen for the two?'},
          {who:'F', jp:'じゃあ、2つ ください。', en:"Then I'll take both."}]}]},
     {title:'もんだい 2', help:'No pictures. Listen to the sentence and choose the best reply from 1–3.', items:[
       {track:'28', a:2, q:{who:'M', jp:'すみません。ボールペンは どこですか。', en:'Excuse me. Where are the ballpoint pens?'},
        opts:[{jp:'100円（えん）です。', en:"It's 100 yen."},{jp:'あちらです。', en:"They're over there."},{jp:'日本（にほん）のです。', en:"It's a Japanese one."}]},
       {track:'29', a:3, q:{who:'M', jp:'この シャツを ください。', en:"I'll take this shirt, please."},
        opts:[{jp:'はい、いかがですか。', en:'Yes, how about it?'},{jp:'はい、おねがいします。', en:'Yes, please.'},{jp:'はい、ありがとう ございます。', en:'Certainly, thank you very much.'}]}]}]}
  ],

  /* ---------- Remember this ---------- */
  learn:[
    {g:'In the shop', items:[
      {jp:'いらっしゃいませ。', en:'Welcome! (shop staff)', when:'you hear it as you walk into a shop', track:'25'},
      {jp:'電子辞書（でんしじしょ）、ありますか。', en:'Do you have electronic dictionaries?', when:'asking if a shop has something', track:'25'},
      {jp:'どこですか。', en:'Where is it?', when:'asking where something is', track:'25'},
      {jp:'あちらです。', en:'Over there. (polite)', when:'the clerk shows you the way', track:'25'},
      {jp:'こちらは いかがですか。', en:'How about this one?', when:'the clerk suggests something', track:'26'},
      {jp:'もっと 安（やす）いの、ありませんか。', en:"Don't you have a cheaper one?", when:'asking for something cheaper', track:'26'},
      {jp:'いくらですか。', en:'How much is it?', when:'asking the price', track:'26'},
      {jp:'これを ください。', en:"I'll take this, please.", when:'buying something', track:'26'}]},
    {g:'Grammar to take away', items:[
      {jp:'いきます ／ いきません', en:'go / don’t go', when:'〜ます / 〜ません: present and future'},
      {jp:'たかいです ／ たかくないです', en:'expensive / not expensive', when:'い-adjective: 〜い → 〜くないです'},
      {jp:'ひまです ／ ひまじゃ ありません', en:'free / not free', when:'な-adjective and noun: 〜じゃ ありません'},
      {jp:'これ・それ・あれ・どれ', en:'this one · that one · that one over there · which one', when:'near me · near you · far from both · question'},
      {jp:'ここ・そこ・あそこ・どこ', en:'here · there · over there · where', when:'places'},
      {jp:'新（あたら）しい 辞書（じしょ）・きれいな くつ・日本（にほん）の 車（くるま）', en:'a new dictionary · nice shoes · a Japanese car', when:'い-adj / な-adj な / noun の before a noun'},
      {jp:'日本（にほん）のです。', en:"It's a Japanese one.", when:'の replaces a noun you already said'},
      {jp:'りんごを 3つ ください。', en:'Three apples, please.', when:'number + counter after the thing'}]}
  ],
  tips:[
    {jp:'そうです ／ ちがいます', en:'answer questions about nouns only. For adjectives and verbs, repeat the word: はい、むずかしいです.'},
    {jp:'いかがですか', en:'is the polite どうですか; it is also used to offer something.'},
    {jp:'大（おお）きい かばん', en:'— never 大きいの かばん: no の after an い-adjective.'},
    {jp:'何（なん）', en:'before counters and before n, t, d sounds: 何人, 何の, 何で. Otherwise なに.'},
    {jp:'は ／ が', en:'Question word in the predicate → は; question word as the subject → が. Answer with the same particle.'}
  ]
};
