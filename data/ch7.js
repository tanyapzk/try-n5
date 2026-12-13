/* Chapter 7 — スキーと おんせん (Skiing and a hot spring), book pp. 88–98 */
CH[7] = {
  n:7, jp:'スキーと おんせん', en:'Skiing and a hot spring', pages:'88–98',
  can:[
    {jp:'過去（かこ）の 経験（けいけん）に ついて 説明（せつめい）したり、かんそうを 言（い）ったり する ことが できる。', en:'Talk about a past experience and say how it was.'},
    {jp:'自分（じぶん）の 行動（こうどう）に ついて、じゅんばんに 説明（せつめい）する ことが できる。', en:'Say what you did, in order.'}
  ],
  blocks:[
  {type:'dialogue', id:'c7d1', part:'スキーと おんせん (1)', partEn:'Skiing and a hot spring (1)', track:'48', img:'dialogue1',
   jp:'スキーを したり、おんせんに 入（はい）ったり しました。', en:'I went skiing, bathed in a hot spring and so on.',
   lines:[
     {who:'Kim', jp:'これ、おみやげです。', en:"This is a souvenir for you."},
     {who:'Takahashi', jp:'わあ、きれいな ハンカチですね。ありがとう ございます。北海道（ほっかいどう）は どうでしたか。', en:'Oh, what a pretty handkerchief. Thank you. How was Hokkaido?'},
     {who:'Kim', jp:'楽（たの）しかったです。スキーを したり、おんせんに 入（はい）ったり しました。', en:'It was fun. I went skiing, bathed in a hot spring and so on.'},
     {who:'Takahashi', jp:'それは よかったですね。スキーは どうでしたか。', en:'That’s great. How was the skiing?'},
     {who:'Kim', jp:'はい。楽（たの）しかったですが、とても 寒（さむ）かったです。', en:'It was fun, but very cold.'},
     {who:'Takahashi', jp:'そうですか。', en:'I see.'}]},

  {type:'grammar', id:'c7ta', no:'活', jp:'動詞（どうし）の た形（けい）', en:'The た-form of verbs', pages:'88–89',
   how:{en:'The た-form is the plain past. Make it just like the て-form, then change て → た and で → だ.'},
   table:{head:['group', 'dictionary form', 'て-form', 'た-form'], rows:[
     ['I', 'いう・たつ・かえる', 'いって・たって・かえって', '*いった・*たった・*かえった'],
     ['I', 'よむ・あそぶ・しぬ', 'よんで・あそんで・しんで', '*よんだ・*あそんだ・*しんだ'],
     ['I', 'かく ／ ぬぐ', 'かいて ／ ぬいで', '*かいた ／ *ぬいだ'],
     ['I', 'いく (exception)', 'いって', '*いった'],
     ['I', 'はなす', 'はなして', '*はなした'],
     ['II', 'みる・たべる', 'みて・たべて', '*みた・*たべた'],
     ['III', 'くる・する', 'きて・して', '*きた・*した']]},
   prac:[{kind:'free', help:'Say the た-form, then check. (example: かく → かいた)', items:[
     {q:{jp:'もつ'}, a:['もった']}, {q:{jp:'よぶ'}, a:['よんだ']}, {q:{jp:'おりる'}, a:['おりた']},
     {q:{jp:'あるく'}, a:['あるいた']}, {q:{jp:'くる'}, a:['きた']}, {q:{jp:'いる'}, a:['いた']}]}]},

  {type:'grammar', id:'c7g34', no:34, jp:'スキーを したり、おんせんに 入（はい）ったり しました', en:'〜たり 〜たり します: doing things like …', pages:'89–90',
   how:{jp:'「〜たり …たり します」は、たくさんの 動作（どうさ）の 中（なか）から 例（れい）を 2〜3つ 出（だ）して、言（い）う ときに 使（つか）う。', en:'Use 〜たり 〜たり します to give two or three examples from many things you do: “I did things like skiing and hot springs”.'},
   pattern:['V-た ＋ り、V-た ＋ り ＋ します'],
   ex:[
     [{jp:'私（わたし）は 毎日（まいにち）、日本語（にほんご）の 本（ほん）を 読（よ）んだり、CDを 聞（き）いたり して います。', en:'Every day I read Japanese books, listen to CDs and so on.'}],
     [{jp:'教室（きょうしつ）で 食（た）べ物（もの）を 食（た）べたり、ジュースなどを 飲（の）んだり しないで ください。', en:"Please don't eat or drink juice and so on in the classroom."}],
     [{jp:'きのう、新宿（しんじゅく）で 映画（えいが）を 見（み）たり、買（か）い物（もの）を したり しました。', en:'Yesterday in Shinjuku I watched a film, went shopping and so on.'}]],
   notes:[{kind:'warn', en:'Don’t use 〜たり when the actions happen in a fixed order. Use the て-form for that.', lines:[
     {bad:1, jp:'夏休（なつやす）みに 国（くに）へ 帰（かえ）ったり、母（はは）の 料理（りょうり）を 食（た）べたり したいです。'},
     {jp:'夏休（なつやす）みに 国（くに）へ 帰（かえ）って、母（はは）の 料理（りょうり）を 食（た）べたいです。', en:"In the summer holidays I want to go home and eat my mother's cooking."}]}],
   prac:[
    {kind:'pick', help:'Fill in both gaps. (example: 友だちと 買い物を したり、お茶を 飲んだり しました。)', items:[
     {lines:[{jp:'お母（かあ）さんは そうじを ＿、買（か）い物（もの）に ＿ します。', en:'Mum cleans, goes shopping and so on.'}], a:['したり','行（い）ったり'], opts:['したり','行（い）ったり','見（み）たり','乗（の）ったり']},
     {lines:[{jp:'日曜日（にちようび）は、いつも テレビを ＿、音楽（おんがく）を ＿ して います。', en:'On Sundays I always watch TV, listen to music and so on.'}], a:['見（み）たり','聞（き）いたり'], opts:['見（み）たり','聞（き）いたり','読（よ）んだり','したり']},
     {lines:[{jp:'友（とも）だちの うちで、ゲームを ＿、まんがを ＿ しました。', en:"At my friend's house we played games, read manga and so on."}], a:['したり','読（よ）んだり'], opts:['したり','読（よ）んだり','とったり','聞（き）いたり']},
     {lines:[{jp:'ディズニーランドで 写真（しゃしん）を ＿、ふねに ＿ したいです。', en:'At Disneyland I want to take photos, ride a boat and so on.'}], a:['とったり','乗（の）ったり'], opts:['とったり','乗（の）ったり','したり','見（み）たり']}]},
    {kind:'free', help:'Answer about yourself with 〜たり 〜たり. (example: 図書館で 何を しますか。— 宿題を したり、DVDを 見たり します。)', items:[
     {q:{jp:'夏休（なつやす）みに 何（なに）を したいですか。', en:'What do you want to do in the summer holidays?'}, a:['海（うみ）へ 行（い）ったり、山（やま）に のぼったり したいです。']},
     {q:{jp:'うちへ 帰（かえ）って から、いつも 何（なに）を して いますか。', en:'What do you usually do after you get home?'}, a:['テレビを 見（み）たり、インターネットを したり して います。']}]}]},

  {type:'grammar', id:'c7g35', no:35, jp:'楽（たの）しかったですが、……', en:'〜が: but …', pages:'90–91',
   how:{jp:'「〜が、……」は、はじめに 言（い）った ことと、はんたいの ことを 言（い）う ときに 使（つか）う。思（おも）った ことと ちがう ときにも 使（つか）う。', en:'Use が for a contrast: “It was fun, but cold.” Also when the result is not what you’d expect.'},
   ex:[
     [{jp:'日本（にほん）の くだものは 高（たか）いですが、とても おいしいです。', en:'Fruit in Japan is expensive, but very tasty.'}],
     [{jp:'あの 山（やま）は あまり 高（たか）くないですが、あぶない ところが たくさん あります。', en:"That mountain isn't very high, but it has lots of dangerous spots."}],
     [{jp:'私（わたし）は 友（とも）だちと カラオケに 行（い）きましたが、ぜんぜん 歌（うた）いませんでした。', en:"I went to karaoke with friends, but I didn't sing at all."}]],
   notes:[{kind:'tip', en:'が can also just lead into what you want to say, without any “but”.', lines:[
     {jp:'もしもし、ABK社（しゃ）の 高橋（たかはし）ですが、鈴木（すずき）さんを おねがいします。', en:'Hello, this is Takahashi from ABK. May I speak to Mr Suzuki?'},
     {jp:'きのう、はじめて ダンスを しましたが、とても おもしろかったですよ。', en:'Yesterday I danced for the first time, and it was great fun.'}]}],
   prac:[{kind:'pick', help:'が (but) or から (because)? (example: 私の 部屋は せまいですが、新しくて きれいです。)', opts:['が','から'], items:[
     {lines:[{jp:'この 本（ほん）は むずかしいです＿、おもしろいです。', en:'This book is difficult, but interesting.'}], a:['が']},
     {lines:[{jp:'明日（あした）は 学校（がっこう）が 休（やす）みです＿、友（とも）だちと テニスを します。', en:"There's no school tomorrow, so I'll play tennis with friends."}], a:['から']},
     {lines:[{jp:'私（わたし）は ときどき サッカーを します＿、野球（やきゅう）は ぜんぜん しません。', en:'I sometimes play football, but I never play baseball.'}], a:['が']},
     {lines:[{jp:'私（わたし）は 水泳（すいえい）が 好（す）きです＿、毎週（まいしゅう） プールで 泳（およ）ぎます。', en:'I like swimming, so I swim in the pool every week.'}], a:['から']}]}]},

  {type:'dialogue', id:'c7d2', part:'スキーと おんせん (2)', partEn:'Skiing and a hot spring (2)', track:'49', img:'dialogue2',
   jp:'本当（ほんとう）に 楽（たの）しい 旅行（りょこう）でした。', en:'It was a really fun trip.',
   lines:[
     {who:'Kim', jp:'北海道（ほっかいどう）では、スキーを した あとで、毎晩（まいばん）、おんせんに 入（はい）りました。とても 気持（きも）ちが よかったです。', en:'In Hokkaido, after skiing, I went into the hot spring every night. It felt wonderful.'},
     {who:'Takahashi', jp:'そうですか。', en:'Really.'},
     {who:'Kim', jp:'きのうは、朝（あさ）ご飯（はん）を 食（た）べる まえにも 入（はい）りました。おんせんに 入（はい）って、雪（ゆき）を 見（み）ながら、日本人（にほんじん）の おばあさんと いろいろ 話（はな）しました。', en:'Yesterday I went in before breakfast too. In the hot spring I watched the snow while chatting with a Japanese grandma about all sorts of things.'},
     {who:'Takahashi', jp:'おんせんの 中（なか）で？', en:'In the hot spring?'},
     {who:'Kim', jp:'はい。とても 親切（しんせつ）な 人（ひと）でしたよ。', en:'Yes. She was a very kind person.'},
     {who:'Takahashi', jp:'そうですか。よかったですね。', en:'How nice.'},
     {who:'Kim', jp:'ええ。本当（ほんとう）に 楽（たの）しい 旅行（りょこう）でした。', en:'Yes. It was a really fun trip.'}]},

  {type:'grammar', id:'c7g36', no:36, jp:'スキーを した あとで、……', en:'〜た あとで: after …', pages:'92–93',
   how:{jp:'「〜た あとで、……」は、動作（どうさ）の じゅんばんを 言（い）う ときに 使（つか）う。A ⇒ B なら、「A した あとで B します」。', en:'Use 〜た あとで to give the order: A first, then B → “A した あとで B します”.'},
   pattern:['V-た ＋ あとで、…', 'noun ＋ の ＋ あとで、…'],
   ex:[
     [{jp:'晩（ばん）ご飯（はん）を 食（た）べた あとで、ゲームを しました。', en:'After dinner I played games.'}],
     [{jp:'きのう、鈴木（すずき）さんが 帰（かえ）った あとで、佐藤（さとう）さんが 来（き）ましたよ。', en:'Yesterday Ms Sato came after Mr Suzuki left.'}],
     [{jp:'授業（じゅぎょう）の あとで、友（とも）だちと サッカーを しました。', en:'After class I played football with friends.'}],
     [{jp:'見学（けんがく）の あとで、レポートを 書（か）きました。', en:'After the field trip I wrote a report.'}]],
   notes:[{kind:'warn', en:'Before あとで the verb is always in the た-form, even for the future.', lines:[
     {bad:1, jp:'見（み）る あとで'}, {jp:'見（み）た あとで'},
     {jp:'映画（えいが）を 見（み）た あとで、公園（こうえん）で 話（はな）しませんか。', en:"After the film, shall we talk in the park?"}]}],
   prac:[{kind:'pick', help:'Choose. (example: 仕事の あとで、いつも 会社の 人と お酒を 飲みに 行きます。)', opts:['みがいた','食事（しょくじ）の','のぼった','帰（かえ）った'], items:[
     {lines:[{jp:'夜（よる）、はを ＿ あとで、おかしを 食（た）べないで ください。', en:"At night, don't eat sweets after brushing your teeth."}], a:['みがいた']},
     {lines:[{jp:'＿ あとで、おいしい コーヒーを 飲（の）みましょう。', en:"After the meal, let's have a nice coffee."}], a:['食事（しょくじ）の']},
     {lines:[{jp:'山（やま）に ＿ あとで、いつも 足（あし）が いたく なります。', en:'After climbing a mountain my legs always hurt.'}], a:['のぼった']},
     {lines:[{jp:'友（とも）だちが ＿ あとで、宿題（しゅくだい）を しました。', en:'After my friend went home, I did my homework.'}], a:['帰（かえ）った']}]}]},

  {type:'grammar', id:'c7g37', no:37, jp:'朝（あさ）ご飯（はん）を 食（た）べる まえに、……', en:'〜る まえに: before …', pages:'93–94',
   how:{jp:'「〜まえに、……」は、動作（どうさ）の じゅんばんを 言（い）う ときに 使（つか）う。A ⇒ B なら、「B する まえに A します」。', en:'Use 〜まえに for “before”: A first, then B → “B する まえに A します”.'},
   pattern:['V-る ＋ まえに、…', 'noun ＋ の ＋ まえに、…'],
   ex:[
     [{jp:'ねる まえに、はを みがいて ください。', en:'Please brush your teeth before going to bed.'}],
     [{jp:'友（とも）だちの うちへ 行（い）く まえに、電話（でんわ）を かけます。', en:"I phone before going to my friend's house."}],
     [{jp:'パーティーの まえに、部屋（へや）を そうじしましょう。', en:"Let's clean the room before the party."}],
     [{jp:'旅行（りょこう）の まえに、ホテルを よやくします。', en:'I book a hotel before the trip.'}]],
   notes:[{kind:'warn', en:'Before まえに the verb is always in the dictionary form, even for the past.', lines:[
     {bad:1, jp:'見（み）た まえに'}, {jp:'見（み）る まえに'},
     {jp:'日本（にほん）へ 来（く）る まえに、3か月（げつ） 日本語（にほんご）を 勉強（べんきょう）しました。', en:'Before coming to Japan I studied Japanese for three months.'}]}],
   prac:[{kind:'pick', help:'Choose the dictionary form. (example: 国へ 帰る まえに、先生に 会いに 行きます。)', opts:['する','作（つく）る','行（い）く','来（く）る'], items:[
     {lines:[{jp:'買（か）い物（もの）を ＿ まえに、銀行（ぎんこう）へ 行（い）きます。', en:'I go to the bank before shopping.'}], a:['する']},
     {lines:[{jp:'料理（りょうり）を ＿ まえに、手（て）を 洗（あら）いましょう。', en:"Let's wash our hands before cooking."}], a:['作（つく）る']},
     {lines:[{jp:'旅行（りょこう）に ＿ まえに、カメラを 買（か）いたいです。', en:'I want to buy a camera before going on the trip.'}], a:['行（い）く']},
     {lines:[{jp:'友（とも）だちが ＿ まえに、部屋（へや）を そうじしました。', en:'I cleaned the room before my friend came.'}], a:['来（く）る']}]}]},

  {type:'grammar', id:'c7g38', no:38, jp:'雪（ゆき）を 見（み）ながら、……', en:'〜ながら: while …', pages:'94–96',
   how:{jp:'「〜ながら、……」は、2つの 動作（どうさ）を 同時（どうじ）に する と 言（い）う ときに 使（つか）う。', en:'Use 〜ながら for two actions at the same time: “I drink tea while reading”.'},
   pattern:['V-ます ＋ ながら'],
   ex:[
     [{jp:'あの 人（ひと）は 歩（ある）きながら、アイスクリームを 食（た）べて います。', en:'That person is eating ice cream while walking.'}],
     [{jp:'午後（ごご）、お茶（ちゃ）を 飲（の）みながら、本（ほん）を 読（よ）みました。', en:'In the afternoon I read a book while drinking tea.'}],
     [{jp:'山田（やまだ）さんは 働（はたら）きながら、夜（よる）、大学（だいがく）で 勉強（べんきょう）しました。', en:'Mr Yamada studied at university at night while working.'}]],
   notes:[{kind:'warn', en:'〜ながら is only for things you can really do at the same time. 〜たり is for separate things — not for one thing done at the same time as another.', lines:[
     {bad:1, jp:'パーティーで、歌（うた）を 歌（うた）いながら、友（とも）だちと 話（はな）しました。'},
     {jp:'パーティーで、歌（うた）を 歌（うた）ったり、友（とも）だちと 話（はな）したり しました。', en:'At the party I sang, chatted with friends and so on.'},
     {bad:1, jp:'いつも テレビを 見（み）たり ご飯（はん）を 食（た）べたり して います。'},
     {jp:'いつも テレビを 見（み）ながら、ご飯（はん）を 食（た）べて います。', en:'I always eat while watching TV.'}]}],
   prac:[{kind:'pick', help:'Look at the picture and fill in both gaps. (example: 私は いつも 歌を 歌いながら、洗たくします。)', items:[
     {img:'ex38_q1', lines:[{jp:'きのうの 晩（ばん）、コーヒーを ＿ながら、テレビを ＿ました。', en:'Last night I watched TV while drinking coffee.'}], a:['飲（の）み','見（み）'], opts:['飲（の）み','見（み）','食（た）べ','聞（き）き']},
     {img:'ex38_q2', lines:[{jp:'きのう、友（とも）だちと ケーキを ＿ながら、＿ました。', en:'Yesterday I chatted with a friend while eating cake.'}], a:['食（た）べ','話（はな）し'], opts:['食（た）べ','話（はな）し','飲（の）み','歌（うた）い']},
     {img:'ex38_q3', lines:[{jp:'妹（いもうと）は 音楽（おんがく）を ＿ながら、えを ＿ います。', en:'My little sister is drawing a picture while listening to music.'}], a:['聞（き）き','かいて'], opts:['聞（き）き','かいて','見（み）','歌（うた）って']},
     {img:'ex38_q4', lines:[{jp:'高橋（たかはし）さんは ギターを ＿ながら、＿ います。', en:'Mr Takahashi is singing while playing the guitar.'}], a:['ひき','歌（うた）って'], opts:['ひき','歌（うた）って','聞（き）き','話（はな）して']},
     {img:'ex38_q5', lines:[{jp:'花（はな）を ＿ながら、＿たいです。', en:'I want to take a walk while looking at the flowers.'}], a:['見（み）','さんぽし'], opts:['見（み）','さんぽし','とり','食（た）べ']}]}]},

  {type:'grammar', id:'c7g39', no:39, jp:'楽（たの）しい 旅行（りょこう）でした', en:'adjective ＋ noun ＋ でした', pages:'96–97',
   how:{jp:'過去（かこ）の ことを 名詞（めいし）や 形容詞（けいようし）で くわしく 説明（せつめい）する ときは、文（ぶん）の 最後（さいご）だけを 過去（かこ）に する。', en:'When you describe something in the past, only the end of the sentence goes into the past. The adjective before the noun stays in the present.'},
   notes:[{kind:'warn', en:'Past only at the end.', lines:[{bad:1, jp:'楽（たの）しかった 旅行（りょこう）でした。'}, {jp:'楽（たの）しい 旅行（りょこう）でした。', en:'It was a fun trip.'}]}],
   ex:[
     [{jp:'あの 店（みせ）の ラーメン、きのう はじめて 食（た）べましたが、とても おいしい ラーメンでしたよ。', en:"I had the ramen at that shop for the first time yesterday — it was really good."}],
     [{jp:'私（わたし）の 高校（こうこう）の 先生（せんせい）は、とても きびしい 先生（せんせい）でした。', en:'My high-school teacher was very strict.'}],
     [{who:'A', jp:'京都（きょうと）は どうでしたか。', en:'How was Kyoto?'}, {who:'B', jp:'とても きれいな ところでした。また 行（い）きたいです。', en:'It was a beautiful place. I want to go again.'}],
     [{jp:'日曜日（にちようび）に 伊藤（いとう）さんの 家（いえ）へ 行（い）きました。とても 広（ひろ）くて 新（あたら）しい うちでした。', en:"On Sunday I went to Ms Ito's house. It was a big, new house."}]],
   prac:[{kind:'pick', help:'Choose. (example: 旅行は 楽しかったですか。— はい、とても 楽しい 旅行でした。)', opts:['いい','かんたんな','おもしろい','よかった'], items:[
     {lines:[{who:'A', jp:'天気（てんき）は よかったですか。', en:'Was the weather good?'}, {who:'B', jp:'ええ、＿ 天気（てんき）でした。', en:'Yes, it was good weather.'}], a:['いい']},
     {lines:[{who:'A', jp:'試験（しけん）の 問題（もんだい）は かんたんでしたか。', en:'Were the exam questions easy?'}, {who:'B', jp:'はい、とても ＿ 問題（もんだい）でした。', en:'Yes, they were very easy questions.'}], a:['かんたんな']},
     {lines:[{who:'A', jp:'今日（きょう）の 映画（えいが）、おもしろかったですね。', en:"Today's film was good, wasn't it?"}, {who:'B', jp:'ええ、本当（ほんとう）に ＿ 映画（えいが）でしたね。', en:'Yes, it was a really good film.'}], a:['おもしろい']}]}]},

  {type:'review', id:'c7rev', pages:'98',
   gaps:{help:'Choose the best answer for each gap 1–5.',
     text:'私（わたし）は 冬休（ふゆやす）み、友（とも）だちと 北海道（ほっかいどう）へ 行（い）きました。北海道（ほっかいどう）で、[1]。スキーは はじめてでしたが、とても [2]。スキーを した あとで、おんせんに 入（はい）りました。私（わたし）は おんせんが 大好（だいす）きですから、朝（あさ）も ご飯（はん）を [3] まえに、入（はい）りました。おんせんで、雪（ゆき）を [4] ながら 日本人（にほんじん）の おばあさんと 話（はな）しました。とても [5] 旅行（りょこう）でした。',
     en:'In the winter holidays I went to Hokkaido with a friend. There I went skiing, bathed in hot springs and so on. It was my first time skiing, but it was great fun. After skiing I went into the hot spring. I love hot springs, so I also went in before breakfast. In the hot spring I talked with a Japanese grandma while watching the snow. It was a really good trip.',
     items:[
       {opts:['スキーを しながら、おんせんに 入（はい）りました','おんせんの 中（なか）で スキーを しました','スキーを したり、おんせんに 入（はい）ったり しました','おんせんに 入（はい）った とき、スキーを しました'], a:3},
       {opts:['楽（たの）しいです','楽（たの）しくないです','楽（たの）しかったです','楽（たの）しくなかったです'], a:3},
       {opts:['食（た）べる','食（た）べて','食（た）べた','食（た）べ'], a:1},
       {opts:['見（み）','見（み）ない','見（み）る','見（み）た'], a:1},
       {opts:['よかった','よくて','いい','いいの'], a:3}]},
   listen:[{title:'もんだい', help:'First listen to the question, then the conversation. Choose the right answer from 1–4.', items:[
     {track:'50', a:4, q:{jp:'女（おんな）の 人（ひと）は 今（いま）から 何（なに）を しますか。', en:'What will the woman do now?'},
      opts:[{jp:'昼（ひる）ご飯（はん）を 食（た）べます。', en:'Have lunch.'},{jp:'資料（しりょう）を 作（つく）ります。', en:'Make the documents.'},{jp:'会議（かいぎ）を します。', en:'Have a meeting.'},{jp:'レポートを コピーします。', en:'Copy the report.'}],
      script:[
        {jp:'男（おとこ）の 人（ひと）と 女（おんな）の 人（ひと）が 話（はな）して います。', en:'A man and a woman are talking.'},
        {who:'M', jp:'もう 1時（じ）ですよ。木村（きむら）さん、昼（ひる）ご飯（はん）は？', en:"It's already one o'clock. Ms Kimura, what about lunch?"},
        {who:'F', jp:'この 仕事（しごと）が 終（お）わった あとで、食（た）べます。', en:"I'll eat after I finish this work."},
        {who:'M', jp:'でも、少（すこ）し 休（やす）んで ください。今日（きょう）は 朝（あさ）から 資料（しりょう）を 作（つく）ったり、会議（かいぎ）を したり して、いそがしかったですから。', en:"But please rest a little. You've been busy since morning making documents, having meetings and so on."},
        {who:'F', jp:'でも、その 前（まえ）に この レポートを コピーして から……。', en:"But first I'll copy this report…"},
        {who:'M', jp:'そうですか。じゃあ、おねがいします。', en:'I see. Then please do.'}]},
     {track:'51', a:4, q:{jp:'男（おとこ）の 人（ひと）は 今（いま）から どう しますか。', en:'What will the man do now?'},
      opts:[{jp:'紙（かみ）に 名前（なまえ）などを 書（か）いて 出（だ）します。', en:'Write his name etc. on the form and hand it in.'},{jp:'紙（かみ）に 写真（しゃしん）を はって 出（だ）します。', en:'Stick a photo on the form and hand it in.'},{jp:'写真（しゃしん）に 名前（なまえ）を 書（か）いて 出（だ）します。', en:'Write his name on a photo and hand it in.'},{jp:'紙（かみ）を 持（も）って 帰（かえ）ります。', en:'Take the form home.'}],
      script:[
        {jp:'男（おとこ）の 人（ひと）が 大学（だいがく）の じむ室（しつ）で 女（おんな）の 人（ひと）と 話（はな）して います。', en:'A man is talking with a woman in the university office.'},
        {who:'F', jp:'じゃあ、この 紙（かみ）に 名前（なまえ）や 住所（じゅうしょ）などを 書（か）いて ください。', en:'Then please write your name, address and so on on this form.'},
        {who:'M', jp:'はい。', en:'OK.'},
        {who:'F', jp:'それから、写真（しゃしん）を はって 出（だ）して ください。あ、写真（しゃしん）は はる まえに、うらに 名前（なまえ）を 書（か）いて くださいね。', en:'Then stick on a photo and hand it in. Oh, write your name on the back of the photo before you stick it on.'},
        {who:'M', jp:'すみません。写真（しゃしん）を わすれました。', en:"Sorry. I forgot my photo."},
        {who:'F', jp:'じゃあ、写真（しゃしん）を はって から、明日（あした） 持（も）って きて ください。', en:'Then stick the photo on and bring it tomorrow.'},
        {who:'M', jp:'はい、わかりました。', en:'OK, I understand.'}]}]}]}
  ],

  learn:[
    {g:'Talking about a trip', items:[
      {jp:'北海道（ほっかいどう）は どうでしたか。', en:'How was Hokkaido?', when:'asking for impressions', track:'48'},
      {jp:'スキーを したり、おんせんに 入（はい）ったり しました。', en:'I went skiing, to hot springs and so on.', when:'〜たり 〜たり します', track:'48'},
      {jp:'楽（たの）しかったですが、とても 寒（さむ）かったです。', en:'It was fun, but very cold.', when:'〜が: but', track:'48'},
      {jp:'本当（ほんとう）に 楽（たの）しい 旅行（りょこう）でした。', en:'It was a really fun trip.', when:'past only at the end', track:'49'}]},
    {g:'Order and time', items:[
      {jp:'スキーを した あとで、おんせんに 入（はい）りました。', en:'After skiing I went into the hot spring.', when:'V-た あとで', track:'49'},
      {jp:'朝（あさ）ご飯（はん）を 食（た）べる まえに 入（はい）りました。', en:'I went in before breakfast.', when:'V-る まえに', track:'49'},
      {jp:'雪（ゆき）を 見（み）ながら 話（はな）しました。', en:'I talked while watching the snow.', when:'V-ます ながら', track:'49'}]},
    {g:'The た-form', items:[
      {jp:'かく → かいた、よむ → よんだ、いく → いった', en:'wrote, read, went', when:'like the て-form'},
      {jp:'くる → きた、する → した', en:'came, did', when:'irregular'}]}
  ],
  tips:[
    {jp:'〜た あとで', en:'— always the た-form, even for the future.'},
    {jp:'〜る まえに', en:'— always the dictionary form, even for the past.'},
    {jp:'〜ながら', en:'is for two things at the same time; 〜たり for a list of things.'},
    {jp:'楽（たの）しい 旅行（りょこう）でした', en:'— not 楽しかった 旅行でした.'}
  ]
};
