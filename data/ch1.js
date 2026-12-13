/* Chapter 1 — あいさつ */
CH[1] = {
  n:1, jp:'あいさつ', en:'Greetings', pages:'14–19',
  can:[
    {jp:'きほんてきな あいさつが できる。', en:'Make basic greetings.'},
    {jp:'あいさつに 答（こた）える ことが できる。', en:'Respond to greetings.'}
  ],
  parts:[
  {id:'p1', name:'Part 1', scenes:[
    {id:'meet', no:1, track:'02', jp:'はじめて 会（あ）った とき', en:'When you meet someone for the first time',
     panels:[{img:'meet', lines:[
       {who:'A', jp:'はじめまして。田中（たなか）です。どうぞ よろしく おねがいします。', en:"Nice to meet you. I'm Tanaka. Pleased to meet you."},
       {who:'B', jp:'こちらこそ、どうぞ よろしく おねがいします。', en:'Likewise, pleased to meet you.'}]}],
     note:{jp:'「こちらこそ」だけでも 使（つか）う。', en:'You can also simply say「こちらこそ」.'}},
    {id:'thanks', no:2, track:'03', jp:'おれいを 言（い）う とき', en:'When you express thanks',
     panels:[{img:'thanks', lines:[
       {who:'A', jp:'どうぞ。', en:'Here you are.'},
       {who:'B', jp:'ありがとう ございます。', en:'Thank you very much.'},
       {who:'A', jp:'ありがとう ございます。', en:'Thank you very much.'},
       {who:'B', jp:'いいえ、どういたしまして。', en:"Not at all. You're welcome."}]}]},
    {id:'daily', no:3, track:'04', jp:'毎日（まいにち）の あいさつ', en:'Everyday greetings', sub:'会（あ）う · Meeting',
     panels:[
       {img:'morning', tag:{jp:'朝（あさ）', en:'Morning'}, lines:[{jp:'おはよう ございます。', en:'Good morning.'}]},
       {img:'afternoon', tag:{jp:'昼（ひる）', en:'Afternoon'}, lines:[{jp:'こんにちは。', en:'Hello. / Good afternoon.'}]},
       {img:'evening', tag:{jp:'晩（ばん）', en:'Evening'}, lines:[{jp:'こんばんは。', en:'Good evening.'}]}]},
    {id:'bye', no:3, track:'05', jp:'わかれる', en:'Saying goodbye', sub:'わかれる · Saying goodbye',
     panels:[
       {img:'sayonara', lines:[{jp:'さようなら。', en:'Goodbye.'}]},
       {img:'night', tag:{jp:'夜（よる）', en:'Night'}, lines:[{jp:'おやすみなさい。', en:'Good night.'}]}],
     note:{jp:'友（とも）だちには「さよなら」「じゃ、また」も 使（つか）う。', en:'You can also say「さよなら」or「じゃ、また」to friends.'}},
    {id:'bed', no:3, track:'06', jp:'ねる', en:'Going to bed', sub:'ねる · Going to bed',
     panels:[{img:'bed', lines:[{jp:'おやすみなさい。', en:'Good night.'}]}]},
    {id:'meal', no:3, track:'07', jp:'食事（しょくじ）', en:'Eating', sub:'食事（しょくじ） · Eating',
     panels:[
       {img:'itadakimasu', tag:{jp:'食（た）べる まえ', en:'Before eating'}, lines:[{jp:'いただきます。', en:'(Before eating) Thank you for the food.'}]},
       {img:'gochisou', tag:{jp:'食（た）べた あと', en:'After eating'}, lines:[{jp:'ごちそうさまでした。', en:'(After eating) Thank you for the meal.'}]},
       {img:'dozo_tea', lines:[
         {who:'A', jp:'どうぞ。', en:'Here you are.'},
         {who:'B', jp:'ありがとう ございます。いただきます。', en:"Thank you. I'll have it."}]}]},
    {id:'longbye', no:4, track:'08', jp:'長（なが）い わかれの とき', en:'When you say goodbye for a long time',
     panels:[{img:'ogenkide', lines:[{jp:'お元気（げんき）で。', en:'Take care. / All the best.'}]}]},
    {id:'visit', no:5, track:'09', jp:'家（いえ）を たずねる とき', en:'When you visit a home',
     panels:[{img:'visit', lines:[
       {who:'Guest', jp:'おじゃまします。', en:'Sorry to bother you. (when entering a home)'},
       {who:'Host', jp:'いらっしゃい。', en:'Welcome! Come in.'}]}]},
    {id:'request', no:6, track:'10', jp:'たのむ とき', en:'When you make a request',
     panels:[{img:'request', lines:[{jp:'おねがいします。', en:"Please. / I'd like to ask you to do this."}]}]},
    {id:'okay', no:7, track:'11', jp:'問題（もんだい）が ないと 言（い）う とき', en:'When you want to say there is no problem',
     panels:[{img:'daijoubu', lines:[
       {who:'A', jp:'だいじょうぶですか。', en:'Are you all right?'},
       {who:'B', jp:'だいじょうぶです。', en:"I'm all right."}]}]}
  ]},
  {id:'p2', name:'Part 2', scenes:[
    {id:'sumimasen', no:1, track:'12', jp:'「すみません」', en:'“Sumimasen” — three uses',
     panels:[
       {img:'sumimasen_sorry', tag:{jp:'あやまる とき', en:'When you apologize'}, lines:[{jp:'すみません。', en:"I'm sorry."}]},
       {img:'sumimasen_thanks', tag:{jp:'おれいを 言（い）う とき', en:'When you express thanks'}, lines:[{jp:'すみません。', en:'Thank you. (sorry for the trouble)'}]},
       {img:'sumimasen_call', tag:{jp:'よびかける とき', en:'When you call out to someone'}, lines:[{jp:'すみません。', en:'Excuse me!'}]}],
     note:{jp:'友（とも）だちや 家族（かぞく）に あやまる ときには、「ごめんなさい」も 使（つか）う。', en:'You can also use「ごめんなさい」when you apologize to a friend or family member.'}},
    {id:'shitsurei', no:2, track:'13', jp:'「しつれいします」', en:'“Shitsurei shimasu” — two uses',
     panels:[
       {img:'osakini', tag:{jp:'先（さき）に 帰（かえ）る とき', en:'When you leave earlier than other people'}, lines:[{jp:'お先（さき）に しつれいします。', en:'Excuse me for leaving before you.'}]},
       {img:'shitsurei_enter', tag:{jp:'部屋（へや）に 入（はい）る とき', en:'When you enter a room'}, lines:[{jp:'しつれいします。', en:'Excuse me. (May I come in?)'}]}]},
    {id:'dozo', no:3, track:'14', jp:'「どうぞ」', en:'“Dōzo” — two uses',
     panels:[
       {img:'dozo_seat', tag:{jp:'何（なに）かを すすめる とき', en:'When you offer something'}, lines:[
         {who:'A', jp:'どうぞ。', en:'Please (take a seat).'},
         {who:'B', jp:'どうも。', en:'Thanks.'}]},
       {img:'dozo_give', tag:{jp:'何（なに）かを あげる とき', en:'When you give something'}, lines:[{jp:'どうぞ。', en:'Here you are.'}]}]}
  ]}],

  /* やってみよう！ — listening, answers and scripts from the answer book p.1 */
  quiz1:{title:'もんだい 1', help:'Look at the picture and listen. What does the person with the arrow say? Choose the best answer from 1–3.', items:[
    {track:'15', img:'q1', ans:1, q:{jp:'友（とも）だちに 花（はな）を もらいました。何（なん）と 言（い）いますか。', en:'A friend gave you flowers. What do you say?'},
     opts:[{jp:'どうも ありがとう。', en:'Thanks a lot.'},{jp:'おねがいします。', en:'Please.'},{jp:'しつれいしました。', en:'Excuse me (for what I did).'}]},
    {track:'16', img:'q2', ans:3, q:{jp:'友（とも）だちが 国（くに）へ 帰（かえ）ります。何（なん）と 言（い）いますか。', en:'Your friend is going back to their country. What do you say?'},
     opts:[{jp:'いらっしゃい。', en:'Welcome.'},{jp:'おねがいします。', en:'Please.'},{jp:'お元気（げんき）で。', en:'Take care.'}]},
    {track:'17', img:'q3', ans:2, q:{jp:'友（とも）だちの うちで ご飯（はん）を 食（た）べます。食（た）べる まえに 何（なん）と 言（い）いますか。', en:"You're having a meal at a friend's home. What do you say before eating?"},
     opts:[{jp:'おいしかったです。', en:'It was delicious.'},{jp:'いただきます。', en:'Thank you for the food.'},{jp:'ありがとう ございました。', en:'Thank you (for what you did).'}]},
    {track:'18', img:'q4', ans:2, q:{jp:'朝（あさ）、先生（せんせい）に 会（あ）いました。何（なん）と 言（い）いますか。', en:'You meet your teacher in the morning. What do you say?'},
     opts:[{jp:'すみません。', en:'Excuse me.'},{jp:'おはよう ございます。', en:'Good morning.'},{jp:'こんばんは。', en:'Good evening.'}]},
    {track:'19', img:'q5', ans:1, q:{jp:'友（とも）だちの 足（あし）を ふみました。何（なん）と 言（い）いますか。', en:"You stepped on your friend's foot. What do you say?"},
     opts:[{jp:'ごめんなさい。', en:"I'm sorry."},{jp:'さようなら。', en:'Goodbye.'},{jp:'では、また。', en:'See you.'}]}
  ]},
  quiz2:{title:'もんだい 2', help:'No pictures here. Listen to the sentence and choose the best reply from 1–3.', items:[
    {track:'20', ans:1, q:{who:'F', jp:'コーヒー、どうぞ。', en:'Here is your coffee.'},
     opts:[{jp:'いただきます。', en:"I'll have it, thank you."},{jp:'いらっしゃいませ。', en:'Welcome (to our shop).'},{jp:'ごちそうさまでした。', en:'Thank you for the meal.'}]},
    {track:'21', ans:3, q:{who:'M', jp:'はじめまして。どうぞ よろしく おねがいします。', en:'Nice to meet you. Pleased to meet you.'},
     opts:[{jp:'どういたしまして。', en:"You're welcome."},{jp:'しつれいしました。', en:'Excuse me (for what I did).'},{jp:'こちらこそ。', en:'Likewise.'}]},
    {track:'22', ans:2, q:{who:'M', jp:'どうも ありがとう ございます。', en:'Thank you very much.'},
     opts:[{jp:'いただきます。', en:'Thank you for the food.'},{jp:'どういたしまして。', en:"You're welcome."},{jp:'どうぞ よろしく。', en:'Pleased to meet you.'}]},
    {track:'23', ans:2, q:{who:'F', jp:'あ、その 部屋（へや）に 入（はい）らないで ください。', en:"Oh, please don't go into that room."},
     opts:[{jp:'しつれいします。', en:'Excuse me.'},{jp:'あ、すみません。', en:"Oh, I'm sorry."},{jp:'ありがとう ございます。', en:'Thank you.'}]},
    {track:'24', ans:1, q:{who:'F', jp:'じゃあ、この 仕事（しごと）は 私（わたし）が しますから……。', en:"Well, I'll do this job then…"},
     opts:[{jp:'おねがいします。', en:'Thank you, please do.'},{jp:'しつれいします。', en:'Excuse me.'},{jp:'では、また。', en:'See you.'}]}
  ]},

  /* 覚えよう — what to take away from the chapter */
  learn:[
    {g:'Meeting someone new', items:[
      {jp:'はじめまして。', en:'Nice to meet you.', when:'the first words when you meet someone', track:'02'},
      {jp:'どうぞ よろしく おねがいします。', en:'Pleased to meet you. / I look forward to working with you.', when:'after saying your name', track:'02'},
      {jp:'こちらこそ。', en:'Likewise. / Me too.', when:'reply to よろしく おねがいします', track:'02'}]},
    {g:'Thanks', items:[
      {jp:'ありがとう ございます。', en:'Thank you very much.', when:'polite thanks', track:'03'},
      {jp:'どうも。', en:'Thanks.', when:'short, light thanks', track:'14'},
      {jp:'いいえ、どういたしまして。', en:"Not at all. You're welcome.", when:'reply to thanks', track:'03'}]},
    {g:'Every day', items:[
      {jp:'おはよう ございます。', en:'Good morning.', when:'morning', track:'04'},
      {jp:'こんにちは。', en:'Hello. / Good afternoon.', when:'daytime', track:'04'},
      {jp:'こんばんは。', en:'Good evening.', when:'evening', track:'04'},
      {jp:'さようなら。', en:'Goodbye.', when:'when you part', track:'05'},
      {jp:'おやすみなさい。', en:'Good night.', when:'at night / before bed', track:'06'}]},
    {g:'Meals', items:[
      {jp:'いただきます。', en:'Thank you for the food.', when:'just before you start eating or drinking', track:'07'},
      {jp:'ごちそうさまでした。', en:'Thank you for the meal.', when:'when you have finished eating', track:'07'}]},
    {g:'Visiting and asking', items:[
      {jp:'おじゃまします。', en:'Sorry to bother you.', when:"stepping into someone's home", track:'09'},
      {jp:'いらっしゃい。', en:'Welcome! Come in.', when:'the host greets a guest', track:'09'},
      {jp:'どうぞ。', en:'Please. / Here you are.', when:'offering or giving something', track:'14'},
      {jp:'おねがいします。', en:'Please. / I ask you (to do this).', when:'making a request', track:'10'}]},
    {g:'Sorry and excuse me', items:[
      {jp:'すみません。', en:"I'm sorry. / Thank you. / Excuse me!", when:'apologizing, thanking, calling someone', track:'12'},
      {jp:'ごめんなさい。', en:"I'm sorry.", when:'apologizing to friends and family', track:'12'},
      {jp:'しつれいします。', en:'Excuse me (may I come in?).', when:'entering a room or office', track:'13'},
      {jp:'お先（さき）に しつれいします。', en:'Excuse me for leaving before you.', when:'leaving work or class before others', track:'13'}]},
    {g:'Goodbye and care', items:[
      {jp:'お元気（げんき）で。', en:'Take care. / All the best.', when:'saying goodbye for a long time', track:'08'},
      {jp:'だいじょうぶですか。', en:'Are you all right?', when:'asking if someone is OK', track:'11'},
      {jp:'だいじょうぶです。', en:"I'm all right. / It's OK.", when:'saying there is no problem', track:'11'}]}
  ],
  tips:[
    {jp:'すみません', en:'has three jobs: “I’m sorry”, “thank you (sorry for the trouble)” and “excuse me!” to call someone.'},
    {jp:'しつれいします', en:'when you go into a room; お先（さき）に しつれいします when you leave before other people.'},
    {jp:'どうぞ', en:'when you offer or give something; どうも is a short “thanks” in reply.'},
    {jp:'ごめんなさい', en:'is for friends and family. With teachers, colleagues and strangers use すみません.'},
    {jp:'さよなら・じゃ、また', en:'are casual goodbyes for friends.'},
    {jp:'こちらこそ', en:'alone is enough as a reply to よろしく おねがいします.'}
  ],

  /* Extra practice (not in the book): situation → phrase */
  say:[
    {sit:'You meet a neighbour in the morning.', a:'おはよう ございます。'},
    {sit:'You meet a friend at 2 pm.', a:'こんにちは。'},
    {sit:'You meet a colleague at 8 pm.', a:'こんばんは。'},
    {sit:'Your family is going to bed.', a:'おやすみなさい。'},
    {sit:'You are about to start eating.', a:'いただきます。'},
    {sit:'You have just finished your meal.', a:'ごちそうさまでした。'},
    {sit:'You meet someone for the first time.', a:'はじめまして。'},
    {sit:'Someone thanks you.', a:'いいえ、どういたしまして。'},
    {sit:'You step into a friend’s home.', a:'おじゃまします。'},
    {sit:'A friend arrives at your home.', a:'いらっしゃい。'},
    {sit:'You hand a document and ask a colleague to copy it.', a:'おねがいします。'},
    {sit:'A friend is moving abroad for a long time.', a:'お元気（げんき）で。'},
    {sit:'You leave the office before your colleagues.', a:'お先（さき）に しつれいします。'},
    {sit:'You enter your teacher’s office.', a:'しつれいします。'},
    {sit:'You want to call a waiter.', a:'すみません。'},
    {sit:'You offer your seat to an elderly woman.', a:'どうぞ。'},
    {sit:'Someone asks if you are OK after a fall. You are fine.', a:'だいじょうぶです。'},
    {sit:'Someone says「よろしく おねがいします」to you.', a:'こちらこそ。'},
    {sit:'You bump into your little sister by accident.', a:'ごめんなさい。'}
  ]
};
