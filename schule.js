/* Okulda ders: Frau Berger tahtada anlatır (tablo, sesli örnekler, adımlar, soru havuzu, seviye testi). Almanca kursunda 31, İngilizce kursunda 16 konu; ayrıntılı içerik lektion.js'te. */
/* @ kimlik | seviye | başlık | tr | en | ayrıntılı kural (KONU)   h: tr ~ en   t: tablo satırı   b: de = tr = en   u: boşluklu cümle | doğru | yanlış | yanlış ~ neden */
const LEK_DE = String.raw`
@ art | A1 | der, die, das | Artikeller | Articles: der, die, das | art
h: Her ismin bir artikeli var. İsmi artikeliyle birlikte öğren: der (mavi), die (pembe), das (yeşil). ~ Every noun has an article. Learn it together with the noun.
t: der | die | das
t: der Mann | die Frau | das Kind
t: der Tisch | die Lampe | das Buch
t: -er, -ling | -ung, -heit, -keit | -chen, -um
b: Der Tisch ist groß. = Masa büyük. = The table is big.
b: Die Lampe ist neu. = Lamba yeni. = The lamp is new.
b: Das Buch ist gut. = Kitap iyi. = The book is good.
u: ___ Frau heißt Anna. | Die | Der | Das ~ die Frau
u: ___ Kind spielt im Park. | Das | Der | Die ~ das Kind
u: ___ Zeitung liegt auf dem Tisch. | Die | Der | Das ~ -ung ile bitenler hep die.
u: ___ Mädchen ist nett. | Das | Die | Der ~ -chen ile bitenler hep das.
u: ___ Tisch ist rund. | Der | Die | Das ~ der Tisch
@ ein | A1 | ein, eine, kein | Belirsiz artikel ve olumsuzu | a/an and "not a" | neg
h: Bilinmeyen tek bir şey: ein / eine. Olumsuzu: kein / keine. der ve das → ein, die → eine. ~ One unknown thing: ein / eine. Not a: kein / keine.
t: der Hund | die Katze | das Haus
t: ein Hund | eine Katze | ein Haus
t: kein Hund | keine Katze | kein Haus
b: Das ist ein Hund. = Bu bir köpek. = This is a dog.
b: Das ist eine Katze. = Bu bir kedi. = This is a cat.
b: Das ist kein Hund. = Bu köpek değil. = This is not a dog.
u: Das ist ___ Lampe. | eine | ein | einen ~ die Lampe → eine
u: Das ist ___ Auto. | ein | eine | einer ~ das Auto → ein
u: Nein, das ist ___ Katze, das ist ein Hund. | keine | kein | nicht ~ die Katze → keine
u: Hier ist ___ Tisch. | ein | eine | einem ~ der Tisch → ein
@ prs | A1 | Verben im Präsens | Şimdiki zaman: fiil çekimi | Present tense endings | kon
h: Fiilin sonundaki -en düşer, kişiye göre ek gelir: ich -e, du -st, er -t. ~ Drop -en and add the ending: ich -e, du -st, er -t.
t: ich | lerne | wir | lernen
t: du | lernst | ihr | lernt
t: er/sie/es | lernt | sie/Sie | lernen
b: Ich lerne Deutsch. = Almanca öğreniyorum. = I am learning German.
b: Du wohnst in Berlin. = Berlin'de oturuyorsun. = You live in Berlin.
b: Er arbeitet heute nicht. = O bugün çalışmıyor. = He is not working today.
u: Ich ___ in Neustadt. | wohne | wohnst | wohnt ~ ich → -e
u: Du ___ gut Deutsch. | sprichst | spreche | spricht ~ du → -st; sprechen: e → i
u: Wir ___ Fußball. | spielen | spielt | spiele ~ wir → -en
u: Lena ___ einen Kaffee. | trinkt | trinkst | trinken ~ sie (tekil) → -t
u: Was ___ ihr? | macht | machen | machst ~ ihr → -t
@ sh1 | A1 | sein und haben | Olmak ve sahip olmak | to be and to have | kon
h: En çok kullanılan iki fiil düzensizdir. Yaş ve meslek sein ile, sahip olmak haben ile. ~ The two most common verbs are irregular. Age uses sein.
t: ich | bin | habe
t: du | bist | hast
t: er/sie/es | ist | hat
t: wir, sie, Sie | sind | haben
t: ihr | seid | habt
b: Ich bin zwanzig Jahre alt. = Yirmi yaşındayım. = I am twenty years old.
b: Ich habe Hunger. = Acıktım. = I am hungry.
b: Wir sind müde. = Yorgunuz. = We are tired.
u: Ich ___ müde. | bin | habe | ist ~ ich bin
u: Du ___ ein schönes Auto. | hast | bist | hat ~ sahip olmak: du hast
u: Er ___ dreißig Jahre alt. | ist | hat | sind ~ Yaş sein ile söylenir.
u: ___ Sie Zeit? | Haben | Sind | Hat ~ Sie haben Zeit.
@ plu | A1 | Der Plural | Çoğul | Plural | plu
h: Çoğulun artikeli hep die. Ekler farklıdır: -e, -er, -(e)n, -s ya da hiç ek yok. ~ The plural article is always die. Endings vary.
t: -e | der Tisch | die Tische
t: -er | das Kind | die Kinder
t: -(e)n | die Lampe | die Lampen
t: -s | das Auto | die Autos
t: – | der Lehrer | die Lehrer
b: Die Kinder spielen draußen. = Çocuklar dışarıda oynuyor. = The children are playing outside.
b: Zwei Autos stehen hier. = Burada iki araba duruyor. = Two cars are parked here.
u: Ich habe zwei ___. | Kinder | Kinds | Kinden ~ das Kind → die Kinder
u: Hier sind drei ___. | Autos | Auto | Autoen ~ das Auto → die Autos
u: Die ___ sind neu. | Lampen | Lampes | Lampe ~ die Lampe → die Lampen
u: Vier ___, bitte! | Äpfel | Apfels | Apfel ~ der Apfel → die Äpfel
@ akk | A1 | Der Akkusativ | Akkusativ: neyi, kimi? | The object case | akk
h: Yalnız der değişir: der → den, ein → einen. haben, brauchen, kaufen, nehmen, sehen hep Akkusativ ister. ~ Only der changes: der → den, ein → einen.
t: Nominativ | der / ein | die / eine | das / ein
t: Akkusativ | den / einen | die / eine | das / ein
b: Ich kaufe den Apfel. = Elmayı alıyorum. = I am buying the apple.
b: Ich brauche einen Stift. = Bana bir kalem lazım. = I need a pen.
b: Sie hat eine Tasche. = Onun bir çantası var. = She has a bag.
u: Ich nehme ___ Kaffee. | einen | ein | eine ~ der Kaffee → einen
u: Siehst du ___ Bus? | den | der | dem ~ der Bus → den
u: Wir brauchen ___ Lampe. | eine | einen | ein ~ die değişmez
u: Er kauft ___ Buch. | das | den | dem ~ das değişmez
u: Ich habe ___ Bruder. | einen | ein | einer ~ der Bruder → einen
@ mod | A1 | Die Modalverben | Modal fiiller | Modal verbs | mod
h: Modal fiil 2. sırada, asıl fiil yalın olarak en sonda durur. zu gelmez. ~ The modal verb comes second, the main verb goes to the end without zu.
t: können | -ebilmek | ich kann, du kannst
t: müssen | -mek zorunda | ich muss, du musst
t: dürfen | izinli olmak | ich darf, du darfst
t: wollen | istemek | ich will, du willst
t: sollen | -meli (başkası istiyor) | ich soll, du sollst
t: möchten | istemek (kibar) | ich möchte, du möchtest
b: Ich kann gut schwimmen. = İyi yüzebilirim. = I can swim well.
b: Du musst jetzt lernen. = Şimdi ders çalışmalısın. = You must study now.
b: Hier darf man nicht rauchen. = Burada sigara içilmez. = Smoking is not allowed here.
u: Ich ___ heute lange arbeiten. | muss | musst | müssen ~ ich muss
u: ___ du Auto fahren? | Kannst | Kann | Können ~ du kannst
u: Hier ___ man nicht parken. | darf | dürfen | darfst ~ man darf
u: Ich möchte einen Tee ___. | trinken | trinke | zu trinken ~ Asıl fiil yalın, en sonda.
u: Der Arzt sagt, ich ___ viel Wasser trinken. | soll | sollt | sollen ~ Başkasının isteği: ich soll
u: Wir ___ morgen nach Köln fahren. | wollen | will | wollt ~ wir wollen
@ v2 | A1 | Der Satz: Verb auf Platz 2 | Cümle düzeni | Word order: verb second | v2
h: Düz cümlede fiil hep ikinci öğedir. Başa zaman gelirse özne fiilin arkasına geçer. Evet/hayır sorusunda fiil başta. ~ In statements the verb is always second. In yes/no questions it comes first.
t: 1 | 2 (fiil) | 3 | …
t: Ich | gehe | heute | ins Kino.
t: Heute | gehe | ich | ins Kino.
t: Gehst | du | heute | ins Kino?
b: Morgen kommt mein Bruder. = Yarın kardeşim geliyor. = My brother is coming tomorrow.
b: Um acht Uhr beginnt der Film. = Film saat sekizde başlıyor. = The film starts at eight.
u: Heute ___ nicht. | arbeite ich | ich arbeite | ich arbeiten ~ Başta heute var: fiil 2., özne 3.
u: ___ aus Berlin? | Kommst du | Du kommst | Kommen du ~ Soru fiille başlar.
u: Am Montag ___ einen Termin. | habe ich | ich habe | ich haben ~ Zaman başta → fiil 2.
@ dat | A2 | Der Dativ | Dativ: kime? | The dative | dat
h: mit, bei, nach, von, zu, aus, seit hep Dativ ister. helfen, danken, gefallen, gehören de. ~ mit, bei, nach, von, zu, aus, seit always take the dative.
t: Nominativ | der | die | das | die (Pl.)
t: Dativ | dem | der | dem | den … -n
t: ich → mir | du → dir | er → ihm | sie → ihr
b: Ich fahre mit dem Bus. = Otobüsle gidiyorum. = I go by bus.
b: Ich helfe der Frau. = Kadına yardım ediyorum. = I am helping the woman.
b: Das Auto gehört mir. = Araba bana ait. = The car belongs to me.
u: Ich komme mit ___ Zug. | dem | den | der ~ mit + Dativ: der Zug → dem
u: Er hilft ___ Kind. | dem | das | den ~ helfen + Dativ
u: Das Kleid gefällt ___. | mir | mich | ich ~ gefallen + Dativ
u: Ich wohne bei ___ Eltern. | meinen | meine | meinem ~ Dativ çoğul: meinen
u: Seit ___ Woche bin ich krank. | einer | eine | einem ~ seit + Dativ: die Woche → einer
@ wo | A2 | Wo? Wohin? | Yer mi, yön mü? | Place or direction | wo
h: in, an, auf, unter, über, vor, hinter, neben, zwischen: hareket varsa Akkusativ (wohin?), duruyorsa Dativ (wo?). ~ Movement → accusative; position → dative.
t: Wohin? + Akkusativ | Wo? + Dativ
t: Ich gehe in den Park. | Ich bin im Park.
t: Ich lege es auf den Tisch. | Es liegt auf dem Tisch.
t: Ich gehe in die Schule. | Ich bin in der Schule.
b: Stell die Flasche auf den Tisch! = Şişeyi masanın üstüne koy! = Put the bottle on the table!
b: Die Flasche steht auf dem Tisch. = Şişe masanın üstünde duruyor. = The bottle is on the table.
u: Wir gehen ___ Kino. | ins | im | in den ~ Yön: in das = ins
u: Wir sind ___ Kino. | im | ins | in das ~ Yer: in dem = im
u: Das Bild hängt an ___ Wand. | der | die | den ~ Duruyor: Dativ
u: Häng das Bild an ___ Wand! | die | der | dem ~ Hareket: Akkusativ
u: Der Hund liegt unter ___ Tisch. | dem | den | der ~ Duruyor: Dativ
@ sep | A2 | Trennbare Verben | Ayrılan fiiller | Separable verbs | sep
h: auf-, an-, ab-, aus-, ein-, mit-, zu-, zurück- öneki cümlenin sonuna gider. Modal fiille birleşik kalır. ~ The prefix goes to the end. With a modal verb it stays together.
t: aufstehen | Ich stehe um 7 auf.
t: anrufen | Ich rufe dich an.
t: einkaufen | Ich kaufe im Supermarkt ein.
t: + Modalverb | Ich muss um 7 aufstehen.
b: Der Zug kommt um neun Uhr an. = Tren saat dokuzda varıyor. = The train arrives at nine.
b: Mach bitte das Fenster zu! = Pencereyi kapat lütfen! = Please close the window!
u: Ich ___ jeden Tag um sechs ___. | stehe … auf | aufstehe … – | stehe … an ~ aufstehen ayrılır.
u: Rufst du mich morgen ___? | an | auf | ab ~ anrufen
u: Ich muss heute noch ___. | einkaufen | kaufen ein | einzukaufen ~ Modal fiille birleşik.
u: Wann fängt der Kurs ___? | an | auf | ein ~ anfangen
@ per | A2 | Das Perfekt | Geçmiş zaman (konuşma) | Perfect tense | per
h: haben ya da sein 2. sırada, Partizip en sonda. Yer değiştirme ve durum değişimi sein ister: gehen, fahren, kommen, aufstehen, bleiben. ~ haben or sein second, participle last. Movement and change use sein.
t: machen | hat gemacht | ge-…-t
t: sehen | hat gesehen | ge-…-en
t: einkaufen | hat eingekauft | önek + ge
t: besuchen, studieren | hat besucht, hat studiert | ge yok
t: gehen, fahren | ist gegangen, ist gefahren | sein
b: Ich habe gestern gearbeitet. = Dün çalıştım. = I worked yesterday.
b: Wir sind nach Hamburg gefahren. = Hamburg'a gittik. = We went to Hamburg.
b: Hast du schon gegessen? = Yemek yedin mi? = Have you eaten yet?
u: Ich ___ ins Kino gegangen. | bin | habe | ist ~ gehen → sein
u: Was hast du ___? | gemacht | gemachen | machte ~ machen → gemacht
u: Er ___ einen Film gesehen. | hat | ist | habt ~ sehen → haben
u: Wir haben im Supermarkt ___. | eingekauft | geeinkauft | einkauft ~ Önek + ge + kauft
u: Sie hat Deutsch ___. | studiert | gestudiert | studieren ~ -ieren fiilleri ge almaz.
u: Um wie viel Uhr bist du ___? | aufgestanden | aufgesteht | geaufstanden ~ aufstehen → ist aufgestanden
@ war | A2 | Das Präteritum | war, hatte ve yazılı geçmiş | Simple past | pra
h: Konuşurken sein, haben ve modal fiiller Präteritum olur: war, hatte, konnte. Kitap ve haberlerde bütün fiiller. ~ In speech use it for sein, haben and modals; in writing for all verbs.
t: ich, er | war | hatte | konnte
t: du | warst | hattest | konntest
t: wir, sie | waren | hatten | konnten
t: machen → machte | gehen → ging | kommen → kam | sehen → sah
b: Gestern war ich krank. = Dün hastaydım. = I was ill yesterday.
b: Früher hatten wir einen Hund. = Eskiden bir köpeğimiz vardı. = We used to have a dog.
u: Gestern ___ ich zu Hause. | war | bin | hatte ~ sein → war
u: Wir ___ keine Zeit. | hatten | waren | haben ~ haben → hatten
u: Er ___ nicht kommen. | konnte | könnte | kann gestern ~ können → konnte (noktasız: geçmiş)
u: Der Mann ___ in die Stadt und kaufte Brot. | ging | gehte | gang ~ gehen → ging
@ fut | A2 | Die Zukunft | Gelecek zaman | The future | fut
h: Zaman sözü varsa çoğunlukla Präsens yeter. Tahmin, söz ve plan için werden + yalın fiil. ~ With a time word the present is enough. For predictions and promises: werden + infinitive.
t: ich werde | wir werden
t: du wirst | ihr werdet
t: er wird | sie/Sie werden
b: Morgen fahre ich nach Köln. = Yarın Köln'e gidiyorum. = I am going to Cologne tomorrow.
b: Es wird bald regnen. = Yakında yağmur yağacak. = It will rain soon.
u: Ich ___ dich nie vergessen. | werde | will | wird ~ ich werde
u: Morgen wird es ___. | schneien | geschneit | zu schneien ~ werden + yalın fiil
u: Was ___ du nächstes Jahr machen? | wirst | wird | werdest ~ du wirst
@ kom | A2 | Vergleichen | Karşılaştırma | Comparing | kom
h: -er … als = daha … -den. am -sten = en. Eşitlik: so … wie. Kısa sıfatlarda çoğu kez Umlaut olur. ~ -er … als = more than; am -sten = most; so … wie = as … as.
t: klein | kleiner | am kleinsten
t: groß | größer | am größten
t: gut | besser | am besten
t: viel | mehr | am meisten
t: gern | lieber | am liebsten
b: Der Zug ist schneller als der Bus. = Tren otobüsten hızlı. = The train is faster than the bus.
b: Er ist so groß wie sein Vater. = Babası kadar uzun. = He is as tall as his father.
u: Mein Auto ist ___ als deins. | schneller | mehr schnell | schnell ~ -er … als
u: Tee trinke ich ___ als Kaffee. | lieber | gerner | mehr gern ~ gern → lieber
u: Anna ist so alt ___ ich. | wie | als | dass ~ Eşitlik: so … wie
u: Dieses Restaurant ist am ___. | besten | gutsten | bessersten ~ gut → am besten
@ adj | B1 | Adjektivendungen | Sıfat ekleri | Adjective endings | adj
h: Artikel cinsiyeti gösteriyorsa sıfat -e ya da -en alır; göstermiyorsa (ein, artikelsiz) sıfat gösterir: -er, -es. ~ If the article shows the gender, the adjective takes -e or -en; if not, the adjective shows it.
t: Nom. | der alte Mann | die alte Frau | das alte Haus
t: Nom. | ein alter Mann | eine alte Frau | ein altes Haus
t: Akk. | den alten Mann | die alte Frau | das alte Haus
t: Dat. | dem alten Mann | der alten Frau | dem alten Haus
b: Ich habe einen neuen Freund. = Yeni bir arkadaşım var. = I have a new friend.
b: Das ist ein schönes Bild. = Bu güzel bir resim. = That is a nice picture.
u: Das ist ein ___ Hund. | großer | große | großen ~ ein göstermez: der → -er
u: Ich kaufe das ___ Hemd. | blaue | blaues | blauen ~ das gösteriyor → -e
u: Sie trägt einen ___ Rock. | roten | roter | rote ~ Akkusativ eril → -en
u: Wir fahren mit dem ___ Auto. | neuen | neue | neuem ~ Dativ, artikelli → -en
@ neb | B1 | Nebensätze: weil, dass, wenn | Yan cümleler | Subordinate clauses | neb
h: weil, dass, wenn, obwohl, damit, ob: çekimli fiil en sona gider, önüne virgül konur. Yan cümle başta ise ana cümle fiille başlar. ~ The verb goes to the end; there is always a comma.
t: weil | Ich bleibe hier, weil ich müde bin.
t: dass | Ich weiß, dass er morgen kommt.
t: wenn | Wenn es regnet, nehme ich den Bus.
t: obwohl | Er arbeitet, obwohl er krank ist.
b: Ich lerne Deutsch, weil ich in Köln arbeite. = Köln'de çalıştığım için Almanca öğreniyorum. = I am learning German because I work in Cologne.
b: Wenn ich Zeit habe, rufe ich dich an. = Vaktim olursa seni ararım. = If I have time, I will call you.
u: Ich komme nicht, weil ich ___. | krank bin | bin krank | krank sein ~ weil → fiil sonda
u: Ich glaube, dass er ___. | recht hat | hat recht | recht haben ~ dass → fiil sonda
u: Wenn du willst, ___ dir. | helfe ich | ich helfe | helfen ich ~ Yan cümleden sonra hemen fiil
u: Weißt du, ob der Bus schon ___? | gefahren ist | ist gefahren | gefahren hat ~ ob → çekimli fiil en sonda
@ kj | B1 | Der Konjunktiv II | Kibarlık ve hayal | Polite and unreal | kj
h: Kibar rica ve gerçek olmayan durumlar: wäre, hätte, könnte ya da würde + yalın fiil. ~ Polite requests and unreal situations: wäre, hätte, könnte or würde + infinitive.
t: sein | ich wäre | wir wären
t: haben | ich hätte | wir hätten
t: können | ich könnte | wir könnten
t: machen | ich würde machen | wir würden machen
b: Könnten Sie mir bitte helfen? = Bana yardım edebilir misiniz? = Could you help me, please?
b: Wenn ich reich wäre, würde ich reisen. = Zengin olsam gezerdim. = If I were rich, I would travel.
u: Ich ___ gern einen Kaffee. | hätte | habe gern | wäre ~ Kibar sipariş: ich hätte gern
u: Wenn ich Zeit hätte, ___ ich kommen. | würde | werde | wurde ~ würde + yalın fiil
u: An deiner Stelle ___ ich vorsichtig. | wäre | hätte | bin wäre ~ sein → wäre
u: ___ du bitte das Fenster öffnen? | Könntest | Konntest | Könnte ~ Noktalı: kibar rica
@ pas | B1 | Das Passiv | Edilgen | The passive | pas
h: Yapan önemli değilse: werden + Partizip II. Geçmişi: wurde + Partizip. Modal fiille: muss … gemacht werden. ~ werden + past participle. Past: wurde + participle.
t: Präsens | Das Haus wird gebaut.
t: Präteritum | Das Haus wurde 1990 gebaut.
t: Perfekt | Das Haus ist gebaut worden.
t: Modalverb | Das Haus muss gebaut werden.
b: Hier wird Deutsch gesprochen. = Burada Almanca konuşulur. = German is spoken here.
b: Das Auto wurde gestern repariert. = Araba dün tamir edildi. = The car was repaired yesterday.
u: Das Essen ___ gerade gekocht. | wird | ist | hat ~ Şimdiki zaman: wird … gekocht
u: Die Brücke ___ 1950 gebaut. | wurde | wird | war worden ~ Geçmiş: wurde … gebaut
u: Das Auto muss repariert ___. | werden | worden | geworden ~ Modal + Partizip + werden
u: Der Brief ist geschrieben ___. | worden | geworden | werden ~ Perfekt Passiv: worden
@ rel | B1 | Relativsätze | İlgi cümleleri | Relative clauses | rel
h: Artikele benzeyen zamir ismi anlatır: cinsiyeti isimden, hâli kendi cümlesinden alır. Fiil sonda. ~ The pronoun takes its gender from the noun and its case from its own clause. Verb last.
t: Nom. | der | die | das | die (Pl.)
t: Akk. | den | die | das | die
t: Dat. | dem | der | dem | denen
b: Der Mann, der dort steht, ist mein Lehrer. = Orada duran adam öğretmenim. = The man who is standing there is my teacher.
b: Das ist der Film, den ich gesehen habe. = İzlediğim film bu. = That is the film I saw.
u: Die Frau, ___ dort sitzt, ist Ärztin. | die | der | den ~ die Frau, özne → die
u: Der Kuchen, ___ du gebacken hast, schmeckt toll. | den | der | dem ~ Nesne: Akkusativ → den
u: Der Freund, ___ ich helfe, heißt Tom. | dem | den | der ~ helfen + Dativ → dem
u: Die Leute, mit ___ ich arbeite, sind nett. | denen | den | die ~ mit + Dativ çoğul → denen
`;
const LEK_EN = String.raw`
@ be | A1 | I am, you are, he is | Olmak fiili: am, is, are | to be
h: Türkçedeki -im, -sin, -dir ekinin yerini am, is, are tutar. Cümlede hep bulunur. ~ am, is, are
t: I | am | I'm
t: he, she, it | is | he's
t: you, we, they | are | you're
b: I am a student. = Ben öğrenciyim. = I am a student.
b: She is at home. = O evde. = She is at home.
b: Are you ready? = Hazır mısın? = Are you ready?
u: I ___ happy. | am | is | are ~ I → am
u: My mother ___ a teacher. | is | am | are ~ she → is
u: They ___ from Turkey. | are | is | am ~ they → are
u: ___ you tired? | Are | Is | Am ~ Soruda fiil başa geçer.
@ an | A1 | a, an, the | Artikeller | Articles
h: Tek ve belirsiz şeyde a; ünlü sesle başlarsa an. Bilinen şeyde the. ~ a, an, the
t: a | a dog, a car | ünsüz ses
t: an | an apple, an egg | ünlü ses
t: the | the sun, the door | bilinen şey
b: I have a dog. = Bir köpeğim var. = I have a dog.
b: She eats an apple. = Bir elma yiyor. = She eats an apple.
b: The door is open. = Kapı açık. = The door is open.
u: It is ___ orange. | an | a | – ~ orange ünlüyle başlar: an
u: I need ___ pen. | a | an | – ~ pen ünsüzle başlar: a
u: Close ___ window, please. | the | an | – ~ Bilinen pencere: the
@ pl | A1 | One cat, two cats | Çoğul | Plural
h: Çoğulda sona -s gelir. Sayıdan sonra da gelir. Bazıları düzensizdir. ~ plural -s
t: cat | cats | -s
t: box, bus | boxes, buses | -es
t: baby | babies | -y → -ies
t: man, child | men, children | düzensiz
b: I have two cats. = İki kedim var. = I have two cats.
b: The children are playing. = Çocuklar oynuyor. = The children are playing.
u: There are three ___. | boxes | box | boxs ~ box → boxes
u: Two ___, please. | apples | apple | applies ~ Sayıdan sonra -s
u: The ___ are here. | children | childs | childrens ~ child → children
@ ps | A1 | I play, he plays | Geniş zaman | Present simple
h: Her zaman yapılan işler. he, she, it ile fiile -s gelir. Olumsuz ve soru do / does ile. ~ present simple
t: I, you, we, they | play | don't play
t: he, she, it | plays | doesn't play
t: Soru | Do you play? | Does he play?
b: He works in a bank. = Bankada çalışıyor. = He works in a bank.
b: I don't eat meat. = Et yemem. = I don't eat meat.
u: She ___ tea every day. | drinks | drink | drinking ~ she → -s
u: He ___ like coffee. | doesn't | don't | isn't ~ he → doesn't
u: ___ you live here? | Do | Does | Are ~ you → do
u: Does she ___ English? | speak | speaks | speaking ~ does varsa fiil yalın.
@ pc | A1 | I am playing | Şimdiki zaman | Present continuous
h: Tam şu an olan işler: am / is / are + fiil + -ing. ~ am/is/are + -ing
t: I | am | reading
t: he, she, it | is | reading
t: you, we, they | are | reading
b: I am cooking now. = Şu an yemek yapıyorum. = I am cooking now.
b: They are not sleeping. = Uyumuyorlar. = They are not sleeping.
u: She is ___ a book. | reading | read | reads ~ is + -ing
u: We ___ watching TV. | are | is | do ~ we → are
u: Look! It ___ raining. | is | does | are ~ it → is
@ can | A2 | can, must, should | Modal fiiller | Modal verbs
h: Modal fiilden sonra fiil yalın gelir: to yok, -s yok. ~ modal + base verb
t: can | -ebilmek | I can swim.
t: must | -mek zorunda | You must stop.
t: should | -meli (öneri) | You should sleep.
t: may | izin | May I come in?
b: He can speak German. = Almanca konuşabilir. = He can speak German.
b: You shouldn't drive fast. = Hızlı sürmemelisin. = You shouldn't drive fast.
u: She can ___ very well. | dance | dances | to dance ~ Modal + yalın fiil
u: You ___ wear a helmet. It's the law. | must | can to | musts ~ Zorunluluk: must
u: You look ill. You ___ see a doctor. | should | should to | shoulds ~ Öneri: should
@ pa | A2 | I played, I went | Geçmiş zaman | Past simple
h: Düzenli fiillere -ed gelir, düzensizler ezberlenir. Olumsuz ve soru did ile, fiil yalın kalır. ~ past simple
t: play | played | düzenli
t: go | went | düzensiz
t: see, buy | saw, bought | düzensiz
t: Olumsuz, soru | didn't go | Did you go?
b: I went to London last year. = Geçen yıl Londra'ya gittim. = I went to London last year.
b: Did you see him? = Onu gördün mü? = Did you see him?
u: Yesterday I ___ a new car. | bought | buyed | buy ~ buy → bought
u: We didn't ___ to school. | go | went | goed ~ didn't + yalın fiil
u: ___ she call you? | Did | Does | Was ~ Geçmiş soru: did
u: He ___ football on Sunday. | played | plaied | play ~ play → played
@ fu | A2 | will, going to | Gelecek zaman | The future
h: Planlanmış iş: going to. O an verilen karar, söz, tahmin: will. ~ going to / will
t: Plan | I'm going to visit Rome.
t: Karar, söz | I'll help you.
t: Tahmin | It will be cold.
b: I'm going to buy a house. = Ev alacağım (planım var). = I'm going to buy a house.
b: Don't worry, I'll call him. = Merak etme, ben ararım. = Don't worry, I'll call him.
u: We are ___ to move next month. | going | will | go ~ Plan: are going to
u: I think it will ___ tomorrow. | rain | rains | to rain ~ will + yalın fiil
u: The phone is ringing. I ___ answer it. | will | am | going to ~ O anki karar: will
@ pp | B1 | I have seen | Present perfect | Present perfect
h: Zamanı söylenmeyen geçmiş ya da şimdiye uzanan durum: have / has + 3. hâl. ever, never, just, already, since, for ile. ~ have/has + participle
t: I, you, we, they | have | seen
t: he, she, it | has | seen
t: since | 2020'den beri: since 2020
t: for | beş yıldır: for five years
b: I have lived here for ten years. = On yıldır burada yaşıyorum. = I have lived here for ten years.
b: Have you ever been to Berlin? = Hiç Berlin'de bulundun mu? = Have you ever been to Berlin?
u: She ___ already finished. | has | have | is ~ she → has
u: I have never ___ sushi. | eaten | ate | eat ~ eat → eaten
u: We have been here ___ Monday. | since | for | from ~ Başlangıç noktası: since
u: I ___ him yesterday. | saw | have seen | seen ~ yesterday varsa Past simple
`;
const LEK = (() => { const L = []; let c = null, st = null; const paar = v => { const [a, w] = v.split(' ~ '); return [a.split('|').map(x => x.trim()), w || '']; }; for (const raw of ((ZE ? LEK_EN : LEK_DE) + '\n' + (ZE ? LEK2_EN + '\n' + LEK3_EN : LEK2_DE)).split('\n')) { const l = raw.trim(); if (!l) continue; if (l[0] === '@') { const [id, lv, de, tr, en, k] = l.slice(1).split('|').map(x => x.trim()); st = null; c = L.find(x => x.id === id); if (!c) L.push(c = { id, lv, de, tr, en, k, h: ['', ''], t: [], b: [], u: [], f: [], s: [] }); continue; } const v = l.slice(2).trim(); if (l[0] === 'h') c.h = v.split(' ~ '); else if (l[0] === 's') { const [t, a, b] = v.split(' ~ '); c.s.push(st = { t, tr: a, en: b || a, b: [], u: [] }); } else if (l[0] === 't') c.t.push(v.split('|').map(x => x.trim())); else if (l[0] === 'b') { const b = v.split(' = '); if (b.length < 3) b[2] = b[0]; (st || c).b.push(b); NT[b[0]] = NT[b[0]] || (ME ? b[2] : b[1]); } else { const [[q, ...o], w] = paar(v); if (l[0] === 'f') c.f.push({ f: q, r: o[0], w }); else { const u = { q, o, w, s: st }; c.u.push(u); if (st) st.u.push(u); } } }
  if (ME) { const M1 = { '-ebilmek': 'can', '-mek zorunda': 'must', 'izinli olmak': 'be allowed to', 'istemek': 'want', '-meli (başkası istiyor)': 'should (someone wants it)', 'istemek (kibar)': 'would like', '2 (fiil)': '2 (verb)', 'önek + ge': 'prefix + ge', 'ge yok': 'no ge', isim: 'noun', fiil: 'verb', 'sıfat': 'adjective', son: 'end', 'ayrılan fiil': 'separable verb', 'zu yok': 'no zu', 'hem … hem de': 'both … and', 'ne … ne de': 'neither … nor', 'ya … ya da': 'either … or', 'yalnız … değil, … de': 'not only … but also', 'gerçi … ama': 'admittedly … but', 'ne kadar … o kadar': 'the … the' }; for (const l of L) l.t = l.t.map(r => r.map(t => M1[t] || t)); }
  L.sort((a, b) => a.lv < b.lv ? -1 : a.lv > b.lv ? 1 : 0); return KID ? L.filter(x => x.lv === 'A1' && !['v2', 'akk', 'nicht', 'ps', 'pc', 'thr'].includes(x.id)) : L; })();
S.lek = S.lek && typeof S.lek === 'object' ? S.lek : {}; const LK = { on: 0, sch: null, l: null }, lkN = l => ME ? l.en : l.tr;
/* ---------- tahta ---------- */
function lkMal(l, teil) {
  const c = LK.cv = LK.cv || cv(1280, 480, () => { }), g = c.getContext('2d'), F = '"Barlow Semi Condensed",Arial', K = '#f4f7ee', fit = (t, px, max, w = 700) => { let s = px; do { g.font = `${w} ${s}px ${F}`; s -= 2; } while (g.measureText(t).width > max && s > 12); };
  g.fillStyle = '#24523f'; g.fillRect(0, 0, 1280, 480); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .025})`; g.fillRect(rnd(1280), rnd(480), rnd(60, 340), rnd(4, 26)); } g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#ffe28a'; fit(l.de, 54, 1180, 800); g.fillText(l.de, 44, 46); g.fillStyle = '#ffd200'; g.fillRect(44, 80, Math.min(1180, g.measureText(l.de).width), 4);
  const art = t => /^(der|den|dem)\b/.test(t) ? '#9cc9ff' : /^die\b/.test(t) ? '#ff9fcb' : /^das\b/.test(t) ? '#9be8ad' : K;
  if (teil === 'b') { l.b.forEach((b, i) => { g.fillStyle = K; fit(b[0], 48, 1180); g.fillText(b[0], 44, 150 + i * 96); g.fillStyle = '#cfe3d4'; const t = ME ? b[2] : b[1]; if (!(ZE && ME)) { fit(t, 32, 1180, 500); g.fillText(t, 44, 192 + i * 96); } }); }
  else if (teil && teil.q) { g.fillStyle = K; g.textAlign = 'center'; const L = lkZeil(g, teil.q, 1160, F, 60); L.forEach((z, i) => g.fillText(z, 640, 270 + (i - (L.length - 1) / 2) * 78)); }
  else { const R0 = l.t, n = Math.max(...R0.map(r => r.length)), h = Math.min(66, 372 / R0.length), sp = Array.from({ length: n }, (_, j) => Math.max(5, ...R0.map(r => (r[j] || '').length))), su = sp.reduce((a, b) => a + b, 0), X = [44]; sp.forEach((w, j) => X.push(X[j] + 1192 * w / su)); R0.forEach((r, i) => { const y = 106 + i * h; if (i % 2 === 0) { g.fillStyle = '#ffffff10'; g.fillRect(36, y, 1208, h); } r.forEach((t, j) => { const w = r.length < n && j === r.length - 1 ? X[n] - X[j] : X[j + 1] - X[j]; g.fillStyle = art(t); fit(t, Math.min(42, h * .72), w - 18); g.fillText(t, X[j] + 6, y + h / 2 + 1); }); }); }
  if (!LK.tx) { LK.tx = new THREE.CanvasTexture(c); LK.tx.encoding = THREE.sRGBEncoding; LK.tx.anisotropy = 8; LK.m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.2), new THREE.MeshStandardMaterial({ map: LK.tx, roughness: .95, emissiveMap: LK.tx, emissive: 0xffffff, emissiveIntensity: .18 })); scene.add(LK.m); } LK.tx.needsUpdate = true; LK.m.position.set(W.cur.ox - 2, 1.6, -5.94 + .052); LK.m.visible = true; }
function lkZeil(g, t, max, F, px) { g.font = `700 ${px}px ${F}`; const W1 = t.split(' '), L = ['']; for (const w of W1) { const n = L[L.length - 1] ? L[L.length - 1] + ' ' + w : w; if (g.measureText(n).width > max && L[L.length - 1]) L.push(w); else L[L.length - 1] = n; } return L; }
const lkTab = l => `<div class="scroll"><table class="lkt" data-roh>${l.t.map(r => `<tr>${r.map((t, j) => `<td${r.length < Math.max(...l.t.map(x => x.length)) && j === r.length - 1 ? ` colspan="${Math.max(...l.t.map(x => x.length)) - r.length + 1}"` : ''}>${ZE ? esc(t) : col(t)}</td>`).join('')}</tr>`).join('')}</table></div>`;
{ const st = document.createElement('style'); st.textContent = '.lkt{width:100%;border-collapse:collapse;margin:8px 0;font-size:17px;line-height:1.3}.lkt td{border:1px solid #c9d6e6;padding:6px 8px;vertical-align:top}.lkt tr:nth-child(odd){background:#eef4fb}.lkb{display:flex;gap:10px;align-items:center;width:100%;text-align:left;background:#fff;border:2px solid #b9cfe9;border-radius:12px;padding:9px 12px;margin:7px 0;min-height:48px;color:var(--ink);font-size:18px;font-weight:700}.lkb small{display:block;font-weight:500;font-size:16px;color:#4b5563}.lkb svg{width:24px;height:24px;flex:none;fill:none;stroke:#0a4da2;stroke-width:2.2}.lkl{display:block;width:100%;text-align:left;background:#fff;border:2px solid #b9cfe9;border-radius:12px;padding:9px 12px;margin:6px 0;min-height:50px;color:var(--ink);font-size:18px;font-weight:700}.lkl small{display:block;font-weight:500;font-size:16px;color:#4b5563}.lkl i{float:right;font-style:normal;color:#0c7a43}'; document.head.append(st); }
/* ---------- soru havuzu ----------
   u boşluk doldurma, f doğru cümleyi seçme, t cümle kurma, h dinleme, w yazma. Bilinen, yanlış yapılan ve hiç sorulmayan sorular S.lekq'da tutulur. */
S.lekq = S.lekq && typeof S.lekq === 'object' ? S.lekq : {}; for (const l of LEK) { const B = l.B = [...l.b, ...l.s.flatMap(q => q.b)], n = b => b[0].split(' ').length; l.P = [...l.u.map((u, i) => ({ l, k: 'u' + i, u })), ...KID ? [] : l.f.map((f, i) => ({ l, k: 'f' + i, f })), ...B.map((b, i) => ({ l, k: 't' + i, t: b })).filter(q => n(q.t) > 2 && n(q.t) < (KID ? 6 : l.lv === 'A1' ? 9 : 12)), ...B.map((b, i) => ({ l, k: 'h' + i, h: b }))]; }
const lkQ = l => S.lekq[l.id] = S.lekq[l.id] || {}, lkWeiss = l => { const q = S.lekq[l.id]; return q ? l.P.filter(p => q[p.k] === 1).length : 0; };
/* önce sorulmamışlar, sonra yanlış bilinenler, en son bilinenler; türler karışık, kolaydan zora */
function lkRunde(P, n) { const w = p => { const v = lkQ(p.l)[p.k]; return (v === undefined ? 1 : v === 0 ? 0 : 3) + Math.random() * .9; }, G = { u: [], f: [], t: [], h: [] }; for (const p of P) G[p.k[0]].push([w(p), p]); for (const k in G) G[k].sort((a, b) => a[0] - b[0]); const soll = { f: Math.round(n * .16), t: Math.round(n * .2), h: Math.round(n * .16) }, R = [], B1 = new Set(), nimm = (k, z) => { while (z > 0 && G[k].length) { const p = G[k].shift()[1], b = (p.t || p.h || [])[0]; if (b && B1.has(b)) continue; if (b) B1.add(b); R.push(p); z--; } }; for (const k in soll) nimm(k, soll[k]); nimm('u', n - R.length); nimm('t', n - R.length); nimm('h', n - R.length); const S1 = { h: 0, u: 1, f: 2, t: 3 }; return shuffle(R).map((p, i) => [S1[p.k[0]] + i / R.length * 1.5 + Math.random(), p]).sort((a, b) => a[0] - b[0]).map(x => x[1]); }
/* şıkların çevirisi cevabı ele vermesin diye bu sorularda gösterilmez */
const lkOhne = (...a) => { const c = S.set.ctr; S.set.ctr = 0; const r = choose(...a); S.set.ctr = c; return r; };
/* tek soru */
async function lkFrage(p, kopf, w, tipp) {
  const l = p.l, K = t => `${kopf}<div class="who">${t}</div>`, basis = { lvl: l.lv, tr: '' }, st = p.u && p.u.s, en = st ? st.en : l.h[1] || ''; let ok; npcTalk(w); if (p.u) { const u = p.u, ganz = lkVoll(u), it = { ...basis, k: 'lk' + l.id + l.u.indexOf(u), de: ganz, kind: 'q', gap: 1, npc: u.q, o: u.o }; lkMal(l, u); let r; if (tipp && !/…|–| /.test(u.o[0])) r = await lkTipp(p, K, ganz, ME ? en : u.w, w, it); ok = r !== undefined ? r : await lkOhne(K(UT('Boşluğu doldur', 'Fill the gap')) + `<div class="de" data-roh>${esc(u.q)}</div>`, u.o, u.o[0], ganz, ME ? en : u.w, w, it); if (ok) lkMal(l, { q: ganz }); }
  else if (p.f) { const f = p.f; lkMal(l, { q: ZE ? 'Which sentence is right?' : 'Welcher Satz ist richtig?' }); ok = await lkOhne(K(UT('Hangi cümle doğru?', 'Which sentence is right?')), [f.r, f.f], f.r, f.r, ME ? l.h[1] || '' : f.w, w, { ...basis, k: 'lk' + l.id + p.k, de: f.r, kind: 'q' }); if (ok) lkMal(l, { q: f.r }); }
  else if (p.t) { const b = p.t, it = cur = { ...basis, k: 'lk' + l.id + p.k, de: b[0], tr: ME ? b[2] : b[1], kind: 's' }; lkMal(l, { q: it.tr }); ok = await tiles(it, K(ZE ? UT('Cümleyi İngilizce kur', 'Build the sentence') : UT('Cümleyi Almanca kur', 'Build the sentence in German')), 0); }
  else { const b = p.h, o = [b[0], ...shuffle(l.B.filter(x => x[0] !== b[0])).sort((x, y) => Math.abs(x[0].length - b[0].length) - Math.abs(y[0].length - b[0].length)).slice(0, KID ? 1 : 2).map(x => x[0])]; lkMal(l, { q: ZE ? 'Listen!' : 'Hören Sie gut zu!' }); setTimeout(() => LK.on && speak(b[0], w), 250); ok = await choose(K(UT('Dinle: hangi cümleyi duydun?', 'Listen: which sentence did you hear?')) + `<div class="row"><div class="tr" data-roh>${UT('Hoparlöre ikinci basışta yavaş okur.', 'Tap the speaker twice to hear it slowly.')}</div>${spk(b[0], w)}</div>`, o, b[0], b[0], '', w, { ...basis, k: 'lk' + l.id + p.k, de: b[0], tr: ME ? b[2] : b[1], kind: 's' }); }
  const q = lkQ(l); q[p.k] = ok ? 1 : 0; save(); return ok; }
/* yazarak cevap; istenirse şıklara dönülür (undefined) */
async function lkTipp(p, K, ganz, why, w, it) { const u = p.u; open(K(UT('Eksik kelimeyi yaz', 'Type the missing word')) + `<div class="de" data-roh>${esc(u.q)}</div><input id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="___" data-ti><div class="tiles">${(ZE ? [] : ['ä', 'ö', 'ü', 'ß']).map(c => `<button data-c="${c}">${c}</button>`).join('')}</div><button class="go" data-ok>${UT('Kontrol et', 'Check')}</button><button class="go alt" data-opt>${UT('Şıkları göster', 'Show the choices')}</button>`); const t = $('ti'); SB.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { t.value += b.dataset.c; t.focus(); }); const v = await halt(r => { SB.querySelector('[data-ok]').onclick = () => t.value.trim() && r(t.value); SB.querySelector('[data-opt]').onclick = () => r(null); t.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter' && t.value.trim()) r(t.value); }; }); t.blur(); if (v === null) return undefined; SB.querySelectorAll('[data-ok],[data-opt]').forEach(b => b.remove()); t.disabled = true; const ok = norm(v) === norm(u.o[0]) || norm(v) === norm(ganz); await feedback(ok, ganz, why, w, it, ok ? '' : v); return ok; }
/* bir dizi soru: yanlışlar birkaç soru sonra bir kez daha gelir */
async function lkReihe(L, titel, w, lv) { const n = L.length, Q = L.map(p => [p, 0]), falsch = []; let ok = 0, i = 0; const schreib = KID || lv === 'A1' ? 0 : lv === 'A2' ? 2 : 4; let nu = 0; const us = L.filter(p => p.u).length; while (Q.length) { const [p, zwei] = Q.shift(); if (!zwei) i++; if (p.u && !zwei) nu++; const kopf = `<div class="bar"><i style="width:${(i - 1) / n * 100}%"></i></div><div class="tr" data-roh>${esc(titel)}, ${zwei ? UT('tekrar', 'again') : `${i}/${n}`}</div>`, r = await lkFrage(p, kopf, w, !zwei && p.u && nu > us - schreib); if (zwei) continue; if (r) ok++; else { falsch.push(p); Q.splice(Math.min(3, Q.length), 0, [p, 1]); } } return { ok, n, falsch }; }
const lkN1 = lv => KID ? 6 : lv === 'A1' ? 10 : lv === 'A2' ? 12 : 14, lkStufe = (ok, n) => ok >= n * .92 ? 3 : ok >= n * .7 ? 2 : ok >= n * .4 ? 1 : 0;
const LKO = [['Das üben wir noch einmal.', 'We will practise that again.', 'Bunu bir daha çalışalım.'], ['Gut! Aber da geht noch mehr.', 'Good! But you can do better.', 'İyi! Ama daha iyisini yapabilirsin.'], ['Sehr gut gemacht!', 'Very well done!', 'Çok iyi!'], ['Ausgezeichnet!', 'Excellent!', 'Mükemmel!']], lkSterne = st => `<div style="text-align:center;font-size:44px;color:#e0a400" data-roh>${'★'.repeat(st)}<span style="color:#cbd5e1">${'★'.repeat(3 - st)}</span></div>`;
{ const st = document.createElement('style'); st.textContent = '.lkv{display:flex;gap:8px;margin:8px 0}.lkv button{flex:1;min-height:50px;border-radius:12px;background:#eaf1fa;border:2px solid #b9cfe9;color:var(--ink);font-weight:800;font-size:20px;line-height:1.1}.lkv button small{display:block;font-size:14px;font-weight:600;color:#4b5563}.lkv button.an{background:var(--blau);border-color:var(--blau);color:#fff}.lkv button.an small{color:#dbeafe}.lkl u{display:block;height:6px;border-radius:3px;background:#dbe5f0;margin-top:6px;text-decoration:none;overflow:hidden}.lkl u b{display:block;height:100%;background:#0c7a43}.lkl.tip{background:#fff6cf;border-color:#e0b400}.lkh{font-size:18px;line-height:1.4;margin:6px 0 8px}'; document.head.append(st); }
/* ---------- ders ---------- */
const lkStern = v => v ? '★'.repeat(v) + '☆'.repeat(3 - v) : '';
function unterricht() {
  const w = 'lehrerin', K = esc(PEOPLE.lehrerin.name), n = npcs[w], p0 = [n.x, n.z, n.home]; let stufe = LEK.some(l => l.lv === echtLv()) ? echtLv() : LEK[LEK.length - 1].lv; if (KID) stufe = 'A1';
  const vorn = l => { faceCam(w); face = null; LK.on = 1; LK.l = l; n.inn = 0; n.x = W.cur.ox + .35; n.z = -5; n.h = n.home = -.35; n.v = 0; }, knB = (B, t) => `<div class="tr" data-roh>${UT('Dinlemek için cümleye dokun, sonra sen de söyle.', 'Tap a sentence to hear it, then say it yourself.')}</div>${B.map((b, i) => `<button class="lkb" data-roh data-b="${i}">${SPK}<span>${ZE ? esc(b[0]) : col(b[0])}<small>${esc(ME ? b[2] : b[1])}</small></span></button>`).join('')}<button class="go" data-n>${t}</button>`, bindB = B => { SB.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { npcTalk(w); speak(B[b.dataset.b][0], w); }); setTimeout(() => LK.on && SB.querySelector('[data-b]') && speak(B[0][0], w), 350); };
  const reihe = async (L, titel, lv) => { const r = await lkReihe(L, titel, w, lv); LK.on = 0; faceCam(w); return r; };
  /* anlatım: kural, örnekler, sonra her adımda açıklama + örnek + iki soru */
  const erklaeren = async l => { vorn(l); lkMal(l); npcTalk(w); speak(ZE ? `Today we learn: ${l.de}.` : `Unser Thema heute: ${l.de}.`, w); const mehr = !ZE && !ME && l.k && KONU[l.k], N = l.s.length; open(`<div class="who">${K}</div><div class="de" data-roh>${esc(l.de)}</div><p class="lkh" data-roh>${esc(ME ? l.h[1] || l.h[0] : l.h[0])}</p>${lkTab(l)}${mehr ? konuBox(l.k) : ''}<button class="go" data-n>${UT('Örneklere geç', 'Examples')}</button>`); gAlles(SB, 'td'); await tap('[data-n]');
    lkMal(l, 'b'); npcTalk(w); open(`<div class="who">${K}</div>` + knB(l.b, UT(`Adım 1/${N}`, `Step 1/${N}`))); bindB(l.b); await tap('[data-n]');
    for (let i = 0; i < N; i++) { const s = l.s[i]; lkMal({ ...l, b: s.b }, 'b'); npcTalk(w); open(`<div class="who" data-roh>${UT('Adım', 'Step')} ${i + 1}/${N}</div>${ME ? '' : `<div class="de" data-roh style="font-size:20px">${esc(s.t)}</div>`}<p class="lkh" data-roh>${esc(ME ? s.en : s.tr)}</p>` + knB(s.b, UT('İki soruyla dene', 'Try two questions'))); bindB(s.b); gAlles(SB, 'td'); await tap('[data-n]'); const P = l.P.filter(p => p.u && p.u.s === s); for (const p of lkRunde(P, 2)) await lkFrage(p, `<div class="tr" data-roh>${UT('Adım', 'Step')} ${i + 1}/${N}</div>`, w); } };
  /* alıştırma turu ve sonucu */
  const ueben = async l => { for (; ;) { vorn(l); const r = await reihe(lkRunde(l.P, lkN1(l.lv)), lkN(l), l.lv), st = lkStufe(r.ok, r.n), alt = S.lek[l.id] || 0; S.lek[l.id] = Math.max(alt, st); const geld = (st > alt ? (st - alt) * 4 : 0) + Math.round(r.ok / 3); earn(geld); save(); const o = LKO[st], wi = lkWeiss(l); open(frag(w, ...o) + lkSterne(st) + `<p style="text-align:center;font-size:18px" data-roh>${UT(`${r.n} sorudan ${r.ok} doğru`, `${r.ok} of ${r.n} right`)}${geld ? `, +${geld} €` : ''}<br>${UT(`Bu konuda ${l.P.length} sorudan ${wi} tanesini biliyorsun`, `You know ${wi} of ${l.P.length} questions on this topic`)}</p>${r.falsch.length ? `<div class="why" data-roh><b>${UT('Bunlara bir daha bak', 'Look at these again')}</b>${r.falsch.slice(0, 5).map(p => `<br>${esc(p.u ? lkVoll(p.u) : p.f ? p.f.r : (p.t || p.h)[0])}`).join('')}</div>` : ''}<button class="go" data-k="m">${wi < l.P.length ? UT('Yeni sorularla devam', 'More questions') : UT('Bir tur daha', 'One more round')}</button><button class="go alt" data-k="e">${UT('Konuyu yeniden anlat', 'Explain it again')}</button><button class="go alt" data-k="w">${UT('Başka konu', 'Another topic')}</button>`); speak(ZE ? o[1] : o[0], w); const k = (await tap('[data-k]')).dataset.k; if (k === 'w') return; if (k === 'e') await erklaeren(l); } };
  /* seviye testi: o seviyenin bütün konularından karışık */
  const pruefen = async lv => { const T = LEK.filter(l => l.lv === lv), N = KID ? 10 : 20, G = shuffle(T).map(l => lkRunde(l.P.filter(p => p.u || p.f), 4)), L = []; for (let i = 0; L.length < N && i < 4; i++) for (const g of G) if (g[i] && L.length < N) L.push(g[i]); vorn(T[0]); const r = await reihe(L, UT(`${lv} testi`, `${lv} test`), lv), st = lkStufe(r.ok, r.n), schwach = [...new Set(r.falsch.map(p => p.l))].slice(0, 4), alt = S.lek['test' + lv] || 0; S.lek['test' + lv] = Math.max(alt, st); const geld = r.ok; earn(geld); save(); const o = LKO[st]; open(frag(w, ...o) + lkSterne(st) + `<p style="text-align:center;font-size:18px" data-roh>${UT(`${r.n} sorudan ${r.ok} doğru`, `${r.ok} of ${r.n} right`)}, +${geld} €</p>${schwach.length ? `<div class="tr" data-roh>${UT('Şu konulara yeniden çalış:', 'Practise these topics again:')}</div>` + schwach.map(l => `<button class="lkl" data-roh data-k="${l.id}">${esc(l.de)}<small>${esc(lkN(l))}</small></button>`).join('') : ''}<button class="go alt" data-k="">${UT('Konu listesi', 'All topics')}</button>`); speak(ZE ? o[1] : o[0], w); };
  let SBk = ''; const wahl = async s => SBk = (await tap(s)).dataset.k; return wgLauf(async () => {
    let gleich = null; for (; ;) {
      let l = gleich; gleich = null; if (!l) { LK.on = 0; if (LK.m) LK.m.visible = false; n.x = p0[0]; n.z = p0[1]; faceCam(w); let erst = 1; for (; ;) { const T = LEK.filter(x => x.lv === stufe), tip = T.find(x => (S.lek[x.id] || 0) < 2), LVS = [...new Set(LEK.map(x => x.lv))], ges = T.reduce((a, x) => a + x.P.length, 0), da = T.reduce((a, x) => a + lkWeiss(x), 0); open(frag(w, KID ? 'Was möchtest du heute lernen?' : 'Was möchten Sie heute lernen?', 'What would you like to learn today?', 'Bugün ne öğrenmek istersin?') + (LVS.length > 1 ? `<div class="lkv" data-roh>${LVS.map(v => `<button data-l="v${v}" class="${v === stufe ? 'an' : ''}">${v}${v === echtLv() ? `<small>${UT('Seviyen', 'Your level')}</small>` : ''}</button>`).join('')}</div>` : '') + `<div class="tr" data-roh>${UT(`${T.length} konu, ${ges} soru, ${da} tanesini biliyorsun`, `${T.length} topics, ${ges} questions, you know ${da}`)}</div>` + T.map(x => `<button class="lkl${x === tip ? ' tip' : ''}" data-roh data-l="${LEK.indexOf(x)}"><i>${lkStern(S.lek[x.id])}</i>${esc(x.de)}<small>${esc(lkN(x))}${x === tip ? `, ${UT('sıradaki konu', 'next topic')}` : ''}</small><u><b style="width:${lkWeiss(x) / x.P.length * 100}%"></b></u></button>`).join('') + `<button class="go" data-l="t">${UT(`${stufe} testi: ${KID ? 10 : 20} karışık soru`, `${stufe} test: ${KID ? 10 : 20} mixed questions`)} ${lkStern(S.lek['test' + stufe])}</button><button class="go alt" data-l="x">${UT('Dersten çık', 'Leave the class')}</button>`); if (erst) speak(ZE ? 'What would you like to learn today?' : KID ? 'Was möchtest du heute lernen?' : 'Was möchten Sie heute lernen?', w); erst = 0; const c = (await tap('[data-l]')).dataset.l; if (c === 'x') return; if (c[0] === 'v') { stufe = c.slice(1); continue; } if (c === 't') { SBk = ''; const x = await pruefenW(stufe); if (x) { l = x; break; } continue; } l = LEK[+c]; break; } }
      /* konu sayfası */ vorn(l); lkMal(l); const wi = lkWeiss(l); open(`<div class="who" data-roh>${l.lv} ${lkStern(S.lek[l.id])}</div><div class="de" data-roh>${esc(l.de)}</div><div class="tr" data-roh>${esc(lkN(l))}</div><p class="lkh" data-roh>${UT(`${l.s.length} adım anlatım, ${l.B.length} örnek cümle, ${l.P.length} soru. ${wi} tanesini biliyorsun.`, `${l.s.length} steps, ${l.B.length} example sentences, ${l.P.length} questions. You know ${wi}.`)}</p><button class="go" data-k="e">${UT('Konuyu anlat', 'Explain the topic')}</button><button class="go" data-k="u">${UT('Alıştırma yap', 'Practise')}</button><button class="go alt" data-k="z">${UT('Konu listesi', 'All topics')}</button>`); await wahl('[data-k]'); if (SBk === 'z') continue; if (SBk === 'e') await erklaeren(l); await ueben(l);
    }
    async function pruefenW(lv) { const T = LEK.filter(l => l.lv === lv); const x = await (async () => { await pruefen(lv); await wahl('[data-k]'); return T.find(q => q.id === SBk); })(); return x; }
  }, () => { LK.on = 0; if (LK.m) LK.m.visible = false; n.inn = 1; n.x = p0[0]; n.z = p0[1]; n.home = p0[2]; }); }
/* boşluk doldurulmuş tam cümle; iki parçalı cevap iki boşluğa girer */
const lkVoll = u => { const a = u.o[0]; if (a === '–') return u.q.replace(/___ ?/, ''); if ((u.q.match(/___/g) || []).length > 1) { const T1 = a.split(' … '); let i = 0; return u.q.replace(/___/g, () => T1[i++] || ''); } return u.q.replace('___', a); };
{ const c = camera; camera = dt => { c(dt); const an = LK.on && W.in === 'schule'; if (LK.bv !== an) { LK.bv = an; bBau.style.visibility = an ? 'hidden' : ''; } if (!an) return; const ox = W.cur.ox - 2, hoch = innerHeight > innerWidth, asp = innerWidth / innerHeight, hv = Math.tan(cam.fov * Math.PI / 360), d = hoch ? clamp(1.85 / (hv * asp), 3, 6.6) : clamp(5 / (hv * asp), 3.6, 6.6); me.o.visible = false; const lx = hoch ? 0 : d * hv * asp * .6; cam.position.set(ox + lx, 1.75, -5.9 + d); cam.lookAt(ox + lx, hoch ? 1.6 - d * hv * .38 : 1.6 + d * hv * .12, -5.9); }; camera.r = c.r; }
TALKX['schule|lehrerin'] = [[['Ich möchte etwas lernen.', 'I would like a lesson.', 'Ders almak istiyorum'], unterricht]];
