/* Endstation Neustadt – ders içeriği.
   Yeni bölüm eklemek için aynı biçimde bir "# ..." bloğu yazmak yeterli.
   #  seviye | Almanca ad | Türkçe ad | başlangıç yeri
   i: hikâye (TR)            g: dilbilgisi başlığı :: açıklama (satır sonu için //)
   w: kelimeler              s: cümle = çeviri
   talk: kişi @ yer          > NPC cümlesi = çeviri      ? doğru | yanlış | yanlış ~ neden
   go: yer :: Almanca tarif = çeviri
   fetch: yer :: istek = çeviri :: urun*adet,...
   find: yer :: tarif = çeviri :: özellikler
   gates: soru|doğru|yanlış|yanlış ; ...
   taxi: yolcu > hedef yer   chase: kişi  */
const PEOPLE = {
  krause: { name: 'Frau Krause', f: 1, top: 'blue', hair: 'grey', glasses: 1, pitch: 1.05 },
  murat: { name: 'Murat', f: 0, top: 'red', hair: 'black', beard: 1, pitch: .9 },
  lena: { name: 'Lena', f: 1, top: 'yellow', hair: 'red', pitch: 1.2 },
  schmitt: { name: 'Herr Schmitt', f: 0, top: 'brown', hair: 'grey', hat: 'black', pitch: .75 },
  hilde: { name: 'Oma Hilde', f: 1, top: 'purple', hair: 'white', glasses: 1, pitch: 1.1 },
  weber: { name: 'Dr. Weber', f: 1, top: 'white', hair: 'brown', pitch: 1 },
  vogel: { name: 'Kommissar Vogel', f: 0, top: 'black', hair: 'brown', beard: 1, pitch: .8 },
  nina: { name: 'Nina', f: 1, top: 'green', hair: 'black', bag: 'brown', pitch: 1.15 },
  falk: { name: 'Herr Falk', f: 0, top: 'grey', hair: 'blond', glasses: 1, pitch: .85 },
  fuchs: { name: 'Der Fuchs', f: 0, top: 'orange', hair: 'red', hat: 'black', pitch: 1 },
  fahrer: { name: 'Falks Fahrer', f: 0, top: 'black', hair: 'black', glasses: 1, pitch: .8 },
  polizei: { name: 'Polizistin Berg', f: 1, top: 'navy', hair: 'blond', hat: 'navy', pitch: 1 }
};
const ITEMS = {
  apfel: ['🍎', 'der Apfel', 'elma'], brot: ['🍞', 'das Brot', 'ekmek'], kaese: ['🧀', 'der Käse', 'peynir'],
  milch: ['🥛', 'die Milch', 'süt'], ei: ['🥚', 'das Ei', 'yumurta'], tomate: ['🍅', 'die Tomate', 'domates'],
  fisch: ['🐟', 'der Fisch', 'balık'], wasser: ['💧', 'das Wasser', 'su'], kuchen: ['🍰', 'der Kuchen', 'pasta, kek'],
  schluessel: ['🔑', 'der Schlüssel', 'anahtar'], brief: ['✉️', 'der Brief', 'mektup'], buch: ['📕', 'das Buch', 'kitap'],
  uhr: ['⌚', 'die Uhr', 'saat'], blume: ['🌷', 'die Blume', 'çiçek'], koffer: ['🧳', 'der Koffer', 'bavul'],
  handy: ['📱', 'das Handy', 'cep telefonu'], kamera: ['📷', 'die Kamera', 'kamera'], schirm: ['☂️', 'der Regenschirm', 'şemsiye'],
  brille: ['👓', 'die Brille', 'gözlük'], kartoffel: ['🥔', 'die Kartoffel', 'patates']
};
const COURSE = String.raw`
# A1 | Ankunft | Varış | bahnhof
i: Neustadt'a trenle geldin. İki dakika arkanı döndün ve dedenden kalan saatin olduğu bavul yok oldu. Perondaki kırmızı kazaklı, uzun saçlı adam da öyle. Tek kelime Almanca bilmeden bu şehirde ne yapacaksın? Danışmadan başla.
g: Merhaba de, kendini tanıt :: <b>sein</b> (olmak): ich <b>bin</b>, du <b>bist</b>, er/sie <b>ist</b>, Sie <b>sind</b>//Fiil hep <b>2. sırada</b> durur: Ich <b>heiße</b> Deniz. Woher <b>kommen</b> Sie?//ich → <b>-e</b>, du → <b>-st</b>, er/sie → <b>-t</b>, Sie → <b>-en</b>//Tanımadığın yetişkine <b>Sie</b>, arkadaşına <b>du</b>.
w: der Bahnhof=tren istasyonu; die Stadt=şehir; der Zug=tren; der Koffer=bavul; der Name=isim; die Türkei=Türkiye; der Mann=adam; die Frau=kadın; heißen=adı olmak; kommen=gelmek; wohnen=oturmak, ikamet etmek; danke=teşekkürler; bitte=lütfen, rica ederim; ja=evet; nein=hayır; hier=burada; weg=gitmiş, kayıp; die Hilfe=yardım
s: Ich heiße Deniz. = Benim adım Deniz.
s: Ich komme aus der Türkei. = Türkiye'den geliyorum.
s: Mein Koffer ist weg! = Bavulum yok!
s: Wie heißen Sie? = Adınız ne?
s: Ich wohne jetzt in Neustadt. = Artık Neustadt'ta oturuyorum.
talk: krause @ bahnhof
> Guten Tag! Kann ich Ihnen helfen? = İyi günler! Size yardım edebilir miyim?
? Guten Tag! Ja, bitte. | Gute Nacht! Nein, danke. | Tschüss! Ja, bitte. ~ Gündüz selam: Guten Tag. "Gute Nacht" yatarken, "Tschüss" ayrılırken söylenir.
> Wie heißen Sie? = Adınız ne?
? Ich heiße {n}. | Ich heißt {n}. | Ich heißen {n}. ~ ich → -e: ich heiße.
> Woher kommen Sie, {n}? = Nereden geliyorsunuz, {n}?
? Ich komme aus der Türkei. | Ich komme in der Türkei. | Ich kommt aus der Türkei. ~ "-den gelmek" = aus. Türkei dişil olduğu için "aus der Türkei".
> Und was ist passiert? = Peki ne oldu?
? Mein Koffer ist weg! | Mein Koffer bin weg! | Mein Koffer sind weg! ~ Der Koffer = er, yani "ist".
> Oh nein! Ein Mann war hier. Er ist jetzt in der Stadt. Gehen Sie zum Café, Murat hilft Ihnen! = Olamaz! Burada bir adam vardı. Şimdi şehirde. Kafeye gidin, Murat size yardım eder!
? Vielen Dank! Auf Wiedersehen! | Bitte sehr! Guten Morgen! | Nein, ich bin Murat! ~ Resmî vedalaşma: Auf Wiedersehen.
gates: ___ Bahnhof|der|die|das; ___ Stadt|die|der|das; ich ___|bin|ist|sind; ___ Koffer|der|das|die; Sie ___ (siz)|sind|bin|bist; ___ Frau|die|das|der
go: cafe :: Das Café ist im Zentrum. = Kafe merkezde.
talk: murat @ cafe
> Hallo! Ich bin Murat. Und du? = Selam! Ben Murat. Ya sen?
? Hallo! Ich bin {n}. | Hallo! Du bist {n}. | Hallo! Ich ist {n}. ~ ich bin.
> Wo wohnst du? = Nerede oturuyorsun?
? Ich wohne jetzt in Neustadt. | Ich wohnst jetzt in Neustadt. | Ich komme jetzt in Neustadt. ~ wohnen = oturmak; ich wohne.
> Super! Willkommen in Neustadt! = Harika! Neustadt'a hoş geldin!

# A1 | Kaffee, bitte! | Bir kahve lütfen | cafe
i: Murat sana bir iş teklif ediyor ama önce sınıyor: Almanca sipariş alabilecek misin? Kahve kokusu, aceleci müşteriler ve ilk maaşın.
g: Bir şey istemek: Akkusativ :: Nesne olan isimde yalnızca <b>der</b> değişir: der → <b>den</b>, ein → <b>einen</b>//der Kaffee → Ich möchte <b>einen</b> Kaffee.//die Suppe → Ich möchte <b>eine</b> Suppe. das Wasser → <b>ein</b> Wasser.//Yok/değil: <b>kein</b> isimle (keinen Zucker), <b>nicht</b> fiille.//haben: ich habe, du <b>hast</b>, er <b>hat</b>
w: der Kaffee=kahve; der Tee=çay; das Wasser=su; der Zucker=şeker; die Milch=süt; der Kuchen=kek, pasta; das Brötchen=küçük ekmek; die Suppe=çorba; das Frühstück=kahvaltı; die Rechnung=hesap; der Kellner=garson; trinken=içmek; essen=yemek yemek; möchten=istemek (kibar); bezahlen=ödemek; haben=sahip olmak; mit=ile; ohne=-siz, olmadan; lecker=lezzetli
s: Ich möchte einen Kaffee, bitte. = Bir kahve istiyorum, lütfen.
s: Ich trinke Tee ohne Zucker. = Çayı şekersiz içerim.
s: Die Rechnung, bitte! = Hesap, lütfen!
s: Haben Sie heute Kuchen? = Bugün pastanız var mı?
s: Ich habe keinen Hunger. = Aç değilim.
talk: murat @ cafe
> Du brauchst Arbeit? Ich brauche einen Kellner! Was sagst du zum Gast? = İşe mi ihtiyacın var? Bana bir garson lazım! Müşteriye ne dersin?
? Was möchten Sie trinken? | Was möchten Sie trinkt? | Was Sie möchten trinken? ~ möchten 2. sırada, asıl fiil yalın hâlde sonda.
> Ich möchte einen Kaffee und ein Wasser. = Bir kahve ve bir su istiyorum.
? Mit Milch oder ohne Milch? | Mit Milch oder kein Milch? | Mit Milch oder nicht Milch? ~ mit = ile, ohne = -siz.
> Ohne Milch. Haben Sie auch Suppe? = Sütsüz. Çorbanız da var mı?
? Nein, wir haben heute keine Suppe. | Nein, wir haben heute nicht Suppe. | Nein, wir haben heute keinen Suppe. ~ İsmi olumsuzlarken kein-. Suppe dişil: keine.
> Schade. Dann nehme ich einen Kuchen. = Yazık. O zaman bir pasta alayım.
? Gern! Der Kuchen ist sehr lecker. | Gern! Den Kuchen ist sehr lecker. | Gern! Das Kuchen ist sehr lecker. ~ Özne yalın hâlde kalır: der Kuchen.
fetch: markt :: Hol bitte Milch, zwei Eier und ein Brot vom Markt! = Pazardan süt, iki yumurta ve bir ekmek getir lütfen! :: milch*1,ei*2,brot*1
talk: murat @ cafe
> Perfekt! Hast du alles? = Mükemmel! Her şey tamam mı?
? Ja, ich habe das Brot, die Milch und die Eier. | Ja, ich hast das Brot, die Milch und die Eier. | Ja, ich habe den Brot, der Milch und die Eier. ~ ich habe; das Brot ve die Milch Akkusativ'de değişmez.
> Du bist gut! Hier sind fünfzig Euro. = İyisin! Al sana elli euro.
? Danke! Ich nehme jetzt einen Tee. | Danke! Ich nehme jetzt ein Tee. | Danke! Ich nehme jetzt der Tee. ~ der Tee → einen Tee.

# A1 | Was kostet das? | Ne kadar? | markt
i: Pazarda bir saat tezgâhı var. Dedenin saatine çok benzeyen bir şey görmüşler. Pazarlık yapman için sayıları bilmen gerek.
g: Sayılar ve çoğul :: 21 = <b>ein-und-zwanzig</b> (önce birler!). 45 = fünfundvierzig.//Çoğulun artikeli hep <b>die</b>: der Apfel → die Äpfel, das Ei → die Eier.//Was <b>kostet</b> die Uhr? (tekil) / Was <b>kosten</b> die Äpfel? (çoğul)
w: der Markt=pazar; die Uhr=saat; das Geld=para; der Preis=fiyat; der Apfel=elma; die Kartoffel=patates; das Gemüse=sebze; das Obst=meyve; das Kilo=kilo; kosten=mal olmak; kaufen=satın almak; verkaufen=satmak; brauchen=ihtiyacı olmak; billig=ucuz; teuer=pahalı; viel=çok; wenig=az; alt=eski, yaşlı; neu=yeni
s: Was kostet die alte Uhr? = Eski saat ne kadar?
s: Das ist zu teuer! = Bu çok pahalı!
s: Ich brauche zwei Kilo Kartoffeln. = İki kilo patatese ihtiyacım var.
s: Die Äpfel kosten drei Euro. = Elmalar üç euro.
s: Ich kaufe das Gemüse auf dem Markt. = Sebzeyi pazardan alırım.
talk: hilde @ markt
> Guten Morgen, junger Mensch! Was möchten Sie? = Günaydın genç! Ne istersiniz?
? Was kosten die Äpfel? | Was kostet die Äpfel? | Was koste die Äpfel? ~ Äpfel çoğul: kosten.
> Ein Kilo kostet einundzwanzig... nein, zwei Euro! = Kilosu yirmi bir... yok, iki euro!
? Gut, ich nehme zwei Kilo. | Gut, ich nehmen zwei Kilo. | Gut, ich nimmt zwei Kilo. ~ ich nehme, er nimmt.
> Das macht vier Euro. Noch etwas? = Dört euro tutuyor. Başka bir şey?
? Ja, ich suche eine alte Uhr. | Ja, ich suche einen alte Uhr. | Ja, ich suche ein alte Uhr. ~ die Uhr → eine Uhr.
> Eine Uhr? Ein Mann verkauft Uhren. Er hat einen roten Pullover! = Saat mi? Saat satan bir adam var. Kırmızı kazağı var!
? Wo ist der Mann jetzt? | Wer ist der Mann jetzt? | Was ist der Mann jetzt? ~ Wo = nerede, wer = kim, was = ne.
fetch: markt :: Ich brauche drei Tomaten, zwei Kartoffeln und einen Apfel. = Üç domates, iki patates ve bir elmaya ihtiyacım var. :: tomate*3,kartoffel*2,apfel*1
gates: 34 = ?|vierunddreißig|dreiundvierzig|dreißigvier; 21 = ?|einundzwanzig|zwölf|zwanzigeins; 17 = ?|siebzehn|siebzig|siebenzehn; 60 = ?|sechzig|sechzehn|sechszig; Die Äpfel ___|kosten|kostet|koste; 76 = ?|sechsundsiebzig|siebenundsechzig|siebzehn
talk: hilde @ markt
> Danke, mein Schatz! Der Mann geht immer zur Bank. = Sağ ol canım! O adam hep bankaya gider.
? Vielen Dank, Oma Hilde! | Viele Danke, Oma Hilde! | Vieler Dank, Oma Hilde! ~ Kalıp: Vielen Dank.

# A1 | Links, rechts, geradeaus | Sağ, sol, düz | bank
i: Kırmızı kazaklı adamın izi bankaya çıkıyor. Yollar karışık, tabelalar Almanca. Tarif dinleyerek yol bulmayı öğrenmenin tam zamanı. Direksiyon sende.
g: Yol tarifi ve emir :: Resmî emir: fiil + Sie: <b>Fahren Sie</b> geradeaus! <b>Biegen Sie</b> links <b>ab</b>!//Arkadaşa: <b>Fahr</b> geradeaus! <b>Bieg</b> links ab!//links = sol, rechts = sağ, geradeaus = düz//zum (der/das), zur (die): <b>zum</b> Bahnhof, <b>zur</b> Bank
w: links=sol, solda; rechts=sağ, sağda; geradeaus=düz; die Straße=cadde, sokak; die Kreuzung=kavşak; die Ampel=trafik ışığı; die Brücke=köprü; der Platz=meydan; das Auto=araba; der Bus=otobüs; der Weg=yol; fahren=(araçla) gitmek, sürmek; gehen=(yürüyerek) gitmek; suchen=aramak; finden=bulmak; nah=yakın; weit=uzak; langsam=yavaş; schnell=hızlı
s: Fahren Sie geradeaus und dann links. = Düz gidin, sonra sola.
s: Wo ist die Bank? = Banka nerede?
s: Die Bank ist neben der Kirche. = Banka kilisenin yanında.
s: Entschuldigung, wie komme ich zum Bahnhof? = Affedersiniz, istasyona nasıl giderim?
s: Das ist nicht weit. = Uzak değil.
talk: schmitt @ bank
> Sie suchen einen Mann mit rotem Pullover? Er ist im Auto weggefahren! = Kırmızı kazaklı bir adam mı arıyorsunuz? Arabayla gitti!
? Wohin fährt er? | Wohin fahrt er? | Wo fährt er? ~ fahren: er fährt. Nereye = wohin.
> Zum Supermarkt. Können Sie fahren? = Süpermarkete. Araba sürebilir misiniz?
? Ja, ich kann gut fahren. | Ja, ich kann gut fahre. | Ja, ich könne gut fahren. ~ kann + yalın fiil (sonda).
> Gut! Ich sage den Weg. Hören Sie gut zu! = Güzel! Yolu ben söylerim. İyi dinleyin!
? Bitte sprechen Sie langsam! | Bitte sprechen langsam Sie! | Bitte Sie spricht langsam! ~ Emir: fiil başta, hemen arkasından Sie.
taxi: schmitt > supermarkt
talk: schmitt @ supermarkt
> Sie fahren sehr gut! Aber der Mann ist weg. = Çok iyi sürüyorsunuz! Ama adam gitmiş.
? Das ist schade! | Das ist lecker! | Das ist billig! ~ schade = yazık.
> Ich habe ein Taxi-Unternehmen. Kommen Sie zu mir! = Bir taksi şirketim var. Bana gelin!
? Gern! Wann kann ich anfangen? | Gern! Wann kann ich fange an? | Gern! Wann ich kann anfangen? ~ W-soru + fiil + özne; asıl fiil sonda.

# A1 | Ein Zimmer für mich | Bana bir oda | wohnung
i: Kafenin deposunda uyumak bir yere kadar. Lena'nın evinde boş bir oda var ama ev arkadaşları seçici. Kuralları anlayıp kabul etmen gerek.
g: Modal fiiller :: <b>können</b> (-ebilmek), <b>müssen</b> (zorunda), <b>dürfen</b> (izinli), <b>wollen</b> (istemek)//ich <b>kann / muss / darf / will</b> – ek almaz!//Asıl fiil en <b>sona</b> gider: Ich <b>muss</b> heute <b>arbeiten</b>.//nicht dürfen = yasak
w: die Wohnung=daire; das Zimmer=oda; die Küche=mutfak; das Bad=banyo; das Bett=yatak; der Tisch=masa; der Stuhl=sandalye; der Schlüssel=anahtar; die Miete=kira; das Fenster=pencere; die Tür=kapı; können=-ebilmek; müssen=zorunda olmak; dürfen=izinli olmak; wollen=istemek; arbeiten=çalışmak; schlafen=uyumak; laut=gürültülü; ruhig=sakin; groß=büyük; klein=küçük
s: Ich muss heute arbeiten. = Bugün çalışmak zorundayım.
s: Kann ich das Zimmer sehen? = Odayı görebilir miyim?
s: Hier darf man nicht rauchen. = Burada sigara içilmez.
s: Das Zimmer ist klein, aber ruhig. = Oda küçük ama sakin.
s: Wie hoch ist die Miete? = Kira ne kadar?
talk: lena @ wohnung
> Hi! Du kommst wegen dem Zimmer, oder? = Selam! Oda için geldin, değil mi?
? Ja! Kann ich das Zimmer sehen? | Ja! Kann ich das Zimmer sehe? | Ja! Kann ich sehen das Zimmer? ~ Modal fiilde asıl fiil en sonda ve yalın.
> Klar! Hier ist es. Klein, aber ruhig. = Tabii! İşte burası. Küçük ama sakin.
? Es gefällt mir! Wie hoch ist die Miete? | Es gefällt mir! Wie viel ist das Miete? | Es gefällt mir! Wie groß bist die Miete? ~ die Miete; kira için "wie hoch" (ne kadar yüksek) denir.
> Dreihundert Euro. Es gibt Regeln: Man darf nicht rauchen. = Üç yüz euro. Kurallar var: Sigara içmek yasak.
? Kein Problem, ich rauche nicht. | Kein Problem, ich rauche kein. | Kein Problem, ich nicht rauche. ~ Fiili olumsuzlamak: ich rauche nicht.
> Und du musst am Samstag putzen. = Ve cumartesi temizlik yapmak zorundasın.
? Das kann ich machen. | Das ich kann machen. | Das kann ich mache. ~ Fiil 2. sırada, asıl fiil sonda.
> Super! Aber mein Schlüssel ist weg. Er liegt im Park! = Harika! Ama anahtarım kayıp. Parkta duruyor!
fetch: park :: Bring mir bitte den Schlüssel und den Regenschirm! = Bana anahtarı ve şemsiyeyi getir lütfen! :: schluessel*1,schirm*1
gates: Ich ___ heute arbeiten.|muss|musst|müsse; Du ___ hier schlafen.|kannst|kann|könnt; ___ Schlüssel|der|die|das; Er ___ nicht rauchen.|darf|darft|dürfen; ___ Zimmer|das|der|die; Wir ___ schlafen.|wollen|will|wollt
talk: lena @ wohnung
> Du hast den Schlüssel! Willkommen zu Hause! = Anahtarı bulmuşsun! Evine hoş geldin!
? Danke, Lena! Ich will jetzt schlafen. | Danke, Lena! Ich willst jetzt schlafen. | Danke, Lena! Ich will schlafen jetzt gehe. ~ ich will + ... + yalın fiil.

# A1 | Um sieben Uhr! | Saat yedide! | werkstatt
i: Schmitt Bey'in garajında ilk iş günün. Dakiklik burada din gibi. Vardiyanı anla, uyan, yetiş.
g: Saat ve ayrılan fiiller :: <b>aufstehen</b>: Ich <b>stehe</b> um sechs Uhr <b>auf</b>. Ön ek cümle sonuna gider.//Diğerleri: anrufen, einkaufen, ankommen, anfangen//<b>um</b> 7 Uhr, <b>am</b> Montag, <b>am</b> Morgen, <b>im</b> Winter//halb acht = 7:30 (sekize yarım var!), Viertel nach = çeyrek geçe
w: der Montag=pazartesi; der Morgen=sabah; der Abend=akşam; die Woche=hafta; der Tag=gün; heute=bugün; morgen=yarın; früh=erken; spät=geç; die Arbeit=iş; die Werkstatt=tamirhane; aufstehen=(yataktan) kalkmak; anrufen=telefon etmek; einkaufen=alışveriş yapmak; ankommen=varmak; anfangen=başlamak; immer=her zaman; manchmal=bazen; nie=asla; pünktlich=dakik
s: Ich stehe um sechs Uhr auf. = Saat altıda kalkarım.
s: Die Arbeit fängt um halb acht an. = İş yedi buçukta başlıyor.
s: Ich rufe dich morgen an. = Seni yarın ararım.
s: Wie spät ist es? = Saat kaç?
s: Am Montag komme ich immer pünktlich. = Pazartesileri hep dakik gelirim.
talk: schmitt @ werkstatt
> Guten Morgen! Wie spät ist es? = Günaydın! Saat kaç?
? Es ist halb acht. | Es ist halbe acht. | Er ist halb acht. ~ halb acht = 7:30. Saatte özne hep "es".
> Richtig! Wann stehen Sie morgens auf? = Doğru! Sabahları kaçta kalkarsınız?
? Ich stehe um sechs Uhr auf. | Ich aufstehe um sechs Uhr. | Ich stehe auf um sechs Uhr. ~ Ön ek "auf" en sona gider.
> Gut. Hier fängt die Arbeit um sieben an. Kommen Sie oft zu spät? = İyi. Burada iş yedide başlar. Sık sık geç kalır mısınız?
? Nein, ich komme nie zu spät. | Nein, ich nie komme zu spät. | Nein, ich komme immer zu spät. ~ nie = asla; fiil 2. sırada kalır.
> Dann rufen Sie jetzt den Kunden an! = O zaman şimdi müşteriyi arayın!
? Ja, ich rufe ihn sofort an. | Ja, ich anrufe ihn sofort. | Ja, ich rufe er sofort an. ~ anrufen ayrılır; er → ihn (Akkusativ).
taxi: nina > krankenhaus
gates: Ich stehe um sechs ___.|auf|an|ein; Ich rufe dich ___.|an|auf|ab; ___ Montag|am|um|im; ___ acht Uhr|um|am|im; ___ Winter|im|am|um; 7:30 = ?|halb acht|halb sieben|acht halb
talk: schmitt @ werkstatt
> Pünktlich! Sie gefallen mir. Morgen arbeiten Sie wieder! = Dakik! Sizi beğendim. Yarın yine çalışıyorsunuz!
? Gern! Wann fange ich an? | Gern! Wann ich fange an? | Gern! Wann anfange ich? ~ W-soru + çekimli fiil + özne + ön ek.

# A1 | Wer ist der Fuchs? | Tilki kim? | polizei
i: Komiser Vogel'in elinde bir dosya: "Der Fuchs". Şehirde herkesten bir şey çalmış. Ailesinden biri konuşmaya hazır ama kalabalıkta onu tarifle bulman gerek.
g: Aile, iyelik ve tarif :: mein, dein, sein (erkeğin), ihr (kadının), unser//der/das → <b>mein</b> Bruder; die/çoğul → <b>meine</b> Schwester//Tarif: Er <b>trägt</b> einen Hut. Sie <b>hat</b> rote Haare.//Akkusativ'de: der Mantel → einen rot<b>en</b> Mantel; die Jacke → eine rot<b>e</b> Jacke
w: die Familie=aile; der Bruder=erkek kardeş; die Schwester=kız kardeş; die Mutter=anne; der Vater=baba; das Kind=çocuk; der Freund=arkadaş; die Jacke=ceket; der Mantel=palto; der Hut=şapka; die Hose=pantolon; die Brille=gözlük; die Haare=saçlar; tragen=giymek, taşımak; kennen=tanımak; rot=kırmızı; blau=mavi; grün=yeşil; gelb=sarı; schwarz=siyah; jung=genç
s: Das ist meine Schwester. = Bu benim kız kardeşim.
s: Sein Bruder trägt eine Brille. = Onun erkek kardeşi gözlük takıyor.
s: Sie hat lange, schwarze Haare. = Uzun, siyah saçları var.
s: Kennen Sie diesen Mann? = Bu adamı tanıyor musunuz?
s: Er trägt einen schwarzen Hut. = Siyah bir şapka takıyor.
talk: vogel @ polizei
> Kommissar Vogel. Sie suchen Ihren Koffer? = Komiser Vogel. Bavulunuzu mu arıyorsunuz?
? Ja, und die Uhr von meinem Großvater. | Ja, und die Uhr von mein Großvater. | Ja, und der Uhr von meine Großvater. ~ von + Dativ: von meinem Großvater.
> Wie sieht der Mann aus? = Adam neye benziyor?
? Er trägt einen roten Pullover und eine Jeans. | Er tragt ein roter Pullover und eine Jeans. | Er trägt eine rote Pullover und einen Jeans. ~ er trägt; der Pullover → einen roten, die Jeans → eine.
> Das ist der Fuchs! Seine Schwester heißt Nina. = Bu Tilki! Kız kardeşinin adı Nina.
? Wo ist seine Schwester jetzt? | Wo ist ihre Schwester jetzt? | Wo ist sein Schwester jetzt? ~ Erkeğin kardeşi: sein-; Schwester dişil: seine.
> Im Park. Finden Sie die Frau, bitte! = Parkta. Lütfen o kadını bulun!
find: park :: Nina trägt eine lila Bluse und eine schwarze Hose. Sie hat kurze, schwarze Haare. = Nina mor bir bluz ve siyah pantolon giyiyor. Kısa siyah saçları var. :: model=nina
talk: nina @ park
> Sie kennen meinen Bruder? = Ağabeyimi tanıyor musunuz?
? Ja, er hat meinen Koffer. | Ja, er hat mein Koffer. | Ja, er haben meinen Koffer. ~ der Koffer Akkusativ'de: meinen Koffer.
> Er ist nicht böse. Er braucht Geld. = O kötü biri değil. Paraya ihtiyacı var.
? Warum braucht er Geld? | Warum er braucht Geld? | Warum brauchst er Geld? ~ Warum + fiil + özne; er braucht.
> Das weiß ich nicht. Aber er ist jetzt beim Kino! = Bunu bilmiyorum. Ama şu an sinemanın orada!

# A1 | Mein Kopf tut weh | Başım ağrıyor | krankenhaus
i: Tilki'yi sinemada görüyorsun, peşine düşüyorsun ve ilk virajda bir çöp kutusuna uçuyorsun. Doktordan sonra kovalamaca devam.
g: Vücut ve tavsiye :: Mein Kopf <b>tut weh</b>. / Meine Augen <b>tun weh</b>. (çoğul)//<b>sollen</b>: başkasının tavsiyesi: Ich <b>soll</b> viel trinken.//du-emri: <b>Trink</b> Tee! <b>Nimm</b> die Tablette! <b>Schlaf</b> viel!//Zamirler: mich, dich, ihn, sie, es
w: der Kopf=baş; das Bein=bacak; der Arm=kol; der Fuß=ayak; die Hand=el; der Rücken=sırt; das Auge=göz; der Bauch=karın; der Arzt=doktor (erkek); die Ärztin=doktor (kadın); das Krankenhaus=hastane; die Tablette=tablet, ilaç; der Schmerz=ağrı; krank=hasta; gesund=sağlıklı; müde=yorgun; sollen=-meli (tavsiye); bleiben=kalmak; nehmen=almak; schlecht=kötü
s: Mein Kopf tut weh. = Başım ağrıyor.
s: Ich soll viel Wasser trinken. = Çok su içmem gerekiyormuş.
s: Nehmen Sie die Tablette nach dem Essen! = Tableti yemekten sonra alın!
s: Ich bin müde, aber nicht krank. = Yorgunum ama hasta değilim.
s: Sie müssen im Bett bleiben. = Yatakta kalmak zorundasınız.
talk: weber @ krankenhaus
> Guten Tag, ich bin Doktor Weber. Was fehlt Ihnen? = İyi günler, ben Doktor Weber. Neyiniz var?
? Mein Kopf tut weh. | Mein Kopf tun weh. | Meine Kopf tut weh. ~ der Kopf tekil: mein Kopf tut weh.
> Und die Beine? = Peki bacaklar?
? Meine Beine tun auch weh. | Meine Beine tut auch weh. | Mein Beine tun auch weh. ~ Çoğul: meine Beine tun weh.
> Sie sollen heute im Bett bleiben. = Bugün yatakta kalmalısınız.
? Das geht nicht! Ich muss einen Mann finden! | Das geht nicht! Ich muss ein Mann finden! | Das geht nicht! Ich muss finden einen Mann! ~ der Mann → einen Mann; fiil sonda.
> Dann nehmen Sie diese Tablette. Und fahren Sie langsam! = O zaman bu tableti alın. Ve yavaş sürün!
? Danke, Frau Doktor! Auf Wiedersehen! | Danke, Herr Doktor! Gute Nacht! | Bitte, Frau Doktor! Guten Appetit! ~ Dr. Weber kadın: Frau Doktor.
go: kino :: Der Fuchs ist beim Kino. Schnell! = Tilki sinemanın yanında. Çabuk!
chase: fuchs
talk: vogel @ kino
> Der Fuchs ist weg, aber hier ist Ihr Koffer! = Tilki kaçtı ama işte bavulunuz!
? Mein Koffer! Aber die Uhr ist nicht da. | Mein Koffer! Aber der Uhr ist nicht da. | Meine Koffer! Aber die Uhr ist kein da. ~ die Uhr; "da değil" = nicht da.
> Wir finden sie. Sie sprechen schon gut Deutsch! = Onu buluruz. Almancanız şimdiden iyi!
? Danke, ich lerne jeden Tag. | Danke, ich lerne jeder Tag. | Danke, ich lernen jeden Tag. ~ Zaman ifadesi Akkusativ: jeden Tag.

# A2 | Was hast du gemacht? | Ne yaptın? | polizei
i: Bavulda bir harita ve bir isim: Falk. Komiser her ayrıntıyı bilmek istiyor. Dünü anlatman gerek, yani geçmiş zamanı.
g: Perfekt – haben ile :: <b>haben + ge…t / ge…en</b> (cümle sonunda)//Düzenli: machen → <b>gemacht</b>, kaufen → <b>gekauft</b>//Düzensiz: sehen → <b>gesehen</b>, finden → <b>gefunden</b>, sprechen → <b>gesprochen</b>//be-, ver-, er- ve -ieren: ge- yok: <b>bezahlt, verkauft, telefoniert</b>
w: gestern=dün; die Karte=harita, kart; der Dieb=hırsız; das Büro=ofis; die Frage=soru; die Antwort=cevap; die Zeit=zaman; das Gespräch=konuşma, görüşme; sehen=görmek; sprechen=konuşmak; schreiben=yazmak; lesen=okumak; hören=duymak, dinlemek; vergessen=unutmak; verlieren=kaybetmek; verstehen=anlamak; schon=çoktan, bile; noch nicht=henüz değil; wichtig=önemli; plötzlich=aniden
s: Ich habe gestern einen Mann gesehen. = Dün bir adam gördüm.
s: Hast du den Koffer gefunden? = Bavulu buldun mu?
s: Er hat die Uhr verkauft. = Saati satmış.
s: Wir haben lange gesprochen. = Uzun süre konuştuk.
s: Das habe ich nicht verstanden. = Bunu anlamadım.
talk: vogel @ polizei
> Was haben Sie gestern gemacht? = Dün ne yaptınız?
? Ich habe im Café gearbeitet. | Ich habe im Café arbeiten. | Ich bin im Café gearbeitet. ~ arbeiten → hat gearbeitet.
> Haben Sie den Fuchs gesehen? = Tilki'yi gördünüz mü?
? Ja, ich habe ihn beim Kino gesehen. | Ja, ich habe ihn beim Kino geseht. | Ja, ich habe gesehen ihn beim Kino. ~ sehen → gesehen, en sonda.
> Mit wem hat er gesprochen? = Kiminle konuşmuş?
? Er hat mit einem Mann im Anzug gesprochen. | Er hat mit einen Mann im Anzug gesprochen. | Er hat mit einem Mann im Anzug gesprecht. ~ mit + Dativ: einem Mann; sprechen → gesprochen.
> Und was haben Sie im Koffer gefunden? = Peki bavulda ne buldunuz?
? Ich habe eine Karte gefunden. | Ich habe eine Karte gefindet. | Ich habe eine Karte finden. ~ finden → gefunden.
go: buero :: Der Name auf der Karte ist Falk. Sein Büro ist hier in der Stadt. = Haritadaki isim Falk. Ofisi bu şehirde.
talk: falk @ buero
> Falk. Ich habe wenig Zeit. Wer hat Sie geschickt? = Falk. Az vaktim var. Sizi kim gönderdi?
? Niemand. Ich habe nur eine Frage. | Niemand. Ich habe nur einen Frage. | Niemand. Ich bin nur eine Frage. ~ die Frage → eine Frage.
> Eine Uhr? Nein, ich habe keine Uhr gekauft! = Saat mi? Hayır, ben saat falan almadım!
? Ich habe noch nichts von einer Uhr gesagt. | Ich habe noch nichts von einer Uhr gesagen. | Ich bin noch nichts von einer Uhr gesagt. ~ sagen → gesagt. Falk kendini ele verdi!
gates: machen → hat ___|gemacht|gemachen|macht; sehen → hat ___|gesehen|geseht|gesieht; verkaufen → hat ___|verkauft|geverkauft|verkaufen; schreiben → hat ___|geschrieben|geschreibt|schrieben; lesen → hat ___|gelesen|gelest|geliest; vergessen → hat ___|vergessen|gevergessen|vergesst

# A2 | Wohin ist er gegangen? | Nereye gitti? | kino
i: Falk telaşlandı ve Tilki'yi uyardı. Adım adım nerelere gittiğini çıkarman gerek. Hareket varsa yardımcı fiil değişir.
g: Perfekt – sein ile :: Yer değiştirme veya durum değişimi: <b>sein</b>//gehen → ist <b>gegangen</b>, fahren → ist <b>gefahren</b>, kommen → ist <b>gekommen</b>, laufen → ist <b>gelaufen</b>, fliegen → ist <b>geflogen</b>//Ayrıca: bleiben → ist <b>geblieben</b>, sein → ist <b>gewesen</b>, passieren → ist <b>passiert</b>//Ayrılan fiil: aufstehen → ist auf<b>ge</b>standen
w: die Reise=yolculuk; das Kino=sinema; der Film=film; der Flughafen=havalimanı; die Fahrkarte=bilet; das Fahrrad=bisiklet; die Autobahn=otoban; der Urlaub=tatil; laufen=koşmak, yürümek; fliegen=uçmak; einsteigen=(araca) binmek; aussteigen=(araçtan) inmek; passieren=meydana gelmek; fallen=düşmek; zuerst=önce; dann=sonra; danach=ondan sonra; zuletzt=en son; letzte Woche=geçen hafta; allein=yalnız
s: Er ist mit dem Zug gefahren. = Trenle gitti.
s: Wann bist du gekommen? = Ne zaman geldin?
s: Zuerst ist sie ins Kino gegangen. = Önce sinemaya gitti.
s: Was ist gestern passiert? = Dün ne oldu?
s: Wir sind zu Hause geblieben. = Evde kaldık.
talk: nina @ kino
> Mein Bruder war hier. Er ist sehr nervös gewesen. = Ağabeyim buradaydı. Çok gergindi.
? Wohin ist er gegangen? | Wohin hat er gegangen? | Wohin ist er gegeht? ~ gehen → ist gegangen.
> Zuerst ist er zur Apotheke gelaufen. = Önce eczaneye koştu.
? Und was ist danach passiert? | Und was hat danach passiert? | Und was ist danach gepassiert? ~ passieren → ist passiert (ge- yok).
> Danach ist er in ein Auto eingestiegen. = Sonra bir arabaya bindi.
? Ist er allein gefahren? | Hat er allein gefahren? | Ist er allein fahren? ~ Yer değiştirme: ist gefahren.
> Nein, mit Herrn Falk. Sie sind in die Schule gefahren. = Hayır, Falk Bey'le. Okula gittiler.
? Danke! Ich bin froh, dass du geblieben bist. | Danke! Ich bin froh, dass du bist geblieben. | Danke! Ich bin froh, dass du geblieben hast. ~ dass-cümlesinde çekimli fiil en sonda.
go: apotheke :: Zuerst ist er zur Apotheke gelaufen. = Önce eczaneye koştu.
go: schule :: Danach sind sie zur Schule gefahren. = Sonra okula gittiler.
gates: Er ___ gegangen.|ist|hat|habt; Ich ___ geschlafen.|habe|bin|ist; Wir ___ gefahren.|sind|haben|seid; Du ___ geblieben.|bist|hast|ist; Sie ___ gegessen. (o)|hat|ist|haben; Was ___ passiert?|ist|hat|sind
talk: lena @ schule
> Hey! Ich bin mit dem Fahrrad gekommen. Herr Falk ist hier gewesen! = Hey! Bisikletle geldim. Falk Bey buradaydı!
? Was hat er hier gemacht? | Was ist er hier gemacht? | Was hat er hier gemachen? ~ machen → hat gemacht.
> Er hat Fotos von der alten Schule gemacht. Komisch! = Eski okulun fotoğraflarını çekti. Tuhaf!

# A2 | Taxi Schmitt | Taksi Schmitt | werkstatt
i: Artık taksi lisansın var. Şehrin bütün dedikodusu arka koltukta dolaşır. Yolcuları taşı, kulağını dört aç.
g: Dativ :: der/das → <b>dem</b>, die → <b>der</b>, çoğul → <b>den</b> (+n)//Her zaman Dativ: <b>aus, bei, mit, nach, seit, von, zu</b>//mit <b>dem</b> Bus, bei <b>der</b> Ärztin, zu + dem = <b>zum</b>, zu + der = <b>zur</b>//Kişiye: Ich gebe <b>dir</b> / <b>ihm</b> / <b>ihr</b> das Geld. helfen, danken, gefallen da Dativ ister.
w: der Fahrgast=yolcu; der Beruf=meslek; der Führerschein=ehliyet; das Trinkgeld=bahşiş; der Chef=patron; die Ecke=köşe; der Verkehr=trafik; der Stau=trafik sıkışıklığı; helfen=yardım etmek; danken=teşekkür etmek; geben=vermek; zeigen=göstermek; gefallen=hoşuna gitmek; gehören=ait olmak; abbiegen=dönmek, sapmak; halten=durmak, tutmak; seit=-den beri; nach=-e doğru, sonra; bei=yanında, -de; zu=-e, -a
s: Ich fahre mit dem Taxi zur Arbeit. = İşe taksiyle giderim.
s: Können Sie mir helfen? = Bana yardım edebilir misiniz?
s: Das Auto gehört meinem Chef. = Araba patronuma ait.
s: Seit einem Monat wohne ich hier. = Bir aydır burada oturuyorum.
s: Die Stadt gefällt mir sehr. = Şehir çok hoşuma gidiyor.
talk: schmitt @ werkstatt
> Haben Sie den Führerschein dabei? = Ehliyetiniz yanınızda mı?
? Ja, ich zeige Ihnen den Führerschein. | Ja, ich zeige Sie den Führerschein. | Ja, ich zeige Ihnen dem Führerschein. ~ Kişiye Dativ (Ihnen), nesneye Akkusativ (den).
> Seit wann fahren Sie Auto? = Ne zamandan beri araba kullanıyorsunuz?
? Seit einem Jahr. | Seit ein Jahr. | Seit einen Jahr. ~ seit + Dativ: das Jahr → einem Jahr.
> Gut. Eine Dame wartet beim Krankenhaus. Helfen Sie ihr! = İyi. Hastanede bir hanım bekliyor. Ona yardım edin!
? Natürlich helfe ich ihr. | Natürlich helfe ich sie. | Natürlich helfe ich ihn. ~ helfen + Dativ: sie → ihr.
taxi: hilde > kirche
talk: hilde @ kirche
> Danke! Der Herr Falk will unsere Häuser kaufen. Alle! = Sağ ol! Falk Bey evlerimizi satın almak istiyor. Hepsini!
? Gehört Ihnen das Haus? | Gehört Sie das Haus? | Gehört Ihr das Haus? ~ gehören + Dativ: Ihnen.
> Ja, seit fünfzig Jahren! Und jetzt bekomme ich böse Briefe von ihm. = Evet, elli yıldır! Şimdi ondan kötü mektuplar alıyorum.
? Ich helfe Ihnen, das verspreche ich! | Ich helfe Sie, das verspreche ich! | Ich helfe Ihnen, das ich verspreche! ~ helfen + Ihnen.
taxi: krause > bahnhof
gates: mit ___ Bus|dem|den|der; bei ___ Ärztin|der|die|dem; Ich helfe ___. (ona, erkek)|ihm|ihn|er; zu + der = ?|zur|zum|zer; von ___ Kindern|den|die|der; Das gefällt ___. (bana)|mir|mich|ich

# A2 | Wo ist die Kamera? | Kamera nerede? | zeitung
i: Gazeteci Nina (evet, Tilki'nin kardeşi!) Falk'ın ofisini gizlice çekmek istiyor. Kamerayı nereye koyduğunu, nereye koyacağını doğru anlamazsan yakalanırsın.
g: Wo? (Dativ) / Wohin? (Akkusativ) :: in, an, auf, unter, über, vor, hinter, neben, zwischen//<b>Wo?</b> duruyor → Dativ: Die Kamera ist auf <b>dem</b> Tisch.//<b>Wohin?</b> hareket → Akkusativ: Ich lege die Kamera auf <b>den</b> Tisch.//stellen/stehen (dik), legen/liegen (yatay), hängen (asılı)
w: die Zeitung=gazete; die Kamera=kamera; das Regal=raf; der Schrank=dolap; die Wand=duvar; das Bild=resim; der Boden=zemin; das Dach=çatı; auf=üstünde; unter=altında; hinter=arkasında; vor=önünde; neben=yanında; zwischen=arasında; über=üzerinde (temassız); stellen=(dik) koymak; legen=(yatık) koymak; liegen=yatık durmak; stehen=ayakta/dik durmak; hängen=asmak, asılı olmak
s: Die Kamera liegt auf dem Tisch. = Kamera masanın üstünde duruyor.
s: Ich stelle die Lampe neben das Bett. = Lambayı yatağın yanına koyuyorum.
s: Das Bild hängt an der Wand. = Resim duvarda asılı.
s: Der Mann steht hinter der Tür. = Adam kapının arkasında duruyor.
s: Leg das Buch bitte in den Schrank! = Kitabı dolaba koy lütfen!
talk: nina @ zeitung
> Wir brauchen Beweise. Wo hast du die Kamera? = Kanıt lazım. Kamera nerede?
? Sie liegt auf dem Tisch. | Sie liegt auf den Tisch. | Sie legt auf dem Tisch. ~ Wo? → Dativ (dem); duruyor = liegen.
> Und wohin stellen wir sie in Falks Büro? = Peki Falk'ın ofisinde nereye koyalım?
? Wir stellen sie ins Regal. | Wir stellen sie im Regal. | Wir stehen sie ins Regal. ~ Wohin? → Akkusativ: in das = ins.
> Gute Idee. Und wo wartest du? = İyi fikir. Sen nerede bekleyeceksin?
? Ich warte hinter dem Haus. | Ich warte hinter das Haus. | Ich warte hinter den Haus. ~ Wo? → Dativ: das Haus → dem Haus.
fetch: park :: Hol die Kamera, das Handy und das Buch! Sie liegen im Park. = Kamerayı, telefonu ve kitabı getir! Parkta duruyorlar. :: kamera*1,handy*1,buch*1
go: buero :: Geh hinter das Büro und stell das Auto vor das Haus! = Ofisin arkasına git ve arabayı evin önüne koy!
talk: falk @ buero
> Was machen Sie schon wieder in meinem Büro? = Yine ofisimde ne işiniz var?
? Ich hänge nur das Bild an die Wand. | Ich hänge nur das Bild an der Wand. | Ich hänge nur das Bild an den Wand. ~ Wohin? hareket → Akkusativ: die Wand → an die Wand.
> Hm. Das Bild hängt schon seit Jahren an der Wand! = Hm. O resim yıllardır duvarda asılı!
? Entschuldigung, dann gehe ich in die Küche. | Entschuldigung, dann gehe ich in der Küche. | Entschuldigung, dann gehe ich im Küche. ~ Wohin? → in die Küche.
gates: Ich gehe in ___ Park.|den|dem|der; Ich bin in ___ Stadt.|der|die|den; Er legt es auf ___ Tisch.|den|dem|das; Es hängt an ___ Wand.|der|die|dem; Sie sitzt vor ___ Haus.|dem|das|den; Stell es neben ___ Bett!|das|dem|den

# A2 | Weil ich dir glaube | Çünkü sana inanıyorum | wohnung
i: Lena senin gece gece nereye gittiğini soruyor. Bir açıklama borçlusun. Uzun cümleler kurma zamanı.
g: weil, dass, wenn :: Yan cümlede çekimli fiil <b>en sona</b> gider://Ich lerne Deutsch, <b>weil</b> ich hier <b>arbeite</b>.//Ich glaube, <b>dass</b> er lügt.//<b>Wenn</b> es regnet, <b>bleibe</b> ich zu Hause. (Yan cümle başta → ana cümle fiille başlar)//denn = çünkü ama sıra değişmez: ..., denn ich <b>arbeite</b> hier.
w: der Grund=sebep; die Wahrheit=gerçek; die Lüge=yalan; das Problem=sorun; die Angst=korku; die Idee=fikir; der Plan=plan; die Nacht=gece; glauben=inanmak, sanmak; denken=düşünmek; wissen=bilmek; hoffen=ummak; erzählen=anlatmak; erklären=açıklamak; warten=beklemek; weil=çünkü (fiil sonda); dass=-diğini, ki; wenn=eğer, -diğinde; gefährlich=tehlikeli; sicher=emin, güvenli
s: Ich bin müde, weil ich viel gearbeitet habe. = Yorgunum çünkü çok çalıştım.
s: Ich glaube, dass er lügt. = Yalan söylediğini düşünüyorum.
s: Wenn es regnet, bleibe ich zu Hause. = Yağmur yağarsa evde kalırım.
s: Ich weiß, dass du recht hast. = Haklı olduğunu biliyorum.
s: Ruf mich an, wenn du Zeit hast! = Vaktin olunca beni ara!
talk: lena @ wohnung
> Warum kommst du so spät nach Hause? = Neden eve bu kadar geç geliyorsun?
? Weil ich mit Nina gearbeitet habe. | Weil ich habe mit Nina gearbeitet. | Weil habe ich mit Nina gearbeitet. ~ weil → çekimli fiil en sonda.
> Mit der Schwester vom Fuchs? Das ist gefährlich! = Tilki'nin kardeşiyle mi? Bu tehlikeli!
? Ich glaube, dass sie die Wahrheit sagt. | Ich glaube, dass sie sagt die Wahrheit. | Ich glaube, dass die Wahrheit sagt sie. ~ dass → fiil sonda.
> Und wenn Falk euch sieht? = Peki ya Falk sizi görürse?
? Wenn er uns sieht, laufen wir weg. | Wenn er uns sieht, wir laufen weg. | Wenn er sieht uns, laufen wir weg. ~ Yan cümle başta: virgülden sonra hemen fiil.
> Okay. Ich helfe euch, weil ich euch mag. = Tamam. Size yardım ederim, çünkü sizi seviyorum.
? Danke! Ich hoffe, dass alles gut geht. | Danke! Ich hoffe, dass alles geht gut. | Danke! Ich hoffe, dass geht alles gut. ~ dass → fiil sonda.
taxi: lena > schule
find: schule :: Der Lehrer trägt ein hellblaues Hemd und eine dunkle Hose. Er hat keine Jacke. = Öğretmen açık mavi gömlek ve koyu pantolon giyiyor. Ceketi yok. :: model=p_lehrer
gates: Ich lerne, weil ich hier ___.|arbeite|arbeiten|arbeitet; Ich weiß, ___ er kommt.|dass|das|denn; Wenn es regnet, ___ ich.|bleibe|ich bleibe|bleiben; ..., ___ er ist krank.|denn|weil|dass; ..., ___ er krank ist.|weil|denn|aber; Ich hoffe, dass du ___.|kommst|kommen|komme

# A2 | Größer, schneller, besser | Daha büyük, daha hızlı | werkstatt
i: Falk'ın sürücüsü seni yarışa davet ediyor. Kazanırsan dedenin saatinin kimde olduğunu söyleyecek. Önce doğru arabayı seç.
g: Karşılaştırma :: schnell → schnell<b>er</b> → am schnell<b>sten</b>//a/o/u çoğu kez noktalanır: groß → gr<b>ö</b>ßer → am größten; alt → <b>ä</b>lter//Düzensiz: gut → <b>besser</b> → am besten; viel → <b>mehr</b> → am meisten; gern → <b>lieber</b> → am liebsten//daha … -den = <b>als</b>; kadar = <b>so … wie</b>
w: das Rennen=yarış; der Motor=motor; der Reifen=lastik; der Sieger=kazanan; die Geschwindigkeit=hız; gewinnen=kazanmak; vergleichen=karşılaştırmak; reparieren=tamir etmek; besser=daha iyi; mehr=daha çok; lieber=tercihen; stark=güçlü; schwach=zayıf; leicht=hafif, kolay; schwer=ağır, zor; hoch=yüksek; niedrig=alçak; genau=tam, kesin; genug=yeterli; gleich=aynı, hemen
s: Mein Auto ist schneller als dein Auto. = Benim arabam seninkinden hızlı.
s: Er fährt so gut wie ich. = Benim kadar iyi sürüyor.
s: Ich trinke lieber Tee als Kaffee. = Çayı kahveye tercih ederim.
s: Das ist der schnellste Wagen der Stadt. = Bu, şehrin en hızlı arabası.
s: Am besten fahren wir sofort los. = En iyisi hemen yola çıkalım.
talk: schmitt @ werkstatt
> Der rote Wagen ist alt, der blaue ist neu. Welcher ist schneller? = Kırmızı araba eski, mavi yeni. Hangisi daha hızlı?
? Der blaue ist schneller als der rote. | Der blaue ist schneller wie der rote. | Der blaue ist mehr schnell als der rote. ~ -er + als.
> Aber der rote ist stärker! = Ama kırmızı daha güçlü!
? Dann nehme ich lieber den roten. | Dann nehme ich gerner den roten. | Dann nehme ich lieber der rote. ~ gern → lieber; Akkusativ: den roten.
> Falks Fahrer ist der beste in der Stadt. = Falk'ın şoförü şehrin en iyisi.
? Ich fahre genauso gut wie er. | Ich fahre genauso gut als er. | Ich fahre genauso besser wie er. ~ Eşitlik: so gut wie.
gates: gut → ___|besser|guter|gutter; groß → ___|größer|großer|mehr groß; schneller ___ du|als|wie|dass; so alt ___ ich|wie|als|denn; viel → ___|mehr|vieler|meist; gern → ___|lieber|gerner|besser; am ___ (en iyi)|besten|gutesten|bester; alt → ___|älter|alter|ältest
chase: fahrer
talk: fuchs @ kino
> Du bist schneller als ich gedacht habe. = Düşündüğümden daha hızlısın.
? Wo ist die Uhr von meinem Großvater? | Wo ist die Uhr von meinen Großvater? | Wo ist der Uhr von meinem Großvater? ~ von + Dativ: meinem.
> Falk hat sie. Er hat mehr Uhren als ein Museum! = Falk'ta. Onda müzedekinden çok saat var!
? Warum arbeitest du für ihn? | Warum arbeitest du für ihm? | Warum du arbeitest für ihn? ~ für + Akkusativ: ihn.
> Weil ich ihm viel Geld schulde. = Çünkü ona çok borcum var.

# A2 | Der Mann mit dem grauen Anzug | Gri takım elbiseli adam | park
i: Tilki taraf değiştiriyor ama korkuyor. Falk'ın üç adamı şehirde dolaşıyor. Eşkâlleri doğru anlarsan bir adım öndesin.
g: Sıfat ekleri :: der/die/das + <b>-e</b>: der alt<b>e</b> Mann, die jung<b>e</b> Frau//Bu ikisi dışında belirli artikelde hep <b>-en</b>: den alt<b>en</b> Mann, mit der jung<b>en</b> Frau, die alt<b>en</b> Leute//ein + cins eki: ein alt<b>er</b> Mann, ein neu<b>es</b> Auto, eine rot<b>e</b> Jacke//Dativ'de hep <b>-en</b>: mit einem grau<b>en</b> Anzug
w: der Anzug=takım elbise; das Hemd=gömlek; das Kleid=elbise; der Schuh=ayakkabı; der Bart=sakal; das Gesicht=yüz; die Farbe=renk; die Größe=beden, boy; die Tasche=çanta, cep; schlank=ince, zayıf; dick=kalın, şişman; hübsch=hoş, güzel; hässlich=çirkin; lang=uzun; kurz=kısa; hell=açık (renk), aydınlık; dunkel=koyu, karanlık; freundlich=cana yakın; böse=kötü, kızgın; aussehen=görünmek
s: Er trägt einen grauen Anzug. = Gri bir takım elbise giyiyor.
s: Die junge Frau hat ein neues Kleid. = Genç kadının yeni bir elbisesi var.
s: Der Mann mit dem langen Bart ist nett. = Uzun sakallı adam kibar.
s: Das ist ein sehr schönes Auto. = Bu çok güzel bir araba.
s: Sie sieht heute sehr freundlich aus. = Bugün çok cana yakın görünüyor.
talk: fuchs @ park
> Pass auf! Falks Leute sind im Park. = Dikkat et! Falk'ın adamları parkta.
? Wie sehen sie aus? | Wie sehen aus sie? | Wie aussehen sie? ~ aussehen ayrılır: Wie sehen sie aus?
> Der Chef ist ein starker Mann mit einer grauen Mütze. = Şefleri gri bereli, güçlü bir adam.
? Trägt er auch einen langen Mantel? | Trägt er auch ein langer Mantel? | Trägt er auch einen lange Mantel? ~ der Mantel, Akkusativ: einen langen Mantel.
> Nein, ein rotes Hemd. Und er hat einen dunklen Bart. = Hayır, kırmızı bir gömlek. Koyu renk sakalı da var.
? Gut, ich finde den starken Mann. | Gut, ich finde der starke Mann. | Gut, ich finde den starke Mann. ~ Akkusativ: den starken Mann.
find: park :: Der Mann trägt ein rot kariertes Hemd und eine graue Mütze. Er hat einen dunklen Bart. = Adam kırmızı kareli gömlek giyiyor, gri bere takıyor. Koyu sakalı var. :: model=p_kariert
find: markt :: Die Frau hat blonde Haare und trägt eine rosa Bluse mit einer blauen Jeans. = Kadının sarı saçları var, mavi kotla pembe bluz giyiyor. :: model=p_bluse
gates: der alt_ Mann|-e|-en|-er; ein neu_ Auto|-es|-e|-er; mit dem rot_ Hut|-en|-e|-em; ein alt_ Mann|-er|-e|-en; die jung_ Frau|-e|-en|-er; den grau_ Anzug|-en|-e|-er
talk: vogel @ polizei
> Sehr gute Arbeit! Jetzt kennen wir das ganze Team. = Çok iyi iş! Artık bütün ekibi tanıyoruz.
? Der kleine Mann war sehr nervös. | Der kleiner Mann war sehr nervös. | Der kleinen Mann war sehr nervös. ~ der + -e: der kleine Mann.

# A2 | Als ich ein Kind war | Ben çocukken | cafe
i: Oma Hilde saatin fotoğrafını tanıyor. Deden ve o... Neustadt'ta bir geçmişleri var. Hikâyeyi dinle ve kendi hikâyeni anlat.
g: war/hatte, als ve dönüşlü fiiller :: ich <b>war</b>, du warst, wir waren / ich <b>hatte</b>, du hattest, wir hatten//Modal geçmiş: <b>konnte, musste, wollte, durfte</b> (nokta yok!)//Geçmişte bir kez/bir dönem: <b>als</b>. Her seferinde ya da şimdi: <b>wenn</b>.//sich freuen: ich freue <b>mich</b>, du <b>dich</b>, er <b>sich</b>, wir <b>uns</b>
w: die Kindheit=çocukluk; der Großvater=dede; die Großmutter=büyükanne; das Haus=ev; das Dorf=köy; das Geschenk=hediye; die Liebe=aşk, sevgi; das Leben=hayat; die Hochzeit=düğün; früher=eskiden; damals=o zamanlar; sich freuen=sevinmek; sich erinnern=hatırlamak; sich treffen=buluşmak; sich fühlen=hissetmek; heiraten=evlenmek; schenken=hediye etmek; traurig=üzgün; glücklich=mutlu; jung sein=genç olmak
s: Als ich ein Kind war, wohnte ich in einem Dorf. = Çocukken bir köyde otururdum.
s: Ich freue mich sehr auf das Wochenende. = Hafta sonunu dört gözle bekliyorum.
s: Früher hatten wir kein Handy. = Eskiden cep telefonumuz yoktu.
s: Ich konnte gestern nicht schlafen. = Dün uyuyamadım.
s: Erinnerst du dich an deinen Großvater? = Dedeni hatırlıyor musun?
talk: hilde @ cafe
> Diese Uhr! Dein Großvater hat hier gearbeitet, als er jung war. = Bu saat! Deden gençken burada çalışmıştı.
? Wirklich? Das wusste ich nicht! | Wirklich? Das wissen ich nicht! | Wirklich? Das gewusst ich nicht! ~ wissen → ich wusste.
> Wir waren gute Freunde. Wir hatten nicht viel Geld, aber wir waren glücklich. = İyi arkadaştık. Çok paramız yoktu ama mutluyduk.
? Wie war die Stadt damals? | Wie hatte die Stadt damals? | Wie bist die Stadt damals? ~ sein → war.
> Kleiner und ruhiger. Erinnerst du dich an ihn? = Daha küçük ve sakindi. Onu hatırlıyor musun?
? Ja, ich erinnere mich gut an ihn. | Ja, ich erinnere gut an ihn. | Ja, ich erinnere sich gut an ihn. ~ sich erinnern: ich erinnere mich.
> Als er wegging, hat er mir einen Brief geschenkt. Er liegt im Park, unter dem Baum. = Giderken bana bir mektup hediye etti. Parkta, ağacın altında.
? Als ich klein war, hat er mir davon erzählt. | Wenn ich klein war, hat er mir davon erzählt. | Als ich war klein, hat er mir davon erzählt. ~ Geçmişte bir dönem: als; fiil sonda.
fetch: park :: Hol den Brief und bring mir auch eine Blume! = Mektubu al, bana bir de çiçek getir! :: brief*1,blume*1
talk: hilde @ cafe
> Danke! In dem Brief steht: Das alte Haus gehört deiner Familie! = Teşekkürler! Mektupta diyor ki: Eski ev senin ailene ait!
? Was? Ich muss mich setzen! | Was? Ich muss sich setzen! | Was? Ich muss mir setzen! ~ sich setzen: ich setze mich (Akkusativ).
gates: Ich freue ___.|mich|sich|mir; ___ ich klein war|als|wenn|wann; Wir ___ jung.|waren|wart|war; Er ___ kein Geld.|hatte|hätte|hatten; Er fühlt ___ gut.|sich|ihn|ihm; Ich ___ nicht kommen. (gelemedim)|konnte|könnte|kannte
chase: fahrer

# B1 | Das Haus, das niemand kennt | Kimsenin bilmediği ev | rathaus
i: Tapu belediyede olmalı. Ama Falk da onun peşinde. Memurlar kesin tarif ister: hangi ev, hangi adam, hangi belge?
g: Relativsätze (ki o…) :: der Mann, <b>der</b> hier wohnt (özne) / der Mann, <b>den</b> ich kenne (Akk) / der Mann, <b>dem</b> ich helfe (Dat)//die Frau, <b>die</b>… / <b>der</b>… (Dat); das Haus, <b>das</b>… / <b>dem</b>…; çoğul: die, die, <b>denen</b>//Cinsiyet isimden, hâl yan cümleden gelir. Fiil sonda.//Edatlı: das Haus, <b>in dem</b> ich wohne
w: das Rathaus=belediye binası; der Beamte=memur; das Formular=form; der Vertrag=sözleşme; die Unterschrift=imza; der Besitzer=mal sahibi; das Dokument=belge; die Behörde=resmî daire; der Termin=randevu; der Nachbar=komşu; das Gebäude=bina; ausfüllen=(form) doldurmak; unterschreiben=imzalamak; beantragen=başvurmak, talep etmek; beweisen=kanıtlamak; besitzen=sahip olmak; gültig=geçerli; offiziell=resmî; bekannt=tanınmış; niemand=hiç kimse
s: Das ist der Mann, der mir geholfen hat. = Bana yardım eden adam bu.
s: Das Haus, in dem ich wohne, ist sehr alt. = Oturduğum ev çok eski.
s: Die Frau, die dort steht, ist meine Chefin. = Orada duran kadın benim patronum.
s: Ich suche ein Dokument, das sehr wichtig ist. = Çok önemli bir belge arıyorum.
s: Sie müssen das Formular ausfüllen und unterschreiben. = Formu doldurup imzalamalısınız.
talk: krause @ rathaus
> Oh, Sie sind es! Ich arbeite jetzt im Rathaus. Was suchen Sie? = Aa, siz misiniz! Artık belediyede çalışıyorum. Ne arıyorsunuz?
? Ich suche den Vertrag, den mein Großvater unterschrieben hat. | Ich suche den Vertrag, der mein Großvater unterschrieben hat. | Ich suche den Vertrag, den mein Großvater hat unterschrieben. ~ Belgeyi (Akk) imzaladı: den; fiil sonda.
> Welches Haus meinen Sie? = Hangi evi kastediyorsunuz?
? Das Haus, das neben der Kirche steht. | Das Haus, der neben der Kirche steht. | Das Haus, das steht neben der Kirche. ~ das Haus → das; fiil sonda.
> Da war heute schon ein Herr, der danach gefragt hat. = Bugün bunu soran bir bey daha geldi.
? War das der Mann, dem die Baufirma gehört? | War das der Mann, den die Baufirma gehört? | War das der Mann, der die Baufirma gehört? ~ gehören + Dativ: dem.
> Genau! Er hat das Dokument mitgenommen. Das ist illegal! = Aynen! Belgeyi yanında götürdü. Bu yasa dışı!
? Kennen Sie den Ort, an dem er wohnt? | Kennen Sie den Ort, an den er wohnt? | Kennen Sie den Ort, in das er wohnt? ~ Wo? → an + Dativ: an dem.
gates: der Mann, ___ hier wohnt|der|den|dem; die Frau, ___ ich helfe|der|die|dem; das Auto, ___ ich kaufe|das|dem|den; der Hund, ___ ich sehe|den|der|dem; die Leute, ___ ich danke|denen|die|den; das Haus, in ___ ich wohne|dem|das|den
go: buero :: Fahr zu dem Gebäude, in dem Herr Falk arbeitet. = Falk Bey'in çalıştığı binaya git.
talk: falk @ buero
> Schon wieder Sie! Der Mensch, der mich stören darf, ist noch nicht geboren! = Yine mi siz! Beni rahatsız edebilecek insan daha doğmadı!
? Ich will nur das Dokument, das Sie gestohlen haben. | Ich will nur das Dokument, die Sie gestohlen haben. | Ich will nur das Dokument, das Sie haben gestohlen. ~ das Dokument → das; çekimli fiil en sonda.
chase: fahrer

# B1 | Wenn ich reich wäre | Zengin olsaydım | bank
i: Falk bu kez kibar: eve yüklü bir teklif yapıyor. Cevap vermeden önce hayal kurmayı ve nazikçe hayır demeyi öğren.
g: Konjunktiv II :: Hayal ve kibarlık: <b>würde</b> + yalın fiil (sonda): Ich <b>würde</b> nie <b>verkaufen</b>.//sein → <b>wäre</b>, haben → <b>hätte</b>, können → <b>könnte</b>, müssen → <b>müsste</b>, sollen → <b>sollte</b>//Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich dir helfen.//<b>Könnten</b> Sie…? / Ich <b>hätte</b> gern…
w: das Angebot=teklif; der Traum=rüya, hayal; die Zukunft=gelecek; die Möglichkeit=olanak; die Entscheidung=karar; das Konto=hesap (banka); der Kredit=kredi; die Schulden=borçlar; der Wunsch=dilek; ablehnen=reddetmek; annehmen=kabul etmek; sich entscheiden=karar vermek; sparen=tasarruf etmek; träumen=hayal kurmak; vorschlagen=önermek; reich=zengin; arm=fakir; höflich=kibar; vielleicht=belki; an deiner Stelle=senin yerinde olsam
s: Wenn ich reich wäre, würde ich reisen. = Zengin olsam seyahat ederdim.
s: Könnten Sie mir bitte helfen? = Bana yardım edebilir misiniz acaba?
s: Ich hätte gern mehr Zeit. = Daha çok vaktim olsun isterdim.
s: An deiner Stelle würde ich ablehnen. = Senin yerinde olsam reddederdim.
s: Du solltest dich bald entscheiden. = Yakında karar vermelisin.
talk: falk @ bank
> Ich mache Ihnen ein Angebot: zweihunderttausend Euro für das alte Haus. = Size bir teklif yapıyorum: eski ev için iki yüz bin euro.
? Könnten Sie das bitte wiederholen? | Könnten Sie das bitte wiederholt? | Konnten Sie das bitte wiederholen? ~ Kibar rica: könnten + yalın fiil.
> Zweihunderttausend! Was würden Sie mit dem Geld machen? = İki yüz bin! O parayla ne yapardınız?
? Ich würde es den Nachbarn geben. | Ich wäre es den Nachbarn geben. | Ich würde es den Nachbarn gegeben. ~ würde + yalın fiil.
> Naiv! Wenn ich Sie wäre, würde ich sofort unterschreiben. = Safsınız! Yerinizde olsam hemen imzalardım.
? Wenn das Haus wertlos wäre, würden Sie es nicht wollen. | Wenn das Haus wertlos ist, würden Sie es nicht wollten. | Wenn das Haus wäre wertlos, würden Sie es nicht wollen. ~ wenn + … wäre (sonda), würden + yalın fiil.
> Denken Sie darüber nach. Sie hätten ein schönes Leben... = Bir düşünün. Güzel bir hayatınız olurdu...
? Danke, aber ich möchte das Angebot ablehnen. | Danke, aber ich möchte das Angebot abgelehnt. | Danke, aber ich möchte ablehnen das Angebot. ~ möchte + yalın fiil sonda.
taxi: nina > zeitung
talk: nina @ zeitung
> Du hast Nein gesagt? Was hättest du mit so viel Geld gemacht? = Hayır mı dedin? O kadar parayla ne yapardın?
? Ich wäre um die Welt gereist. | Ich hätte um die Welt gereist. | Ich würde um die Welt gereist. ~ reisen → ist gereist → wäre gereist.
> Und jetzt? Was sollten wir tun? = Peki şimdi? Ne yapmalıyız?
? Wir sollten einen Artikel schreiben. | Wir sollten einen Artikel geschrieben. | Wir sollten schreiben einen Artikel. ~ sollten + … + yalın fiil.
gates: Wenn ich Zeit ___|hätte|habe hätte|hatte; Ich ___ gern helfen.|würde|wurde|werde; Wenn ich du ___|wäre|war|würde; ___ Sie mir helfen?|könnten|konnten|gekonnt; Du ___ schlafen. (tavsiye)|solltest|sollst du|sollte; Ich ___ gern einen Tee.|hätte|hatte|wäre

# B1 | Hier wird gebaut | Burada inşaat var | kirche
i: Kilisenin yanına iş makineleri gelmiş. Kim emretti, ne yıkılacak, ne zaman? Kimin yaptığı söylenmiyorsa, edilgen çatı vardır.
g: Passiv :: <b>werden</b> + Partizip II (sonda)//Şimdi: Das Haus <b>wird</b> abgerissen. Geçmiş: Das Haus <b>wurde</b> 1920 gebaut.//Perfekt: Es <b>ist</b> gebaut <b>worden</b>. (geworden değil!)//Modal: Das Haus <b>darf</b> nicht verkauft <b>werden</b>.//Yapan: <b>von</b> + Dativ
w: die Baustelle=şantiye; die Baufirma=inşaat firması; der Arbeiter=işçi; die Genehmigung=izin belgesi; der Schaden=zarar; der Schutz=koruma; die Sicherheit=güvenlik; der Helm=baret, kask; das Denkmal=anıt; bauen=inşa etmek; abreißen=yıkmak; schützen=korumak; verbieten=yasaklamak; erlauben=izin vermek; zerstören=tahrip etmek; stoppen=durdurmak; prüfen=denetlemek; historisch=tarihî; verboten=yasak; dringend=acil
s: Das Haus wurde vor hundert Jahren gebaut. = Ev yüz yıl önce inşa edildi.
s: Hier wird ein neues Hotel gebaut. = Burada yeni bir otel yapılıyor.
s: Die Arbeit muss sofort gestoppt werden. = Çalışma derhâl durdurulmalı.
s: Auf der Baustelle muss ein Helm getragen werden. = Şantiyede baret takılması zorunludur.
s: Der Vertrag ist gestern unterschrieben worden. = Sözleşme dün imzalandı.
talk: hilde @ kirche
> Sieh nur! Morgen wird mein Haus abgerissen! = Şuna bak! Yarın evim yıkılacak!
? Das darf nicht erlaubt werden! | Das darf nicht erlaubt worden! | Das darf nicht erlauben wird! ~ Modal + Partizip + werden.
> Von wem wurde das entschieden? Keiner sagt etwas. = Buna kim karar vermiş? Kimse bir şey demiyor.
? Es wurde bestimmt von Herrn Falk bestellt. | Es wurde bestimmt durch Herr Falk bestellt. | Es würde bestimmt von Herrn Falk bestellt. ~ Geçmiş pasif: wurde (nokta yok); yapan: von + Dativ.
> Die Kirche wurde 1750 gebaut. Alles hier ist historisch! = Kilise 1750'de yapıldı. Buradaki her şey tarihî!
? Dann muss die Genehmigung geprüft werden. | Dann muss die Genehmigung prüfen werden. | Dann muss die Genehmigung geprüft worden. ~ muss + geprüft + werden.
gates: Hier ___ gebaut. (şimdi)|wird|wurde|würde; Es ___ 1920 gebaut.|wurde|wird|würde; Es ist gebaut ___.|worden|geworden|werden; Es muss geprüft ___.|werden|worden|wird; gebaut ___ der Firma|von|bei|mit; Rauchen ist ___!|verboten|verbieten|verbietet
fetch: markt :: Die Kamera, das Handy und der Schlüssel wurden auf dem Markt vergessen. Hol sie bitte! = Kamera, telefon ve anahtar pazarda unutulmuş. Lütfen getir! :: kamera*1,handy*1,schluessel*1
talk: vogel @ rathaus
> Die Genehmigung ist gefälscht worden. Gute Arbeit! = İzin belgesi sahteymiş. İyi iş!
? Wird die Baustelle jetzt gestoppt? | Wirst die Baustelle jetzt gestoppt? | Wird die Baustelle jetzt stoppen? ~ die Baustelle wird … gestoppt.
> Ja, sofort. Aber Falk ist verschwunden. = Evet, hemen. Ama Falk ortadan kayboldu.
? Er muss gefunden werden, bevor er flieht. | Er muss gefunden worden, bevor er flieht. | Er muss gefunden werden, bevor er flieht hat. ~ muss + gefunden + werden; bevor → fiil sonda.

# B1 | Die Geschichte der Uhr | Saatin hikâyesi | zeitung
i: Nina haberi yazıyor ve senden saatin hikâyesini istiyor. Gazete dili geçmişi Präteritum ile anlatır.
g: Präteritum (yazı dili) :: Düzenli: <b>-te</b>: ich mach<b>te</b>, er wohn<b>te</b>, wir arbeite<b>ten</b>//Düzensiz: gehen → <b>ging</b>, kommen → <b>kam</b>, sehen → <b>sah</b>, finden → <b>fand</b>, geben → <b>gab</b>, schreiben → <b>schrieb</b>, nehmen → <b>nahm</b>//ich ve er/sie düzensizde <b>ek almaz</b>: er ging//Genitiv: die Geschichte <b>des</b> Mannes / <b>der</b> Uhr
w: die Geschichte=hikâye, tarih; der Artikel=makale; der Journalist=gazeteci; die Nachricht=haber, mesaj; der Titel=başlık; das Ereignis=olay; der Krieg=savaş; das Jahrhundert=yüzyıl; die Erinnerung=anı; der Zeuge=tanık; veröffentlichen=yayımlamak; berichten=haber vermek, aktarmak; entdecken=keşfetmek; verschwinden=ortadan kaybolmak; stehlen=çalmak; verlassen=terk etmek; schließlich=sonunda; inzwischen=bu arada; wertvoll=değerli; geheim=gizli
s: Mein Großvater kam 1965 nach Deutschland. = Dedem 1965'te Almanya'ya geldi.
s: Er fand Arbeit und blieb zehn Jahre. = İş buldu ve on yıl kaldı.
s: Die Farbe des Autos war dunkelblau. = Arabanın rengi lacivertti.
s: Eines Tages verschwand die Uhr. = Bir gün saat ortadan kayboldu.
s: Sie schrieb einen Artikel über die Geschichte der Stadt. = Şehrin tarihi hakkında bir makale yazdı.
talk: nina @ zeitung
> Erzähl! Wann kam dein Großvater nach Neustadt? = Anlat! Deden Neustadt'a ne zaman geldi?
? Er kam 1965 mit dem Zug. | Er kommte 1965 mit dem Zug. | Er kamte 1965 mit dem Zug. ~ kommen → kam (ek yok).
> Was machte er hier? = Burada ne yaptı?
? Er arbeitete in der Werkstatt und wohnte bei Hilde. | Er arbeitete in die Werkstatt und wohnte bei Hilde. | Er arbeitet in der Werkstatt und wohnte bei Hilde. ~ Wo? → Dativ; Präteritum: arbeitete.
> Und die Uhr? = Peki saat?
? Er bekam die Uhr von Hildes Vater. | Er bekommte die Uhr von Hildes Vater. | Er bekam die Uhr von Hilde Vater. ~ bekommen → bekam; özel isimde Genitiv -s.
> Warum ging er zurück? = Neden geri döndü?
? Er verließ die Stadt, weil seine Mutter krank wurde. | Er verlasste die Stadt, weil seine Mutter krank wurde. | Er verließ die Stadt, weil wurde seine Mutter krank. ~ verlassen → verließ; weil → fiil sonda.
gates: gehen → er ___|ging|gehte|gingte; kommen → er ___|kam|kommte|kamt; finden → sie ___|fand|findete|fund; geben → ich ___|gab|gebte|gabte; schreiben → er ___|schrieb|schreibte|schrob; Die Farbe ___ Autos|des|dem|der; nehmen → sie ___|nahm|nehmte|nahmte; sehen → ich ___|sah|sehte|sahte
find: markt :: Der Zeuge war ein älterer Mann mit grauen Haaren, der ein graues Sakko und ein dunkelrotes Hemd trug. = Tanık, gri ceket ve koyu kırmızı gömlek giyen, gri saçlı, yaşlıca bir adamdı. :: model=p_sakko
taxi: schmitt > kirche

# B1 | Um die Stadt zu retten | Şehri kurtarmak için | cafe
i: Kafe karargâha döndü. Herkesin bir görevi var ve herkes "ne için?" diye soruyor. Amaç cümleleriyle ekibi yönet.
g: um…zu / damit / ohne…zu :: Aynı özne: Ich lerne, <b>um</b> die Prüfung <b>zu bestehen</b>.//Farklı özne: Ich erkläre es, <b>damit</b> du es <b>verstehst</b>.//Ayrılan fiilde zu araya girer: an<b>zu</b>rufen, mit<b>zu</b>nehmen//Es ist wichtig, pünktlich <b>zu sein</b>. Ich versuche, … <b>zu</b> …//Modalden sonra zu <b>yok</b>.
w: das Ziel=hedef; die Aufgabe=görev; die Versammlung=toplantı; die Unterstützung=destek; der Bürger=vatandaş; das Plakat=afiş; die Gruppe=grup; der Erfolg=başarı; organisieren=düzenlemek; versuchen=denemek; überzeugen=ikna etmek; retten=kurtarmak; verhindern=engellemek; teilnehmen=katılmak; einladen=davet etmek; vorbereiten=hazırlamak; damit=-sin diye; gemeinsam=birlikte; notwendig=gerekli; mutig=cesur
s: Wir treffen uns, um einen Plan zu machen. = Plan yapmak için buluşuyoruz.
s: Ich spreche langsam, damit du mich verstehst. = Beni anlayasın diye yavaş konuşuyorum.
s: Es ist wichtig, die Bürger zu informieren. = Vatandaşları bilgilendirmek önemli.
s: Er ging, ohne ein Wort zu sagen. = Tek kelime etmeden gitti.
s: Vergiss nicht, mich morgen anzurufen! = Yarın beni aramayı unutma!
talk: murat @ cafe
> Alle sind da! Wozu brauchen wir die Plakate? = Herkes burada! Afişler ne işimize yarayacak?
? Um die Bürger zu informieren. | Um die Bürger informieren. | Damit die Bürger zu informieren. ~ um … zu + yalın fiil.
> Und warum sollen wir so laut sein? = Peki neden bu kadar gürültü yapalım?
? Damit uns alle hören. | Um uns alle hören. | Damit alle uns zu hören. ~ Farklı özne: damit + fiil sonda.
> Ich habe keine Zeit, um Leute anzurufen. = İnsanları arayacak vaktim yok.
? Kein Problem, ich versuche, sie zu erreichen. | Kein Problem, ich versuche, sie erreichen. | Kein Problem, ich versuche, sie zu erreiche. ~ versuchen, … zu + yalın fiil.
> Was ist am wichtigsten? = En önemlisi ne?
? Es ist wichtig, gemeinsam zu kämpfen. | Es ist wichtig, gemeinsam kämpfen. | Es ist wichtig, zu gemeinsam kämpfen. ~ zu, fiilin hemen önünde.
gates: ..., um zu ___|gewinnen|gewinne|gewonnen; Ich spreche laut, ___ du hörst.|damit|um|ohne; anrufen + zu = ?|anzurufen|zu anrufen|anrufenzu; Ich kann ___.|schwimmen|zu schwimmen|schwimme; ..., ___ zu fragen (sormadan)|ohne|damit|um nicht; Es ist schön, hier ___.|zu sein|sein|zu bin
taxi: murat > rathaus
go: schule :: Fahr zur Schule, um die Eltern einzuladen. = Velileri davet etmek için okula git.
talk: lena @ schule
> Kommen die Eltern zur Versammlung? = Veliler toplantıya geliyor mu?
? Ja, sie haben versprochen, daran teilzunehmen. | Ja, sie haben versprochen, daran zu teilnehmen. | Ja, sie haben versprochen, daran teilnehmen. ~ Ayrılan fiil: teil-zu-nehmen.
> Toll! Ich mache Tee, damit niemand friert. = Süper! Kimse üşümesin diye çay yapıyorum.

# B1 | Wissen Sie, wo er ist? | Nerede olduğunu biliyor musunuz? | hotel
i: Falk otelde saklanıyor olabilir. Resepsiyonist ağzı sıkı biri. Doğrudan sorarsan kapı duvar; dolaylı ve kibar sor.
g: Dolaylı soru :: Soru kelimeli: Wissen Sie, <b>wo</b> er <b>ist</b>? (fiil sonda)//Evet/hayır sorusu: Ich weiß nicht, <b>ob</b> er hier <b>wohnt</b>.//<b>ob</b> = -ip -mediği; <b>wenn</b> = eğer; <b>dass</b> = -diği//Kibar başlangıçlar: Könnten Sie mir sagen, … / Ich möchte wissen, … / Ich frage mich, …
w: das Hotel=otel; der Empfang=resepsiyon; der Gast=misafir; das Gepäck=bagaj; der Aufzug=asansör; das Stockwerk=kat; der Ausweis=kimlik; die Auskunft=bilgi (danışma); das Geheimnis=sır; der Verdacht=şüphe; sich erkundigen=bilgi almak, sormak; übernachten=gecelemek; verstecken=saklamak; bemerken=fark etmek; verlangen=talep etmek; ob=-ip -mediğini; besetzt=dolu, meşgul; frei=boş, özgür; seltsam=tuhaf; ehrlich=dürüst
s: Können Sie mir sagen, wo der Aufzug ist? = Asansörün nerede olduğunu söyleyebilir misiniz?
s: Ich weiß nicht, ob er noch hier wohnt. = Hâlâ burada oturup oturmadığını bilmiyorum.
s: Ich möchte wissen, wann der Zug abfährt. = Trenin ne zaman kalktığını bilmek istiyorum.
s: Ich frage mich, warum er gelogen hat. = Neden yalan söylediğini merak ediyorum.
s: Haben Sie bemerkt, dass er seltsam war? = Tuhaf olduğunu fark ettiniz mi?
talk: krause @ hotel
> Willkommen im Hotel! Ja, ich habe drei Jobs. Wie kann ich helfen? = Otele hoş geldiniz! Evet, üç işim var. Nasıl yardımcı olabilirim?
? Könnten Sie mir sagen, ob Herr Falk hier wohnt? | Könnten Sie mir sagen, ob wohnt Herr Falk hier? | Könnten Sie mir sagen, wenn Herr Falk hier wohnt? ~ Evet/hayır sorusu: ob … + fiil sonda.
> Das darf ich leider nicht sagen. = Bunu maalesef söyleyemem.
? Ich verstehe. Wissen Sie vielleicht, wann er zurückkommt? | Ich verstehe. Wissen Sie vielleicht, wann kommt er zurück? | Ich verstehe. Wissen Sie vielleicht, wann er kommt zurück? ~ Fiil sonda ve birleşik: zurückkommt.
> Hm. Warum möchten Sie das wissen? = Hm. Bunu neden bilmek istiyorsunuz?
? Ich frage mich, warum er sich versteckt. | Ich frage mich, warum versteckt er sich. | Ich frage mich, warum er versteckt sich. ~ Dolaylı soruda fiil en sonda.
> Na gut. Er wollte wissen, wo die Autobahn ist. Er will fliehen! = Peki. Otobanın nerede olduğunu sordu. Kaçmak istiyor!
? Danke! Haben Sie gesehen, welches Auto er fährt? | Danke! Haben Sie gesehen, welches Auto fährt er? | Danke! Haben Sie gesehen, welcher Auto er fährt? ~ das Auto → welches; fiil sonda.
gates: Ich weiß nicht, ___ er kommt.|ob|wenn|das; Wissen Sie, wo er ___?|ist|sein|sind; Sag mir, ___ du wohnst.|wo|ob|dass; Ich glaube, ___ es stimmt.|dass|ob das|das; Ich frage mich, warum er ___.|lügt|lügen|er lügt; Ich komme, ___ ich Zeit habe.|wenn|ob|wann
chase: falk
talk: vogel @ hotel
> Er war zu schnell. Wissen Sie, wohin er gefahren ist? = Çok hızlıydı. Nereye gittiğini biliyor musunuz?
? Ich bin nicht sicher, ob er die Stadt verlassen hat. | Ich bin nicht sicher, ob er hat die Stadt verlassen. | Ich bin nicht sicher, dass hat er die Stadt verlassen. ~ ob … Partizip + yardımcı fiil en sonda.

# B1 | Trotzdem | Yine de | rathaus
i: Büyük toplantı. Falk'ın avukatları, halkın yarısı ve sen, mikrofonun başında. Görüşünü savun, karşı çık, bağla.
g: Bağlayıcılar :: <b>obwohl</b> (-e rağmen) → fiil sonda: Obwohl es regnet, gehe ich raus.//<b>trotzdem</b> (yine de) → hemen fiil: Es regnet. Trotzdem <b>gehe</b> ich raus.//<b>deshalb / deswegen</b> (bu yüzden) → hemen fiil//<b>sowohl … als auch</b> (hem hem), <b>entweder … oder</b> (ya ya), <b>weder … noch</b> (ne ne), <b>nicht nur … sondern auch</b>
w: die Meinung=görüş; der Vorteil=avantaj; der Nachteil=dezavantaj; die Diskussion=tartışma; die Gesellschaft=toplum; die Umwelt=çevre; die Wirtschaft=ekonomi; der Arbeitsplatz=iş yeri; die Verantwortung=sorumluluk; das Recht=hak, hukuk; zustimmen=katılmak (görüşe); widersprechen=karşı çıkmak; behaupten=iddia etmek; fordern=talep etmek; obwohl=-e rağmen; trotzdem=yine de; deshalb=bu yüzden; außerdem=ayrıca; meiner Meinung nach=bence; einerseits=bir yandan
s: Obwohl es regnet, sind viele Leute gekommen. = Yağmur yağmasına rağmen çok insan geldi.
s: Ich hatte Angst, trotzdem habe ich gesprochen. = Korkuyordum, yine de konuştum.
s: Meiner Meinung nach ist das keine gute Idee. = Bence bu iyi bir fikir değil.
s: Das Projekt hat sowohl Vorteile als auch Nachteile. = Projenin hem avantajları hem dezavantajları var.
s: Deshalb müssen wir gemeinsam handeln. = Bu yüzden birlikte hareket etmeliyiz.
talk: falk @ rathaus
> Mein Projekt bringt Arbeitsplätze! Was haben Sie dagegen? = Projem istihdam getiriyor! Buna karşı neyiniz var?
? Obwohl es Vorteile gibt, zerstört es die Altstadt. | Obwohl es gibt Vorteile, zerstört es die Altstadt. | Trotzdem es Vorteile gibt, zerstört es die Altstadt. ~ obwohl → fiil sonda; trotzdem ana cümle kurar.
> Die alten Häuser sind kaputt und hässlich. = Eski evler harap ve çirkin.
? Das stimmt nicht. Meiner Meinung nach sind sie wertvoll. | Das stimmt nicht. Meiner Meinung nach sie sind wertvoll. | Das stimmt nicht. Meine Meinung nach sind sie wertvoll. ~ "Meiner Meinung nach" 1. sırayı doldurur, hemen fiil gelir.
> Sie haben weder Geld noch Macht! = Ne paranız var ne gücünüz!
? Das ist mir egal. Trotzdem kämpfen wir weiter. | Das ist mir egal. Trotzdem wir kämpfen weiter. | Das ist mir egal. Obwohl kämpfen wir weiter. ~ trotzdem + fiil + özne.
> Und was fordern Sie? = Peki ne talep ediyorsunuz?
? Entweder Sie stoppen das Projekt, oder wir gehen vor Gericht. | Entweder Sie stoppen das Projekt, noch wir gehen vor Gericht. | Weder Sie stoppen das Projekt, oder wir gehen vor Gericht. ~ entweder … oder; weder … noch.
gates: ___ es regnet, gehe ich.|obwohl|trotzdem|deshalb; Es regnet. ___ gehe ich.|trotzdem|obwohl|weil; Er ist krank, ___ bleibt er da.|deshalb|weil|obwohl; weder ... ___|noch|oder|auch; entweder ... ___|oder|noch|als; sowohl ... ___|als auch|noch|oder; nicht nur ..., ___|sondern auch|aber oder|als auch
talk: vogel @ polizei
> Die Leute haben zugestimmt! Aber uns fehlt noch die Uhr als Beweis. = Halk onay verdi! Ama kanıt olarak saat hâlâ eksik.
? Ich weiß, wo sie ist. Deshalb brauche ich ein schnelles Auto. | Ich weiß, wo sie ist. Deshalb ich brauche ein schnelles Auto. | Ich weiß, wo ist sie. Deshalb brauche ich ein schnelles Auto. ~ deshalb + fiil; dolaylı soruda fiil sonda.
taxi: vogel > hotel

# B1 | Endstation Neustadt | Son durak Neustadt | bahnhof
i: Falk, saat ve son tren. Her şeyin başladığı yerde bitiyor: garda. Öğrendiğin her şeyi kullan.
g: Nachdem, bevor, seitdem :: Önce olan: <b>Plusquamperfekt</b> = hatte/war + Partizip: <b>Nachdem</b> ich gegessen <b>hatte</b>, ging ich.//<b>bevor</b> = -meden önce, <b>während</b> = -iken, <b>seitdem</b> = -den beri, <b>bis</b> = -e kadar → fiil sonda//<b>je … desto</b>: <b>Je</b> mehr ich übe, <b>desto</b> besser spreche ich.//Gelecek: <b>werden</b> + yalın fiil: Ich <b>werde</b> bleiben.
w: das Ende=son; der Anfang=başlangıç; die Heimat=memleket; die Freiheit=özgürlük; die Gerechtigkeit=adalet; der Beweis=kanıt; das Gericht=mahkeme; die Strafe=ceza; der Mut=cesaret; der Bahnsteig=peron; verhaften=tutuklamak; gestehen=itiraf etmek; zurückgeben=geri vermek; feiern=kutlamak; sich verabschieden=vedalaşmak; nachdem=-dikten sonra; bevor=-meden önce; während=-iken, sırasında; endlich=nihayet; stolz=gururlu
s: Nachdem ich angekommen war, verlor ich meinen Koffer. = Vardıktan sonra bavulumu kaybettim.
s: Je mehr ich übe, desto besser spreche ich. = Ne kadar çok pratik yaparsam o kadar iyi konuşuyorum.
s: Bevor der Zug abfährt, müssen wir ihn finden. = Tren kalkmadan önce onu bulmalıyız.
s: Ich werde in Neustadt bleiben. = Neustadt'ta kalacağım.
s: Seitdem ich hier wohne, bin ich glücklich. = Burada yaşadığımdan beri mutluyum.
talk: fuchs @ bahnhof
> Falk ist hier! Nachdem er das Geld geholt hatte, kam er zum Bahnhof. = Falk burada! Parayı aldıktan sonra gara geldi.
? Wir müssen ihn finden, bevor der Zug abfährt. | Wir müssen ihn finden, bevor der Zug fährt ab. | Wir müssen ihn finden, nachdem der Zug abfährt. ~ bevor = -meden önce; fiil sonda, birleşik.
> Ich werde dir helfen. Es tut mir leid, was ich getan habe. = Sana yardım edeceğim. Yaptıklarım için üzgünüm.
? Schon gut. Jeder verdient eine zweite Chance. | Schon gut. Jeder verdienen eine zweite Chance. | Schon gut. Jeder verdient ein zweite Chance. ~ jeder → tekil: verdient; die Chance → eine.
> Da ist er! Er nimmt das Auto! = İşte orada! Arabayı alıyor!
chase: falk
talk: falk @ bahnhof
> Gut, ich gestehe alles. Hier ist Ihre Uhr. Wie haben Sie das geschafft? = Tamam, her şeyi itiraf ediyorum. İşte saatiniz. Bunu nasıl başardınız?
? Je mehr ich gelernt habe, desto stärker wurde ich. | Je mehr ich gelernt habe, als stärker wurde ich. | Je mehr habe ich gelernt, desto stärker ich wurde. ~ je … (fiil sonda), desto + -er + fiil.
> Sie konnten doch kein Wort Deutsch, als Sie ankamen! = Geldiğinizde tek kelime Almanca bilmiyordunuz!
? Stimmt. Aber seitdem ich hier bin, übe ich jeden Tag. | Stimmt. Aber seitdem ich bin hier, übe ich jeden Tag. | Stimmt. Aber seit ich hier bin, ich übe jeden Tag. ~ seitdem → fiil sonda; sonra hemen fiil.
gates: Nachdem er gegessen ___, ging er.|hatte|hat gehabt|ist; ___ der Zug abfährt, ...|bevor|nachdem|desto; Je mehr, ___ besser|desto|als|umso als; Ich ___ bleiben. (gelecek)|werde|wurde|würden; Nachdem sie gegangen ___, ...|war|hatte|wäre; ___ ich hier wohne, bin ich froh.|seitdem|bevor|bis
talk: hilde @ markt
> Die Stadt ist gerettet! Wirst du jetzt nach Hause fahren? = Şehir kurtuldu! Şimdi evine mi döneceksin?
? Nein. Ich werde bleiben. Neustadt ist meine Heimat geworden. | Nein. Ich werde geblieben. Neustadt ist meine Heimat geworden. | Nein. Ich werde bleiben. Neustadt ist meine Heimat worden. ~ Gelecek: werden + yalın fiil; "oldu" = ist geworden.
> Dann feiern wir! Dein Großvater wäre so stolz auf dich. = O zaman kutluyoruz! Deden seninle çok gurur duyardı.
`;
/* Yan işlerde ve serbest gezide karşına çıkan ek kelimeler */
const EXTRA = {
  A1: `der Hund=köpek; die Katze=kedi; das Buch=kitap; die Schule=okul; der Lehrer=öğretmen; das Papier=kâğıt; der Stift=kalem; die Lampe=lamba; der Garten=bahçe; der Baum=ağaç; die Blume=çiçek; die Sonne=güneş; der Regen=yağmur; der Schnee=kar; das Wetter=hava durumu; warm=sıcak, ılık; kalt=soğuk; der Sommer=yaz; der Winter=kış; das Jahr=yıl; der Monat=ay; die Stunde=saat (süre); die Minute=dakika; das Fleisch=et; der Fisch=balık; der Käse=peynir; das Brot=ekmek; die Butter=tereyağı; der Salat=salata; das Bier=bira; der Saft=meyve suyu; die Flasche=şişe; das Glas=bardak; der Teller=tabak; der Löffel=kaşık; das Messer=bıçak; die Gabel=çatal; der Computer=bilgisayar; das Handy=cep telefonu; das Foto=fotoğraf; die Musik=müzik; spielen=oynamak, çalmak; lernen=öğrenmek; machen=yapmak; sagen=söylemek; fragen=sormak; antworten=cevap vermek; kochen=yemek pişirmek; öffnen=açmak; schließen=kapatmak; gut=iyi; schön=güzel; interessant=ilginç; einfach=basit; falsch=yanlış; richtig=doğru; offen=açık; geschlossen=kapalı; der Mülleimer=çöp kutusu; die Bank=bank, banka; das Schild=tabela; der Polizist=polis`,
  A2: `die Prüfung=sınav; der Kurs=kurs; das Beispiel=örnek; die Sprache=dil; das Wort=kelime; der Satz=cümle; der Fehler=hata; die Bewerbung=iş başvurusu; der Kollege=iş arkadaşı; die Pause=mola; der Lohn=ücret; die Firma=firma; der Kunde=müşteri; die Einladung=davet; das Fest=şenlik, kutlama; der Geburtstag=doğum günü; das Paket=paket; die Post=posta; die Adresse=adres; die Größe=beden, boy; der Pullover=kazak; das Angebot=teklif; der Müll=çöp; die Natur=doğa; der Berg=dağ; der Fluss=nehir; der See=göl; das Meer=deniz; der Himmel=gökyüzü; das Gewitter=fırtına; der Unfall=kaza; die Versicherung=sigorta; das Fieber=ateş (hastalık); die Erkältung=soğuk algınlığı; umziehen=taşınmak; vergleichen=karşılaştırmak; bestellen=sipariş etmek; empfehlen=tavsiye etmek; sich beeilen=acele etmek; aufhören=bırakmak, son vermek; verpassen=kaçırmak; mitbringen=yanında getirmek; ausgeben=(para) harcamak; benutzen=kullanmak; wiederholen=tekrarlamak; üben=alıştırma yapmak; aufräumen=toplamak, düzenlemek; waschen=yıkamak; ziemlich=oldukça; besonders=özellikle; eigentlich=aslında; fast=neredeyse; überall=her yerde; kostenlos=ücretsiz; langweilig=sıkıcı; nett=nazik; schmutzig=kirli; sauber=temiz`,
  B1: `die Erfahrung=deneyim; die Ausbildung=meslek eğitimi; das Vorstellungsgespräch=iş görüşmesi; die Fähigkeit=yetenek; der Unterschied=fark; die Bedeutung=anlam, önem; der Eindruck=izlenim; das Verhältnis=ilişki; das Vertrauen=güven; der Streit=kavga; die Lösung=çözüm; der Rat=tavsiye; das Ergebnis=sonuç; die Ursache=neden; die Folge=sonuç, bölüm; der Fortschritt=ilerleme; die Forschung=araştırma; die Energie=enerji; das Klima=iklim; der Verbrauch=tüketim; die Bevölkerung=nüfus; die Wahl=seçim; das Gesetz=yasa; die Regierung=hükûmet; die Steuer=vergi; der Verein=dernek, kulüp; das Ehrenamt=gönüllü iş; die Gewohnheit=alışkanlık; das Gefühl=duygu; die Stimmung=ruh hâli, atmosfer; sich bewerben=başvurmak; kündigen=istifa etmek, feshetmek; sich beschweren=şikâyet etmek; sich gewöhnen=alışmak; sich kümmern=ilgilenmek; sich verlassen auf=güvenmek; erreichen=ulaşmak; entwickeln=geliştirmek; verbessern=iyileştirmek; vermeiden=kaçınmak; unterstützen=desteklemek; verzichten=vazgeçmek; beeinflussen=etkilemek; feststellen=saptamak; beschreiben=betimlemek; abhängen von=bağlı olmak; zuverlässig=güvenilir; selbstständig=bağımsız; verantwortlich=sorumlu; neugierig=meraklı; geduldig=sabırlı; enttäuscht=hayal kırıklığına uğramış; überrascht=şaşırmış; ausreichend=yeterli; allerdings=ancak, gerçi; jedoch=ancak; mindestens=en az; höchstens=en fazla; ungefähr=yaklaşık; unbedingt=mutlaka`
};
/* Şehirde dokununca adı çıkan nesneler */
const THINGS = {
  A1: `das Fenster=pencere; die Wand=duvar; das Dach=çatı; der Gehweg=kaldırım; die Wiese=çayır, çimenlik; der See=göl; der Himmel=gökyüzü; die Wolke=bulut; der Mond=ay (gök); der Stern=yıldız; das Kreuz=haç; der Weg=yol; der Turm=kule; die Katze=kedi; das Obst=meyve; die Bäckerei=fırın; der Buchladen=kitapçı; der Friseur=kuaför; das Blumengeschäft=çiçekçi; das Eiscafé=dondurmacı; die Metzgerei=kasap; das Schuhgeschäft=ayakkabıcı; der Optiker=gözlükçü; das Eis=dondurma, buz; der Schuh=ayakkabı; der Stiefel=çizme; der Turnschuh=spor ayakkabı; die Banane=muz; die Flasche=şişe; die Zeitung=gazete; die Zeitschrift=dergi; die Schere=makas; der Spiegel=ayna; die Tulpe=lale; die Rose=gül; die Torte=yaş pasta; die Wurst=sosis, salam; das T-Shirt=tişört; der Pullover=kazak; die Bluse=bluz; das Hemd=gömlek; der Rock=etek; die Jeans=kot; das Sakko=erkek ceketi; die Tanne=köknar; das Taxi=taksi; der Kleinbus=minibüs; der Sportwagen=spor araba; das Haus=ev; das Krankenhaus=hastane; der Supermarkt=süpermarket; die Apotheke=eczane; die Polizei=polis (kurum); das Kino=sinema; das Büro=ofis; das Hotel=otel; das Rathaus=belediye binası; die Kirche=kilise; das Café=kafe; der Park=park; die Werkstatt=tamirhane; das Gesicht=yüz; der Polizist=polis`,
  A2: `der Balkon=balkon; der Schornstein=baca; das Schild=tabela, levha; das Schaufenster=vitrin; der Eingang=giriş; der Zebrastreifen=yaya geçidi; der Brunnen=çeşme, kuyu; der Marktstand=pazar tezgâhı; der Kirchturm=kilise kulesi; die Stufe=basamak; die Markise=tente; der Sonnenschirm=güneş şemsiyesi; die Straßenlaterne=sokak lambası; der Baumstamm=ağaç gövdesi; das Blatt=yaprak; der Hügel=tepe; der Fernsehturm=televizyon kulesi; das Fachwerkhaus=ahşap karkaslı ev; das Hochhaus=yüksek bina; das Bürogebäude=ofis binası; das Rad=tekerlek; die Windschutzscheibe=ön cam; der Scheinwerfer=far; das Rücklicht=arka lamba; die Motorhaube=motor kaputu; der Kofferraum=bagaj; das Kennzeichen=plaka; die Autotür=araba kapısı; das Autodach=araba tavanı; das Polizeiauto=polis arabası; die Brezel=simit çöreği (Alman); das Croissant=kruvasan; das Bücherregal=kitaplık; der Globus=yerküre; der Kamm=tarak; der Föhn=saç kurutma makinesi; der Blumenstrauß=çiçek buketi; die Topfpflanze=saksı bitkisi; der Eisbecher=kupta dondurma; die Tasse=fincan; der Schinken=jambon; das Steak=biftek; die Sonnenbrille=güneş gözlüğü; das Medikament=ilaç; das Pflaster=yara bandı; die Salbe=merhem; das Popcorn=patlamış mısır; das Filmplakat=film afişi; die Eintrittskarte=giriş bileti; der Reifen=lastik; der Hammer=çekiç; die Weste=yelek; die Uniform=üniforma; der Blazer=blazer ceket; die Jeansjacke=kot ceket; der Kittel=önlük; das Haar=saç teli; die Kleidung=giyim, kıyafet`,
  B1: `das Fernglas=dürbün; der Schraubenschlüssel=İngiliz anahtarı; der Bordstein=kaldırım taşı; die Warnweste=ikaz yeleği; der Schutzhelm=baret; der Dachziegel=kiremit; der Passant=yoldan geçen (erkek); die Passantin=yoldan geçen (kadın)`
};
/* Polis kontrolü ve sokak diyalogları: sırası [NPC, çeviri, doğru, yanlış, yanlış, neden] */
const POLICE = {
  A1: [['Halt! Polizei! Ihren Ausweis, bitte!', 'Dur! Polis! Kimliğiniz lütfen!', 'Hier ist mein Ausweis.', 'Hier bin mein Ausweis.', 'Hier ist meine Ausweis.', 'der Ausweis → mein Ausweis ist'],
    ['Warum fahren Sie so schnell?', 'Neden bu kadar hızlı sürüyorsunuz?', 'Entschuldigung, ich bin zu spät.', 'Entschuldigung, ich habe zu spät.', 'Entschuldigung, ich ist zu spät.', 'Geç kalmak: zu spät sein'],
    ['Ist das Ihr Auto?', 'Bu sizin arabanız mı?', 'Nein, das Auto ist von meinem Chef.', 'Nein, der Auto ist von mein Chef.', 'Nein, das Auto sind von Chef.', 'das Auto; von meinem Chef'],
    ['Die Ampel war rot!', 'Işık kırmızıydı!', 'Das tut mir leid.', 'Das tut mich leid.', 'Das tun mir leid.', 'Kalıp: Das tut mir leid.']],
  A2: [['Haben Sie Alkohol getrunken?', 'Alkol aldınız mı?', 'Nein, ich habe nur Wasser getrunken.', 'Nein, ich habe nur Wasser getrinkt.', 'Nein, ich bin nur Wasser getrunken.', 'trinken → hat getrunken'],
    ['Sie sind zu schnell gefahren!', 'Çok hızlı sürdünüz!', 'Es tut mir leid, ich habe das Schild nicht gesehen.', 'Es tut mir leid, ich habe das Schild nicht geseht.', 'Es tut mir leid, ich bin das Schild nicht gesehen.', 'sehen → hat gesehen'],
    ['Warum haben Sie nicht gehalten?', 'Neden durmadınız?', 'Weil ich Sie nicht gehört habe.', 'Weil ich habe Sie nicht gehört.', 'Weil habe ich Sie nicht gehört.', 'weil → fiil sonda'],
    ['Wohin fahren Sie?', 'Nereye gidiyorsunuz?', 'Ich fahre zur Werkstatt.', 'Ich fahre zum Werkstatt.', 'Ich fahre zu die Werkstatt.', 'zu + der = zur']],
  B1: [['Wissen Sie, wie schnell Sie gefahren sind?', 'Ne kadar hızlı gittiğinizi biliyor musunuz?', 'Nein, ich weiß nicht, wie schnell ich war.', 'Nein, ich weiß nicht, wie schnell war ich.', 'Nein, ich weiß nicht, ob schnell ich war.', 'Dolaylı soruda fiil sonda'],
    ['Ihr Auto muss kontrolliert werden.', 'Aracınız kontrol edilmeli.', 'Könnten Sie mir bitte sagen, warum?', 'Konnten Sie mich bitte sagen, warum?', 'Könnten Sie mir bitte gesagt, warum?', 'könnten + Dativ + yalın fiil'],
    ['Sie bekommen eine Strafe.', 'Ceza yiyorsunuz.', 'Wenn ich das Schild gesehen hätte, wäre ich langsamer gefahren.', 'Wenn ich das Schild gesehen hatte, war ich langsamer gefahren.', 'Wenn ich hätte das Schild gesehen, ich wäre langsamer gefahren.', 'Gerçek dışı geçmiş: hätte / wäre + Partizip'],
    ['Haben Sie etwas dazu zu sagen?', 'Buna diyeceğiniz bir şey var mı?', 'Obwohl ich es eilig hatte, war das ein Fehler.', 'Trotzdem ich es eilig hatte, war das ein Fehler.', 'Obwohl ich hatte es eilig, war das ein Fehler.', 'obwohl → fiil sonda']]
};
/* İngilizce öğrenenler için polis soruları */
if (ZE) Object.assign(POLICE, {
  A1: [['Stop! Police! Your ID, please!', 'Dur! Polis! Kimliğiniz lütfen!', 'Here is my ID card.', 'Here are my ID card.', 'Here is me ID card.', 'Tekil: here is. Benim: my.'],
    ['Why are you driving so fast?', 'Neden bu kadar hızlı sürüyorsunuz?', 'Sorry, I am late.', 'Sorry, I have late.', 'Sorry, I is late.', 'Geç kalmak: to be late, yani I am late.'],
    ['Is this your car?', 'Bu sizin arabanız mı?', 'No, it is my boss’s car.', 'No, it is my boss car.', 'No, it are my boss’s car.', 'Sahiplik: my boss’s car.'],
    ['The light was red!', 'Işık kırmızıydı!', 'I am very sorry.', 'I have very sorry.', 'I am very sorrow.', 'Kalıp: I am sorry.']],
  A2: [['Have you drunk any alcohol?', 'Alkol aldınız mı?', 'No, I have only drunk water.', 'No, I have only drank water.', 'No, I am only drunk water.', 'drink, drank, drunk: have ile üçüncü hâl gelir.'],
    ['You were driving too fast!', 'Çok hızlı sürdünüz!', 'I am sorry, I didn’t see the sign.', 'I am sorry, I didn’t saw the sign.', 'I am sorry, I don’t saw the sign.', 'didn’t + yalın fiil: didn’t see.'],
    ['Why didn’t you stop?', 'Neden durmadınız?', 'Because I didn’t hear you.', 'Because I didn’t heard you.', 'Because I not heard you.', 'didn’t + yalın fiil: didn’t hear.'],
    ['Where are you going?', 'Nereye gidiyorsunuz?', 'I am going to the garage.', 'I am going at the garage.', 'I going to the garage.', 'go to; am going: şimdiki zamanda am gerekir.']],
  B1: [['Do you know how fast you were going?', 'Ne kadar hızlı gittiğinizi biliyor musunuz?', 'No, I don’t know how fast I was going.', 'No, I don’t know how fast was I going.', 'No, I don’t know how fast did I go.', 'Dolaylı soruda düz cümle sırası: how fast I was going.'],
    ['Your car has to be checked.', 'Aracınız kontrol edilmeli.', 'Could you tell me why, please?', 'Could you say me why, please?', 'Could you to tell me why, please?', 'tell me denir, say me denmez; could + yalın fiil.'],
    ['You are getting a fine.', 'Ceza yiyorsunuz.', 'If I had seen the sign, I would have driven more slowly.', 'If I would have seen the sign, I had driven more slowly.', 'If I saw the sign, I would have drive more slowly.', 'Gerçek dışı geçmiş: If I had seen …, I would have driven …'],
    ['Do you have anything to say?', 'Buna diyeceğiniz bir şey var mı?', 'Although I was in a hurry, it was a mistake.', 'Despite I was in a hurry, it was a mistake.', 'Although I was in a hurry, but it was a mistake.', 'although + cümle; ayrıca but gelmez. despite + isim.']]
});
const SHOUTS = [['Pass doch auf!', 'Dikkat etsene!'], ['Spinnst du?', 'Deli misin?'], ['Vorsicht!', 'Dikkat!'], ['Hilfe!', 'İmdat!'], ['Langsamer, bitte!', 'Yavaş lütfen!'], ['Das gibt’s doch nicht!', 'Olacak iş değil!'], ['Augen auf im Verkehr!', 'Trafikte gözünü aç!'], ['Mensch, so ein Verrückter!', 'Tam bir çılgın!']];
const TAXI_SAY = {
  A1: { l: ['Links, bitte!', 'Jetzt links!'], r: ['Rechts, bitte!', 'Jetzt rechts!'], s: ['Geradeaus!', 'Immer geradeaus!'], u: ['Bitte wenden!'], x: ['Nein, das ist falsch!'], z: ['Halt! Hier ist es!'] },
  A2: { l: ['Biegen Sie an der Kreuzung links ab.', 'An der nächsten Ecke nach links, bitte.'], r: ['Biegen Sie an der Kreuzung rechts ab.', 'An der nächsten Ecke nach rechts, bitte.'], s: ['Fahren Sie über die Kreuzung geradeaus.', 'Bleiben Sie auf dieser Straße.'], u: ['Sie müssen umdrehen, wir fahren in die falsche Richtung.'], x: ['Sie sind falsch abgebogen!'], z: ['Wir sind da. Halten Sie bitte vor dem Haus!'] },
  B1: { l: ['Wenn Sie zur Kreuzung kommen, sollten Sie links abbiegen.', 'Könnten Sie an der nächsten Kreuzung links abbiegen?'], r: ['Wenn Sie zur Kreuzung kommen, sollten Sie rechts abbiegen.', 'Es wäre schneller, wenn Sie gleich rechts abbiegen würden.'], s: ['Sie brauchen nicht abzubiegen, fahren Sie einfach weiter.', 'Folgen Sie der Straße, ohne abzubiegen.'], u: ['Ich glaube, dass wir in die falsche Richtung fahren. Wenden Sie bitte!'], x: ['Obwohl ich es gesagt habe, sind Sie falsch abgebogen!'], z: ['Wir haben das Ziel erreicht. Sie können mich hier aussteigen lassen.'] }
};
const TAXI_TR = { l: 'sola', r: 'sağa', s: 'düz devam', u: 'geri dön', x: 'yanlış saptın', z: 'geldik, dur' };
if (typeof module !== 'undefined') module.exports = { COURSE, EXTRA, ITEMS, PEOPLE };
