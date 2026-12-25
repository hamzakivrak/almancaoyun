/* Kısa yetişkin kursu: aynı 12 bölüm iki yönde (e: Türkçeden İngilizce, d: İngilizceden Almanca)
   gd/ge: dilbilgisi başlığı :: satırlar (//)      bd/be: boşluk soruları  soru|doğru|yanlış|yanlış ; …      v: temel alınan kelime listeleri (extra.js) */
const ERW_TXT = `
# A1 | bahnhof | Ankunft | Arrival | Varış | 0
i: Trenden indin, bavulun ortada yok. Frau Krause'ye derdini anlat. = You get off the train and your suitcase is gone. Tell Frau Krause what happened.
ge: to be: am, is, are :: Türkçede "-im, -sin, -dir" eki vardır, İngilizcede ayrı bir fiil gerekir.//I <b>am</b> Deniz. He / she / it <b>is</b> here. You / we / they <b>are</b> late.//Soruda fiil başa geçer: <b>Are</b> you Murat?//Olumsuz: I am <b>not</b>, he <b>isn't</b>, they <b>aren't</b>.
gd: der, die, das and sein :: Every German noun has a gender: <b>der</b> Mann, <b>die</b> Frau, <b>das</b> Kind. Learn the article with the noun.//sein (to be): ich <b>bin</b>, du <b>bist</b>, er/sie/es <b>ist</b>, wir/Sie <b>sind</b>.//Regular verbs: ich komm<b>e</b>, du komm<b>st</b>, er komm<b>t</b>.//All nouns are written with a capital letter.
w: der Bahnhof;die Stadt;der Koffer;der Name;der Mann;die Frau;kommen;wohnen;danke;bitte;hier;die Hilfe
s: Ich heiße {n}. = My name is {n}. = Benim adım {n}.
s: Ich komme aus Ankara. = I come from Ankara. = Ankara'dan geliyorum.
s: Mein Koffer ist weg! = My suitcase is gone! = Bavulum yok!
talk: krause @ bahnhof
> Guten Tag! Kann ich Ihnen helfen? = Hello! Can I help you? = İyi günler! Yardım edebilir miyim?
d Ja, bitte. Ich bin {n}. | Ja, bitte. Ich ist {n}. | Ja, bitte. Du bin {n}. ~ With ich the verb is bin.
e Yes, please. I am {n}. | Yes, please. I is {n}. | Yes, please. Am I {n}. ~ I ile her zaman am kullanılır; düz cümlede özne başta durur.
> Woher kommen Sie? = Where do you come from? = Nereden geliyorsunuz?
d Ich komme aus Ankara. | Ich kommt aus Ankara. | Ich komme in Ankara. ~ ich takes the ending -e, and "from" is aus.
e I come from Ankara. | I comes from Ankara. | I am come from Ankara. ~ I ile fiil yalın kalır, araya am girmez.
> Was ist passiert? = What happened? = Ne oldu?
d Mein Koffer ist weg! | Mein Koffer sind weg! | Meine Koffer bist weg! ~ One suitcase is singular (er), so ist.
e My suitcase is gone! | My suitcase are gone! | Me suitcase is gone! ~ Tek bavul: is. "Benim" için my kullanılır.
hol: krause @ bahnhof < markt : der Apfel
ask: Warten Sie, ich rufe an. Bringen Sie mir bitte einen Apfel vom Markt! = Wait, I'll make a call. Please bring me an apple from the market! = Bekleyin, telefon edeyim. Bana lütfen pazardan bir elma getirin!
dank: Danke! Ihr Koffer ist vielleicht im Café. = Thank you! Your suitcase may be at the café. = Teşekkürler! Bavulunuz belki kafededir.
talk: murat @ cafe
> Hallo! Suchst du einen Koffer? = Hi! Are you looking for a suitcase? = Selam! Bavul mu arıyorsun?
d Ja! Wo ist er? | Ja! Wo er ist? | Ja! Wo sind er? ~ After a question word the verb comes second.
e Yes! Where is it? | Yes! Where it is? | Yes! Where are it? ~ Soruda önce is, sonra it gelir.
be: I ___ Deniz.|am|is|are;She ___ from Berlin.|is|are|am;We ___ late.|are|is|am;___ you Murat?|Are|Is|Am;They ___ not here.|are|is|am;It ___ my suitcase.|is|are|am
bd: ___ Bahnhof|der|die|das;___ Stadt|die|der|das;Ich ___ müde.|bin|ist|sind;Du ___ hier.|bist|bin|ist;___ Frau|die|das|der;Er ___ aus Berlin.|kommt|komme|kommst
# A1 | cafe | Kaffee, bitte! | Coffee, please! | Bir kahve lütfen | 1
i: Murat sana garsonluk teklif ediyor. Önce sipariş vermeyi öğren. = Murat offers you a job as a waiter. First learn how to order.
ge: a, an, some :: Tek ve sayılabilen isim yalın kalmaz: <b>a</b> coffee, <b>an</b> apple (sesli harf sesinden önce an).//Sayılamayanlarda <b>some</b>: some water, some sugar.//Kibar istek: <b>I would like</b> a tea = <b>I'd like</b> a tea.//Olumsuz ve soruda <b>any</b>: I don't have any milk.
gd: The accusative: den, einen :: The direct object takes the accusative. Only masculine words change: der → <b>den</b>, ein → <b>einen</b>.//Ich möchte <b>einen</b> Kaffee (der). <b>eine</b> Suppe (die). <b>ein</b> Wasser (das).//"not a / no" with a noun is <b>kein</b>: Ich habe keinen Hunger.//haben: ich habe, du <b>hast</b>, er <b>hat</b>
w: der Kaffee;der Tee;das Wasser;der Zucker;die Milch;das Frühstück;die Rechnung;trinken;essen;bezahlen;ohne;lecker
s: Ich möchte einen Kaffee, bitte. = I would like a coffee, please. = Bir kahve istiyorum, lütfen.
s: Ich trinke Tee ohne Zucker. = I drink tea without sugar. = Çayı şekersiz içerim.
s: Die Rechnung, bitte! = The bill, please! = Hesap, lütfen!
talk: murat @ cafe
> Was möchten Sie trinken? = What would you like to drink? = Ne içmek istersiniz?
d Ich möchte einen Tee, bitte. | Ich möchte ein Tee, bitte. | Ich möchte eine Tee, bitte. ~ der Tee is masculine: einen in the accusative.
e I would like a tea, please. | I would like an tea, please. | I would to like a tea, please. ~ tea sessizle başlar: a. would like bölünmez.
> Mit Milch? = With milk? = Sütlü mü?
d Nein, ohne Milch. | Nein, kein mit Milch. | Nein, nicht Milch mit. ~ "without" is ohne.
e No, without milk. | No, with not milk. | No, without a milk. ~ milk sayılamaz, a almaz.
> Möchten Sie auch etwas essen? = Would you like something to eat, too? = Bir şey de yemek ister misiniz?
d Ja, ein Brötchen, bitte. | Ja, einen Brötchen, bitte. | Ja, eine Brötchen, bitte. ~ das Brötchen stays ein.
e Yes, a sandwich, please. | Yes, sandwich one, please. | Yes, an sandwich, please. ~ Tekil isim a ister; an yalnız sesli sesten önce.
hol: murat @ cafe < supermarkt : die Milch
ask: Wir haben keine Milch mehr. Hol bitte Milch aus dem Supermarkt! = We have no more milk. Please get some milk from the supermarket! = Sütümüz bitti. Lütfen süpermarketten süt getir!
dank: Perfekt! Du hast die Stelle. = Perfect! You've got the job. = Mükemmel! İş senindir.
talk: murat @ cafe
> Kannst du morgen arbeiten? = Can you work tomorrow? = Yarın çalışabilir misin?
d Ja, ich kann morgen arbeiten. | Ja, ich kann arbeiten morgen. | Ja, ich kann morgen arbeite. ~ After können the infinitive goes to the end.
e Yes, I can work tomorrow. | Yes, I can to work tomorrow. | Yes, I can working tomorrow. ~ can'den sonra fiil yalın gelir, to almaz.
be: I'd like ___ apple.|an|a|some;Can I have ___ water?|some|a|an;She wants ___ coffee.|a|an|any;We don't have ___ milk.|any|a|some;He is ___ waiter.|a|an|some;I'd like ___ egg.|an|a|any
bd: Ich möchte ___ Kaffee.|einen|ein|eine;Ich nehme ___ Suppe.|die|den|der;Er hat ___ Hunger.|keinen|keine|nicht;Du ___ Zeit.|hast|habe|hat;Ich trinke ___ Wasser.|ein|einen|eine;Tee ___ Zucker|ohne|kein|nicht
# A1 | markt | Auf dem Markt | At the market | Pazarda | 2
i: Herr Schmitt'in tezgâhında alışveriş zamanı. Fiyat sor, pazarlık et. = Time to shop at Herr Schmitt's stall. Ask for prices and bargain.
ge: Çoğul ve how much / how many :: Çoğulda <b>-s</b>: apple → apples. -s, -ch, -sh sonrası <b>-es</b>: boxes. Düzensiz: child → children, foot → feet.//Sayılabilen: <b>How many</b> apples? Sayılamayan: <b>How much</b> money?//Fiyat sorma: <b>How much is</b> it? / How much <b>are</b> they?
gd: Plurals and prices :: There is no single plural ending: der Apfel → die <b>Äpfel</b>, die Banane → die Banane<b>n</b>, das Ei → die Ei<b>er</b>, das Auto → die Auto<b>s</b>.//In the plural the article is always <b>die</b>.//Was <b>kostet</b> das? (one) Was <b>kosten</b> die Äpfel? (many)//Prices: 2,50 € = zwei Euro fünfzig.
w: der Markt;das Geld;der Preis;die Kartoffel;das Gemüse;das Obst;kosten;kaufen;brauchen;billig;teuer;viel
s: Was kostet das? = How much is this? = Bu ne kadar?
s: Das ist zu teuer. = That is too expensive. = Bu çok pahalı.
s: Ich nehme ein Kilo Äpfel. = I'll take a kilo of apples. = Bir kilo elma alayım.
talk: schmitt @ markt
> Guten Morgen! Was brauchen Sie? = Good morning! What do you need? = Günaydın! Ne lazım?
d Ich brauche fünf Äpfel. | Ich brauche fünf Apfel. | Ich brauchen fünf Äpfel. ~ The plural of Apfel is Äpfel.
e I need five apples. | I need five apple. | I needs five apples. ~ Birden çok: apples. I ile fiile -s gelmez.
> Hier, bitte. Noch etwas? = Here you are. Anything else? = Buyurun. Başka bir şey?
d Was kosten die Tomaten? | Was kostet die Tomaten? | Was kosten der Tomaten? ~ Tomaten is plural, so kosten and die.
e How much are the tomatoes? | How much is the tomatoes? | How many are the tomatoes? ~ Fiyat how much ile sorulur, çoğul olduğu için are.
> Vier Euro das Kilo. = Four euros a kilo. = Kilosu dört euro.
d Das ist zu teuer! | Das ist teuer zu! | Das sind zu teuer! ~ zu stands before the adjective.
e That's too expensive! | That's expensive too much! | That are too expensive! ~ "fazla" anlamında too sıfattan önce gelir.
fetch: markt :: Bring mir einen Käse, ein Brot und zwei Tomaten! = Bring me a cheese, a loaf of bread and two tomatoes! = Bana bir peynir, bir ekmek ve iki domates getir! :: kaese*1,brot*1,tomate*2
talk: schmitt @ markt
> Sehr gut! Kommen Sie morgen wieder? = Very good! Are you coming back tomorrow? = Çok iyi! Yarın yine gelir misiniz?
d Ja, ich komme morgen wieder. | Ja, ich komme wieder morgen. | Ja, morgen ich komme wieder. ~ The separable part wieder goes to the end.
e Yes, I'm coming back tomorrow. | Yes, I coming back tomorrow. | Yes, I'm come back tomorrow. ~ am + -ing birlikte kullanılır.
be: two ___|children|childs|childrens;How ___ apples?|many|much|more;How ___ money?|much|many|lot;three ___|boxes|boxs|box;How much ___ the eggs?|are|is|be;one ___|foot|feet|foots
bd: zwei ___|Äpfel|Apfel|Apfeln;drei ___|Eier|Eis|Ei;Was ___ die Eier?|kosten|kostet|koste;___ Tomaten sind rot.|die|der|das;zwei ___|Autos|Auto|Autoen;Das Obst ist ___ teuer.|zu|viel|sehr zu
# A1 | park | Wo ist …? | Where is …? | Nerede? | 3
i: Şehri tanıma günü. Nina ile yol tarifi çalış. = A day to get to know the town. Practise directions with Nina.
ge: Emir ve yer edatları :: Emir yalın fiille kurulur: <b>Go</b> straight ahead. <b>Turn</b> left. Olumsuz: <b>Don't</b> turn right.//<b>next to</b> yanında, <b>opposite</b> karşısında, <b>between</b> arasında, <b>behind</b> arkasında, <b>in front of</b> önünde.//Var/yok: <b>There is</b> a bank. <b>There are</b> two shops.
gd: Directions and the dative :: Commands: <b>Gehen Sie</b> geradeaus! (formal) <b>Geh</b> geradeaus! (informal)//With zu, neben, in (where?) the dative follows: der → <b>dem</b>, die → <b>der</b>, das → <b>dem</b>.//zu dem = <b>zum</b> Bahnhof, zu der = <b>zur</b> Bank, in dem = <b>im</b> Park.
w: links;rechts;geradeaus;die Straße;die Ampel;die Brücke;der Platz;der Bus;der Weg;gehen;suchen;weit
s: Wo ist der Bahnhof? = Where is the train station? = Tren istasyonu nerede?
s: Gehen Sie geradeaus! = Go straight ahead! = Düz gidin!
s: Die Bank ist neben dem Café. = The bank is next to the café. = Banka kafenin yanında.
talk: nina @ park
> Entschuldigung, wo ist die Bank? = Excuse me, where is the bank? = Affedersiniz, banka nerede?
d Die Bank ist neben dem Café. | Die Bank ist neben das Café. | Die Bank ist neben der Café. ~ Where? → dative: das Café becomes dem Café.
e The bank is next to the café. | The bank is next the café. | The bank next to is the café. ~ "yanında" next to'dur, to düşmez.
> Und wie komme ich zum Rathaus? = And how do I get to the town hall? = Peki belediyeye nasıl giderim?
d Gehen Sie geradeaus und dann links. | Sie gehen geradeaus und links dann? | Gehen geradeaus Sie und dann links. ~ In formal commands the verb comes first, then Sie.
e Go straight ahead and then turn left. | You going straight and then left turn. | Goes straight ahead and then turns left. ~ Emirde fiil yalın ve öznesizdir.
> Ist es weit? = Is it far? = Uzak mı?
d Nein, es ist nicht weit. | Nein, es ist kein weit. | Nein, es nicht ist weit. ~ Adjectives are negated with nicht, after the verb.
e No, it isn't far. | No, it doesn't far. | No, isn't it far. ~ far sıfattır, be fiiliyle olumsuz yapılır.
go: rathaus :: Geh geradeaus zum Rathaus! = Go straight ahead to the town hall! = Belediyeye git!
sitz: nina @ park > cafe
ask: Wir treffen uns im Café. Geh hinein und setz dich! = Let's meet at the café. Go in and sit down! = Kafede buluşalım. İçeri gir ve otur!
dank: Da bist du ja! = There you are! = İşte buradasın!
talk: nina @ park
> Gibt es hier einen Supermarkt? = Is there a supermarket here? = Burada süpermarket var mı?
d Ja, es gibt einen Supermarkt. | Ja, es gibt ein Supermarkt. | Ja, es ist einen Supermarkt. ~ es gibt takes the accusative: einen.
e Yes, there is one. | Yes, there are one. | Yes, it has one. ~ "var" = there is.
be: ___ is a bank here.|There|It|This;There ___ two shops.|are|is|be;___ turn left!|Don't|Not|No;next ___ the park|to|of|at;in front ___ the house|of|to|from;___ straight ahead!|Go|Goes|Going
bd: neben ___ Park|dem|der|den;zu___ Bank|r|m|n;i___ Park|m|n|r;Gehen ___ links!|Sie|du|ihr;Es gibt ___ Bank.|eine|einer|einen;neben ___ Schule|der|die|dem
# A1 | wohnung | Mein Alltag | My day | Günlük hayat | 5
i: Lena yeni ev arkadaşın. Günün nasıl geçiyor, ona anlat. = Lena is your new flatmate. Tell her about your day.
ge: Present simple: do / does :: He, she, it ile fiil <b>-s</b> alır: she work<b>s</b>, he go<b>es</b>.//Soru: <b>Do</b> you work? <b>Does</b> she work? (does varken -s düşer)//Olumsuz: I <b>don't</b> work. He <b>doesn't</b> work.//Saat: <b>at</b> seven, gün: <b>on</b> Monday, ay: <b>in</b> May.
gd: Separable verbs and time :: Some verbs split: aufstehen → Ich <b>stehe</b> um sieben <b>auf</b>. The prefix goes to the end.//The verb is always second: <b>Um acht</b> gehe ich zur Arbeit.//um sieben (time), am Montag (day), im Mai (month).
w: die Küche;das Bett;der Tisch;die Miete;arbeiten;schlafen;aufstehen;einkaufen;immer;manchmal;früh;spät
s: Ich stehe um sieben auf. = I get up at seven. = Yedide kalkarım.
s: Am Montag arbeite ich. = On Monday I work. = Pazartesi çalışırım.
s: Lena trinkt nie Kaffee. = Lena never drinks coffee. = Lena hiç kahve içmez.
talk: lena @ wohnung
> Wann stehst du auf? = When do you get up? = Kaçta kalkarsın?
d Ich stehe um sieben auf. | Ich aufstehe um sieben. | Ich stehe auf um sieben Uhr an. ~ aufstehen splits: stehe … auf.
e I get up at seven. | I get up on seven. | I gets up at seven. ~ Saat at ile söylenir.
> Arbeitet Murat am Montag? = Does Murat work on Monday? = Murat pazartesi çalışıyor mu?
d Nein, er arbeitet am Montag nicht. | Nein, er arbeite am Montag nicht. | Nein, er nicht arbeitet am Montag. ~ er takes -t (arbeitet), and nicht comes late in the sentence.
e No, he doesn't work on Monday. | No, he don't work on Monday. | No, he doesn't works on Monday. ~ he ile doesn't; ondan sonra fiil -s almaz.
stell: lena @ wohnung < blumen > wohnung : die Tulpe : der Tisch,der Couchtisch
ask: Unser Tisch ist so leer. Kauf eine Tulpe und stell sie auf den Tisch! = Our table is so empty. Buy a tulip and put it on the table! = Masamız bomboş. Bir lale al ve masanın üstüne koy!
dank: Wie schön! Danke! = How nice! Thanks! = Ne güzel! Teşekkürler!
talk: lena @ wohnung
> Was machst du am Abend? = What do you do in the evening? = Akşam ne yaparsın?
d Am Abend koche ich. | Am Abend ich koche. | Am Abend kochst ich. ~ The verb must be second, so ich follows it.
e In the evening I cook. | On the evening I cook. | In the evening I cooks. ~ evening in the ile kullanılır.
be: She ___ in a bank.|works|work|working;___ he live here?|Does|Do|Is;I ___ drink tea.|don't|doesn't|not;___ Monday|on|in|at;___ seven o'clock|at|on|in;He doesn't ___ coffee.|like|likes|liking
bd: Ich stehe um acht ___.|auf|an|ein;___ Montag|am|im|um;___ sieben Uhr|um|am|im;Er ___ in Berlin.|arbeitet|arbeite|arbeiten;Heute ___ ich ein.|kaufe|einkaufe|kaufen;___ Mai|im|am|um
# A2 | krankenhaus | Beim Arzt | At the doctor's | Doktorda | 7
i: Bir kovalamacadan sonra başın ağrıyor. Doktor Weber ne oldu diye soruyor. = Your head hurts after a chase. Dr Weber asks what happened.
ge: Past simple :: Düzenli fiiller <b>-ed</b> alır: work → work<b>ed</b>. Düzensizler ezberlenir: go → <b>went</b>, have → <b>had</b>, see → <b>saw</b>, fall → <b>fell</b>.//Soru ve olumsuzda <b>did</b>, fiil yalın kalır: <b>Did</b> you see him? I <b>didn't</b> go.//be: was (I, he, she, it), were (you, we, they).
gd: The perfect tense :: Germans talk about the past with haben/sein + participle at the end: Ich <b>habe</b> Tee <b>getrunken</b>.//Movement and change take <b>sein</b>: Ich <b>bin</b> gefallen. Er <b>ist</b> gegangen.//Regular: ge-…-t (gemacht). Irregular: ge-…-en (gesehen).//sein and haben mostly use: ich <b>war</b>, ich <b>hatte</b>.
w: der Kopf;das Bein;der Rücken;der Arzt;die Tablette;der Schmerz;krank;gesund;müde;bleiben;nehmen;gestern
s: Mein Kopf tut weh. = My head hurts. = Başım ağrıyor.
s: Ich bin gestern gefallen. = I fell yesterday. = Dün düştüm.
s: Ich habe schlecht geschlafen. = I slept badly. = Kötü uyudum.
talk: weber @ krankenhaus
> Was ist passiert? = What happened? = Ne oldu?
d Ich bin gestern gefallen. | Ich habe gestern gefallen. | Ich bin gefallen gestern. ~ fallen takes sein, and the participle stands at the end.
e I fell yesterday. | I falled yesterday. | I did fell yesterday. ~ fall düzensizdir: fell.
> Haben Sie Tabletten genommen? = Did you take any pills? = Hap aldınız mı?
d Nein, ich habe nichts genommen. | Nein, ich habe nichts nehmen. | Nein, ich bin nichts genommen. ~ nehmen → genommen with haben.
e No, I didn't take anything. | No, I didn't took anything. | No, I don't took anything. ~ didn't sonrası fiil yalın: take.
> Sie sollten zu Hause bleiben. = You should stay at home. = Evde kalmalısınız.
d Muss ich lange im Bett bleiben? | Muss ich lange im Bett geblieben? | Ich muss lange im Bett bleiben? ~ Modal verb + infinitive at the end.
e Do I have to stay in bed for long? | Have I to staying in bed for long? | Do I must stay in bed for long? ~ Zorunluluk sorusu: Do I have to …?
hol: weber @ krankenhaus < apotheke : das Medikament
ask: Holen Sie bitte das Medikament aus der Apotheke und zeigen Sie es mir! = Please get the medicine from the pharmacy and show it to me! = Lütfen ilacı eczaneden alın ve bana gösterin!
dank: Richtig. Nehmen Sie es dreimal täglich. = That's right. Take it three times a day. = Doğru. Günde üç kez alın.
talk: weber @ krankenhaus
> Haben Sie den Dieb gesehen? = Did you see the thief? = Hırsızı gördünüz mü?
d Ja, er ist zum Bahnhof gelaufen. | Ja, er hat zum Bahnhof gelaufen. | Ja, er ist zum Bahnhof laufen. ~ laufen is movement: ist gelaufen.
e Yes, he ran to the station. | Yes, he runned to the station. | Yes, he run to the station yesterday did. ~ run → ran.
be: I ___ home yesterday.|went|goed|go;___ you see him?|Did|Do|Was;She ___ tired.|was|were|did;We ___ eat.|didn't|don't did|weren't;They ___ at home.|were|was|did;He ___ a car.|had|haved|has yesterday
bd: Ich ___ gefallen.|bin|habe|war;Er hat Tee ___.|getrunken|trinken|getrinkt;Wir ___ gegangen.|sind|haben|hat;Ich ___ krank.|war|hatte|bin gewesen war;Hast du ihn ___?|gesehen|sehen|geseht;Sie hat es ___.|gemacht|machen|gemachen
# A2 | bank | Besser und billiger | Better and cheaper | Daha iyi, daha ucuz | 12
i: Bir araba almak istiyorsun. Herr Falk iki model gösteriyor. = You want to buy a car. Herr Falk shows you two models.
ge: Karşılaştırma: -er than, more … than, the most :: Kısa sıfat: cheap → cheap<b>er than</b> → <b>the</b> cheap<b>est</b>.//Uzun sıfat: <b>more</b> expensive <b>than</b> → <b>the most</b> expensive.//Düzensiz: good → <b>better</b> → <b>the best</b>, bad → <b>worse</b> → <b>the worst</b>.//Eşitlik: <b>as</b> fast <b>as</b>.
gd: Comparison: -er als, am …-sten :: billig → billig<b>er als</b> → <b>am</b> billig<b>sten</b>. Never "mehr billig".//Many short adjectives add an umlaut: alt → <b>ä</b>lter, groß → gr<b>ö</b>ßer.//Irregular: gut → <b>besser</b> → am besten, viel → <b>mehr</b>, gern → <b>lieber</b>.//Equality: <b>so</b> schnell <b>wie</b>.
w: das Rennen;der Motor;die Geschwindigkeit;gewinnen;vergleichen;reparieren;besser;mehr;stark;leicht;schwer;sicher
s: Das blaue Auto ist billiger als das rote. = The blue car is cheaper than the red one. = Mavi araba kırmızıdan daha ucuz.
s: Dieses Auto ist am schnellsten. = This car is the fastest. = En hızlısı bu araba.
s: Mein Auto ist so alt wie ich. = My car is as old as I am. = Arabam benim kadar yaşlı.
talk: falk @ bank
> Das rote Auto kostet 9000 Euro, das blaue 7000. = The red car costs 9,000 euros, the blue one 7,000. = Kırmızı araba 9000 euro, mavi 7000.
d Das blaue ist billiger als das rote. | Das blaue ist mehr billig als das rote. | Das blaue ist billiger wie das rote. ~ Add -er and use als.
e The blue one is cheaper than the red one. | The blue one is more cheap than the red one. | The blue one is cheaper that the red one. ~ Kısa sıfat -er alır, ardından than gelir.
> Aber das rote ist sicherer. = But the red one is safer. = Ama kırmızı daha güvenli.
d Welches ist am besten? | Welches ist am gutesten? | Welches ist mehr besser? ~ gut → besser → am besten.
e Which one is the best? | Which one is the goodest? | Which one is the most good? ~ good → better → the best.
> Möchten Sie eine Probefahrt machen? = Would you like a test drive? = Deneme sürüşü ister misiniz?
d Ja, ich fahre lieber langsam. | Ja, ich fahre gerner langsam. | Ja, ich fahre mehr gern langsam. ~ gern → lieber.
e Yes, but I'd rather drive slowly. | Yes, but I'd rather to drive slow than. | Yes, but I rather driving slowly. ~ I'd rather + yalın fiil.
gates:
talk: falk @ bank
> Und? Wie war das Auto? = Well? How was the car? = Eee? Araba nasıldı?
d Es ist so schnell wie ein Taxi. | Es ist so schnell als ein Taxi. | Es ist schnell wie so ein Taxi. ~ so … wie for equality.
e It's as fast as a taxi. | It's as fast than a taxi. | It's so fast like as a taxi. ~ Eşitlik: as … as.
be: big → ___|bigger|more big|biger;good → ___|better|gooder|more good;She is taller ___ me.|than|that|as;the ___ expensive|most|more|much;as old ___ me|as|than|like;bad → ___|worse|badder|more bad
bd: alt → ___|älter|alter|mehr alt;gut → ___|besser|guter|mehr gut;schneller ___ du|als|wie|so;so groß ___ er|wie|als|dann;gern → ___|lieber|gerner|mehr gern;am ___|schnellsten|schneller|schnellste
# A2 | rathaus | Auf dem Amt | At the town hall | Belediyede | 15
i: Belediyede kaydını yaptıracaksın. Kibar sorular hayat kurtarır. = You have to register at the town hall. Polite questions make life easier.
ge: can, could, must, have to, should :: Kibar rica: <b>Could you</b> help me, please?//İzin: <b>Can / May I</b> sit here?//Zorunluluk: I <b>have to</b> fill in a form. He <b>has to</b> wait.//Yasak: You <b>mustn't</b> smoke. Gerek yok: You <b>don't have to</b> come. İkisi karışmasın!
gd: Modal verbs and polite requests :: können can, müssen must, dürfen may, sollen should, wollen want to. The infinitive goes to the end: Ich <b>muss</b> ein Formular <b>ausfüllen</b>.//ich/er have no ending: ich <b>kann</b>, er <b>muss</b>.//nicht dürfen = must not, nicht müssen = don't have to.//Polite: <b>Könnten Sie</b> mir bitte helfen?
w: das Formular;der Vertrag;die Unterschrift;der Termin;das Gebäude;ausfüllen;unterschreiben;gültig;besetzt;müssen;dürfen;höflich
s: Könnten Sie mir bitte helfen? = Could you help me, please? = Bana yardım edebilir misiniz lütfen?
s: Ich muss ein Formular ausfüllen. = I have to fill in a form. = Bir form doldurmam gerekiyor.
s: Hier darf man nicht rauchen. = You mustn't smoke here. = Burada sigara içilmez.
talk: krause @ rathaus
> Haben Sie einen Termin? = Do you have an appointment? = Randevunuz var mı?
d Nein. Könnten Sie mir bitte helfen? | Nein. Könnten Sie helfen mir bitte? | Nein. Könnten Sie mich bitte helfen? ~ helfen takes the dative mir and goes to the end.
e No. Could you help me, please? | No. Could you to help me, please? | No. Could you helping me, please? ~ could sonrası yalın fiil.
> Sie müssen dieses Formular ausfüllen. = You have to fill in this form. = Bu formu doldurmanız gerekiyor.
d Muss ich auch unterschreiben? | Muss ich auch unterschreibe? | Muss ich auch zu unterschreiben? ~ Infinitive without zu after a modal verb.
e Do I have to sign it, too? | Have I to signing it, too? | Do I must sign it, too? ~ Soru: Do I have to + fiil.
> Ja, hier unten. = Yes, down here. = Evet, şuraya.
d Darf ich Ihren Stift benutzen? | Darf ich Ihren Stift benutze? | Darfe ich Ihren Stift benutzen? ~ ich darf, no ending.
e May I use your pen? | May I to use your pen? | May I using your pen? ~ may de yalın fiil ister.
trag: krause @ rathaus < optiker : die Brille
ask: Auf dem Foto tragen Sie eine Brille. Holen Sie eine Brille vom Optiker und setzen Sie sie auf! = You are wearing glasses in the photo. Get glasses from the optician and put them on! = Fotoğrafta gözlüklüsünüz. Gözlükçüden bir gözlük alın ve takın!
dank: Jetzt stimmt das Foto. Alles in Ordnung! = Now the photo is right. Everything is fine! = Şimdi fotoğraf tuttu. Her şey tamam!
talk: krause @ rathaus
> Sie müssen nicht wiederkommen. = You don't have to come back. = Tekrar gelmenize gerek yok.
d Super, vielen Dank für Ihre Hilfe! | Super, vielen Dank um Ihre Hilfe! | Super, vielen Dank für Ihrer Hilfe! ~ Dank für + accusative.
e Great, thank you for your help! | Great, thank you to your help! | Great, thank you for you help! ~ thank you for; "sizin" = your.
be: ___ you help me?|Could|Must|Are;He ___ to wait.|has|have|must;You ___ smoke here!|mustn't|don't have|not must;She can ___.|swim|swims|to swim;You should ___ home.|go|to go|going;It's free, you ___ pay.|don't have to|mustn't|haven't
bd: Ich ___ schwimmen.|kann|kannt|könne;Er ___ warten.|muss|musst|müsst;Hier ___ man nicht parken.|darf|dürft|darfst;___ Sie mir helfen?|Könnten|Konnte|Könnt;Ich muss Deutsch ___.|lernen|lerne|zu lernen;Du ___ mehr schlafen.|solltest|sollst zu|sollte
# A2 | kino | Pläne | Plans | Planlar | 13
i: Murat hafta sonu için plan yapıyor. Gelecekten konuşmayı öğren. = Murat is making plans for the weekend. Learn to talk about the future.
ge: going to ve will :: Önceden verilmiş karar ve plan: I'm <b>going to</b> visit my aunt.//O anda verilen karar, söz, tahmin: I<b>'ll</b> help you. It <b>will</b> rain.//Koşul: <b>If</b> it <b>rains</b>, we <b>will stay</b> at home. (if tarafında will yok)
gd: Future, wenn and weil :: For plans German uses the present: Am Samstag <b>gehe</b> ich ins Kino. For predictions: <b>werden</b> + infinitive: Es <b>wird</b> regnen.//<b>wenn</b> (if/when) and <b>weil</b> (because) send the verb to the end: …, weil ich müde <b>bin</b>.//If the wenn-clause comes first, the main clause starts with the verb: Wenn es regnet, <b>bleiben</b> wir zu Hause.
w: der Film;die Reise;der Urlaub;der Plan;der Traum;die Zukunft;die Einladung;hoffen;glauben;vielleicht;wenn;weil
s: Am Samstag gehen wir ins Kino. = On Saturday we are going to the cinema. = Cumartesi sinemaya gidiyoruz.
s: Wenn es regnet, bleiben wir zu Hause. = If it rains, we will stay at home. = Yağmur yağarsa evde kalırız.
s: Ich komme nicht, weil ich müde bin. = I'm not coming because I am tired. = Yorgun olduğum için gelmiyorum.
talk: murat @ kino
> Was machst du am Samstag? = What are you going to do on Saturday? = Cumartesi ne yapacaksın?
d Am Samstag besuche ich Lena. | Am Samstag ich besuche Lena. | Am Samstag besuche ich zu Lena. ~ Verb second; besuchen takes a direct object.
e I'm going to visit Lena. | I going to visit Lena. | I'm go to visit Lena. ~ be + going to + yalın fiil.
> Und wenn es regnet? = And if it rains? = Ya yağmur yağarsa?
d Wenn es regnet, gehen wir ins Kino. | Wenn es regnet, wir gehen ins Kino. | Wenn regnet es, gehen wir ins Kino. ~ After the wenn-clause the main clause starts with the verb.
e If it rains, we'll go to the cinema. | If it will rain, we'll go to the cinema. | If it rains, we going to the cinema. ~ if tarafında geniş zaman, diğer tarafta will.
> Warum kommt Nina nicht mit? = Why isn't Nina coming along? = Nina neden gelmiyor?
d Weil sie arbeiten muss. | Weil sie muss arbeiten. | Weil muss sie arbeiten. ~ weil: the conjugated verb goes last.
e Because she has to work. | Because she have to work. | Because of she has to work. ~ she has to; because of yalnız isimle.
hol: murat @ kino < baeckerei : die Brezel
ask: Der Film dauert drei Stunden. Holst du mir noch eine Brezel aus der Bäckerei? = The film is three hours long. Will you get me a pretzel from the bakery? = Film üç saat. Bana fırından bir Alman simidi alır mısın?
dank: Danke! Jetzt kann der Film anfangen. = Thanks! Now the film can start. = Sağ ol! Film artık başlayabilir.
talk: murat @ kino
> Mein Koffer ist so schwer! = My suitcase is so heavy! = Bavulum çok ağır!
d Warte, ich helfe dir! | Warte, ich helfe dich! | Warte, ich werde helfe dir! ~ helfen + dative: dir.
e Wait, I'll help you! | Wait, I help you going! | Wait, I'm going help you! ~ O anda verilen karar: I'll.
be: I'm ___ to call her.|going|go|will;If it ___, we'll stay.|rains|will rain|rained;Don't worry, I ___ help you.|will|am|going;It ___ rain tomorrow.|will|is|does;She ___ going to come.|isn't|doesn't|won't;I'm tired ___ I worked.|because|because of|if
bd: Es ___ regnen.|wird|werden|wirst;…, weil ich müde ___.|bin|ist|sein;Wenn es regnet, ___ ich.|bleibe|ich bleibe|bleiben;Ich ___ ins Kino gehen.|werde|wird|bin;…, wenn er Zeit ___.|hat|haben|habe;Morgen ___ wir nach Berlin.|fahren|wir fahren|fährt
# B1 | zeitung | Was hast du erlebt? | What have you done? | Neler yaşadın? | 11
i: Nina gazeteye röportaj yapıyor ve deneyimlerini soruyor. = Nina is writing an interview for the paper and asks about your experiences.
ge: Present perfect ve past simple :: Zamanı önemsiz deneyim ya da bugüne süren durum: <b>have/has + 3. hâl</b>: I <b>have been</b> to Paris.//Belli zaman (yesterday, in 2020) varsa past simple: I <b>went</b> to Paris in 2020.//<b>for</b> süre (for two years), <b>since</b> başlangıç (since May).//ever, never, already, yet hep have ile gelir.
gd: Relative clauses and seit :: A relative clause describes a noun; the verb goes to the end: der Mann, <b>der</b> hier <b>wohnt</b>. Accusative: der Mann, <b>den</b> ich <b>kenne</b>.//The pronoun takes the gender of the noun: die Frau, <b>die</b> …; das Buch, <b>das</b> …//<b>seit</b> + dative with the present tense: Ich wohne <b>seit einem Jahr</b> hier (I have lived here for a year).
w: der Artikel;die Nachricht;das Ereignis;die Erinnerung;der Zeuge;berichten;entdecken;verschwinden;stehlen;die Erfahrung;schon;noch nicht
s: Ich wohne seit zwei Jahren hier. = I have lived here for two years. = İki yıldır burada oturuyorum.
s: Der Mann, der den Koffer hat, heißt Fuchs. = The man who has the suitcase is called Fuchs. = Bavulu alan adamın adı Fuchs.
s: Das ist der Film, den ich gesehen habe. = That is the film that I have seen. = İzlediğim film bu.
talk: nina @ zeitung
> Wie lange wohnst du schon hier? = How long have you lived here? = Ne zamandır burada oturuyorsun?
d Ich wohne seit einem Jahr hier. | Ich wohne für ein Jahr hier. | Ich habe seit ein Jahr hier gewohnt. ~ Still true now: seit + dative + present tense.
e I've lived here for a year. | I live here since a year. | I've lived here since a year. ~ Süre for ile; hâlâ sürdüğü için have lived.
> Kennst du den Mann auf dem Foto? = Do you know the man in the photo? = Fotoğraftaki adamı tanıyor musun?
d Ja, das ist der Mann, den ich gesehen habe. | Ja, das ist der Mann, der ich gesehen habe. | Ja, das ist der Mann, den ich habe gesehen. ~ I saw him → accusative den; the verb goes to the end.
e Yes, that's the man who I saw yesterday. | Yes, that's the man which I saw yesterday. | Yes, that's the man who I have seen yesterday. ~ İnsan için who; yesterday varsa past simple.
> Hast du schon mit der Polizei gesprochen? = Have you spoken to the police yet? = Polisle konuştun mu?
d Nein, noch nicht. | Nein, nicht noch. | Nein, schon nicht. ~ "not yet" is noch nicht.
e No, not yet. | No, not already. | No, yet not. ~ "henüz değil" = not yet.
stell: nina @ zeitung < buchladen > zeitung : das Buch : der Schreibtisch
ask: Ich brauche das Buch, das im Buchladen liegt. Leg es bitte auf meinen Schreibtisch! = I need the book that is in the bookshop. Please put it on my desk! = Kitapçıdaki kitap bana lazım. Lütfen çalışma masama koy!
dank: Genau dieses Buch habe ich gesucht! = That is exactly the book I was looking for! = Tam da aradığım kitap!
talk: nina @ zeitung
> Warst du schon einmal in Berlin? = Have you ever been to Berlin? = Hiç Berlin'de bulundun mu?
d Ja, ich war letztes Jahr dort. | Ja, ich bin letztes Jahr dort. | Ja, letztes Jahr ich war dort. ~ Past of sein: war, in second position.
e Yes, I was there last year. | Yes, I have been there last year. | Yes, I am there last year. ~ last year belli bir zamandır: was.
be: I ___ never been there.|have|has|did;She has lived here ___ May.|since|for|from;for ___|two years|2020|Monday;Have you ___ sushi?|eaten|ate|eat;I ___ him yesterday.|saw|have seen|see;Has he arrived ___?|yet|since|for
bd: seit ___ Jahr|einem|ein|einen;die Frau, ___ hier arbeitet|die|der|das;der Mann, ___ ich kenne|den|der|dem;das Buch, ___ ich lese|das|den|der;Ich ___ seit Mai hier.|wohne|gewohnt|wohnte war;…, der im Café ___.|sitzt|sitzen|er sitzt
# B1 | kirche | Wenn ich Zeit hätte | If I had time | Zamanım olsaydı | 16
i: Oma Hilde eski günleri ve hayallerini anlatıyor. = Oma Hilde talks about the old days and her dreams.
ge: If I had …, I would … :: Şu an gerçek olmayan hayal: <b>If</b> + past simple, <b>would</b> + yalın fiil: If I <b>had</b> time, I <b>would</b> travel.//be fiilinde <b>were</b>: If I <b>were</b> you, I would go.//Geçmişte olup artık olmayan alışkanlık: I <b>used to</b> play here.//Pişmanlık: I <b>wish</b> I had a garden.
gd: Konjunktiv II: hätte, wäre, würde :: Unreal wishes: Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich reisen.//haben → <b>hätte</b>, sein → <b>wäre</b>, können → <b>könnte</b>. Other verbs: <b>würde</b> + infinitive at the end.//Advice: <b>An deiner Stelle würde</b> ich gehen.//The old days: Präteritum: ich <b>war</b>, ich <b>hatte</b>, ich <b>spielte</b>, es <b>gab</b>.
w: die Kindheit;das Dorf;das Leben;der Wunsch;die Möglichkeit;die Entscheidung;reich;früher;damals;träumen;sich erinnern;sparen
s: Wenn ich Zeit hätte, würde ich reisen. = If I had time, I would travel. = Zamanım olsaydı seyahat ederdim.
s: An deiner Stelle würde ich warten. = If I were you, I would wait. = Yerinde olsam beklerdim.
s: Früher gab es hier keine Autos. = There used to be no cars here. = Eskiden burada araba yoktu.
talk: hilde @ kirche
> Was würdest du machen, wenn du reich wärst? = What would you do if you were rich? = Zengin olsan ne yapardın?
d Ich würde ein Haus kaufen. | Ich würde ein Haus gekauft. | Ich wäre ein Haus kaufen. ~ würde + infinitive at the end.
e I would buy a house. | I would to buy a house. | I would bought a house. ~ would + yalın fiil.
> Und wenn du mehr Zeit hättest? = And if you had more time? = Peki daha çok zamanın olsaydı?
d Wenn ich mehr Zeit hätte, würde ich reisen. | Wenn ich mehr Zeit habe, würde ich reisen. | Wenn ich hätte mehr Zeit, würde ich reisen. ~ Unreal: hätte, at the end of the wenn-clause.
e If I had more time, I would travel. | If I would have more time, I would travel. | If I have more time, I would travel. ~ if tarafında past simple: had.
> Soll ich mit Falk sprechen? = Should I talk to Falk? = Falk ile konuşayım mı?
d An deiner Stelle würde ich warten. | An deine Stelle würde ich warten. | An deiner Stelle ich würde warten. ~ Fixed phrase in the dative, then the verb.
e If I were you, I would wait. | If I am you, I would wait. | If I were you, I will wait. ~ Öğüt kalıbı: If I were you, I would …
hol: hilde @ kirche < markt : die Erdbeere
ask: Als Kind hatte ich einen Garten mit Erdbeeren. Würdest du mir welche vom Markt bringen? = As a child I had a garden with strawberries. Would you bring me some from the market? = Çocukken çilekli bir bahçem vardı. Bana pazardan biraz getirir misin?
dank: Sie schmecken wie früher! = They taste like they used to! = Tadı eskisi gibi!
talk: hilde @ kirche
> Früher war alles anders, nicht wahr? = Everything used to be different, right? = Eskiden her şey farklıydı, değil mi?
d Ja, früher gab es keine Handys. | Ja, früher gibt es keine Handys. | Ja, früher es gab keine Handys. ~ Past of es gibt: es gab; verb second.
e Yes, there didn't use to be any mobile phones. | Yes, there didn't used to be any mobile phones. | Yes, there wasn't use to be mobile phones. ~ Olumsuzda didn't use to (d düşer).
be: If I ___ rich, …|were|am|would be;I ___ travel if I had time.|would|will|had;I ___ to live here.|used|use|was use;I wish I ___ a car.|had|have|would;If I were you, I ___ go.|would|will|had;She would ___ it.|buy|buys|bought
bd: Wenn ich Zeit ___, …|hätte|habe|hatte;Wenn ich du ___, …|wäre|bin|war;Ich ___ gern reisen.|würde|wurde|werde;An ___ Stelle|deiner|deine|deinem;Früher ___ es keine Autos.|gab|gibt|gebt;___ du mir helfen?|Könntest|Konntest|Kannst du
# B1 | polizei | Das große Finale | The grand finale | Büyük final | 23
i: Kommissar Vogel her şeyi öğrendi. Bavulun hikâyesi bitmek üzere. = Inspector Vogel has found out everything. The story of the suitcase is coming to an end.
ge: Edilgen çatı ve dolaylı anlatım :: Yapan önemli değilse: <b>be + 3. hâl</b>: The suitcase <b>was stolen</b>. It <b>will be found</b>.//Yapan <b>by</b> ile eklenir: It was stolen <b>by</b> Falk.//Aktarırken zaman bir adım geri gider: "I am ill." → He said he <b>was</b> ill.//"I will help." → She said she <b>would</b> help.
gd: The passive and reasons :: Passive: <b>werden</b> + participle: Der Koffer <b>wird gesucht</b>. Past: Der Koffer <b>wurde gestohlen</b>. The doer: <b>von</b> + dative.//<b>obwohl</b> (although) sends the verb to the end; <b>trotzdem</b> (nevertheless) is followed by the verb.//Purpose: <b>um</b> … <b>zu</b>: Er kam, um mir <b>zu helfen</b>.
w: der Beweis;das Gericht;die Strafe;der Mut;die Wahrheit;die Freiheit;verhaften;gestehen;zurückgeben;feiern;obwohl;endlich
s: Der Koffer wurde gestohlen. = The suitcase was stolen. = Bavul çalındı.
s: Er wurde von der Polizei verhaftet. = He was arrested by the police. = Polis tarafından tutuklandı.
s: Obwohl es schwer war, haben wir es geschafft. = Although it was hard, we made it. = Zor olmasına rağmen başardık.
talk: vogel @ polizei
> Wir haben Ihren Koffer gefunden! = We have found your suitcase! = Bavulunuzu bulduk!
d Endlich! Von wem wurde er gestohlen? | Endlich! Von wer wurde er gestohlen? | Endlich! Von wem wurde er stehlen? ~ von + dative (wem), participle gestohlen.
e At last! Who was it stolen by? | At last! Who was it stole by? | At last! Who did it stolen by? ~ was + 3. hâl: stolen.
> Von Herrn Falk. Er hat alles gestanden. = By Mr Falk. He has confessed everything. = Bay Falk tarafından. Her şeyi itiraf etti.
d Wurde er schon verhaftet? | Würde er schon verhaftet? | Wurde er schon verhaften? ~ Passive past: wurde + participle.
e Has he been arrested yet? | Has he arrested yet? | Has he be arrested yet? ~ Tutuklanan o: has been arrested.
> Ja. Warum haben Sie nie aufgegeben? = Yes. Why did you never give up? = Evet. Neden hiç vazgeçmediniz?
d Weil mir viele Menschen geholfen haben. | Weil mir haben viele Menschen geholfen. | Weil mich viele Menschen geholfen haben. ~ Verb last, helfen + dative.
e Because many people helped me. | Because many people help to me did. | Because many peoples helped me. ~ people zaten çoğuldur.
trag: vogel @ polizei < markt : der Hut
ask: Heute wird gefeiert! Kaufen Sie auf dem Markt einen Hut und setzen Sie ihn auf! = Today we celebrate! Buy a hat at the market and put it on! = Bugün kutlama var! Pazardan bir şapka alın ve takın!
dank: Sehr elegant! = Very elegant! = Çok şık!
talk: hilde @ kirche
> Was hat der Kommissar gesagt? = What did the inspector say? = Komiser ne dedi?
d Er hat gesagt, dass alles vorbei ist. | Er hat gesagt, dass alles ist vorbei. | Er hat gesagt, alles dass vorbei ist. ~ dass sends the verb to the end.
e He said that everything was over. | He said that everything is be over. | He told that everything was over. ~ Aktarırken is → was; tell kişi ister: told me.
> Dann bist du jetzt eine echte Neustädterin oder ein echter Neustädter! = Then you are a real local now! = O zaman artık gerçek bir Neustadtlısın!
d Ja, ich bleibe hier, um hier zu leben! | Ja, ich bleibe hier, um hier leben! | Ja, ich bleibe hier, für hier zu leben! ~ Purpose: um … zu.
e Yes, I'm staying to live here! | Yes, I'm staying for live here! | Yes, I stay for to live here! ~ Amaç: to + fiil.
be: It ___ stolen.|was|has|did;made ___ hand|by|from|with of;He said he ___ ill.|was|is|be;It will ___ found.|be|been|is;She ___ me she was tired.|told|said|says;___ it was cold, we swam.|Although|Because|So
bd: Der Koffer ___ gestohlen.|wurde|würde|hat;von ___ Polizei|der|die|den;…, um Deutsch ___ lernen|zu|für|—;…, obwohl es kalt ___.|ist|sein|es ist;Trotzdem ___ ich.|komme|ich komme|kommen;Ich weiß, dass er krank ___.|ist|sein|er ist`;
