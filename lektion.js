/* Okul derslerinin ayrıntılı içeriği: adım adım anlatım, örnekler ve soru havuzu.
   @ kimlik [| seviye | başlık | tr | en | konu]   (yalnız kimlik: schule.js'teki derse ek)
   s: adım başlığı ~ açıklama ~ explanation   b: örnek = tr = en   u: boşluklu cümle | doğru | yanlış | yanlış ~ neden   f: hatalı cümle | doğrusu ~ neden
   h, t: yeni derslerin özeti ve tablosu (schule.js'teki gibi) */
const LEK2_DE = String.raw`
@ art
s: -ung, -heit, -keit: die ~ Bazı sonlar artikeli ele verir. -ung, -heit, -keit, -schaft, -tion ile biten her isim die alır. -e ile bitenlerin çoğu da die. ~ Some endings give the article away: -ung, -heit, -keit, -schaft, -tion are always die, and most nouns in -e.
b: Die Wohnung ist klein. = Ev küçük. = The flat is small.
b: Die Schule beginnt um acht. = Okul sekizde başlıyor. = School starts at eight.
b: Die Lampe ist kaputt. = Lamba bozuk. = The lamp is broken.
u: ___ Wohnung hat drei Zimmer. | Die | Der | Das ~ -ung → die
u: ___ Straße ist lang. | Die | Der | Das ~ -e ile bitenlerin çoğu die
u: ___ Rechnung, bitte! | Die | Der | Das ~ -ung → die
s: -chen, -lein: das ~ Küçültme ekleri -chen ve -lein her zaman das yapar, kişi kadın bile olsa: das Mädchen. Yabancı kökenli -um ve -ment da çoğunlukla das. ~ The endings -chen and -lein always make the noun das, even for a girl: das Mädchen. -um and -ment are mostly das too.
b: Das Mädchen lacht. = Kız gülüyor. = The girl is laughing.
b: Das Brötchen ist frisch. = Küçük ekmek taze. = The bread roll is fresh.
u: ___ Brötchen kostet fünfzig Cent. | Das | Der | Die ~ -chen → das
u: ___ Museum ist heute zu. | Das | Der | Die ~ -um → das
u: ___ Zentrum ist nicht weit. | Das | Die | Der ~ -um → das
s: Günler, aylar, içkiler: der ~ Günler, aylar, mevsimler, hava olayları ve alkollü içkiler der alır (istisna: das Bier). Erkek kişiler de der. ~ Days, months, seasons, weather and alcoholic drinks are der (except das Bier). Male persons are der too.
b: Der Montag ist lang. = Pazartesi uzun geçer. = Monday is long.
b: Der Regen ist kalt. = Yağmur soğuk. = The rain is cold.
b: Der Sommer ist warm. = Yaz sıcaktır. = The summer is warm.
u: ___ Winter ist kalt. | Der | Die | Das ~ Mevsimler der
u: ___ Bier ist kalt. | Das | Der | Die ~ İstisna: das Bier
u: ___ Freitag ist frei. | Der | Die | Das ~ Günler der
u: ___ Lehrer heißt Herr Klein. | Der | Die | Das ~ Erkek kişi: der
f: Der Mädchen ist nett. | Das Mädchen ist nett. ~ -chen her zaman das
f: Das Sonne scheint. | Die Sonne scheint. ~ die Sonne
f: Die Tisch ist neu. | Der Tisch ist neu. ~ der Tisch
@ ein
s: Yeni şey ein, bilinen şey der ~ Bir şeyden ilk kez söz ederken ein, ikinci kez söz ederken der, die, das kullanılır. ~ First mention: ein / eine. Second mention: der / die / das.
b: Da ist ein Hund. Der Hund ist groß. = Orada bir köpek var. Köpek büyük. = There is a dog. The dog is big.
b: Ich habe eine Tasche. Die Tasche ist rot. = Bir çantam var. Çanta kırmızı. = I have a bag. The bag is red.
u: Da steht ein Auto. ___ Auto ist rot. | Das | Ein | Die ~ İkinci kez: artık belli
u: Hier ist ___ Park. Der Park ist schön. | ein | der | eine ~ İlk kez söz ediliyor
u: Wir haben ___ Katze. Die Katze heißt Mimi. | eine | die | ein ~ İlk kez, die Katze → eine
s: kein: isim olumsuzu ~ ein'in olumsuzu kein'dir. Artikelsiz isimlerde ve çoğulda da kein gelir: keine Kinder, kein Geld. ~ The negative of ein is kein. Use it with nouns without an article and in the plural too: keine Kinder, kein Geld.
b: Ich habe kein Geld. = Param yok. = I have no money.
b: Wir haben keine Kinder. = Çocuğumuz yok. = We have no children.
b: Das ist keine gute Idee. = Bu iyi bir fikir değil. = That is not a good idea.
u: Ich trinke ___ Milch. | keine | nicht | kein ~ İsim olumsuzu; die Milch → keine
u: Er hat ___ Zeit. | keine | nicht | kein ~ die Zeit → keine
u: Wir haben ___ Brot mehr. | kein | keine | nicht ~ das Brot → kein
u: Hier sind ___ Stühle. | keine | kein | nicht ~ Çoğul → keine
s: Artikelsiz isimler ~ Meslek, uyruk ve miktarı belli olmayan yiyeceklerde artikel konmaz: Ich bin Lehrer. Ich trinke Tee. ~ No article with jobs, nationalities and unspecified amounts: Ich bin Lehrer. Ich trinke Tee.
b: Sie ist Ärztin. = O doktor. = She is a doctor.
b: Zum Frühstück esse ich Brot. = Kahvaltıda ekmek yerim. = I eat bread for breakfast.
u: Mein Vater ist ___. | Koch | ein Koch | der Koch ~ Meslekte artikel yok
f: Ich bin ein Student. | Ich bin Student. ~ Meslek ve öğrencilikte artikel yok
f: Ich habe nicht Auto. | Ich habe kein Auto. ~ İsim olumsuzu kein
f: Das ist ein Tasche. | Das ist eine Tasche. ~ die Tasche → eine
@ prs
s: Kökü bul, eki tak ~ lernen → lern-. Ekler: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en. Mastar neyse wir ve Sie de odur. ~ lernen → lern-. Endings: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en. wir and Sie look like the infinitive.
b: Ich komme aus der Türkei. = Türkiye'den geliyorum. = I come from Turkey.
b: Wir wohnen in Neustadt. = Neustadt'ta oturuyoruz. = We live in Neustadt.
b: Trinken Sie Kaffee? = Kahve içer misiniz? = Do you drink coffee?
u: ___ Sie hier? | Wohnen | Wohnt | Wohnst ~ Sie → -en
u: Mein Bruder ___ in Wien. | lebt | lebe | lebst ~ er → -t
u: Die Kinder ___ Musik. | hören | hört | höre ~ sie (çoğul) → -en
u: ___ ihr Deutsch? | Lernt | Lernst | Lernen ~ ihr → -t
s: -t ve -d'den sonra -e ~ Kök -t ya da -d ile biterse söylemek kolay olsun diye araya e girer: du arbeitest, er findet. ~ If the stem ends in -t or -d, add an e: du arbeitest, er findet.
b: Er arbeitet im Büro. = Ofiste çalışıyor. = He works in an office.
b: Findest du das gut? = Bunu iyi buluyor musun? = Do you like that?
u: Lena ___ auf den Bus. | wartet | wartt | wartest ~ wart- + e + t
u: Du ___ zu viel. | arbeitest | arbeitst | arbeitet ~ arbeit- + e + st
u: Das ___ neun Euro. | kostet | kost | kosten ~ kost- + e + t
s: Ünlüsü değişen fiiller ~ Bazı fiillerde yalnız du ve er/sie/es'te ünlü değişir: e → i (sprechen, essen, geben), e → ie (sehen, lesen), a → ä (fahren, schlafen). ~ In some verbs the vowel changes for du and er/sie/es only: e → i (essen), e → ie (sehen), a → ä (fahren).
b: Er spricht drei Sprachen. = Üç dil konuşuyor. = He speaks three languages.
b: Fährst du mit dem Auto? = Arabayla mı gidiyorsun? = Are you going by car?
b: Sie liest ein Buch. = Kitap okuyor. = She is reading a book.
u: Er ___ gern Pizza. | isst | esst | esse ~ essen: e → i
u: Der Bus ___ um zehn Uhr. | fährt | fahrt | fahren ~ fahren: a → ä
u: ___ du das Haus dort? | Siehst | Sehst | Sieht ~ sehen: e → ie
u: Das Baby ___. | schläft | schlaft | schlafe ~ schlafen: a → ä
u: Ihr ___ sehr gut Deutsch. | sprecht | spricht | sprichst ~ ihr'de ünlü değişmez
f: Er sprecht Deutsch. | Er spricht Deutsch. ~ e → i
f: Du arbeitst viel. | Du arbeitest viel. ~ Araya e girer
f: Wir wohnt in Berlin. | Wir wohnen in Berlin. ~ wir → -en
@ sh1
s: sein: kimlik, yer, durum ~ Ad, meslek, uyruk, yaş, yer ve duygu sein ile söylenir: Ich bin Ali. Ich bin müde. Ich bin zu Hause. ~ Use sein for name, job, nationality, age, place and feelings.
b: Mein Name ist Ali. = Adım Ali. = My name is Ali.
b: Sind Sie verheiratet? = Evli misiniz? = Are you married?
b: Ihr seid sehr nett. = Çok naziksiniz. = You are very kind.
u: Wo ___ du? | bist | hast | ist ~ Yer: sein, du bist
u: Meine Eltern ___ in der Türkei. | sind | haben | ist ~ Çoğul: sind
u: Ihr ___ zu spät. | seid | sind | habt ~ ihr seid
u: Das Essen ___ kalt. | ist | hat | bin ~ Durum: ist
s: haben: sahiplik ve bazı duygular ~ Türkçedeki "var" çoğunlukla haben ile söylenir. Hunger, Durst, Angst, Zeit, Fieber de haben ister. ~ haben means to have. Hunger, Durst, Angst, Zeit, Fieber take haben as well.
b: Hast du Geschwister? = Kardeşin var mı? = Do you have brothers or sisters?
b: Sie hat Angst vor Hunden. = Köpeklerden korkar. = She is afraid of dogs.
b: Wir haben heute frei. = Bugün izinliyiz. = We are off today.
u: Ich ___ Durst. | habe | bin | hat ~ Durst haben
u: Das Kind ___ Fieber. | hat | ist | habt ~ Fieber haben
u: ___ ihr morgen Zeit? | Habt | Seid | Haben ~ ihr habt
u: Wir ___ zwei Hunde. | haben | sind | habt ~ Sahiplik
u: Meine Schwester ___ Angst. | hat | ist | haben ~ Angst haben
f: Ich bin Hunger. | Ich habe Hunger. ~ Hunger haben
f: Ich habe zwanzig Jahre alt. | Ich bin zwanzig Jahre alt. ~ Yaş sein ile
f: Ihr sind müde. | Ihr seid müde. ~ ihr seid
@ plu
s: En sık üç ek ~ -e ile biten die isimleri -n alır (die Lampe, die Lampen). Kısa der isimleri çoğu kez -e alır (der Tisch, die Tische). Yabancı kelimeler -s alır (das Auto, die Autos). ~ die-nouns in -e add -n. Short der-nouns often add -e. Foreign words add -s.
b: Die Blumen sind schön. = Çiçekler güzel. = The flowers are beautiful.
b: Drei Tage sind genug. = Üç gün yeter. = Three days are enough.
b: Die Hotels sind voll. = Oteller dolu. = The hotels are full.
u: Zwei ___ sind kaputt. | Tassen | Tasses | Tasse ~ die Tasse → die Tassen
u: Die Woche hat sieben ___. | Tage | Tagen | Tags ~ der Tag → die Tage
u: Die ___ sind teuer. | Handys | Handyen | Handy ~ Yabancı kelime: -s
u: Ich nehme zwei ___. | Flaschen | Flasches | Flasche ~ die Flasche → -n
s: Umlaut alanlar ~ a, o, u çoğulda çoğu kez ä, ö, ü olur: der Apfel, die Äpfel; das Buch, die Bücher; die Stadt, die Städte. ~ a, o, u often become ä, ö, ü: der Apfel, die Äpfel; das Buch, die Bücher.
b: Die Bücher liegen auf dem Tisch. = Kitaplar masanın üstünde. = The books are on the table.
b: Meine Brüder wohnen in Köln. = Erkek kardeşlerim Köln'de oturuyor. = My brothers live in Cologne.
u: Er liest viele ___. | Bücher | Buche | Buchs ~ das Buch → die Bücher
u: Deutschland hat schöne ___. | Städte | Stadte | Stadten ~ die Stadt → die Städte
u: Hier stehen alte ___. | Häuser | Hause | Hausen ~ das Haus → die Häuser
u: Die ___ sind hoch. | Bäume | Baume | Bäumes ~ der Baum → die Bäume
s: Değişmeyenler ~ -er, -el, -en ile biten der ve das isimleri çoğulda ek almaz: der Lehrer, die Lehrer; das Zimmer, die Zimmer. Kadın meslekleri: -in → -innen. ~ der and das nouns in -er, -el, -en do not change. Female jobs: -in → -innen.
b: Die Wohnung hat drei Zimmer. = Evin üç odası var. = The flat has three rooms.
b: Die Lehrerinnen sind nett. = Kadın öğretmenler nazik. = The teachers are kind.
u: Das Hotel hat fünfzig ___. | Zimmer | Zimmers | Zimmern ~ -er: değişmez
u: Zwei ___ arbeiten hier. | Ärztinnen | Ärztins | Ärztinen ~ -in → -innen
f: Ich habe zwei Kindern. | Ich habe zwei Kinder. ~ das Kind → die Kinder
f: Das Bücher sind neu. | Die Bücher sind neu. ~ Çoğulda hep die
f: Drei Lehrers kommen. | Drei Lehrer kommen. ~ -er: ek yok
@ akk
s: Özne mi, nesne mi? ~ İşi yapan Nominativ, işin yapıldığı şey Akkusativ'tir. Sor: kim yapıyor? (wer), neyi, kimi? (was, wen). ~ The doer is nominative, the thing it is done to is accusative. Ask: who does it, and what or whom?
b: Der Mann sieht den Hund. = Adam köpeği görüyor. = The man sees the dog.
b: Der Hund sieht den Mann. = Köpek adamı görüyor. = The dog sees the man.
u: Der Junge isst ___ Apfel. | den | der | dem ~ Neyi yiyor? Akkusativ
u: ___ Bus kommt gleich. | Der | Den | Dem ~ Gelen otobüs: özne
u: Sie trinkt ___ Saft. | den | der | das ~ der Saft → den
u: Ich suche ___ Schlüssel. | den | der | dem ~ der Schlüssel → den
s: ein, kein, mein de değişir ~ Eril tekilde -en gelir: einen, keinen, meinen, deinen. Dişil, nötr ve çoğul değişmez. ~ In the masculine singular they take -en: einen, keinen, meinen. Feminine, neuter and plural stay the same.
b: Ich habe keinen Hunger. = Aç değilim. = I am not hungry.
b: Kennst du meinen Bruder? = Kardeşimi tanıyor musun? = Do you know my brother?
b: Er sucht seine Brille. = Gözlüğünü arıyor. = He is looking for his glasses.
u: Ich finde ___ Pass nicht. | meinen | mein | meine ~ der Pass → meinen
u: Wir haben ___ Garten. | keinen | kein | keine ~ der Garten → keinen
u: Sie liebt ___ Tochter. | ihre | ihren | ihr ~ die Tochter: değişmez
u: Möchten Sie ___ Salat? | einen | ein | eine ~ der Salat → einen
s: für, ohne, durch, gegen, um ~ Bu beş edattan sonra hep Akkusativ gelir. es gibt de Akkusativ ister. ~ These five prepositions always take the accusative. So does es gibt.
b: Das Geschenk ist für den Lehrer. = Hediye öğretmen için. = The present is for the teacher.
b: Ohne meinen Kaffee geht nichts. = Kahvem olmadan olmaz. = Nothing works without my coffee.
b: Es gibt hier einen Supermarkt. = Burada bir süpermarket var. = There is a supermarket here.
u: Das ist für ___ Vater. | meinen | mein | meinem ~ für + Akkusativ
u: Gibt es hier ___ Bahnhof? | einen | ein | einem ~ es gibt + Akkusativ
u: Wir gehen durch ___ Park. | den | der | dem ~ durch + Akkusativ
u: Ich trinke Tee ohne ___. | Zucker | den Zuckern | des Zuckers ~ Miktar yok: artikelsiz
f: Ich kaufe der Käse. | Ich kaufe den Käse. ~ der Käse → den Käse
f: Es gibt ein Aufzug. | Es gibt einen Aufzug. ~ der Aufzug → einen
f: Den Hund schläft. | Der Hund schläft. ~ Özne: Nominativ
@ mod
s: ich ve er aynıdır ~ Modal fiillerde ich ile er/sie/es aynıdır ve ek almaz: ich kann, er kann; ich muss, sie muss. Ünlü tekilde değişir. ~ With modals ich and er/sie/es are the same and have no ending: ich kann, er kann.
b: Sie kann sehr gut kochen. = Çok iyi yemek yapar. = She can cook very well.
b: Er muss heute arbeiten. = Bugün çalışması gerek. = He has to work today.
u: Er ___ nicht kommen. | kann | kannt | könnt ~ er kann, -t yok
u: Meine Tochter ___ Ärztin werden. | will | willt | wollt ~ sie will
u: Ihr ___ hier warten. | müsst | musst | müssen ~ ihr müsst
u: ___ ich kurz telefonieren? | Darf | Darfe | Dürfen ~ ich darf
s: Fiil sona gider ~ Modal ikinci sırada, asıl fiil mastar olarak en sonda. Araya her şey girer: Ich muss morgen um sechs Uhr aufstehen. ~ The modal is second, the main verb is an infinitive at the very end.
b: Ich muss morgen früh aufstehen. = Yarın erken kalkmam gerek. = I have to get up early tomorrow.
b: Kannst du mir das Salz geben? = Tuzu verebilir misin? = Can you pass me the salt?
u: Wir müssen heute Brot ___. | kaufen | kauft | zu kaufen ~ Yalın fiil, en sonda
u: Willst du mit mir ins Kino ___? | gehen | gehst | zu gehen ~ Yalın fiil
u: Das Kind kann schon ___. | lesen | liest | zu lesen ~ Yalın fiil
s: müssen, sollen, dürfen farkı ~ müssen: zorundayım. sollen: başkası istiyor. nicht dürfen: yasak. nicht müssen: gerek yok. ~ müssen: have to. sollen: someone else wants it. nicht dürfen: forbidden. nicht müssen: no need.
b: Du musst nicht kommen. = Gelmene gerek yok. = You don't have to come.
b: Man darf hier nicht parken. = Burada park etmek yasak. = You must not park here.
b: Ich soll dich von Anna grüßen. = Anna sana selam söyledi. = Anna asked me to say hello.
u: Kinder ___ keinen Alkohol trinken. | dürfen | darf | dürft ~ Yasak: nicht dürfen
u: Mama sagt, ich ___ mein Zimmer aufräumen. | soll | will | darf ~ Başkasının isteği
u: Morgen ist Sonntag. Du ___ nicht arbeiten. | musst | darfst | kannst ~ Gerek yok
u: Ich habe Durst. Ich ___ gern ein Wasser. | möchte | muss | soll ~ Kibar istek
f: Ich muss gehen nach Hause. | Ich muss nach Hause gehen. ~ Fiil en sona
f: Er kannt schwimmen. | Er kann schwimmen. ~ Ek yok
f: Ich will zu schlafen. | Ich will schlafen. ~ zu gelmez
@ v2
s: Başa ne gelirse gelsin fiil ikinci ~ Başta özne, zaman ya da yer olabilir. Hemen ardından çekimli fiil gelir, özne fiilin arkasına kayar. ~ Whatever comes first, the verb is second and the subject moves behind it.
b: Am Wochenende schlafe ich lange. = Hafta sonu uzun uyurum. = At the weekend I sleep late.
b: Hier wohnt meine Tante. = Teyzem burada oturuyor. = My aunt lives here.
u: Jetzt ___ nach Hause. | gehe ich | ich gehe | gehen ich ~ Başta jetzt var
u: In Berlin ___ viele Museen. | gibt es | es gibt | geben es ~ Başta yer var
u: Um sieben Uhr ___ auf. | stehe ich | ich stehe | ich aufstehe ~ Başta zaman var
s: Soru kelimeli sorular ~ wer, was, wo, wann, wie, warum, woher, wohin başta; fiil yine ikinci. ~ Question word first, verb second.
b: Wo wohnen Sie? = Nerede oturuyorsunuz? = Where do you live?
b: Wann fährt der nächste Zug? = Sonraki tren ne zaman? = When does the next train leave?
b: Warum lernst du Deutsch? = Neden Almanca öğreniyorsun? = Why are you learning German?
u: Woher ___? | kommst du | du kommst | kommen du ~ Soru kelimesi + fiil + özne
u: Wie viel ___ das? | kostet | das kostet | kosten ~ Fiil ikinci
u: Wohin ___ ihr? | fahrt | ihr fahrt | fahren ~ Fiil ikinci
s: Zaman, sonra yer ~ Cümlenin ortasında önce zaman, sonra yer söylenir: Ich gehe heute ins Kino. ~ In the middle of the sentence: time before place.
b: Wir fahren morgen nach Hamburg. = Yarın Hamburg'a gidiyoruz. = We are going to Hamburg tomorrow.
b: Er arbeitet samstags im Café. = Cumartesileri kafede çalışır. = He works in a café on Saturdays.
u: Ich gehe ___. | heute in die Schule | in die Schule heute | in heute die Schule ~ Önce zaman, sonra yer
u: Sie fliegt ___. | im Sommer nach Izmir | nach Izmir im Sommer | nach im Sommer Izmir ~ Önce zaman, sonra yer
f: Heute ich gehe ins Kino. | Heute gehe ich ins Kino. ~ Fiil ikinci sırada
f: Wo du wohnst? | Wo wohnst du? ~ Fiil ikinci sırada
f: Wann du kommst? | Wann kommst du? ~ wann + fiil + özne
@ pos | A1 | mein, dein, sein, ihr | Benim, senin, onun | my, your, his, her | pos
h: İyelik kelimesi kişiye göre seçilir, sonundaki -e ise ardından gelen isme göredir: die ve çoğulda -e. ~ Choose the word by the owner; add -e when the noun is die or plural.
t: ich | mein | wir | unser
t: du | dein | ihr | euer
t: er, es | sein | sie (Pl.) | ihr
t: sie | ihr | Sie | Ihr
b: Das ist mein Vater. = Bu babam. = This is my father.
b: Das ist meine Mutter. = Bu annem. = This is my mother.
b: Wo ist dein Handy? = Telefonun nerede? = Where is your phone?
s: die ve çoğulda -e ~ der ve das isimlerinde ek yok: mein Hund, mein Haus. die isimlerinde ve çoğulda -e: meine Katze, meine Kinder. ~ No ending with der and das nouns; -e with die nouns and plurals.
b: Meine Kinder sind in der Schule. = Çocuklarım okulda. = My children are at school.
b: Deine Jacke ist schön. = Ceketin güzel. = Your jacket is nice.
u: Das ist ___ Schwester. | meine | mein | meinen ~ die Schwester → meine
u: ___ Auto ist rot. | Mein | Meine | Meiner ~ das Auto → mein
u: Sind das ___ Schuhe? | deine | dein | deinen ~ Çoğul → deine
u: Wie heißt ___ Hund? | dein | deine | deinen ~ der Hund, özne → dein
u: ___ Eltern wohnen in Ankara. | Meine | Mein | Meinen ~ Çoğul → meine
s: sein mi, ihr mi? ~ Sahibi erkekse sein, kadınsa ihr. Türkçede ikisi de "onun" olduğu için sık karışır: Paul und sein Auto, Anna und ihr Auto. ~ His = sein, her = ihr. Paul und sein Auto, Anna und ihr Auto.
b: Paul besucht seine Oma. = Paul büyükannesini ziyaret ediyor. = Paul is visiting his grandma.
b: Anna sucht ihr Handy. = Anna telefonunu arıyor. = Anna is looking for her phone.
u: Das ist Peter. Das ist ___ Frau. | seine | ihre | sein ~ Peter erkek; die Frau → seine
u: Das ist Lena. Das ist ___ Mann. | ihr | sein | ihre ~ Lena kadın; der Mann → ihr
u: Ali liebt ___ Kinder. | seine | ihre | sein ~ Ali erkek; çoğul → seine
u: Frau Wolf fährt ___ Auto. | ihr | sein | ihre ~ Frau Wolf kadın; das Auto → ihr
s: unser, euer, Ihr ~ Resmî konuşmada Ihr büyük harfle yazılır. euer ek alınca e düşer: eure Kinder. ~ Formal Ihr has a capital letter. euer drops its e: eure Kinder.
b: Ist das Ihr Koffer, Herr Weber? = Bu sizin bavulunuz mu Bay Weber? = Is this your suitcase, Mr Weber?
b: Unsere Wohnung ist im dritten Stock. = Evimiz üçüncü katta. = Our flat is on the third floor.
u: Wie ist ___ Name, bitte? | Ihr | Ihre | Sie ~ der Name, resmî → Ihr
u: Wir lieben ___ Stadt. | unsere | unser | unseren ~ die Stadt → unsere
u: Kinder, wo sind ___ Schuhe? | eure | euere | euer ~ Çoğul: eure
f: Mein Mutter ist Lehrerin. | Meine Mutter ist Lehrerin. ~ die Mutter → meine
f: Anna und sein Mann kommen. | Anna und ihr Mann kommen. ~ Anna kadın → ihr
f: Das sind mein Kinder. | Das sind meine Kinder. ~ Çoğul → meine
@ nicht | A1 | nicht oder kein? | Olumsuz cümle | nicht or kein | neg
h: İsmi olumsuz yapan kein, geri kalan her şeyi (fiil, sıfat, yer) olumsuz yapan nicht. ~ kein makes a noun negative; nicht is for everything else.
t: isim | Ich habe kein Auto.
t: fiil | Ich schlafe nicht.
t: sıfat | Das ist nicht teuer.
t: der, mein | Das ist nicht mein Auto.
b: Ich verstehe das nicht. = Bunu anlamıyorum. = I don't understand that.
b: Der Kaffee ist nicht heiß. = Kahve sıcak değil. = The coffee is not hot.
b: Ich habe keine Ahnung. = Hiç fikrim yok. = I have no idea.
s: nicht nereye konur? ~ nicht fiili olumsuz yapıyorsa cümlenin sonuna, sıfat ya da yeri olumsuz yapıyorsa onun hemen önüne gelir. ~ nicht goes to the end when it negates the verb, and right before an adjective or a place.
b: Er kommt heute nicht. = Bugün gelmiyor. = He is not coming today.
b: Wir wohnen nicht in Köln. = Köln'de oturmuyoruz. = We don't live in Cologne.
u: Das Wasser ist ___. | nicht kalt | kalt nicht | kein kalt ~ Sıfattan önce
u: Ich arbeite ___. | heute nicht | nicht heute an | kein heute ~ Fiil olumsuzu: sonda
u: Sie wohnt ___. | nicht in Berlin | in Berlin nicht da | kein in Berlin ~ Yerden önce
u: Ich kenne den Mann ___. | nicht | kein | keinen ~ den var: nicht, en sonda
s: kein mi, nicht mi? ~ İsim ein ile söylenebiliyorsa ya da artikelsizse kein. İsmin önünde der, die, das ya da mein varsa nicht. ~ If the noun would take ein or no article, use kein. With der, die, das or mein, use nicht.
b: Ich trinke keinen Alkohol. = Alkol içmem. = I don't drink alcohol.
b: Das ist nicht mein Glas. = Bu benim bardağım değil. = That is not my glass.
u: Ich esse ___ Fleisch. | kein | nicht | keine ~ Artikelsiz isim, das Fleisch → kein
u: Das ist ___ mein Koffer. | nicht | kein | keinen ~ mein var: nicht
u: Heute scheint ___ Sonne. | keine | nicht | kein ~ die Sonne → keine
u: Wir haben ___ Hunger. | keinen | nicht | kein ~ der Hunger, Akkusativ → keinen
u: Ich mag diesen Film ___. | nicht | kein | keinen ~ diesen var: nicht
s: doch, schon, noch ~ Olumsuz soruya "hayır, öyle" demek için doch. noch nicht: henüz değil. nicht mehr: artık değil. ~ doch answers a negative question with yes. noch nicht: not yet. nicht mehr: no longer.
b: Hast du keine Zeit? Doch! = Vaktin yok mu? Var! = Don't you have time? Yes, I do!
b: Ich bin noch nicht fertig. = Henüz bitirmedim. = I am not finished yet.
u: Kommst du nicht mit? ___, ich komme. | Doch | Ja | Nein ~ Olumsuz soruya olumlu cevap
u: Er arbeitet ___ hier. Er ist jetzt in Köln. | nicht mehr | noch nicht | doch nicht ~ artık değil
f: Ich habe nicht Zeit. | Ich habe keine Zeit. ~ İsim: kein
f: Das ist kein schön. | Das ist nicht schön. ~ Sıfat: nicht
f: Ich nicht komme. | Ich komme nicht. ~ nicht fiilden sonra
@ zeit | A1 | um, am, im: die Zeit | Saat, gün, ay | Telling the time | prz
h: Saatte um, günde ve günün bölümünde am, ayda ve mevsimde im. Süre için von … bis. ~ um for clock times, am for days, im for months and seasons, von … bis for a span.
t: um | um acht Uhr
t: am | am Montag, am Abend
t: im | im Mai, im Winter
t: von … bis | von acht bis zehn Uhr
b: Der Kurs beginnt um neun Uhr. = Kurs saat dokuzda başlıyor. = The course starts at nine.
b: Am Montag habe ich frei. = Pazartesi izinliyim. = I am off on Monday.
b: Im Sommer fahren wir ans Meer. = Yazın denize gidiyoruz. = In summer we go to the sea.
s: um, am, im ~ Kısa kural: saat → um, gün → am, daha uzun zaman → im. Yıl söylerken edat yok: 2020, ya da im Jahr 2020. İstisna: in der Nacht. ~ Clock → um, day → am, longer → im. No preposition with a year. Exception: in der Nacht.
b: Am Abend sehe ich fern. = Akşam televizyon izlerim. = In the evening I watch TV.
b: In der Nacht ist es kalt. = Gece hava soğuk. = It is cold at night.
u: Ich stehe ___ sieben Uhr auf. | um | am | im ~ Saat → um
u: ___ Freitag gehen wir essen. | Am | Im | Um ~ Gün → am
u: Mein Geburtstag ist ___ Juli. | im | am | um ~ Ay → im
u: ___ Winter schneit es. | Im | Am | Um ~ Mevsim → im
u: Was machst du ___ Wochenende? | am | im | um ~ das Wochenende → am
u: Der Laden ist ___ neun bis achtzehn Uhr offen. | von | um | am ~ von … bis
s: Saat kaç? ~ halb acht yedi buçuktur (sekize yarım). Viertel vor: çeyrek kala. Viertel nach: çeyrek geçe. ~ halb acht = half past seven. Viertel vor = quarter to, Viertel nach = quarter past.
b: Es ist halb acht. = Saat yedi buçuk. = It is half past seven.
b: Es ist Viertel nach drei. = Saat üçü çeyrek geçiyor. = It is a quarter past three.
b: Es ist zehn vor sechs. = Saat altıya on var. = It is ten to six.
u: 8:30 = halb ___ | neun | acht | zehn ~ halb: sonraki saate yarım var
u: 4:45 = Viertel ___ fünf | vor | nach | halb ~ Beşe çeyrek var
u: 10:15 = Viertel ___ zehn | nach | vor | um ~ Onu çeyrek geçiyor
u: 6:30 = halb ___ | sieben | sechs | fünf ~ halb sieben = 6:30
s: Ne sıklıkta? ~ immer, oft, manchmal, selten, nie. Günlere -s eklenince "her" olur: montags, abends. ~ always, often, sometimes, rarely, never. montags = every Monday.
b: Ich trinke morgens immer Tee. = Sabahları hep çay içerim. = I always drink tea in the morning.
b: Er kommt nie zu spät. = Hiç geç kalmaz. = He is never late.
u: Ich esse kein Fleisch. Ich esse ___ Fleisch. | nie | immer | oft ~ hiç
u: ___ gehe ich schwimmen, jede Woche. | Montags | Am Montags | Im Montag ~ Her pazartesi: montags
f: In Montag habe ich Zeit. | Am Montag habe ich Zeit. ~ Gün → am
f: Der Film beginnt am acht Uhr. | Der Film beginnt um acht Uhr. ~ Saat → um
f: Am Mai ist es warm. | Im Mai ist es warm. ~ Ay → im
@ imp | A1 | Komm! Kommen Sie! | Emir ve rica | Giving instructions | imp
h: du için fiilin kökü yeter (Komm!), ihr için -t (Kommt!), Sie için fiil + Sie (Kommen Sie!). bitte eklersen rica olur. ~ du: the stem (Komm!), ihr: -t (Kommt!), Sie: verb + Sie (Kommen Sie!). Add bitte to be polite.
t: du | Komm! | Warte! | Nimm!
t: ihr | Kommt! | Wartet! | Nehmt!
t: Sie | Kommen Sie! | Warten Sie! | Nehmen Sie!
b: Warte bitte hier! = Burada bekle lütfen! = Please wait here!
b: Nehmen Sie Platz! = Oturun lütfen! = Have a seat!
b: Kinder, kommt schnell! = Çocuklar, çabuk gelin! = Children, come quickly!
s: du ile: kök ~ du kommst → Komm! e → i değişen fiillerde i kalır: Nimm! Gib! Lies! Ama ä olmaz: Fahr! ~ du kommst → Komm! Verbs with e → i keep the i: Nimm! Gib! But no ä: Fahr!
b: Gib mir bitte das Buch! = Bana kitabı ver lütfen! = Give me the book, please!
b: Fahr nicht so schnell! = O kadar hızlı sürme! = Don't drive so fast!
u: ___ mir bitte, Ali! | Hilf | Helf | Hilfst ~ du hilfst → Hilf!
u: Tom, ___ leise! | sprich | sprech | sprichst ~ du sprichst → Sprich!
u: ___ langsam, Papa! | Fahr | Fähr | Fährst ~ ä olmaz: Fahr!
u: Lena, ___ das Fenster auf! | mach | machst | machen ~ Kök yeter
s: Sie ile: fiil + Sie ~ Resmî ricada Sie mutlaka söylenir: Gehen Sie geradeaus! Yol tarifinde ve doktorda çok geçer. ~ In formal requests Sie must be said: Gehen Sie geradeaus!
b: Gehen Sie links! = Sola gidin! = Go left!
b: Öffnen Sie bitte den Mund! = Ağzınızı açın lütfen! = Please open your mouth!
u: ___ geradeaus, dann rechts! | Gehen Sie | Sie gehen | Geh Sie ~ Fiil + Sie
u: Herr Klein, ___ bitte hier! | unterschreiben Sie | unterschreib | Sie unterschreiben ~ Resmî: fiil + Sie
u: ___ das Formular aus! | Füllen Sie | Ausfüllen Sie | Sie füllen ~ ausfüllen ayrılır
s: sein ve nazik kelimeler ~ sein düzensiz: Sei ruhig! Seid ruhig! Seien Sie vorsichtig! mal, doch ve bitte emri yumuşatır. ~ sein is irregular: Sei! Seid! Seien Sie! mal, doch and bitte make it friendlier.
b: Sei bitte pünktlich! = Dakik ol lütfen! = Please be on time!
b: Komm doch mal vorbei! = Bir uğrasana! = Drop by some time!
u: ___ vorsichtig, mein Kind! | Sei | Bist | Seien ~ du: Sei!
u: Kinder, ___ leise! | seid | sei | sind ~ ihr: Seid!
u: Frau Berger, ___ bitte so nett! | seien Sie | sind Sie | sei Sie ~ Sie: Seien Sie!
f: Nehm die Tasche! | Nimm die Tasche! ~ du nimmst → Nimm!
f: Kommen bitte hier! | Kommen Sie bitte her! ~ Sie söylenir; gelirken her
f: Bist ruhig! | Sei ruhig! ~ sein: Sei!
@ dat
s: mit, bei, von, zu, aus, nach, seit ~ Bu yedi edattan sonra hep Dativ gelir. Kısaltmalar: bei dem = beim, von dem = vom, zu dem = zum, zu der = zur. ~ These seven prepositions always take the dative. Short forms: beim, vom, zum, zur.
b: Ich gehe zum Arzt. = Doktora gidiyorum. = I am going to the doctor.
b: Sie kommt aus der Schweiz. = İsviçre'den geliyor. = She comes from Switzerland.
b: Nach dem Essen trinken wir Tee. = Yemekten sonra çay içeriz. = After the meal we drink tea.
u: Wir fahren ___ Bahnhof. | zum | zur | zu den ~ zu + dem = zum
u: Ich gehe ___ Post. | zur | zum | zu die ~ zu + der = zur
u: Nach ___ Arbeit bin ich müde. | der | die | dem ~ die Arbeit → der
u: Das ist ein Brief von ___ Freund. | meinem | meinen | mein ~ von + Dativ
u: Er spricht mit ___ Chefin. | seiner | seine | seinem ~ die Chefin → seiner
s: Dativ isteyen fiiller ~ helfen, danken, gefallen, gehören, schmecken, passen, antworten, gratulieren. Türkçe mantığıyla: "bana yardım et, bana ait, bana uyar". ~ helfen, danken, gefallen, gehören, schmecken, passen, antworten, gratulieren take the dative.
b: Die Suppe schmeckt mir. = Çorba hoşuma gidiyor. = I like the soup.
b: Passt dir der Mantel? = Manto sana oluyor mu? = Does the coat fit you?
b: Wir danken Ihnen. = Size teşekkür ederiz. = We thank you.
u: Kannst du ___ helfen? | mir | mich | ich ~ helfen + Dativ
u: Das Handy gehört ___. | ihm | ihn | er ~ gehören + Dativ
u: Wie gefällt ___ die Stadt? | Ihnen | Sie | Ihr ~ gefallen + Dativ
u: Antworte ___ bitte! | ihr | sie | ihre ~ antworten + Dativ
s: Kime? Neyi? ~ geben, schenken, zeigen, bringen, schicken iki nesne alır: kişi Dativ, şey Akkusativ. Kişi önce gelir. ~ geben, schenken, zeigen, bringen take two objects: person dative first, thing accusative.
b: Ich gebe dem Kind den Ball. = Çocuğa topu veriyorum. = I give the child the ball.
b: Er schenkt seiner Frau Blumen. = Karısına çiçek hediye ediyor. = He gives his wife flowers.
u: Ich zeige ___ den Weg. | dir | dich | du ~ Kime? Dativ
u: Sie bringt ___ Gast die Karte. | dem | den | der ~ Kime? der Gast → dem
u: Er schreibt seinem Bruder ___ Brief. | einen | einem | ein ~ Neyi? Akkusativ
u: Wir kaufen ___ Kindern Eis. | den | die | der ~ Çoğul Dativ: den + -n
f: Ich helfe dich. | Ich helfe dir. ~ helfen + Dativ
f: Ich fahre mit den Bus. | Ich fahre mit dem Bus. ~ der Bus → dem Bus
f: Sie spielt mit den Kinder. | Sie spielt mit den Kindern. ~ Çoğul Dativ: -n
@ wo
s: Hangi soru: wo mu, wohin mi? ~ Bir yerden başka yere geçiş varsa wohin ve Akkusativ. Aynı yerin içinde kalıyorsa, hareket etse bile wo ve Dativ: Wir spielen im Garten. ~ Crossing into a place: wohin + accusative. Staying within it, even while moving: wo + dative.
b: Die Kinder laufen in den Garten. = Çocuklar bahçeye koşuyor. = The children run into the garden.
b: Die Kinder laufen im Garten. = Çocuklar bahçede koşuyor. = The children run around in the garden.
u: Leg das Handy in ___ Tasche! | die | der | den ~ Nereye? Akkusativ
u: Das Handy ist in ___ Tasche. | der | die | dem ~ Nerede? Dativ
u: Komm, wir setzen uns an ___ Tisch! | den | dem | der ~ Nereye? Akkusativ
u: Die Katze schläft auf ___ Sofa. | dem | das | den ~ Nerede? Dativ
s: stellen, legen, hängen ve stehen, liegen, hängen ~ Koyma fiilleri (stellen, legen, setzen) Akkusativ, durma fiilleri (stehen, liegen, sitzen) Dativ ister. ~ Putting verbs (stellen, legen, setzen) take the accusative; position verbs (stehen, liegen, sitzen) the dative.
b: Ich stelle die Vase auf den Schrank. = Vazoyu dolabın üstüne koyuyorum. = I put the vase on the cupboard.
b: Die Vase steht auf dem Schrank. = Vazo dolabın üstünde duruyor. = The vase is on the cupboard.
u: Der Teppich ___ auf dem Boden. | liegt | legt | stellt ~ Yatay duruyor: liegen
u: Ich ___ den Teller auf den Tisch. | stelle | stehe | liege ~ Koyuyorum: stellen
u: Das Auto ___ vor dem Haus. | steht | stellt | legt ~ Duruyor: stehen
u: Sie ___ das Baby ins Bett. | legt | liegt | steht ~ Yatırıyor: legen
s: İnsan, ülke, şehir ~ Şehir ve ülkeye nach (nach Berlin), kişiye zu (zu Anna), kişinin yanında bei (bei Anna), ev: nach Hause (yön), zu Hause (yer). ~ To cities and countries: nach. To people: zu. At someone's: bei. nach Hause = home (direction), zu Hause = at home.
b: Ich fahre nach Hause. = Eve gidiyorum. = I am going home.
b: Heute bleibe ich zu Hause. = Bugün evde kalıyorum. = I am staying at home today.
b: Am Abend bin ich bei Paul. = Akşam Paul'dayım. = In the evening I am at Paul's.
u: Wir fliegen ___ Italien. | nach | zu | in ~ Ülke: nach
u: Ich gehe ___ meiner Oma. | zu | nach | in ~ Kişiye: zu
u: Er ist krank und bleibt ___ Hause. | zu | nach | bei ~ Yer: zu Hause
u: Morgen fahren wir ___ die Türkei. | in | nach | zu ~ Artikelli ülke: in die Türkei
f: Ich gehe nach Anna. | Ich gehe zu Anna. ~ Kişiye: zu
f: Das Buch liegt auf den Tisch. | Das Buch liegt auf dem Tisch. ~ Duruyor: Dativ
f: Ich bin nach Hause. | Ich bin zu Hause. ~ Yer: zu Hause
@ sep
s: Ön ek en sona ~ auf, an, ab, aus, ein, mit, vor, zu, zurück, fern, weg vurguludur ve cümlede ayrılır. Araya zaman, yer, nesne girer. ~ These prefixes are stressed and split off. Everything else goes in between.
b: Ich hole die Kinder um vier Uhr ab. = Çocukları dörtte alıyorum. = I pick up the children at four.
b: Am Abend sehen wir oft fern. = Akşamları çoğu kez televizyon izleriz. = We often watch TV in the evening.
b: Kommst du heute mit? = Bugün geliyor musun? = Are you coming along today?
u: Der Zug fährt um acht Uhr ___. | ab | auf | aus ~ abfahren = kalkmak
u: Bitte füllen Sie das Formular ___! | aus | an | ab ~ ausfüllen = doldurmak
u: Ich lade dich zum Essen ___. | ein | aus | mit ~ einladen = davet etmek
u: Zieh die Jacke ___, es ist kalt! | an | aus | auf ~ anziehen = giymek
s: Ayrılmayanlar ~ be-, ge-, er-, ver-, zer-, ent-, emp-, miss- hiç ayrılmaz ve vurgusuzdur: Ich verstehe, ich besuche. ~ be-, ge-, er-, ver-, zer-, ent-, emp-, miss- never split.
b: Ich besuche am Sonntag meine Eltern. = Pazar günü anne babamı ziyaret ediyorum. = I am visiting my parents on Sunday.
b: Er verkauft sein Auto. = Arabasını satıyor. = He is selling his car.
u: Ich ___ dich nicht. | verstehe | stehe ver | ver stehe ~ ver- ayrılmaz
u: Der Lehrer ___ die Regel. | erklärt | klärt er | erkläre ~ er- ayrılmaz
u: Wir ___ morgen ein Paket. | bekommen | kommen be | bekommt ~ be- ayrılmaz
s: Modal fiil, zu ve Perfekt ile ~ Modal ile birleşik kalır: Ich muss aufstehen. zu araya girer: aufzustehen. Perfekt'te ge araya girer: aufgestanden. ~ With a modal it stays together. zu and ge go in between: aufzustehen, aufgestanden.
b: Ich möchte früh ankommen. = Erken varmak istiyorum. = I would like to arrive early.
b: Hast du das Licht ausgemacht? = Işığı kapattın mı? = Did you turn off the light?
u: Vergiss nicht, mich ___! | anzurufen | zu anrufen | anrufen zu ~ zu araya girer
u: Ich habe gestern eine Freundin ___. | angerufen | geanrufen | anruft ~ ge araya girer
u: Kannst du das Radio ___? | ausmachen | machen aus | auszumachen ~ Modal: birleşik
f: Ich aufstehe um sieben. | Ich stehe um sieben auf. ~ Ayrılır, ön ek sona
f: Er kauft ver sein Haus. | Er verkauft sein Haus. ~ ver- ayrılmaz
f: Wir müssen heute kaufen ein. | Wir müssen heute einkaufen. ~ Modal ile birleşik
@ per
s: Partizip nasıl yapılır? ~ Düzenli: ge + kök + t (gekauft, gelernt). Düzensiz: ge + … + en (gegessen, getrunken). be-, ver-, er- ve -ieren ge almaz. ~ Regular: ge + stem + t. Irregular: ge + … + en. No ge with be-, ver-, er- and -ieren.
b: Ich habe Brot gekauft. = Ekmek aldım. = I bought bread.
b: Hast du genug getrunken? = Yeterince içtin mi? = Did you drink enough?
b: Er hat die Rechnung bezahlt. = Hesabı ödedi. = He paid the bill.
u: Ich habe das Wort nicht ___. | verstanden | geverstanden | verstehen ~ ver- ge almaz
u: Wir haben lange ___. | getanzt | getanzen | tanzt ~ Düzenli: ge-…-t
u: Hast du mein Handy ___? | gefunden | gefindet | gefinden ~ finden → gefunden
u: Er hat mir einen Brief ___. | geschrieben | geschreibt | schrieb ~ schreiben → geschrieben
u: Ich habe das Auto ___. | repariert | gerepariert | reparieren ~ -ieren ge almaz
s: haben mi, sein mi? ~ sein: yer değiştirme (gehen, fahren, fliegen, kommen) ve durum değişimi (aufwachen, sterben, werden), ayrıca bleiben ve sein. Geri kalan her şey haben. ~ sein: change of place or state, plus bleiben and sein. Everything else: haben.
b: Wir sind lange geblieben. = Uzun süre kaldık. = We stayed for a long time.
b: Ich bin um sieben aufgewacht. = Yedide uyandım. = I woke up at seven.
b: Sie hat gut geschlafen. = İyi uyudu. = She slept well.
u: Wann ___ du gekommen? | bist | hast | bin ~ kommen → sein
u: Ich ___ den ganzen Tag gelesen. | habe | bin | hat ~ lesen → haben
u: Wir ___ zu Hause geblieben. | sind | haben | seid ~ bleiben → sein
u: Er ___ nach Istanbul geflogen. | ist | hat | sind ~ fliegen → sein
u: Meine Tochter ___ Ärztin geworden. | ist | hat | wird ~ werden → sein
s: Cümlede sıra ~ haben ya da sein 2. sırada, Partizip en sonda. Soruda haben ya da sein başa geçer. ~ haben/sein is second, the participle last. In yes/no questions haben/sein comes first.
b: Gestern habe ich lange gearbeitet. = Dün uzun çalıştım. = Yesterday I worked a lot.
b: Wo bist du gewesen? = Neredeydin? = Where have you been?
u: Gestern ___ Fußball gespielt. | habe ich | ich habe | ich bin ~ Başta gestern var
u: ___ schon gefrühstückt? | Hast du | Du hast | Bist du ~ Soru: haben başta
f: Ich habe gegangen nach Hause. | Ich bin nach Hause gegangen. ~ gehen → sein, Partizip sonda
f: Er hat gekommen. | Er ist gekommen. ~ kommen → sein
f: Ich habe gebesucht meine Tante. | Ich habe meine Tante besucht. ~ be- ge almaz, Partizip sonda
@ war
s: war ve hatte ~ Konuşurken "idim" için war, "vardı" için hatte denir; ist gewesen ve hat gehabt daha seyrek geçer. ich ile er aynıdır, ek yok. ~ In speech use war and hatte for was and had. ich and er have the same form.
b: Wo warst du gestern? = Dün neredeydin? = Where were you yesterday?
b: Das Wetter war super. = Hava harikaydı. = The weather was great.
b: Ich hatte gestern Geburtstag. = Dün doğum günümdü. = It was my birthday yesterday.
u: Das Hotel ___ sehr gut. | war | hatte | wart ~ sein → war
u: Ihr ___ viel Glück. | hattet | wart | hattest ~ ihr hattet
u: ___ ihr schon in Rom? | Wart | Hattet | Waren ~ ihr wart
u: Meine Eltern ___ im Urlaub. | waren | hatten | war ~ sie waren
s: Modal fiillerin geçmişi ~ Umlaut düşer, -te gelir: konnte, musste, durfte, wollte, sollte. mögen: mochte. ~ The Umlaut disappears: konnte, musste, durfte, wollte, sollte.
b: Ich musste gestern arbeiten. = Dün çalışmam gerekti. = I had to work yesterday.
b: Als Kind durfte ich nicht fernsehen. = Çocukken televizyon izlememe izin yoktu. = As a child I was not allowed to watch TV.
u: Ich ___ dich anrufen, aber mein Handy war leer. | wollte | wölte | will ~ wollen → wollte
u: Wir ___ zwei Stunden warten. | mussten | müssten | musste ~ Geçmiş, noktasız
u: Sie ___ schon mit fünf lesen. | konnte | könnte | konntet ~ Geçmiş, noktasız
u: Früher ___ man hier rauchen. | durfte | dürfte | darf ~ Geçmiş, noktasız
s: Yazılı anlatım ~ Masal, haber ve öykülerde bütün fiiller Präteritum olur. Düzenliler -te alır, düzensizler ünlü değiştirir: kommen, kam; geben, gab. ~ Stories and news use it for all verbs. Regular: -te. Irregular: vowel change.
b: Es war einmal ein König, der hatte drei Töchter. = Bir zamanlar üç kızı olan bir kral varmış. = Once upon a time there was a king who had three daughters.
b: Der Zug kam pünktlich an. = Tren zamanında geldi. = The train arrived on time.
u: Die Polizei ___ den Dieb. | fand | findete | fandete ~ finden → fand
u: Er ___ ein Buch und ging schlafen. | las | leste | lies ~ lesen → las
u: Sie ___ die Tür und rief laut. | öffnete | öffnet | öffnte ~ Düzenli: -te, araya e
f: Ich war Hunger. | Ich hatte Hunger. ~ Hunger haben → hatte
f: Wir könnten gestern nicht kommen. | Wir konnten gestern nicht kommen. ~ Geçmiş: noktasız
f: Er gehte nach Hause. | Er ging nach Hause. ~ gehen → ging
@ fut
s: Çoğu zaman şimdiki zaman yeter ~ Cümlede morgen, nächste Woche, bald gibi bir söz varsa Präsens kullanılır. En doğal yol budur. ~ With morgen, nächste Woche, bald the present tense is the most natural way.
b: Nächste Woche beginnt die Schule. = Okul gelecek hafta başlıyor. = School starts next week.
b: Ich rufe dich später an. = Seni sonra ararım. = I will call you later.
u: Morgen ___ wir ins Museum. | gehen | gingen | gegangen ~ Zaman sözü var: Präsens
u: Nächstes Jahr ___ ich um. | ziehe | zog | gezogen ~ umziehen, Präsens
u: ___ kommst du? – In einer Stunde. | Wann | Wo | Wer ~ Zaman sorusu
s: werden: tahmin, söz, niyet ~ Das wird schon klappen (tahmin). Ich werde dir helfen (söz). werden 2. sırada, fiil yalın olarak en sonda. ~ Prediction, promise, intention. werden second, infinitive last.
b: Das wird teuer werden. = Bu pahalıya patlayacak. = That will be expensive.
b: Ich werde mehr Sport machen. = Daha çok spor yapacağım. = I will do more sport.
b: Ihr werdet sehen! = Göreceksiniz! = You will see!
u: Du ___ die Prüfung bestehen. | wirst | wirdst | werdest ~ du wirst
u: In Zukunft werden wir weniger Fleisch ___. | essen | gegessen | isst ~ Yalın fiil
u: Meine Freunde ___ mir helfen. | werden | werdet | wird ~ sie werden
u: Er wird wohl zu Hause ___. | sein | ist | gewesen ~ Tahmin: wird wohl … sein
s: werden tek başına ~ Yanında başka fiil yoksa "olmak, -leşmek" demektir: Ich werde müde. Es wird dunkel. Sie wird Ärztin. ~ On its own werden means to become or get.
b: Es wird langsam dunkel. = Hava yavaş yavaş kararıyor. = It is slowly getting dark.
b: Mein Sohn wird morgen zehn. = Oğlum yarın on yaşına giriyor. = My son turns ten tomorrow.
u: Im Winter ___ es früh dunkel. | wird | ist werden | werdet ~ hava kararıyor
u: Was möchtest du ___? – Pilot. | werden | sein werden | wirst ~ meslek: werden
u: Ich ___ schnell müde. | werde | wird | will ~ ich werde
f: Ich werde morgen gehe. | Ich werde morgen gehen. ~ werden + yalın fiil
f: Ich will dich morgen anrufen werden. | Ich werde dich morgen anrufen. ~ will: istemek demektir
f: Er werdet kommen. | Er wird kommen. ~ er wird
@ kom
s: -er … als ~ Sıfata -er, karşılaştırılan şeyin önüne als. Kısa a, o, u sıfatları Umlaut alır: alt, älter; groß, größer; jung, jünger. ~ Add -er and use als. Short adjectives take an Umlaut: alt, älter; jung, jünger.
b: Mein Bruder ist älter als ich. = Kardeşim benden büyük. = My brother is older than me.
b: Heute ist es wärmer als gestern. = Bugün dünden sıcak. = Today is warmer than yesterday.
u: Der Winter ist ___ als der Herbst. | kälter | kalter | mehr kalt ~ kalt → kälter
u: Deine Wohnung ist ___ als meine. | größer | großer | groß ~ groß → größer
u: Lena ist jünger ___ Paul. | als | wie | denn ~ -er … als
u: Das Fahrrad ist ___ als das Auto. | billiger | billigerer | mehr billig ~ billig → billiger
s: Düzensizler ~ gut, besser, am besten; viel, mehr, am meisten; gern, lieber, am liebsten; hoch, höher, am höchsten; nah, näher, am nächsten. ~ Irregular: gut, viel, gern, hoch, nah.
b: Ich esse lieber Fisch als Fleisch. = Balığı ete tercih ederim. = I prefer fish to meat.
b: Er verdient mehr als früher. = Eskisinden çok kazanıyor. = He earns more than before.
u: Deutsch sprechen ist ___ als Deutsch lesen. | besser | guter | mehr gut ~ gut → besser
u: Der Berg ist ___ als der Turm. | höher | hocher | höcher ~ hoch → höher
u: Ich habe ___ Bücher als du. | mehr | vieler | am meisten ~ viel → mehr
s: En üstünlük ~ Tek başına: am schönsten. İsimden önce: der schönste Tag, die größte Stadt. -t, -d, -s, -ß sonrası -est: am heißesten. ~ On its own: am schönsten. Before a noun: der schönste Tag.
b: Im Juli ist es am heißesten. = En sıcak ay temmuzdur. = It is hottest in July.
b: Berlin ist die größte Stadt Deutschlands. = Berlin, Almanya'nın en büyük şehri. = Berlin is the biggest city in Germany.
u: Das ist der ___ Tag meines Lebens. | schönste | schönsten | am schönsten ~ İsimden önce: der schönste
u: Von allen Kindern läuft Tim am ___. | schnellsten | schneller | schnellste ~ am …-sten
u: Welcher Berg ist am ___? | höchsten | hochsten | höhersten ~ hoch → am höchsten
f: Er ist größer wie ich. | Er ist größer als ich. ~ -er varsa als
f: Das ist mehr gut. | Das ist besser. ~ gut → besser
f: Sie ist so alt als ich. | Sie ist so alt wie ich. ~ so … wie
@ kon | A2 | und, aber, denn, deshalb | Cümle bağlama | Joining sentences | kau
h: und, aber, oder, denn, sondern sırayı bozmaz. deshalb, dann, trotzdem 1. sırayı alır, hemen ardından fiil gelir. weil ise fiili sona atar. ~ und, aber, oder, denn, sondern do not change the order. deshalb, dann, trotzdem count as first, so the verb follows. weil sends the verb to the end.
t: 0 | und, aber, oder, denn | … ich bin müde.
t: 1 | deshalb, dann, trotzdem | … bin ich müde.
t: son | weil, dass, wenn | … ich müde bin.
b: Ich bin müde, aber ich arbeite noch. = Yorgunum ama hâlâ çalışıyorum. = I am tired but I am still working.
b: Ich bin krank, deshalb bleibe ich zu Hause. = Hastayım, bu yüzden evde kalıyorum. = I am ill, so I am staying at home.
b: Ich bleibe zu Hause, weil ich krank bin. = Hasta olduğum için evde kalıyorum. = I am staying at home because I am ill.
s: Sıfır sıra: und, aber, oder, denn, sondern ~ Bu bağlaçlar yer kaplamaz, ardından normal cümle gelir: özne, fiil. sondern yalnız olumsuzdan sonra gelir. ~ They take no position; normal order follows. sondern only after a negative.
b: Ich komme später, denn ich muss noch einkaufen. = Geç geleceğim, çünkü alışveriş yapmam lazım. = I will come later because I still have to go shopping.
b: Das ist nicht rot, sondern blau. = Bu kırmızı değil, mavi. = It is not red but blue.
u: Ich möchte kommen, aber ___ keine Zeit. | ich habe | habe ich | ich haben ~ aber: sıra değişmez
u: Er ist nicht dumm, ___ faul. | sondern | aber | denn ~ Olumsuzdan sonra: sondern
u: Möchtest du Tee ___ Kaffee? | oder | und dann | sondern ~ seçenek
u: Wir gehen rein, ___ es regnet sehr stark. | denn | weil | deshalb ~ Sıra normal: denn
s: Birinci sıra: deshalb, dann, trotzdem, danach, sonst ~ Bu kelimeler cümlenin ilk öğesidir. Fiil 2. sırada olduğundan hemen arkalarından gelir. ~ These words are the first element, so the verb comes right after them.
b: Es regnet. Trotzdem gehen wir spazieren. = Yağmur yağıyor. Yine de yürüyüşe çıkıyoruz. = It is raining. We are going for a walk anyway.
b: Zuerst esse ich, danach mache ich die Hausaufgaben. = Önce yemek yerim, sonra ödevimi yaparım. = First I eat, then I do my homework.
u: Ich habe Hunger, deshalb ___ etwas. | koche ich | ich koche | ich kochen ~ deshalb + fiil
u: Er ist krank. Trotzdem ___. | arbeitet er | er arbeitet | arbeiten er ~ trotzdem + fiil
u: Beeil dich, sonst ___ den Bus. | verpassen wir | wir verpassen | verpasst wir ~ sonst + fiil
u: Erst dusche ich, dann ___. | frühstücke ich | ich frühstücke | frühstücken ich ~ dann + fiil
s: Fiil sona: weil, dass, wenn ~ Yan cümle virgülle ayrılır, çekimli fiil en sona gider. Modal varsa modal en sonda: weil ich arbeiten muss. ~ Comma, and the conjugated verb goes last. A modal comes last of all: weil ich arbeiten muss.
b: Ich kann nicht kommen, weil ich arbeiten muss. = Çalışmam gerektiği için gelemiyorum. = I can't come because I have to work.
b: Ich hoffe, dass du kommst. = Gelmeni umuyorum. = I hope that you will come.
u: Ich lerne, weil ich morgen eine Prüfung ___. | habe | hat | habe ich ~ Fiil en sonda
u: Er sagt, dass er keine Zeit ___. | hat | habt | hat er ~ Fiil en sonda
u: Wenn du Hilfe ___, ruf mich an! | brauchst | brauchst du | brauchen ~ Fiil en sonda
u: Ich gehe früh ins Bett, weil ich ___. | müde bin | bin müde | müde sein ~ Fiil en sonda
f: Ich bleibe hier, weil ich bin müde. | Ich bleibe hier, weil ich müde bin. ~ weil → fiil sonda
f: Deshalb ich lerne Deutsch. | Deshalb lerne ich Deutsch. ~ deshalb + fiil
f: Es ist kalt, denn ist Winter. | Es ist kalt, denn es ist Winter. ~ Özne gerekir, sıra normal
@ ref | A2 | sich waschen, sich freuen | Dönüşlü fiiller | Reflexive verbs | ref
h: Bazı fiiller "kendini" anlamında bir zamir ister: ich mich, du dich, er sich, wir uns, ihr euch, Sie sich. ~ Some verbs need a reflexive pronoun: ich mich, du dich, er sich, wir uns, ihr euch, Sie sich.
t: ich | freue mich | wir | freuen uns
t: du | freust dich | ihr | freut euch
t: er/sie/es | freut sich | sie/Sie | freuen sich
b: Ich freue mich. = Seviniyorum. = I am happy about it.
b: Er rasiert sich jeden Morgen. = Her sabah tıraş olur. = He shaves every morning.
b: Wir treffen uns um acht. = Sekizde buluşuyoruz. = We are meeting at eight.
s: Zamirin yeri ~ Çekimli fiilin hemen arkasında durur. Fiil özneden önceyse özneden sonra gelir: Heute fühle ich mich gut. ~ Right after the conjugated verb, or after the subject if the subject follows the verb.
b: Heute fühle ich mich besser. = Bugün kendimi daha iyi hissediyorum. = I feel better today.
b: Beeil dich, wir sind spät dran! = Acele et, geç kaldık! = Hurry up, we are late!
u: Ich ziehe ___ schnell an. | mich | mir | sich ~ ich → mich
u: Setzen Sie ___, bitte! | sich | Sie | Ihnen ~ Sie → sich
u: Wir langweilen ___. | uns | euch | sich ~ wir → uns
u: Warum ärgerst du ___? | dich | dir | sich ~ du → dich
u: Die Kinder waschen ___. | sich | sie | ihnen ~ sie (çoğul) → sich
s: mich mi, mir mi? ~ Cümlede ayrıca bir nesne varsa zamir Dativ olur: Ich wasche mich. Ama: Ich wasche mir die Hände. ~ If there is another object, the pronoun is dative: Ich wasche mir die Hände.
b: Ich putze mir die Zähne. = Dişlerimi fırçalıyorum. = I brush my teeth.
b: Kauf dir ein neues Handy! = Kendine yeni bir telefon al! = Buy yourself a new phone!
u: Ich wasche ___ die Hände. | mir | mich | sich ~ Nesne var: Dativ
u: Du musst ___ die Haare kämmen. | dir | dich | sich ~ Nesne var: Dativ
u: Ich wasche ___ jeden Tag. | mich | mir | sich ~ Başka nesne yok: Akkusativ
u: Kannst du ___ das merken? | dir | dich | sich ~ sich etwas merken: Dativ
s: Edatla birlikte ezberle ~ sich freuen auf (gelecek), sich freuen über (olan), sich interessieren für, sich erinnern an, sich kümmern um. ~ Learn them with their preposition: sich freuen auf / über, sich interessieren für, sich erinnern an, sich kümmern um.
b: Ich freue mich auf das Wochenende. = Hafta sonunu dört gözle bekliyorum. = I am looking forward to the weekend.
b: Interessierst du dich für Musik? = Müziğe ilgin var mı? = Are you interested in music?
u: Sie interessiert sich ___ Kunst. | für | an | auf ~ sich interessieren für
u: Ich erinnere mich ___ meine Kindheit. | an | auf | für ~ sich erinnern an
u: Wer kümmert sich ___ den Hund? | um | für | an ~ sich kümmern um
u: Er freut sich ___ das Geschenk, das er bekommen hat. | über | auf | für ~ Elde olan: über
f: Ich freue auf den Urlaub. | Ich freue mich auf den Urlaub. ~ mich gerekir
f: Ich wasche mich die Hände. | Ich wasche mir die Hände. ~ Nesne var: Dativ
f: Er interessiert für Sport. | Er interessiert sich für Sport. ~ sich gerekir
@ adj
s: Artikel gösteriyorsa: -e ya da -en ~ der, die, das, dieser, jeder sonrası: Nominativ tekilde ve Akkusativ'te die ile das'ta -e, geri kalan her yerde -en. ~ After der, die, das: -e in the nominative singular and in the accusative for die and das; -en everywhere else.
b: Der neue Chef ist streng. = Yeni müdür sert. = The new boss is strict.
b: Ich nehme die rote Jacke. = Kırmızı ceketi alıyorum. = I will take the red jacket.
b: Die kleinen Kinder schlafen schon. = Küçük çocuklar uyudu bile. = The little children are already asleep.
u: Die ___ Schuhe sind bequem. | neuen | neue | neuer ~ Çoğul, artikelli → -en
u: Kennst du den ___ Lehrer? | neuen | neue | neuer ~ Akkusativ eril → -en
u: Das ___ Haus gehört uns. | alte | altes | alten ~ das gösteriyor → -e
u: Ich wohne in dem ___ Haus dort. | gelben | gelbe | gelbes ~ Dativ → -en
s: ein'den sonra: sıfat gösterir ~ ein ve mein eril ile nötrde cinsiyeti göstermez, o işi sıfat yapar: ein alter Mann, ein altes Haus. ~ ein and mein do not show masculine or neuter, so the adjective does: ein alter Mann, ein altes Haus.
b: Sie hat ein kleines Kind. = Küçük bir çocuğu var. = She has a small child.
b: Das ist mein bester Freund. = Bu en iyi arkadaşım. = This is my best friend.
b: Wir suchen eine größere Wohnung. = Daha büyük bir ev arıyoruz. = We are looking for a bigger flat.
u: Ich möchte ein ___ Bier. | kaltes | kalte | kalter ~ das Bier → -es
u: Er ist ein ___ Mann. | netter | nette | nettes ~ der Mann → -er
u: Das war eine ___ Idee. | gute | guter | gutes ~ die Idee → -e
u: Sie hat keine ___ Schuhe. | passenden | passende | passender ~ Çoğul, keine sonrası → -en
s: Artikelsiz: sıfat artikel gibi ~ Hiç artikel yoksa sıfat artikelin sonunu alır: kalter Kaffee (der), frische Milch (die), kaltes Wasser (das), mit kaltem Wasser (dem). ~ Without an article the adjective takes the article's ending: kalter Kaffee, frische Milch, kaltes Wasser.
b: Frisches Brot riecht gut. = Taze ekmek güzel kokar. = Fresh bread smells good.
b: Ich trinke gern starken Kaffee. = Sert kahveyi severim. = I like strong coffee.
u: Bei ___ Wetter bleiben wir zu Hause. | schlechtem | schlechten | schlechtes ~ bei + Dativ: dem → -em
u: ___ Milch steht im Kühlschrank. | Frische | Frischer | Frisches ~ die Milch → -e
u: Ich mag ___ Tee. | grünen | grüner | grünes ~ Akkusativ: den → -en
u: Wir verkaufen ___ Autos. | gebrauchte | gebrauchten | gebrauchter ~ Çoğul: die → -e
f: Ich habe ein neuer Auto. | Ich habe ein neues Auto. ~ das Auto → -es
f: Der altes Mann schläft. | Der alte Mann schläft. ~ der gösteriyor → -e
f: Er hilft einer alte Frau. | Er hilft einer alten Frau. ~ Dativ → -en
@ neb
s: Virgül ve fiil sonda ~ weil, dass, wenn, obwohl, ob, damit, bevor, nachdem yan cümle başlatır. İki fiil varsa en sona çekimli olan gelir: weil ich gearbeitet habe. ~ They start a subordinate clause. With two verbs the conjugated one is last of all.
b: Er ist müde, weil er schlecht geschlafen hat. = Kötü uyuduğu için yorgun. = He is tired because he slept badly.
b: Ich weiß nicht, ob sie kommen kann. = Gelip gelemeyeceğini bilmiyorum. = I don't know whether she can come.
u: Sie ist traurig, weil ihr Freund nicht ___. | gekommen ist | ist gekommen | gekommen hat ~ Çekimli fiil en sonda
u: Ich bin froh, dass wir uns ___. | getroffen haben | haben getroffen | getroffen sind ~ Çekimli fiil en sonda
u: Ich frage mich, ob das ___. | stimmt | es stimmt | stimmen ~ ob → fiil sonda
s: Yan cümle başta ~ Yan cümle ilk öğe sayılır. Bu yüzden virgülden sonra hemen ana cümlenin fiili gelir: fiil, virgül, fiil. ~ The clause counts as position one, so the main verb follows the comma: verb, comma, verb.
b: Obwohl es kalt ist, trägt er keine Jacke. = Hava soğuk olduğu hâlde ceket giymiyor. = Although it is cold, he is not wearing a jacket.
b: Bevor ich schlafe, lese ich ein bisschen. = Uyumadan önce biraz okurum. = Before I sleep, I read a little.
u: Weil es spät war, ___ ein Taxi. | nahmen wir | wir nahmen | nehmen wir gestern ~ Virgülden sonra fiil
u: Obwohl er reich ist, ___ sehr einfach. | lebt er | er lebt | leben er ~ Virgülden sonra fiil
u: Wenn ich nach Hause komme, ___ zuerst. | dusche ich | ich dusche | duschen ich ~ Virgülden sonra fiil
s: wenn mi, als mi, ob mu? ~ Geçmişte bir kez olan: als. Tekrarlanan ya da gelecekteki: wenn. "-ip -mediği": ob. "-diğini": dass. ~ A single event in the past: als. Repeated or future: wenn. Whether: ob. That: dass.
b: Als ich klein war, wohnten wir in Ankara. = Ben küçükken Ankara'da otururduk. = When I was little, we lived in Ankara.
b: Immer wenn ich sie sah, lachte sie. = Onu her gördüğümde gülerdi. = Whenever I saw her, she was laughing.
u: ___ ich zehn war, bekam ich ein Fahrrad. | Als | Wenn | Ob ~ Geçmişte bir kez: als
u: Weißt du, ___ der Zug pünktlich ist? | ob | dass | wenn ~ -ip -mediği: ob
u: Ruf mich an, ___ du da bist! | wenn | als | ob ~ Gelecek: wenn
u: Ich glaube, ___ er heute nicht kommt. | dass | ob | als ~ -diğini: dass
s: damit ve um … zu ~ Amaç bildirir. Özneler farklıysa damit, aynıysa um … zu: Ich spare, um zu reisen. ~ Purpose. Different subjects: damit. Same subject: um … zu.
b: Ich spreche langsam, damit alle mich verstehen. = Herkes beni anlasın diye yavaş konuşuyorum. = I speak slowly so that everyone understands me.
b: Sie lernt viel, um die Prüfung zu bestehen. = Sınavı geçmek için çok çalışıyor. = She studies a lot to pass the exam.
u: Ich mache das Licht aus, ___ das Kind schlafen kann. | damit | um | dass ~ Özneler farklı: damit
u: Er geht in die Küche, um Tee ___. | zu kochen | kochen | kocht ~ um … zu
f: Ich weiß, dass du hast recht. | Ich weiß, dass du recht hast. ~ Fiil sonda
f: Wenn ich war klein, spielte ich Fußball. | Als ich klein war, spielte ich Fußball. ~ Geçmişte bir dönem: als, fiil sonda
f: Weil ich müde bin, ich gehe schlafen. | Weil ich müde bin, gehe ich schlafen. ~ Virgülden sonra fiil
@ kj
s: Kibar rica ~ Könnten Sie …? Würden Sie …? Hätten Sie …? Ich hätte gern … Lokantada, telefonda ve resmî yerde hep bunlar kullanılır. ~ Polite requests in restaurants, on the phone and in offices.
b: Ich hätte gern ein Stück Kuchen. = Bir dilim kek alabilir miyim? = I would like a piece of cake.
b: Würden Sie bitte kurz warten? = Biraz bekler misiniz? = Would you wait a moment, please?
u: ___ Sie mir sagen, wie spät es ist? | Könnten | Konnten | Kannten ~ Kibar: noktalı
u: ___ Sie vielleicht einen Stift für mich? | Hätten | Hatten | Wären ~ Kibar: hätten
u: Es ___ nett, wenn Sie mir helfen würden. | wäre | würde | hätte ~ sein → wäre
s: Gerçek olmayan koşul ~ Wenn ich … hätte, würde ich … Yan cümlede Konjunktiv en sonda, ana cümlede hemen virgülden sonra. ~ Wenn ich … hätte, würde ich … Unreal condition in both halves.
b: Wenn ich mehr Geld hätte, würde ich ein Haus kaufen. = Daha çok param olsa ev alırdım. = If I had more money, I would buy a house.
b: Wenn das Wetter besser wäre, könnten wir grillen. = Hava daha iyi olsa mangal yapabilirdik. = If the weather were better, we could have a barbecue.
u: Wenn ich du ___, würde ich gehen. | wäre | würde | bin ~ sein → wäre
u: Wenn er Zeit ___, würde er uns besuchen. | hätte | hatte | würde ~ haben → hätte
u: Wenn wir ein Auto hätten, ___ wir schneller da. | wären | hätten | würden ~ da sein → wären
u: Was ___ du machen, wenn du im Lotto gewinnst? | würdest | wurdest | wärst ~ würde + yalın fiil
s: Öğüt, dilek ve kaçan fırsat ~ Du solltest … (öğüt). Ich wünschte, … (dilek). Geçmiş için hätte / wäre + Partizip: Ich hätte dich angerufen. ~ Du solltest … (advice). Ich wünschte … (wish). For the past: hätte / wäre + participle.
b: Du solltest mehr Wasser trinken. = Daha çok su içmelisin. = You should drink more water.
b: Wenn ich das gewusst hätte, wäre ich gekommen. = Bunu bilseydim gelirdim. = If I had known that, I would have come.
b: Ich wünschte, ich könnte fliegen. = Keşke uçabilsem. = I wish I could fly.
u: Du siehst krank aus. Du ___ zum Arzt gehen. | solltest | sollst nicht | hättest ~ Öğüt: solltest
u: Ohne dich ___ ich das nie geschafft. | hätte | wäre | würde ~ schaffen → hätte + Partizip
u: Beinahe ___ er hingefallen. | wäre | hätte | würde ~ hinfallen → sein → wäre
u: Ich ___, du wärst hier. | wünschte | wünsche mir | würde ~ keşke
f: Wenn ich reich bin, würde ich reisen. | Wenn ich reich wäre, würde ich reisen. ~ İki tarafta da Konjunktiv II
f: Ich würde gern ein Kaffee haben. | Ich hätte gern einen Kaffee. ~ hätte gern + Akkusativ
f: Wenn ich Zeit hatte, würde ich kommen. | Wenn ich Zeit hätte, würde ich kommen. ~ Noktalı: hätte
@ pas
s: Ne zaman kullanılır? ~ Kimin yaptığı bilinmiyor ya da önemsizse. Etken cümlenin nesnesi özne olur: Man repariert das Auto, Das Auto wird repariert. ~ When the doer is unknown or unimportant. The object becomes the subject.
b: Der Müll wird montags abgeholt. = Çöp pazartesileri toplanır. = The rubbish is collected on Mondays.
b: In der Schweiz werden vier Sprachen gesprochen. = İsviçre'de dört dil konuşulur. = Four languages are spoken in Switzerland.
u: Die Fenster ___ jede Woche geputzt. | werden | wird | sind worden ~ Çoğul: werden
u: Hier ___ ein neues Krankenhaus gebaut. | wird | werden | ist ~ Tekil: wird
u: Das Brot wird jeden Morgen frisch ___. | gebacken | backen | gebackt ~ Partizip II
s: Geçmişi ~ Präteritum: wurde + Partizip (haberlerde ve yazıda). Perfekt: ist + Partizip + worden (konuşmada). ~ Simple past: wurde + participle. Perfect: ist + participle + worden.
b: Mein Fahrrad ist gestohlen worden. = Bisikletim çalındı. = My bike has been stolen.
b: Das Buch wurde in viele Sprachen übersetzt. = Kitap birçok dile çevrildi. = The book was translated into many languages.
u: Der Dieb ___ gestern verhaftet. | wurde | wird | würde ~ Geçmiş: wurde
u: Die Straßen ___ gesperrt worden. | sind | haben | wurden ~ Perfekt Passiv: sein … worden
u: Wann wurde Ihr Auto ___? | repariert | reparieren | gerepariert ~ -ieren ge almaz
s: Modal ile, von ile, durum bildiren ~ Modal: muss gemacht werden. Yapan von + Dativ: von der Polizei. Bitmiş durum sein ile: Die Tür ist geschlossen. ~ Modal: muss gemacht werden. The doer: von + dative. A finished state uses sein: Die Tür ist geschlossen.
b: Die Rechnung muss bis Freitag bezahlt werden. = Fatura cumaya kadar ödenmeli. = The bill has to be paid by Friday.
b: Der Mann wurde von einem Hund gebissen. = Adamı bir köpek ısırdı. = The man was bitten by a dog.
b: Der Laden ist sonntags geschlossen. = Dükkân pazarları kapalı. = The shop is closed on Sundays.
u: Das Formular kann online ausgefüllt ___. | werden | worden | wird ~ Modal → werden mastar
u: Das Bild wurde ___ einem Kind gemalt. | von | mit | bei ~ Yapan: von + Dativ
u: Pssst, das Fenster ___ schon geöffnet, du musst nichts tun. | ist | wird | wurde worden ~ Sonuç durumu: sein
u: Hunde müssen draußen ___ werden. | gelassen | lassen | gelasst ~ lassen → gelassen
f: Das Haus wird bauen. | Das Haus wird gebaut. ~ werden + Partizip II
f: Der Brief ist geschrieben geworden. | Der Brief ist geschrieben worden. ~ Edilgende worden
f: Das Auto wurde mit der Polizei gestoppt. | Das Auto wurde von der Polizei gestoppt. ~ Yapan: von
@ rel
s: Cinsiyet isimden, hâl cümleden ~ Önce isme bak: der, die, das? Sonra yan cümlede ne iş yaptığına: özne mi, nesne mi, Dativ mi? ~ First the gender of the noun, then its job in the relative clause.
b: Das ist das Kind, das immer lacht. = Bu, hep gülen çocuk. = That is the child who is always laughing.
b: Der Mantel, den ich gekauft habe, ist warm. = Aldığım manto sıcak tutuyor. = The coat I bought is warm.
b: Der Kollege, dem ich geholfen habe, ist nett. = Yardım ettiğim iş arkadaşı nazik. = The colleague I helped is nice.
u: Das Buch, ___ auf dem Tisch liegt, ist neu. | das | den | dem ~ das Buch, özne → das
u: Der Bus, ___ um acht fährt, ist immer voll. | der | den | dem ~ der Bus, özne → der
u: Die Tasche, ___ du suchst, ist hier. | die | der | den ~ die Tasche, nesne → die
u: Das Mädchen, ___ das Rad gehört, ist weg. | dem | das | der ~ gehören + Dativ, das → dem
s: Edatla ~ Edat zamirin önüne gelir ve hâli o belirler: der Zug, mit dem ich fahre; die Firma, für die ich arbeite. ~ The preposition comes before the pronoun and decides the case.
b: Die Firma, für die ich arbeite, ist groß. = Çalıştığım şirket büyük. = The company I work for is big.
b: Der Stuhl, auf dem du sitzt, ist kaputt. = Oturduğun sandalye bozuk. = The chair you are sitting on is broken.
u: Der Freund, mit ___ ich reise, heißt Jan. | dem | den | der ~ mit + Dativ
u: Das Thema, über ___ wir sprechen, ist wichtig. | das | dem | den ~ sprechen über + Akkusativ
u: Die Stadt, aus ___ ich komme, liegt am Meer. | der | die | dem ~ aus + Dativ: die → der
s: dessen, deren, was, wo ~ "-in ki" için dessen (der, das) ve deren (die, çoğul). alles, etwas, nichts sonrası was. Yer isminden sonra wo da olur. ~ Whose: dessen / deren. After alles, etwas, nichts: was. After places: wo.
b: Der Mann, dessen Auto hier steht, ist mein Nachbar. = Arabası burada duran adam komşum. = The man whose car is here is my neighbour.
b: Alles, was du sagst, ist richtig. = Söylediğin her şey doğru. = Everything you say is right.
u: Die Frau, ___ Sohn hier arbeitet, kommt aus Wien. | deren | dessen | der ~ die Frau → deren
u: Das ist etwas, ___ ich nicht verstehe. | was | das | dass ~ etwas sonrası was
u: Der Junge, ___ Vater Arzt ist, heißt Leo. | dessen | deren | dem ~ der Junge → dessen
u: Das Café, ___ wir uns treffen, ist am Markt. | wo | was | dass ~ Yer: wo
f: Der Mann, der ich kenne, ist Koch. | Der Mann, den ich kenne, ist Koch. ~ Nesne → den
f: Die Frau, die ich helfe, ist alt. | Die Frau, der ich helfe, ist alt. ~ helfen + Dativ → der
f: Das ist der Zug, der fährt nach Köln. | Das ist der Zug, der nach Köln fährt. ~ Fiil sonda
@ gen | B1 | Der Genitiv | -in hâli: kimin? | The genitive | gpr
h: der ve das → des, isme -s ya da -es gelir. die ve çoğul → der, isim değişmez. Adlarda yalnız -s: Annas Auto. ~ der/das → des plus -s or -es on the noun. die and plural → der. Names just add -s: Annas Auto.
t: der Mann | das Auto des Mannes
t: das Kind | der Ball des Kindes
t: die Frau | die Tasche der Frau
t: Plural | die Eltern der Kinder
b: Das ist das Auto meines Bruders. = Bu kardeşimin arabası. = That is my brother's car.
b: Der Name der Straße ist lang. = Sokağın adı uzun. = The name of the street is long.
b: Annas Wohnung ist klein. = Anna'nın evi küçük. = Anna's flat is small.
s: des + -s, der ~ Kısa isimler çoğu kez -es alır: des Mannes, des Tages. ein ve mein de değişir: eines, meines; einer, meiner. ~ Short nouns often take -es. ein and mein change too: eines, meines; einer, meiner.
b: Am Ende des Monats bekomme ich Geld. = Ay sonunda para alıyorum. = I get paid at the end of the month.
b: Die Farbe der Tür gefällt mir. = Kapının rengi hoşuma gidiyor. = I like the colour of the door.
u: Der Preis ___ Autos ist zu hoch. | des | der | dem ~ das Auto → des Autos
u: Das ist die Meinung ___ Leute. | der | des | den ~ Çoğul → der
u: Die Tür des ___ ist offen. | Hauses | Haus | Hause ~ Kısa isim → -es
u: Das ist der Hund ___ Nachbarin. | meiner | meine | meines ~ die Nachbarin → meiner
s: wegen, trotz, während, statt ~ Bu edatlar yazı dilinde Genitiv ister. Konuşmada wegen çoğu kez Dativ ile de duyulur. ~ These prepositions take the genitive in writing. In speech wegen is often used with the dative.
b: Wegen des Regens bleiben wir zu Hause. = Yağmur yüzünden evde kalıyoruz. = We are staying at home because of the rain.
b: Während des Films hat er geschlafen. = Film boyunca uyudu. = He slept during the film.
b: Trotz der Kälte gehen sie schwimmen. = Soğuğa rağmen yüzmeye gidiyorlar. = They go swimming despite the cold.
u: ___ des Essens darf man nicht telefonieren. | Während | Trotz | Statt ~ boyunca: während
u: Wegen ___ Krankheit kann sie nicht kommen. | einer | eine | einem ~ die Krankheit → einer
u: Trotz ___ Staus waren wir pünktlich. | des | dem | der ~ der Stau → des
u: Statt ___ Kaffees nehme ich Tee. | des | dem | den ~ statt + Genitiv
s: von ile söylemek ~ Konuşma dilinde ve artikelsiz çoğulda von + Dativ yaygındır: das Auto von meinem Bruder, die Eltern von zwei Kindern. ~ In speech and with nouns without an article, von + dative is common.
b: Das ist ein Freund von mir. = Bu bir arkadaşım. = This is a friend of mine.
b: Die Mutter von drei Kindern hat viel zu tun. = Üç çocuk annesinin işi çok. = The mother of three children has a lot to do.
u: Das ist das Haus von ___ Eltern. | meinen | meiner | meine ~ von + Dativ çoğul
u: Er ist ein Kollege von ___. | mir | mich | mein ~ von + Dativ
f: Das ist Auto des Mann. | Das ist das Auto des Mannes. ~ des + -es, das Auto
f: Annas's Bruder ist hier. | Annas Bruder ist hier. ~ Adlarda yalnız -s, kesme yok
f: Trotz den Regen gehen wir raus. | Trotz des Regens gehen wir raus. ~ trotz + Genitiv
@ inf | B1 | Infinitiv mit zu | zu + fiil | Infinitive with zu | zu
h: versuchen, vergessen, anfangen, hoffen, vorhaben ve "Es ist schön, …" kalıbından sonra zu + yalın fiil en sonda durur. Modal fiillerde zu yoktur. ~ After verbs like versuchen, vergessen, hoffen and phrases like Es ist schön, use zu + infinitive at the end. Never after modals.
t: normal | zu lernen | zu schlafen
t: ayrılan fiil | anzurufen | aufzustehen
t: zu yok | können, müssen, wollen | gehen, bleiben, lassen, hören, sehen
b: Ich versuche, früher aufzustehen. = Daha erken kalkmaya çalışıyorum. = I am trying to get up earlier.
b: Es ist wichtig, viel zu üben. = Çok alıştırma yapmak önemli. = It is important to practise a lot.
b: Hast du Lust, ins Kino zu gehen? = Sinemaya gitmek ister misin? = Do you feel like going to the cinema?
s: zu ne zaman gelir? ~ Birçok fiilden (versuchen, vergessen, beginnen, hoffen, versprechen), isimden (Zeit, Lust, Angst haben) ve "Es ist + sıfat"tan sonra. ~ After many verbs, after nouns such as Zeit, Lust, Angst haben, and after Es ist + adjective.
b: Er hat vergessen, die Tür zu schließen. = Kapıyı kapatmayı unuttu. = He forgot to close the door.
b: Ich habe keine Zeit, dir zu helfen. = Sana yardım edecek vaktim yok. = I don't have time to help you.
u: Ich hoffe, dich bald ___. | wiederzusehen | zu wiedersehen | wiedersehen ~ Ayrılan fiilde zu araya girer
u: Es ist verboten, hier ___. | zu rauchen | rauchen | geraucht ~ Es ist + sıfat, … zu
u: Sie hat angefangen, Klavier ___. | zu spielen | spielen | gespielt ~ anfangen … zu
u: Wir haben keine Lust ___. | aufzuräumen | zu aufräumen | aufräumen ~ zu araya girer
s: zu ne zaman gelmez? ~ Modal fiiller, werden, lassen, bleiben, gehen, sehen, hören ve helfen (kısa) sonrası zu yok. ~ No zu after modals, werden, lassen, bleiben, gehen, sehen, hören.
b: Ich gehe heute schwimmen. = Bugün yüzmeye gidiyorum. = I am going swimming today.
b: Bleib bitte sitzen! = Oturmaya devam et lütfen! = Please stay seated!
u: Ich höre jemanden ___. | singen | zu singen | gesungen ~ hören: zu yok
u: Kannst du mich morgen ___? | abholen | abzuholen | ab zu holen ~ Modal: zu yok
u: Wir gehen am Samstag ___. | tanzen | zu tanzen | getanzt ~ gehen: zu yok
s: um … zu, ohne … zu, statt … zu ~ um … zu: -mek için. ohne … zu: -meden. statt … zu: -mek yerine. ~ um … zu: in order to. ohne … zu: without. statt … zu: instead of.
b: Ich lerne Deutsch, um in Köln zu arbeiten. = Köln'de çalışmak için Almanca öğreniyorum. = I am learning German in order to work in Cologne.
b: Er ging, ohne sich zu verabschieden. = Vedalaşmadan gitti. = He left without saying goodbye.
u: Sie spart Geld, ___ ein Auto zu kaufen. | um | ohne | statt ~ amaç: um … zu
u: Er saß da, ___ ein Wort zu sagen. | ohne | um | statt ~ -meden: ohne … zu
u: ___ zu arbeiten, spielt er am Handy. | Statt | Um | Ohne dass ~ -mek yerine
u: Ich rufe an, um einen Termin ___. | zu machen | machen | gemacht ~ um … zu
f: Ich muss zu gehen. | Ich muss gehen. ~ Modal: zu yok
f: Ich vergesse immer, dich zu anrufen. | Ich vergesse immer, dich anzurufen. ~ zu araya girer
f: Es ist schön, hier sein. | Es ist schön, hier zu sein. ~ zu gerekir
@ vpr | B1 | warten auf, denken an | Edatlı fiiller | Verbs with prepositions | wof
h: Bu fiilleri edatıyla ve hâliyle birlikte ezberle: warten auf + Akk., träumen von + Dat. Şey için worauf, darauf; kişi için auf wen, auf ihn. ~ Learn the verb with its preposition and case. Things: worauf, darauf. People: auf wen, auf ihn.
t: warten auf + Akk. | sprechen über + Akk. | denken an + Akk.
t: träumen von + Dat. | teilnehmen an + Dat. | Angst haben vor + Dat.
t: sich freuen auf / über + Akk. | bitten um + Akk. | achten auf + Akk.
b: Ich warte auf den Bus. = Otobüsü bekliyorum. = I am waiting for the bus.
b: Er träumt von einem eigenen Haus. = Kendi evinin hayalini kuruyor. = He dreams of a house of his own.
b: Denkst du oft an deine Familie? = Aileni sık düşünür müsün? = Do you often think of your family?
s: Akkusativ alanlar ~ warten auf, denken an, sich freuen auf / über, sprechen über, bitten um, sich kümmern um, sich interessieren für, achten auf. ~ With the accusative: warten auf, denken an, sprechen über, bitten um, sich kümmern um, achten auf.
b: Darf ich Sie um einen Gefallen bitten? = Sizden bir iyilik isteyebilir miyim? = May I ask you a favour?
b: Wir sprechen über das Wetter. = Hava hakkında konuşuyoruz. = We are talking about the weather.
u: Ich warte schon lange ___ dich. | auf | für | an ~ warten auf
u: Denk bitte ___ den Schlüssel! | an | auf | von ~ denken an
u: Sie bittet ___ Hilfe. | um | für | nach ~ bitten um
u: Wir diskutieren ___ die neue Regel. | über | von | an ~ diskutieren über
s: Dativ alanlar ~ träumen von, sprechen mit, teilnehmen an, fragen nach, Angst haben vor, gehören zu, sich treffen mit, einladen zu. ~ With the dative: träumen von, teilnehmen an, fragen nach, Angst haben vor, gehören zu, einladen zu.
b: Viele Kinder haben Angst vor dem Zahnarzt. = Birçok çocuk dişçiden korkar. = Many children are afraid of the dentist.
b: Er hat nach dem Weg gefragt. = Yolu sordu. = He asked the way.
u: Ich nehme ___ einem Deutschkurs teil. | an | auf | in ~ teilnehmen an + Dativ
u: Jemand hat ___ dir gefragt. | nach | von | um ~ fragen nach
u: Ich lade dich ___ meinem Geburtstag ein. | zu | für | an ~ einladen zu
u: Sie hat Angst ___ Spinnen. | vor | von | für ~ Angst vor
s: worauf, darauf ~ Şey sorarken wo(r) + edat, "ona, onu" derken da(r) + edat. Kişide edat + zamir: Auf wen wartest du? Auf ihn. ~ For things: wo(r)- and da(r)- plus preposition. For people: preposition + pronoun.
b: Worauf wartest du? Auf den Zug. = Neyi bekliyorsun? Treni. = What are you waiting for? The train.
b: Das ist ein gutes Thema. Darüber möchte ich sprechen. = Bu iyi bir konu. Bunun hakkında konuşmak istiyorum. = That is a good topic. I would like to talk about it.
u: ___ denkst du? – An den Urlaub. | Woran | Worauf | An wen ~ Şey: wo + r + an
u: ___ wartest du? – Auf meine Schwester. | Auf wen | Worauf | Woran ~ Kişi: auf wen
u: Morgen ist die Party. Ich freue mich ___. | darauf | daran | auf sie ~ Şey, gelecek: darauf
u: ___ interessierst du dich? – Für Geschichte. | Wofür | Woran | Für wen ~ Şey: wofür
f: Ich warte für den Bus. | Ich warte auf den Bus. ~ warten auf
f: Worauf wartest du? Auf Anna? | Auf wen wartest du? Auf Anna? ~ Kişi: auf wen
f: Ich denke über dich jeden Tag. | Ich denke jeden Tag an dich. ~ denken an
@ zwt | B1 | sowohl … als auch, je … desto | İki parçalı bağlaçlar | Two-part conjunctions | zwt
h: İki parça birlikte ezberlenir: hem … hem de, ne … ne de, ya … ya da, sadece … değil … de. ~ Learn both halves together: both … and, neither … nor, either … or, not only … but also.
t: sowohl … als auch | hem … hem de
t: weder … noch | ne … ne de
t: entweder … oder | ya … ya da
t: nicht nur …, sondern auch | yalnız … değil, … de
t: zwar …, aber | gerçi … ama
t: je …, desto | ne kadar … o kadar
b: Sie spricht sowohl Deutsch als auch Türkisch. = Hem Almanca hem Türkçe konuşuyor. = She speaks both German and Turkish.
b: Ich habe weder Zeit noch Geld. = Ne vaktim var ne param. = I have neither time nor money.
b: Je mehr ich übe, desto besser werde ich. = Ne kadar çok çalışırsam o kadar iyi oluyorum. = The more I practise, the better I get.
s: hem, ne, ya ~ weder … noch zaten olumsuzdur, yanına nicht ya da kein konmaz. ~ weder … noch is already negative; do not add nicht or kein.
b: Entweder kommst du mit oder du bleibst hier. = Ya bizimle gelirsin ya burada kalırsın. = Either you come along or you stay here.
b: Er isst weder Fleisch noch Fisch. = Ne et yer ne balık. = He eats neither meat nor fish.
u: Das Hotel ist ___ schön als auch billig. | sowohl | weder | entweder ~ sowohl … als auch
u: Er kann weder lesen ___ schreiben. | noch | oder | als auch ~ weder … noch
u: ___ wir fahren heute oder morgen. | Entweder | Sowohl | Weder ~ entweder … oder
u: Ich mag sowohl Hunde ___ Katzen. | als auch | noch | oder ~ sowohl … als auch
s: zwar … aber, nicht nur … sondern auch ~ zwar ilk yarıda bir şeyi kabul eder, aber ikinci yarıda karşı çıkar. ~ zwar admits something, aber objects in the second half.
b: Die Wohnung ist zwar klein, aber gemütlich. = Ev küçük ama rahat. = The flat is small but cosy.
b: Er ist nicht nur klug, sondern auch nett. = Yalnız akıllı değil, nazik de. = He is not only clever but also kind.
u: Das Auto ist ___ alt, aber es fährt gut. | zwar | weder | je ~ zwar … aber
u: Sie singt nicht nur, ___ sie tanzt auch. | sondern | aber | oder ~ nicht nur … sondern auch
u: Der Film war zwar lang, ___ spannend. | aber | sondern | noch ~ zwar … aber
s: je … desto ~ je yan cümle yapar, fiili sona gider. desto + karşılaştırma + hemen fiil. ~ je starts a subordinate clause (verb last). desto + comparative is followed directly by the verb.
b: Je älter man wird, desto ruhiger wird man. = İnsan yaşlandıkça sakinleşir. = The older you get, the calmer you become.
b: Je früher wir losfahren, desto besser. = Ne kadar erken çıkarsak o kadar iyi. = The earlier we leave, the better.
u: Je länger ich warte, ___ nervöser werde ich. | desto | als | dann ~ je … desto
u: Je mehr du liest, desto mehr ___. | lernst du | du lernst | lernen du ~ desto + … + fiil
u: ___ schneller du fährst, desto gefährlicher ist es. | Je | Desto | Wie ~ je … desto
f: Ich habe weder keine Zeit noch Geld. | Ich habe weder Zeit noch Geld. ~ weder zaten olumsuz
f: Je mehr ich lerne, desto ich weiß mehr. | Je mehr ich lerne, desto mehr weiß ich. ~ desto + karşılaştırma + fiil
f: Er ist nicht nur müde, aber auch krank. | Er ist nicht nur müde, sondern auch krank. ~ nicht nur … sondern auch
@ plq | B1 | nachdem ich gegessen hatte | Geçmişin geçmişi | Past perfect | plq
h: Geçmişte olan iki şeyden daha önce olanı hatte / war + Partizip ile söylenir. En çok nachdem ile geçer. ~ Of two past events the earlier one takes hatte / war + participle. Often with nachdem.
t: haben | ich hatte gegessen | wir hatten gegessen
t: sein | ich war gegangen | wir waren gegangen
b: Nachdem ich gegessen hatte, ging ich schlafen. = Yemek yedikten sonra uyumaya gittim. = After I had eaten, I went to bed.
b: Der Zug war schon abgefahren. = Tren çoktan kalkmıştı. = The train had already left.
s: hatte mi, war mı? ~ Perfekt'teki kural aynen geçerli: haben alan fiil hatte, sein alan fiil war ister. ~ The same rule as in the perfect: haben verbs take hatte, sein verbs take war.
b: Ich hatte meinen Schlüssel vergessen. = Anahtarımı unutmuştum. = I had forgotten my key.
b: Sie waren schon nach Hause gegangen. = Eve gitmişlerdi bile. = They had already gone home.
u: Er war müde, weil er zu viel gearbeitet ___. | hatte | war | hat ~ arbeiten → haben → hatte
u: Als ich ankam, ___ alle schon gegangen. | waren | hatten | sind ~ gehen → sein → waren
u: Sie ___ noch nie so etwas gesehen. | hatte | war | wurde ~ sehen → haben → hatte
u: Ich kannte die Stadt, denn ich ___ schon einmal dort gewesen. | war | hatte | bin ~ sein → sein → war
s: nachdem ve bevor ~ nachdem ile önceki olay bir zaman geri gider: Plusquamperfekt + Präteritum; şimdi anlatılıyorsa Perfekt + Präsens. bevor'da iki zaman aynı kalır. ~ With nachdem the earlier event goes one tense back. With bevor both tenses stay the same.
b: Nachdem wir bezahlt hatten, verließen wir das Restaurant. = Ödedikten sonra lokantadan çıktık. = After we had paid, we left the restaurant.
b: Nachdem ich geduscht habe, frühstücke ich. = Duş aldıktan sonra kahvaltı ederim. = After I have showered, I have breakfast.
u: Nachdem sie die Prüfung bestanden ___, feierte sie. | hatte | war | hat ~ Önceki olay: Plusquamperfekt
u: Nachdem er aufgestanden ___, kochte er Kaffee. | war | hatte | ist ~ aufstehen → war
u: ___ wir losfuhren, tankten wir. | Bevor | Nachdem | Seitdem ~ -meden önce
u: Nachdem ich gegessen ___, putze ich mir die Zähne. | habe | hatte | bin ~ Şimdi: Perfekt
f: Nachdem ich gegessen, ging ich. | Nachdem ich gegessen hatte, ging ich. ~ hatte gerekir
f: Der Bus hatte schon abgefahren. | Der Bus war schon abgefahren. ~ abfahren → sein → war
f: Bevor ich hatte gegessen, wusch ich mir die Hände. | Bevor ich aß, wusch ich mir die Hände. ~ bevor: iki zaman aynı
`;
const LEK2_EN = String.raw`
@ be
s: Kısa ve uzun hâl ~ Konuşurken I am, I'm olur; he is, he's; they are, they're. Yaş da be ile söylenir: I am thirty.
b: I'm thirty years old. = Otuz yaşındayım.
b: It's cold today. = Bugün hava soğuk.
b: We're at the station. = İstasyondayız.
u: He ___ twenty years old. | is | has | are ~ Yaş be ile söylenir
u: It ___ very hot today. | is | are | has ~ Hava: it is
u: We ___ hungry. | are | have | is ~ Aç olmak: be hungry
s: Olumsuz ~ am, is, are sonrasına not gelir: I'm not, he isn't, they aren't.
b: I'm not tired. = Yorgun değilim.
b: This isn't my bag. = Bu benim çantam değil.
u: She ___ at work today. | isn't | aren't | don't ~ she → isn't
u: They ___ happy. | aren't | isn't | not ~ they → aren't
u: I ___ from London. | am not | amn't | aren't ~ I am not
s: Soru ~ Fiil öznenin önüne geçer: Is he …? Soru kelimesi en başta: Where are you?
b: Where are you from? = Nerelisin?
b: Is it far? = Uzak mı?
u: Where ___ my keys? | are | is | do ~ keys çoğul
u: ___ your sister here? | Is | Are | Does ~ your sister = she
f: I have twenty years old. | I am twenty years old. ~ Yaş be ile
f: She not is here. | She is not here. ~ not fiilden sonra
f: You are from where? | Where are you from? ~ Soru kelimesi başta
@ an
s: Ses önemli, harf değil ~ an hour (h okunmaz), a university (yu diye okunur). Kulağına ünlü geliyorsa an.
b: I'll be there in an hour. = Bir saate oradayım.
b: He goes to a university in Rome. = Roma'da bir üniversiteye gidiyor.
u: It takes ___ hour. | an | a | the ~ h okunmaz: an
u: She wants ___ umbrella. | an | a | – ~ Ünlü ses: an
u: He wears ___ uniform. | a | an | – ~ yu sesi: a
s: Meslekte a, genelde hiç ~ Türkçeden farklı olarak mesleğin önüne a gelir. Genel konuşurken ve sayılamayanlarda artikel yok: I like music.
b: My sister is a nurse. = Kız kardeşim hemşire.
b: I like coffee. = Kahveyi severim.
u: My father is ___ driver. | a | – | the ~ Meslek: a
u: I love ___ music. | – | the | a ~ Genel: artikelsiz
s: the: hangisi olduğu belli ~ İkinci kez geçen, tek olan ya da ikimizin de bildiği şey.
b: I saw a dog. The dog was big. = Bir köpek gördüm. Köpek büyüktü.
b: Where is the bathroom? = Banyo nerede?
u: Look at ___ moon! | the | a | an ~ Tek olan: the
u: I bought a book. ___ book is great. | The | A | An ~ İkinci kez: the
f: I am teacher. | I am a teacher. ~ Meslekte a
f: She has a apple. | She has an apple. ~ Ünlü: an
f: I like the music in general. | I like music in general. ~ Genel: artikelsiz
@ pl
s: -s, -es, -ies ~ -s, -x, -ch, -sh sonrası -es; ünsüz + y ise -ies: city, cities.
b: The cities are big. = Şehirler büyük.
b: I need two glasses. = İki bardak lazım.
u: I have three ___. | watches | watchs | watch ~ -ch → -es
u: We visited two ___. | cities | citys | city ~ -y → -ies
u: Look at the ___! | birds | bird | birdes ~ -s
s: Düzensizler ~ man, men; woman, women; child, children; foot, feet; tooth, teeth; mouse, mice; person, people.
b: Many people live here. = Burada çok insan yaşıyor.
b: My feet are cold. = Ayaklarım üşüyor.
u: Two ___ are waiting. | women | womans | womens ~ woman → women
u: Brush your ___! | teeth | tooths | teeths ~ tooth → teeth
u: There are many ___ in the park. | people | person | peoples ~ person → people
s: Sayılamayanlar ~ water, bread, money, information, advice, furniture çoğul olmaz. Saymak için: a piece of, a bottle of.
b: I need some information. = Biraz bilgiye ihtiyacım var.
u: Can you give me some ___? | advice | advices | an advice ~ Sayılamaz
u: Two ___ of water, please. | bottles | bottle | waters ~ Saymak için bottles of
f: Three childs are here. | Three children are here. ~ child → children
f: I have two dog. | I have two dogs. ~ Sayıdan sonra -s
f: The furnitures are new. | The furniture is new. ~ Sayılamaz
@ ps
s: he, she, it: -s ~ -o, -s, -ch, -sh sonrası -es: goes, watches. y → ies: study, studies. have → has.
b: She goes to work by bus. = İşe otobüsle gider.
b: He has two brothers. = İki erkek kardeşi var.
u: My brother ___ TV every evening. | watches | watch | watchs ~ -ch → -es
u: She ___ a big house. | has | have | haves ~ have → has
u: Tom ___ English at school. | studies | studys | study ~ y → ies
s: do ve does ~ Olumsuzda don't / doesn't, soruda do / does. does gelince fiilden -s düşer.
b: Do you like tea? = Çay sever misin?
b: She doesn't work on Sundays. = Pazarları çalışmaz.
u: They ___ eat meat. | don't | doesn't | aren't ~ they → don't
u: What time ___ the shop open? | does | do | is ~ the shop = it → does
u: He doesn't ___ me. | know | knows | knowing ~ does varsa fiil yalın
s: Sıklık kelimeleri ~ always, usually, often, sometimes, never asıl fiilden önce, be'den sonra gelir.
b: I always get up at seven. = Hep yedide kalkarım.
b: He is never late. = Hiç geç kalmaz.
u: She ___ coffee. | never drinks | drinks never | never drink ~ Fiilden önce
u: We ___ late. | are often | often are | often is ~ be'den sonra
f: He don't like fish. | He doesn't like fish. ~ he → doesn't
f: Does she works here? | Does she work here? ~ does varsa -s yok
f: I go always by car. | I always go by car. ~ Fiilden önce
@ pc
s: -ing yazımı ~ -e düşer: make, making. Kısa ünlü + tek ünsüz ikizlenir: run, running; sit, sitting.
b: He is making dinner. = Akşam yemeği hazırlıyor.
b: The kids are running. = Çocuklar koşuyor.
u: I am ___ a letter. | writing | writeing | writting ~ -e düşer
u: She is ___ in the pool. | swimming | swiming | swims ~ m ikizlenir
u: They are ___ on the sofa. | sitting | siting | sit ~ t ikizlenir
s: Şimdi mi, her zaman mı? ~ now, at the moment, look! varsa -ing; every day, usually varsa geniş zaman.
b: I usually drink tea, but today I'm drinking coffee. = Genelde çay içerim ama bugün kahve içiyorum.
u: Be quiet! The baby ___. | is sleeping | sleeps | sleep ~ Şu an
u: He ___ to work every day. | walks | is walking | walk ~ Her gün: geniş zaman
u: At the moment I ___ for a job. | am looking | look | looks ~ Şu sıralar
s: -ing almayan fiiller ~ know, want, need, like, love, understand, believe -ing almaz: I want, I know.
b: I don't understand this word. = Bu kelimeyi anlamıyorum.
u: I ___ a new phone. | need | am needing | needing ~ need -ing almaz
u: She ___ the answer. | knows | is knowing | know ~ know -ing almaz
f: She reading a book. | She is reading a book. ~ is gerekir
f: I am wanting a tea. | I want a tea. ~ want -ing almaz
f: What you are doing? | What are you doing? ~ Soruda are öne geçer
@ thr | A1 | There is, there are | Var, yok | There is, there are
h: Türkçedeki "var" there is (tekil) ya da there are (çoğul) ile söylenir. have ise kişinin sahip olmasıdır. ~ there is / there are
t: tekil | There is a park. | There isn't a park.
t: çoğul | There are two parks. | There aren't any parks.
t: soru | Is there a park? | Are there any parks?
b: There is a bank on the corner. = Köşede bir banka var.
b: There are three rooms. = Üç oda var.
b: Is there a problem? = Bir sorun mu var?
s: some ve any ~ Olumlu cümlede some, soru ve olumsuzda any: There are some eggs. There isn't any milk.
b: There isn't any milk. = Hiç süt yok.
b: Are there any shops near here? = Yakında dükkân var mı?
u: There ___ a dog in the garden. | is | are | has ~ Tekil
u: There ___ five people in the room. | are | is | have ~ Çoğul
u: There isn't ___ bread. | any | some | no ~ Olumsuz: any
u: There are ___ apples on the table. | some | any | a ~ Olumlu: some
s: there mi, have mi? ~ Bir yerde var: there is. Birinin var: he has.
b: There is a car in front of the house. = Evin önünde bir araba var.
b: My neighbour has a new car. = Komşumun yeni bir arabası var.
u: My sister ___ two children. | has | there are | have ~ Birinin var: has
u: ___ a good restaurant in this street. | There is | It has | Has ~ Bir yerde var
u: How many chairs ___ there? | are | is | have ~ chairs çoğul
f: There is two cats. | There are two cats. ~ Çoğul: are
f: In my room has a bed. | There is a bed in my room. ~ Yerde var: there is
f: There aren't some eggs. | There aren't any eggs. ~ Olumsuz: any
@ poe | A1 | my, your, his, her | Benim, senin, onun | Possessives
h: İyelik kelimesi isme göre değişmez, yalnız sahibine göre seçilir: his erkek, her kadın, its hayvan ya da eşya. ~ possessives
t: I | my | we | our
t: you | your | they | their
t: he | his | she | her
b: This is my brother. = Bu kardeşim.
b: Her name is Anna. = Onun adı Anna.
b: Their house is big. = Onların evi büyük.
s: his mi, her mi? ~ Türkçede ikisi de "onun". Sahibi erkekse his, kadınsa her. Sahip olunan şey önemli değil.
b: Tom loves his mother. = Tom annesini sever.
b: Anna loves her father. = Anna babasını sever.
u: This is Peter and this is ___ wife. | his | her | he ~ Peter erkek
u: Mary is looking for ___ phone. | her | his | she ~ Mary kadın
u: We live here. This is ___ flat. | our | we | their ~ we → our
u: The dog is eating ___ food. | its | it's | her's ~ its: kesme yok
s: 's: Tom'un ~ Kişide 's: Tom's car. Çoğul -s'den sonra yalnız kesme: my parents' house.
b: Tom's car is red. = Tom'un arabası kırmızı.
b: This is my sister's room. = Bu kız kardeşimin odası.
u: That is ___ bike. | Paul's | Pauls | the Paul's ~ Kişi + 's
u: My ___ name is Leo. | brother's | brothers | brother ~ Tekil + 's
f: He's name is Ali. | His name is Ali. ~ his = onun
f: This is the car of Tom's. | This is Tom's car. ~ Kişide 's
f: Anna loves his husband Tom very much. | Anna loves her husband Tom very much. ~ Anna kadın: her
@ prp | A1 | in, on, at | Yer ve zaman edatları | Prepositions
h: at: nokta (saat, belli yer). on: gün ve yüzey. in: ay, yıl, içinde. ~ at, on, in
t: at | at five o'clock | at the station
t: on | on Monday | on the table
t: in | in May, in 2020 | in the box
b: The film starts at eight. = Film sekizde başlıyor.
b: I work on Saturday. = Cumartesi çalışıyorum.
b: The milk is in the fridge. = Süt buzdolabında.
s: Zaman ~ at five, at night, at the weekend; on Monday, on 3 May; in the morning, in summer.
b: See you on Friday! = Cuma görüşürüz!
b: I drink tea in the morning. = Sabahları çay içerim.
u: My birthday is ___ July. | in | on | at ~ Ay: in
u: The train leaves ___ 9:15. | at | on | in ~ Saat: at
u: We play football ___ Sunday. | on | in | at ~ Gün: on
u: I don't work ___ night. | at | in | on ~ at night
u: It is cold ___ winter. | in | on | at ~ Mevsim: in
s: Yer ~ in: içinde (in the room, in Berlin). on: üstünde (on the wall). at: yanında, belli bir noktada (at the bus stop, at home, at work).
b: He is at home. = Evde.
b: The picture is on the wall. = Resim duvarda.
u: Your keys are ___ the table. | on | in | at ~ Üstünde
u: They live ___ London. | in | at | on ~ Şehir: in
u: She is waiting ___ the bus stop. | at | in | on ~ Nokta: at
u: He isn't ___ work today. | at | on | in the ~ at work
f: I go to bed in eleven o'clock. | I go to bed at eleven o'clock. ~ Saat: at
f: See you in Monday! | See you on Monday! ~ Gün: on
f: He is in home. | He is at home. ~ at home
@ can
s: can ve can't ~ Yetenek, izin ve rica. Soruda başa geçer: Can you help me?
b: Can you help me? = Bana yardım eder misin?
b: I can't find my glasses. = Gözlüğümü bulamıyorum.
u: ___ you swim? | Can | Do can | Are can ~ Soruda can başta
u: Sorry, I ___ come tomorrow. | can't | don't can | not can ~ can't
u: Could you ___ the door, please? | open | opens | to open ~ Yalın fiil
s: must, have to, mustn't, don't have to ~ mustn't: yasak. don't have to: gerek yok. have to gündelik zorunluluk: I have to work.
b: You mustn't smoke here. = Burada sigara içmen yasak.
b: You don't have to come. = Gelmene gerek yok.
u: It's Sunday. We ___ get up early. | don't have to | mustn't | must ~ Gerek yok
u: You ___ touch that! It's dangerous. | mustn't | don't have to | should ~ Yasak
u: She ___ work tomorrow. | has to | have to | musts ~ she has to
s: should, may, might ~ should öğüt, may / might "belki". Hepsinden sonra yalın fiil.
b: You should drink more water. = Daha çok su içmelisin.
b: It might rain. = Yağmur yağabilir.
u: Take a coat. It ___ be cold. | might | must to | can to ~ belki
u: You ___ smoke so much. | shouldn't | don't should | not should ~ shouldn't
f: He cans swim. | He can swim. ~ -s gelmez
f: You must to go. | You must go. ~ to gelmez
f: I don't can come. | I can't come. ~ can't
@ pa
s: Düzenli fiiller ~ play, played; stop, stopped; study, studied; like, liked.
b: We watched a film. = Film izledik.
b: The bus stopped here. = Otobüs burada durdu.
u: She ___ for the exam. | studied | studyed | study ~ y → ied
u: The car ___ at the red light. | stopped | stoped | stop ~ p ikizlenir
u: I ___ my mother yesterday. | called | calld | call ~ -ed
s: Düzensizler ve be ~ have, had; get, got; come, came; eat, ate; take, took. be: I was, you were.
b: I was at home yesterday. = Dün evdeydim.
b: They ate pizza. = Pizza yediler.
u: We ___ at the cinema last night. | were | was | did ~ we were
u: He ___ a photo. | took | taked | takes yesterday ~ take → took
u: I ___ up late today. | got | getted | get yesterday ~ get → got
u: She ___ a headache. | had | haved | has yesterday ~ have → had
s: did ile olumsuz ve soru ~ did geçmişi gösterir, fiil yalın kalır. be için did kullanılmaz: Were you …?
b: I didn't sleep well. = İyi uyumadım.
b: Where did you go? = Nereye gittin?
u: Where ___ you born? | were | did | was ~ be ile: were
u: What did you ___? | say | said | says ~ Yalın fiil
u: ___ it cold yesterday? | Was | Did | Were ~ be ile: was
f: I didn't went out. | I didn't go out. ~ didn't + yalın fiil
f: Did you was ill? | Were you ill? ~ be ile did yok
f: He goed home. | He went home. ~ go → went
@ fu
s: going to: plan ~ am / is / are + going to + yalın fiil. Önceden karar verilmiş ya da işareti görülen şey.
b: Look at the clouds! It's going to rain. = Bulutlara bak! Yağmur yağacak.
b: What are you going to do tonight? = Bu gece ne yapacaksın?
u: She is going to ___ a baby. | have | has | having ~ Yalın fiil
u: ___ you going to help us? | Are | Do | Will ~ are going to
u: I ___ going to buy it. | am not | don't | won't ~ am not going to
s: will: söz, tahmin, anlık karar ~ Bütün kişilerde aynı. Olumsuzu won't.
b: I won't tell anyone. = Kimseye söylemem.
b: I think he'll come. = Sanırım gelecek.
u: It's hot in here. I ___ open the window. | will | am | going to ~ Anlık karar
u: I promise I ___ be late. | won't | don't | will not to ~ Söz: won't
u: Maybe they ___ win. | will | are | going ~ Tahmin
s: Sözleşilmiş iş: -ing ~ Günü ve saati belli iş için şimdiki zaman kullanılır: I'm meeting Tom at six.
b: I'm flying to Rome on Friday. = Cuma günü Roma'ya uçuyorum.
u: We ___ dinner with Anna tonight. | are having | have had | will having ~ Sözleşilmiş iş
u: I ___ the doctor at ten tomorrow. | am seeing | saw | seeing ~ Randevu
f: I will to call you. | I will call you. ~ to gelmez
f: She is go to cook. | She is going to cook. ~ going to
f: He wills help. | He will help. ~ -s gelmez
@ cmp | A2 | bigger, the biggest | Karşılaştırma | Comparing
h: Kısa sıfat -er / -est, uzun sıfat more / most alır. "-den" için than. ~ comparatives
t: small | smaller | the smallest
t: big | bigger | the biggest
t: happy | happier | the happiest
t: beautiful | more beautiful | the most beautiful
t: good, bad | better, worse | the best, the worst
b: My house is smaller than yours. = Evim seninkinden küçük.
b: This is the best day of my life. = Bu hayatımın en iyi günü.
b: She is as tall as me. = Benim kadar uzun.
s: -er mi, more mu? ~ Bir heceli ve -y ile biten sıfatlar -er; uzunlar more. İkisi birden olmaz.
b: The red car is cheaper. = Kırmızı araba daha ucuz.
b: This book is more interesting. = Bu kitap daha ilginç.
u: The train is ___ than the bus. | faster | more fast | fastest ~ Kısa: -er
u: This hotel is ___ than that one. | more expensive | expensiver | expensive ~ Uzun: more
u: Today I feel ___ than yesterday. | better | gooder | more good ~ good → better
u: He is ___ than his brother. | heavier | heavyer | more heavy ~ y → ier
s: the -est, the most ~ Üçten çok şey arasında en üst: the biggest, the most important.
b: What is the longest river in Europe? = Avrupa'nın en uzun nehri hangisi?
u: This is the ___ room in the house. | biggest | bigger | most big ~ the + -est
u: It was the ___ film of the year. | worst | baddest | worse ~ bad → worst
u: She is the ___ student in the class. | most intelligent | intelligentest | more intelligent ~ Uzun: the most
u: He is as old ___ my father. | as | than | like ~ as … as
f: She is more taller than me. | She is taller than me. ~ İkisi birden olmaz
f: He is taller then me. | He is taller than me. ~ than
f: It is the most big city. | It is the biggest city. ~ Kısa: -est
@ mch | A2 | much, many, a lot of | Çok, az | Quantity
h: Sayılabilene many ve a few, sayılamayana much ve a little. a lot of ikisine de gelir. ~ quantity
t: sayılır | many books | a few books
t: sayılamaz | much water | a little water
t: ikisi | a lot of books | a lot of water
b: How many eggs do we need? = Kaç yumurta lazım?
b: How much is this? = Bu ne kadar?
b: I have a lot of work. = Çok işim var.
s: How many, how much ~ Sayabiliyorsan many, ölçüyor ya da parasını soruyorsan much.
b: How much time do we have? = Ne kadar vaktimiz var?
u: How ___ people are coming? | many | much | a lot ~ people sayılır
u: How ___ sugar do you want? | much | many | few ~ sugar sayılmaz
u: How ___ does it cost? | much | many | money ~ Fiyat: much
s: a few, a little, too, enough ~ too much / too many: gereğinden çok. enough: yeterince (isimden önce, sıfattan sonra).
b: I speak a little English. = Biraz İngilizce konuşurum.
b: This coat is too big. = Bu manto fazla büyük.
u: I have only ___ friends here. | a few | a little | much ~ friends sayılır
u: There is ___ milk left. | a little | a few | many ~ milk sayılmaz
u: We don't have ___ chairs. | enough | too | much ~ yeterince
u: You eat too ___ chocolate. | much | many | lot ~ sayılmaz
f: I have much friends. | I have many friends. ~ Sayılır: many
f: He isn't enough old. | He isn't old enough. ~ enough sıfattan sonra
f: How many money do you have? | How much money do you have? ~ money sayılmaz
@ pp
s: Hiç yaptın mı? ~ ever, never, once, twice ile deneyim anlatılır, ne zaman olduğu söylenmez.
b: I've never flown before. = Daha önce hiç uçmadım.
b: Have you ever eaten sushi? = Hiç suşi yedin mi?
u: Have you ever ___ a camel? | ridden | rode | ride ~ 3. hâl: ridden
u: He has ___ been to Spain. | never | ever not | no ~ hiç: never
u: I have ___ this film twice. | seen | saw | see ~ 3. hâl: seen
s: just, already, yet ~ just: az önce. already: çoktan. yet: soruda "artık mı", olumsuzda "henüz", cümle sonunda.
b: I've just arrived. = Az önce vardım.
b: Have you finished yet? = Bitirdin mi artık?
u: She hasn't called ___. | yet | already | just ~ Olumsuzda henüz: yet
u: I've ___ done my homework. | already | yet | ever ~ çoktan
u: They have ___ left, one minute ago. | just | yet | since ~ az önce
s: since, for ve geçmiş zaman farkı ~ yesterday, last week, in 2010, ago varsa past simple. Şimdiye uzanıyorsa present perfect.
b: I've known him since 2015. = Onu 2015'ten beri tanıyorum.
b: I met him in 2015. = Onunla 2015'te tanıştım.
u: She has worked here ___ five years. | for | since | ago ~ Süre: for
u: We ___ to Paris last summer. | went | have been | have gone ~ last summer: past simple
u: How long ___ you lived here? | have | did | are ~ Şimdiye uzanıyor
f: I have seen him yesterday. | I saw him yesterday. ~ yesterday: past simple
f: She has went home. | She has gone home. ~ 3. hâl: gone
f: I live here since 2019. | I have lived here since 2019. ~ since: present perfect
@ cnd | B1 | If I had time, I would come | Koşul cümleleri | Conditionals
h: Olabilir: if + geniş zaman, will. Hayal: if + geçmiş zaman, would. Kaçan fırsat: if + had + 3. hâl, would have. ~ conditionals
t: 1 | If it rains, | I will stay at home.
t: 2 | If I had money, | I would buy a car.
t: 3 | If I had known, | I would have come.
b: If you call me, I'll come. = Ararsan gelirim.
b: If I were you, I would go. = Yerinde olsam giderdim.
b: If we had left earlier, we would have caught the train. = Daha erken çıksaydık treni yakalardık.
s: Olabilir: 1. tip ~ if'li yarıda will kullanılmaz: If it rains (will rain değil).
b: If she is late, we will start without her. = Geç kalırsa onsuz başlarız.
u: If you ___ hard, you will pass. | study | will study | studied ~ if yarısında geniş zaman
u: If I see him, I ___ tell him. | will | would | am ~ 1. tip: will
u: What will you do if you ___ the bus? | miss | will miss | missed ~ if yarısında geniş zaman
s: Hayal: 2. tip ~ if'li yarı geçmiş zamanda ama anlam şimdi. be için hep were denir.
b: What would you do if you won a million? = Bir milyon kazansan ne yapardın?
u: If I ___ rich, I would travel. | were | am | would be ~ Hayal: were
u: If she had more time, she ___ learn Spanish. | would | will | had ~ 2. tip: would
u: If we ___ a garden, we would grow tomatoes. | had | have | would have ~ 2. tip: geçmiş
s: Kaçan fırsat: 3. tip ~ if + had + 3. hâl, would have + 3. hâl. Artık değiştirilemez.
b: If he had driven slowly, the accident wouldn't have happened. = Yavaş sürseydi kaza olmazdı.
u: If I had known, I ___ helped you. | would have | will have | had ~ would have + 3. hâl
u: If you had asked me, I would have ___ yes. | said | say | saying ~ 3. hâl
u: If it ___ rained, we would have gone out. | hadn't | didn't | wouldn't ~ had + 3. hâl
f: If it will rain, I stay home. | If it rains, I will stay home. ~ if yarısında will yok
f: If I would be you, I would go. | If I were you, I would go. ~ if yarısında would yok
f: If I had knew, I would have come. | If I had known, I would have come. ~ 3. hâl: known
@ psv | B1 | It is made, it was built | Edilgen | The passive
h: Yapan önemli değilse be + 3. hâl. Zamanı be gösterir: is made, was made, has been made, will be made. ~ passive
t: geniş zaman | It is made in Italy.
t: geçmiş | It was made in 1990.
t: perfect | It has been made.
t: modal | It must be made.
b: English is spoken here. = Burada İngilizce konuşulur.
b: The house was built in 1920. = Ev 1920'de yapıldı.
b: The car must be repaired. = Araba tamir edilmeli.
s: Şimdi ve geçmişte ~ Tekil is / was, çoğul are / were. Ardından 3. hâl.
b: These phones are made in Korea. = Bu telefonlar Kore'de üretilir.
b: My bike was stolen. = Bisikletim çalındı.
u: Rice ___ grown in China. | is | are | has ~ Tekil: is
u: The letters ___ sent yesterday. | were | was | are ~ Çoğul geçmiş
u: This song was ___ by a child. | written | wrote | writing ~ 3. hâl
s: Yapan ve modal ~ Yapanı söylemek için by. Modal ile: can be, must be, will be + 3. hâl.
b: The picture was painted by my daughter. = Resmi kızım yaptı.
b: The work will be finished soon. = İş yakında bitecek.
u: He was bitten ___ a dog. | by | from | with ~ Yapan: by
u: This door must ___ closed. | be | is | been ~ Modal + be
u: The road has ___ closed. | been | be | being ~ has been + 3. hâl
f: The house was build in 1950. | The house was built in 1950. ~ 3. hâl: built
f: My car stolen yesterday. | My car was stolen yesterday. ~ was gerekir
f: It must be do today. | It must be done today. ~ 3. hâl: done
`;
