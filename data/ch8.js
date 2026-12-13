/* Chapter 8 — 昼ご飯 (Lunch), book pp. 99–110 */
CH[8] = {
  n:8, jp:'昼（ひる）ご飯（はん）', en:'Lunch', pages:'99–110',
  can:[
    {jp:'友（とも）だちと、カジュアルに 話（はな）す ことが できる。', en:'Talk casually with friends.'},
    {jp:'どんな 人（ひと）か、どんな ものか、などを 説明（せつめい）する ことが できる。', en:'Explain what kind of person or thing you mean.'}
  ],
  blocks:[
  {type:'dialogue', id:'c8d1', part:'昼（ひる）ご飯（はん）', partEn:'Lunch', track:'52', img:'dialogue1',
   jp:'午後（ごご）、いそがしい？', en:'Are you busy this afternoon?',
   lines:[
     {who:'Sato', jp:'鈴木（すずき）くん、午後（ごご）、いそがしい？', en:'Suzuki, are you busy this afternoon?'},
     {who:'Suzuki', jp:'え？ 午後（ごご）？', en:'Huh? This afternoon?'},
     {who:'Sato', jp:'うん。', en:'Yeah.'},
     {who:'Suzuki', jp:'授業（じゅぎょう）は ないけど、夕方（ゆうがた）から バイト。', en:"I don't have class, but I've got my part-time job from the evening."},
     {who:'Sato', jp:'そう。昼（ひる）ご飯（はん）、もう 食（た）べた？', en:'I see. Have you had lunch yet?'},
     {who:'Suzuki', jp:'ううん、まだ 食（た）べて いないけど……。', en:"No, I haven't eaten yet…"},
     {who:'Sato', jp:'じゃあ、駅（えき）の 近（ちか）くの 公園（こうえん）で おべんとう、食（た）べない？', en:"Then why don't we eat our lunch boxes in the park near the station?"},
     {who:'Suzuki', jp:'駅（えき）の 近（ちか）くの？', en:'The one near the station?'},
     {who:'Sato', jp:'うん。木（き）が たくさん ある 公園（こうえん）。今（いま） さくらが さいて、とても きれいだから。', en:"Yeah, the park with lots of trees. The cherry blossoms are out now and it's really pretty."},
     {who:'Suzuki', jp:'へえ。いいね。', en:'Oh, nice.'}]},

  {type:'grammar', id:'c8g40a', no:40, jp:'午後（ごご）、いそがしい？', en:'Plain form (1): い-adjectives', pages:'99–101',
   how:{jp:'友（とも）だちや 家族（かぞく）など 親（した）しい 人（ひと）と 話（はな）す とき、日記（にっき）や レポートを 書（か）く ときなどは、ふつう形（けい）を 使（つか）う。', en:'Use the plain form with friends and family, and when writing a diary or report. With people you don’t know well, keep using です / ます — even if they are your age or younger.'},
   table:{head:['polite form', 'plain form'], rows:[
     ['おおきいです', '*おおきい'], ['おおきくないです', '*おおきくない'], ['おおきかったです', '*おおきかった'], ['おおきくなかったです', '*おおきくなかった']]},
   notes:[{kind:'tip', en:'In a casual question, drop か and just raise your voice at the end.', lines:[
     {bad:1, jp:'午後（ごご）、いそがしいか？'}, {jp:'午後（ごご）、いそがしい？', en:'Busy this afternoon? (voice goes up)'}]}],
   ex:[
     [{who:'A', jp:'その 本（ほん）、おもしろい？', en:'Is that book good?'}, {who:'B', jp:'ううん、あまり おもしろくない。', en:'Nah, not really.'}],
     [{who:'A', jp:'きのうの 映画（えいが）、よかった？', en:"Was yesterday's film good?"}, {who:'B', jp:'ううん、ぜんぜん よくなかったよ。', en:'No, it was no good at all.'}],
     [{jp:'この ホテルは 新（あたら）しくて 安（やす）いから、お客（きゃく）が 多（おお）いね。', en:"This hotel is new and cheap, so there are lots of guests."}]],
   prac:[
    {kind:'free', help:'Say the plain form, then check. (example: おおきいです → おおきい)', items:[
     {q:{jp:'おもしろかったです'}, a:['おもしろかった']}, {q:{jp:'ちいさいです'}, a:['ちいさい']}, {q:{jp:'たかくないです'}, a:['たかくない']},
     {q:{jp:'あたたかかったです'}, a:['あたたかかった']}, {q:{jp:'さむくなかったです'}, a:['さむくなかった']}]},
    {kind:'free', help:'Say it casually. (example: さんぽは 気持ちが いいです。→ さんぽは 気持ちが いい。)', items:[
     {q:{jp:'今日（きょう）は とても あたたかいです。'}, a:['今日（きょう）は とても あたたかい。']},
     {q:{jp:'A：パーティーは 楽（たの）しかったですか。 B：いいえ、あまり 楽（たの）しくなかったです。人（ひと）が 多（おお）かったですから……。'}, a:['A：パーティー、楽（たの）しかった？ B：ううん、あまり 楽（たの）しくなかった。人（ひと）が 多（おお）かったから……。']},
     {q:{jp:'この ケーキは とても 高（たか）いですね。'}, a:['この ケーキは とても 高（たか）いね。']}]}]},

  {type:'grammar', id:'c8g40b', no:40, jp:'もう 食（た）べた？', en:'Plain form (2): verbs', pages:'101–102',
   how:{en:'The plain form of verbs uses the forms you already know: dictionary form, ない-form and た-form. The past negative is 〜なかった.'},
   table:{head:['polite form', 'plain form'], rows:[
     ['いきます', '*いく (dictionary form)'], ['いきません', '*いかない (ない-form)'], ['いきました', '*いった (た-form)'], ['いきませんでした', '*いかなかった']]},
   tableNote:'あります → ある・ない・あった・なかった',
   ex:[
     [{who:'A', jp:'おなか すいたね。', en:"I'm hungry, aren't you?"}, {who:'B', jp:'じゃ、この パン 食（た）べる？', en:'Then want some of this bread?'}],
     [{who:'A', jp:'きのう、どこか 行（い）った？', en:'Did you go anywhere yesterday?'}, {who:'B', jp:'ううん。きのうは 雨（あめ）が 降（ふ）って いたから、どこへも 行（い）かなかった。', en:"No. It was raining yesterday, so I didn't go anywhere."}],
     [{jp:'お金（かね）が なかったから、何（なに）も 買（か）わなかった。', en:"I didn't have money, so I didn't buy anything."}]],
   prac:[
    {kind:'free', help:'Say the plain form, then check. (example: いきます → いく)', items:[
     {q:{jp:'たべました'}, a:['たべた']}, {q:{jp:'しませんでした'}, a:['しなかった']}, {q:{jp:'（学校（がっこう）へ） きます'}, a:['くる']},
     {q:{jp:'かえりませんでした'}, a:['かえらなかった']}, {q:{jp:'します'}, a:['する']}, {q:{jp:'ありません'}, a:['ない']},
     {q:{jp:'けっこんして います'}, a:['けっこんして いる']}]},
    {kind:'pick', help:'Choose the plain form. (example: きのう、地下鉄で 新宿へ 行った。)', opts:['あびた','食（た）べなかった','買（か）った'], items:[
     {lines:[{jp:'11時（じ）ごろ シャワーを ＿。', en:'I took a shower around eleven.'}], a:['あびた']},
     {lines:[{who:'A', jp:'昼（ひる）ご飯（はん）、食（た）べた？', en:'Did you have lunch?'}, {who:'B', jp:'ううん。おなかが いたかったから、何（なに）も ＿。', en:"No. My stomach hurt, so I didn't eat anything."}], a:['食（た）べなかった']},
     {lines:[{who:'A', jp:'その CD、いいね。どこで ＿？', en:'That CD is nice. Where did you buy it?'}, {who:'B', jp:'駅（えき）の 前（まえ）の スーパーで 買（か）いました。', en:'At the supermarket in front of the station.'}], a:['買（か）った']}]}]},

  {type:'grammar', id:'c8g40c', no:40, jp:'明日（あした）、ひま？', en:'Plain form (3): な-adjectives and nouns', pages:'103–104',
   how:{en:'For な-adjectives and nouns, です becomes だ. In a casual question, drop both だ and か.'},
   table:{head:['', 'polite form', 'plain form'], rows:[
     ['な-adjective', 'しずかです', '*しずかだ'], ['', 'しずかじゃ ありません', '*しずかじゃ ない'], ['', 'しずかでした', '*しずかだった'], ['', 'しずかじゃ ありませんでした', '*しずかじゃ なかった'],
     ['noun', 'あめです', '*あめだ'], ['', 'あめじゃ ありません', '*あめじゃ ない'], ['', 'あめでした', '*あめだった'], ['', 'あめじゃ ありませんでした', '*あめじゃ なかった']]},
   notes:[{kind:'warn', en:'In a question, say neither だ nor か.', lines:[
     {bad:1, jp:'明日（あした）、ひまだ？ ／ ひまだか？'}, {jp:'明日（あした）、ひま？', en:'Free tomorrow?'}]}],
   ex:[
     [{jp:'ぼくの 部屋（へや）は りょうの 3かいで、とても きれいな 部屋（へや）だ。', en:'My room is on the third floor of the dorm, and it’s a really nice room.'}],
     [{who:'Teacher', jp:'今日（きょう）、アルバイトは 休（やす）み？', en:'Do you have the day off from your part-time job today?'}, {who:'Student', jp:'いいえ、休（やす）みじゃ ありません。', en:"No, I don't."}],
     [{who:'A', jp:'Bさんは 料理（りょうり）が 上手（じょうず）？', en:'Are you a good cook?'}, {who:'B', jp:'ううん、あまり 上手（じょうず）じゃ ない。', en:'No, not very.'}]],
   prac:[
    {kind:'free', help:'Say the plain form, then check. (example: がくせいです → がくせいだ)', items:[
     {q:{jp:'きれいでした'}, a:['きれいだった']}, {q:{jp:'べんりじゃ ありませんでした'}, a:['べんりじゃ なかった']},
     {q:{jp:'100えんです'}, a:['100えんだ']}, {q:{jp:'がくせいじゃ ありません'}, a:['がくせいじゃ ない']}, {q:{jp:'いい てんきでした'}, a:['いい てんきだった']}]},
    {kind:'free', help:'Say it casually. (example: あの 人は 有名な 医者です。→ あの 人は 有名な 医者だ。)', items:[
     {q:{jp:'A：これは Bさんのですか。 B：いいえ、私（わたし）のじゃ ありません。'}, a:['A：これ、Bさんの？ B：ううん、私（わたし）のじゃ ない。']},
     {q:{jp:'きのうは 雨（あめ）でしたが、今日（きょう）は いい 天気（てんき）です。'}, a:['きのうは 雨（あめ）だったが、今日（きょう）は いい 天気（てんき）だ。']},
     {q:{jp:'空（そら）が とても きれいです。'}, a:['空（そら）が とても きれいだ。']}]}]},

  {type:'grammar', id:'c8g41', no:41, jp:'鈴木（すずき）くん、午後（ごご）、いそがしい？', en:'Dropping particles in conversation', pages:'104–105',
   how:{jp:'会話（かいわ）では 助詞（じょし）の 「は」「が」「を」「へ」は 言（い）わない ことが 多（おお）い。', en:'In conversation, は, が, を and へ are often left out.'},
   notes:[{kind:'warn', en:'Keep the other particles (に, で, と …) — without them the meaning gets lost.'}],
   ex:[
     [{who:'A', jp:'私（わたし）、ケーキ 食（た）べたい。', en:'I want cake.'}, {who:'B', jp:'私（わたし）も。', en:'Me too.'}],
     [{who:'A', jp:'ケーキ 買（か）って きたよ。', en:'I bought some cake.'}, {who:'B', jp:'ありがとう。', en:'Thanks.'}],
     [{who:'A', jp:'伊藤（いとう）さん、どこに いる？', en:'Where is Ito?'}, {who:'B', jp:'食堂（しょくどう）だよ。', en:"In the cafeteria."}],
     [{who:'A', jp:'毎日（まいにち） 何（なん）で 学校（がっこう） 行（い）く？', en:'How do you get to school every day?'}, {who:'B', jp:'自転車（じてんしゃ）で 行（い）く。', en:'By bike.'}]],
   prac:[{kind:'free', help:'Say it casually, without the extra particles. (example: これは、北海道の おみやげです。→ これ、北海道の おみやげ。)', items:[
     {q:{jp:'私（わたし）は この 本（ほん）が ほしいです。'}, a:['私（わたし）、この 本（ほん）、ほしい。']},
     {q:{jp:'きのう、スーパーで パンを 買（か）いました。'}, a:['きのう、スーパーで パン、買（か）った。']},
     {q:{jp:'佐藤（さとう）さんは えが 好（す）きですか。'}, a:['佐藤（さとう）さん、え、好（す）き？']},
     {q:{jp:'毎晩（まいばん）、シャワーを あびて から、勉強（べんきょう）を します。'}, a:['毎晩（まいばん）、シャワー、あびて から、勉強（べんきょう）する。']}]}]},

  {type:'grammar', id:'c8g42', no:42, jp:'授業（じゅぎょう）は ないけど、……', en:'〜けど: but (casual)', pages:'105',
   how:{jp:'友（とも）だちと 話（はな）す ときは、「〜が、……」では なく、「〜けど、……」を 使（つか）う ことが 多（おお）い。', en:'With friends, people usually say けど instead of が for “but”.'},
   ex:[
     [{jp:'この おかし、形（かたち）は 変（へん）だけど、おいしいね。', en:'These sweets look odd, but they’re tasty.'}],
     [{jp:'朝（あさ）は 寒（さむ）くなかったけど、夜（よる）は 寒（さむ）く なったね。', en:"It wasn't cold this morning, but it got cold at night."}],
     [{jp:'今（いま）から 公園（こうえん）へ 行（い）くけど、いっしょに 行（い）かない？', en:"I'm going to the park now — want to come?"}],
     [{jp:'夏休（なつやす）みは うれしいですけど、宿題（しゅくだい）が たくさん あるから 大変（たいへん）です。', en:"I'm happy about the summer holidays, but there's lots of homework, so it's hard."}]],
   prac:[{kind:'pick', help:'から (because) or けど (but)? (example: 遊びに 行きたいけど、お金が ありません。)', opts:['から','けど'], items:[
     {lines:[{jp:'あまり 使（つか）わない＿、新（あたら）しい パソコンが ほしい。', en:"I don't use it much, but I want a new computer."}], a:['けど']},
     {lines:[{jp:'あまり 使（つか）わない＿、この かばん、あげるよ。', en:"I don't use it much, so I'll give you this bag."}], a:['から']},
     {lines:[{jp:'つかれた＿、ちょっと 休（やす）みましょう。', en:"We're tired, so let's rest a bit."}], a:['から']},
     {lines:[{jp:'明日（あした）は 会社（かいしゃ）に 行（い）きます。日曜日（にちようび）です＿、仕事（しごと）が あります＿……。', en:"I'm going to the office tomorrow. It's Sunday, but I have work, so…"}], a:['けど','から']}]}]},

  {type:'grammar', id:'c8g43', no:43, jp:'もう 食（た）べた', en:'もう 〜ました / 〜た: already', pages:'106',
   how:{jp:'「もう 〜ました／た」は、する 予定（よてい）の ことや したい ことが、すでに 終（お）わった ときに 使（つか）う。', en:'Use もう 〜ました / 〜た to say something planned is already done.'},
   pattern:['もう ＋ V-ました / V-た'],
   ex:[
     [{who:'A', jp:'宿題（しゅくだい）は、もう 終（お）わりましたか。', en:'Have you finished your homework yet?'}, {who:'B', jp:'はい、もう 全部（ぜんぶ） 終（お）わりました。', en:"Yes, I've finished it all."}],
     [{who:'A', jp:'もう 食事（しょくじ） した？', en:'Have you eaten yet?'}, {who:'B', jp:'ううん、今（いま）から 山田（やまだ）さんと 食（た）べに 行（い）く。', en:"No, I'm going to eat with Yamada now."}],
     [{jp:'今晩（こんばん）の パーティーの 料理（りょうり）は、もう 全部（ぜんぶ） できました。', en:"The food for tonight's party is all ready."}]],
   prac:[{kind:'pick', help:'Choose. (example: レポートは 終わりましたか。— はい、もう 書きました。)', opts:['食（た）べました','しました','入（はい）りました','送（おく）りました'], items:[
     {lines:[{who:'A', jp:'もう 食事（しょくじ） しましたか。', en:'Have you eaten?'}, {who:'B', jp:'はい、もう ＿。', en:"Yes, I've already eaten."}], a:['食（た）べました']},
     {lines:[{who:'A', jp:'そうじは 終（お）わりましたか。', en:'Have you finished cleaning?'}, {who:'B', jp:'はい、もう ＿。', en:"Yes, I've done it."}], a:['しました']},
     {lines:[{who:'A', jp:'おふろは？', en:'What about your bath?'}, {who:'B', jp:'もう ＿。', en:"I've already had it."}], a:['入（はい）りました']},
     {lines:[{who:'A', jp:'メールは？', en:'What about the email?'}, {who:'B', jp:'もう ＿。', en:"I've already sent it."}], a:['送（おく）りました']}]}]},

  {type:'grammar', id:'c8g44', no:44, jp:'まだ 食（た）べて いない', en:'まだ 〜て いません: not yet', pages:'106–107',
   how:{jp:'「まだ 〜て いません／いない」は、する 予定（よてい）の ことや したい ことを、今（いま） して いない じょうたいだと 言（い）う ときに 使（つか）う。「まだです」とも 言（い）う。', en:'Use まだ 〜て いません for “not yet”. A short answer is just まだです / まだ.'},
   pattern:['まだ ＋ V-て ＋ いません / いない'],
   notes:[
     {kind:'warn', en:'まだ 食べて いません = I haven’t eaten yet. まだ 食べません = I won’t eat (I don’t want to yet).'},
     {kind:'tip', en:'もう 〜ません = none left; まだ 〜ます = still some left.', lines:[
       {jp:'もう 時間（じかん）が ありませんから、急（いそ）ぎましょう。', en:"There's no time left, so let's hurry."},
       {jp:'まだ 時間（じかん）が ありますから、ゆっくり 行（い）きましょう。', en:"There's still time, so let's take it easy."}]}],
   ex:[
     [{who:'A', jp:'リンさんは、来（き）ましたか。', en:'Has Lin come?'}, {who:'B', jp:'いいえ、まだ 来（き）て いません。', en:'No, not yet.'}],
     [{who:'A', jp:'もう 買（か）い物（もの）に 行（い）った？', en:'Have you been shopping yet?'}, {who:'B', jp:'ううん、まだ 行（い）って いない。', en:'No, not yet.'}],
     [{who:'A', jp:'山田（やまだ）さん、もう 佐藤（さとう）さんに 電話（でんわ）を かけましたか。', en:'Mr Yamada, have you phoned Ms Sato yet?'}, {who:'B', jp:'いいえ、まだです。', en:'No, not yet.'}],
     [{who:'A', jp:'この 本（ほん）、読（よ）んだ？', en:'Have you read this book?'}, {who:'B', jp:'ううん、まだ。', en:'Nope, not yet.'}]],
   prac:[{kind:'pick', help:'もう or まだ? (example: もう 昼ご飯、食べた？— ううん、まだ 食べて いない。)', opts:['もう','まだ'], items:[
     {lines:[{who:'A', jp:'さくらは ＿ さきましたか。', en:'Have the cherry blossoms opened yet?'}, {who:'B', jp:'いいえ、＿ さいて いません。', en:'No, not yet.'}], a:['もう','まだ']},
     {lines:[{who:'A', jp:'病気（びょうき）は ＿ よく なりましたか。', en:'Are you better now?'}, {who:'B', jp:'はい、＿ なおりました。', en:"Yes, I've already recovered."}], a:['もう','もう']},
     {lines:[{who:'A', jp:'Bさん、レポート 出（だ）した？', en:'Have you handed in the report?'}, {who:'B', jp:'ううん、＿。明日（あした） 出（だ）す。Aさんは？', en:"No, not yet. I'll hand it in tomorrow. You?"}, {who:'A', jp:'私（わたし）は ＿ 出（だ）したよ。', en:'I already handed it in.'}], a:['まだ','もう']}]}]},

  {type:'grammar', id:'c8g45', no:45, jp:'木（き）が たくさん ある 公園（こうえん）', en:'Plain form ＋ noun: describing with a verb', pages:'107–109',
   how:{jp:'どんな 人（ひと）か、どんな ものかなど、動詞（どうし）を 使（つか）って くわしく 説明（せつめい）する ときは、名詞（めいし）の 前（まえ）に 説明（せつめい）の ことばを 言（い）う。', en:'To describe a noun with a verb, put the verb phrase (plain form) in front of the noun: “the park that has lots of trees” = 木が たくさん ある 公園.'},
   pattern:['V (plain form) ＋ noun'],
   notes:[{kind:'tip', en:'Inside the describing part the subject takes が, not は — and が can become の.', lines:[
     {jp:'母（はは）は、私（わたし）が 作（つく）った 料理（りょうり）を 全部（ぜんぶ） 食（た）べました。', en:'My mother ate all the food I made.'},
     {jp:'母（はは）は、私（わたし）の 作（つく）った 料理（りょうり）を 全部（ぜんぶ） 食（た）べました。', en:'(the same meaning)'}]}],
   ex:[
     [{jp:'明日（あした） 行（い）く ところは、どこですか。', en:'Where is the place we’re going tomorrow?'}],
     [{jp:'北海道（ほっかいどう）で 飲（の）んだ 牛乳（ぎゅうにゅう）は、とても おいしかったです。', en:'The milk I drank in Hokkaido was delicious.'}],
     [{jp:'テストに 答（こた）えを 書（か）く ときは、えんぴつを 使（つか）って ください。', en:'Use a pencil when you write answers on the test.'}]],
   prac:[{kind:'pick', help:'Look at the picture and choose. (example: 私は、北海道に ある 会社へ 行きました。)', opts:['働（はたら）いて いる','作（つく）る','あげる','作（つく）った'], items:[
     {img:'ex45_q1', lines:[{jp:'私（わたし）は、田中（たなか）さんが ＿ 会社（かいしゃ）へ 行（い）きました。', en:'I went to the company where Mr Tanaka works.'}], a:['働（はたら）いて いる']},
     {img:'ex45_q2', lines:[{jp:'私（わたし）は、車（くるま）を ＿ 会社（かいしゃ）へ 行（い）きました。', en:'I went to a company that makes cars. (作って いる is also right.)'}], a:['作（つく）る']},
     {img:'ex45_q3', lines:[{jp:'これは、高橋（たかはし）さんに ＿ ケーキです。', en:"This is the cake I'm going to give Mr Takahashi."}], a:['あげる']},
     {img:'ex45_q4', lines:[{jp:'これは、私（わたし）が ＿ ケーキです。', en:'This is the cake I made.'}], a:['作（つく）った']}]}]},

  {type:'review', id:'c8rev', pages:'110',
   gaps:{help:'Choose the best word for each gap 1–4.',
     text:'きのう、英語（えいご）の 試験（しけん） [1] あった。あまり 勉強（べんきょう） [2] から、ぜんぜん できなかった。[3] むずかしい 試験（しけん）だった。試験（しけん）の あとで、友（とも）だちと 1時間（じかん） カラオケを して から、うちへ 帰（かえ）った。つかれた [4]、とても 楽（たの）しかった。',
     en:"Yesterday I had an English exam. I hadn't studied much, so I couldn't do it at all. It was a really hard exam. After the exam I did karaoke with friends for an hour, then went home. I was tired, but it was great fun.",
     items:[
       {opts:['へ','に','が','を'], a:3},
       {opts:['した','しなかった','しました','しませんでした'], a:2},
       {opts:['ときどき','いつも','ほんとうに','たくさん'], a:3},
       {opts:['だけ','まで','から','けど'], a:4}]},
   listen:[{title:'もんだい', help:'First listen to the question, then the conversation. Choose the right answer from 1–4.', items:[
     {track:'53', a:3, q:{jp:'2人（ふたり）は どうして カレーを 食（た）べませんか。', en:"Why don't the two of them eat curry?"},
      opts:[{jp:'食堂（しょくどう）は 安（やす）いから', en:'Because the cafeteria is cheap.'},{jp:'カレーは おいしいから', en:'Because curry is tasty.'},{jp:'男（おとこ）の 人（ひと）は お金（かね）が ないから', en:"Because the man doesn't have money."},{jp:'カレーが きらいだから', en:'Because they hate curry.'}],
      script:[
        {jp:'女（おんな）の 人（ひと）と 男（おとこ）の 人（ひと）が 話（はな）して います。', en:'A woman and a man are talking.'},
        {who:'F', jp:'昼（ひる）ご飯（はん）、カレー、食（た）べない？', en:'Want curry for lunch?'},
        {who:'M', jp:'食堂（しょくどう）の カレーは 安（やす）いけど、あまり おいしくないよ。', en:"The cafeteria curry is cheap, but it's not very good."},
        {who:'F', jp:'花屋（はなや）の となりの 店（みせ）、おいしいよ。', en:'The shop next to the florist is good.'},
        {who:'M', jp:'う〜ん。', en:'Hmm.'},
        {who:'F', jp:'カレー、きらい？', en:"Don't you like curry?"},
        {who:'M', jp:'きらいじゃ ないけど、今日（きょう）、あまり お金（かね）が ないから……。', en:"It's not that I don't like it, but I don't have much money today…"},
        {who:'F', jp:'じゃあ、コンビニへ 何（なに）か 買（か）いに 行（い）く？', en:"Then shall we go and buy something at the convenience store?"},
        {who:'M', jp:'うん。', en:'Yeah.'}]},
     {track:'54', a:2, q:{jp:'男（おとこ）の 人（ひと）は 今晩（こんばん） 何（なに）を しますか。', en:'What will the man do tonight?'},
      opts:[{jp:'台湾（たいわん）へ 帰（かえ）る', en:'Go back to Taiwan.'},{jp:'友（とも）だちに 聞（き）く', en:'Ask a friend.'},{jp:'スキーに 行（い）く', en:'Go skiing.'},{jp:'電話（でんわ）する', en:'Make a phone call.'}],
      script:[
        {jp:'男（おとこ）の 人（ひと）と 女（おんな）の 人（ひと）が 話（はな）して います。', en:'A man and a woman are talking.'},
        {who:'M', jp:'ワンさん、冬休（ふゆやす）み、台湾（たいわん）へ 帰（かえ）るの？', en:'Wang, are you going back to Taiwan for the winter holidays?'},
        {who:'F', jp:'まだ、きめて いないけど……。', en:"I haven't decided yet…"},
        {who:'M', jp:'じゃあ、いっしょに スキーに 行（い）かない？', en:'Then why not go skiing together?'},
        {who:'F', jp:'えっ、スキー？ 行（い）きたい。でも、安（やす）い ところ、あるかな？', en:'Skiing? I want to go! But is there somewhere cheap?'},
        {who:'M', jp:'じゃあ、今晩（こんばん） 友（とも）だちに 聞（き）いて、明日（あした） 電話（でんわ）するね。', en:"Then I'll ask a friend tonight and call you tomorrow."},
        {who:'F', jp:'うん、おねがい。', en:'OK, please.'}]}]}]}
  ],

  learn:[
    {g:'Casual talk', items:[
      {jp:'午後（ごご）、いそがしい？', en:'Busy this afternoon?', when:'plain form, no か, voice up', track:'52'},
      {jp:'授業（じゅぎょう）は ないけど、夕方（ゆうがた）から バイト。', en:"No class, but I've got work from the evening.", when:'〜けど: casual “but”', track:'52'},
      {jp:'公園（こうえん）で おべんとう、食（た）べない？', en:'Want to eat our lunch boxes in the park?', when:'casual invitation: 〜ない？', track:'52'},
      {jp:'明日（あした）、ひま？', en:'Free tomorrow?', when:'no だ, no か'}]},
    {g:'Already / not yet', items:[
      {jp:'昼（ひる）ご飯（はん）、もう 食（た）べた？', en:'Have you had lunch yet?', when:'もう 〜た', track:'52'},
      {jp:'ううん、まだ 食（た）べて いない。', en:"No, I haven't eaten yet.", when:'まだ 〜て いない', track:'52'},
      {jp:'ううん、まだ。', en:'Not yet.', when:'short answer'}]},
    {g:'Describing with a verb', items:[
      {jp:'木（き）が たくさん ある 公園（こうえん）', en:'a park with lots of trees', when:'plain verb ＋ noun', track:'52'},
      {jp:'私（わたし）が 作（つく）った ケーキ', en:'the cake I made', when:'が inside the description'},
      {jp:'明日（あした） 行（い）く ところ', en:'the place we’re going tomorrow', when:'plain verb ＋ noun'}]}
  ],
  tips:[
    {jp:'いそがしい？', en:'— casual questions drop か (and だ) and go up at the end.'},
    {jp:'まだ 食（た）べて いません', en:'= not yet; まだ 食べません = I won’t eat.'},
    {jp:'は・が・を・へ', en:'can be dropped in casual talk; に・で・と cannot.'},
    {jp:'私（わたし）が 作（つく）った', en:'— inside a description use が (or の), not は.'},
    {jp:'ふつう形（けい）', en:'is for friends and family; use です / ます with people you don’t know well.'}
  ]
};
