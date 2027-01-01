/* Çocuk kursu (6-9 yaş) ve kısa yetişkin kursları (İngilizce öğrenme / İngilizceden Almanca).
   # yer | Almanca | İngilizce | Türkçe (yetişkinde başta seviye)     i: giriş TR = EN
   w: kelimeler (Almanca adıyla; karşılıklar tablodan)     s: de = en = tr
   talk: kişi @ yer    > de = en = tr    + doğru  - yanlış (çocuk)    d/e doğru | yanlış | yanlış ~ neden (d: Almanca kursu, e: İngilizce kursu)
   hol: isteyen @ yer < nereden : eşya    stell: isteyen @ yer < nereden > nereye : eşya : mobilyalar    trag: / sitz:   ardından ask ve dank satırları */
const EMOJI_TXT = `der Baum=🌳;das Frühstück=🥞;der Park=⛲;der Zug=🚂;das Auto=🚗;der Junge=👦;das Mädchen=👧;danke=🙏;ja=👍;nein=👎;der Apfel=🍎;die Banane=🍌;die Birne=🍐;die Orange=🍊;die Erdbeere=🍓;die Zitrone=🍋;die Wassermelone=🍉;die Ananas=🍍;rot=🟥;blau=🟦;gelb=🟨;grün=🟩;schwarz=⬛;weiß=⬜;bunt=🌈;das Brot=🍞;die Milch=🥛;der Käse=🧀;das Ei=🥚;das Wasser=💧;das Eis=🍦;der Kuchen=🍰;die Schokolade=🍫;eins=1️⃣;zwei=2️⃣;drei=3️⃣;vier=4️⃣;fünf=5️⃣;sechs=6️⃣;sieben=7️⃣;acht=8️⃣;neun=9️⃣;zehn=🔟;die Mutter=👩;der Vater=👨;das Baby=👶;die Oma=👵;der Opa=👴;die Familie=👪;die Blume=🌷;der Hund=🐶;die Katze=🐱;der Vogel=🐦;das Pferd=🐴;die Kuh=🐮;der Fisch=🐟;die Maus=🐭;die Ente=🦆;der Bär=🐻;das Auge=👁️;das Ohr=👂;die Nase=👃;der Mund=👄;die Hand=✋;der Fuß=🦶;der Zahn=🦷;das Herz=❤️;die Schule=🏫;das Buch=📕;der Bleistift=✏️;die Schere=✂️;das Lineal=📏;der Rucksack=🎒;die Uhr=⏰;das Haus=🏠;das Bett=🛏️;der Stuhl=🪑;die Tür=🚪;das Sofa=🛋️;die Lampe=💡;der Schlüssel=🔑;die Sonne=☀️;der Regen=🌧️;der Schnee=❄️;die Wolke=☁️;der Schuh=👟;die Hose=👖;der Schal=🧣;der Regenschirm=☂️;laufen=🏃;trinken=🥤;schlafen=😴;lesen=📖;schwimmen=🏊;tanzen=💃;singen=🎤;malen=🎨;der Geburtstag=🎂;das Geschenk=🎁;der Ball=⚽`;
const NEUE_W = 'eins=one=bir;zwei=two=iki;drei=three=üç;vier=four=dört;fünf=five=beş;sechs=six=altı;sieben=seven=yedi;acht=eight=sekiz;neun=nine=dokuz;zehn=ten=on';
const KID_TXT = `
# bahnhof | Hallo! | Hello! | Merhaba!
i: Trenden yeni indin. Yeni bir şehirdesin! Frau Krause seninle tanışmak istiyor. = You have just got off the train in a new town! Frau Krause wants to meet you.
w: der Zug;das Auto;der Junge;das Mädchen;ja;nein;danke
s: Hallo! = Hello! = Merhaba!
s: Ich heiße {n}. = My name is {n}. = Benim adım {n}.
s: Danke schön! = Thank you! = Teşekkür ederim!
talk: krause @ bahnhof
> Hallo! = Hello! = Merhaba!
+ Hallo! = Hello! = Merhaba!
- Gute Nacht! = Good night! = İyi geceler!
> Wie heißt du? = What's your name? = Adın ne?
+ Ich heiße {n}. = My name is {n}. = Benim adım {n}.
- Danke, gut. = Fine, thanks. = İyiyim, sağ ol.
> Wie geht es dir? = How are you? = Nasılsın?
+ Danke, gut! = Fine, thanks! = İyiyim, sağ ol!
- Das ist ein Zug. = That is a train. = Bu bir tren.
> Murat ist im Café. Tschüss! = Murat is at the café. Bye! = Murat kafede. Hoşça kal!
+ Tschüss! = Bye! = Hoşça kal!
- Hallo! = Hello! = Merhaba!
go: cafe :: Geh zum Café! = Go to the café! = Kafeye git!
talk: murat @ cafe
> Hallo! Ich bin Murat. = Hello! I'm Murat. = Merhaba! Ben Murat.
+ Hallo, Murat! = Hello, Murat! = Merhaba Murat!
- Tschüss, Murat! = Bye, Murat! = Hoşça kal Murat!
> Bist du mein Freund? = Are you my friend? = Arkadaşım olur musun?
+ Ja! = Yes! = Evet!
- Ein Auto. = A car. = Bir araba.
# markt | Das Obst | Fruit | Meyveler
i: Pazar meyve dolu! Lena acıkmış, ona yardım et. = The market is full of fruit! Lena is hungry, so help her.
w: der Apfel;die Banane;die Birne;die Orange;die Erdbeere;die Zitrone;die Wassermelone;die Ananas
s: Ich mag Bananen. = I like bananas. = Muz severim.
s: Das ist ein Apfel. = This is an apple. = Bu bir elma.
s: Ich möchte eine Birne. = I would like a pear. = Bir armut istiyorum.
talk: lena @ markt
> Magst du Äpfel? = Do you like apples? = Elma sever misin?
+ Ja, ich mag Äpfel. = Yes, I like apples. = Evet, elma severim.
- Ich heiße Apfel. = My name is Apple. = Benim adım Elma.
> Was ist gelb? = What is yellow? = Hangisi sarı?
+ Die Banane. = The banana. = Muz.
- Die Erdbeere. = The strawberry. = Çilek.
hol: lena @ markt < markt : die Banane
ask: Ich möchte eine Banane. Bring mir bitte eine Banane! = I would like a banana. Please bring me a banana! = Muz istiyorum. Bana lütfen bir muz getir!
dank: Lecker! Danke! = Yummy! Thank you! = Çok lezzetli! Teşekkürler!
talk: lena @ markt
> Magst du Zitronen? = Do you like lemons? = Limon sever misin?
+ Nein, danke! = No, thank you! = Hayır, teşekkürler!
- Guten Morgen! = Good morning! = Günaydın!
# park | Die Farben | Colours | Renkler
i: Nina bir renk oyunu oynuyor. Bakalım renkleri bulabilecek misin? = Nina is playing a colour game. Can you find the colours?
w: rot;blau;gelb;grün;schwarz;weiß;bunt
s: Der Apfel ist rot. = The apple is red. = Elma kırmızı.
s: Die Sonne ist gelb. = The sun is yellow. = Güneş sarı.
s: Mein Auto ist blau. = My car is blue. = Arabam mavi.
talk: nina @ park
> Welche Farbe hat der Baum? = What colour is the tree? = Ağaç ne renk?
+ Der Baum ist grün. = The tree is green. = Ağaç yeşil.
- Der Baum ist blau. = The tree is blue. = Ağaç mavi.
> Was ist rot? = What is red? = Hangisi kırmızı?
+ Die Tomate ist rot. = The tomato is red. = Domates kırmızı.
- Die Milch ist rot. = The milk is red. = Süt kırmızı.
trag: nina @ park < markt : die rote Jacke
ask: Such eine rote Jacke auf dem Markt und zieh sie an! = Find a red jacket at the market and put it on! = Pazarda kırmızı bir ceket bul ve giy!
dank: Super! Rot ist schön! = Great! Red is beautiful! = Harika! Kırmızı çok güzel!
talk: nina @ park
> Welche Farbe magst du? = What colour do you like? = Hangi rengi seversin?
+ Ich mag Rot. = I like red. = Kırmızıyı severim.
- Ich bin ein Hund. = I am a dog. = Ben bir köpeğim.
# supermarkt | Das Essen | Food | Yiyecekler
i: Bugün Murat ile alışveriş günü. Neler lazım acaba? = It's shopping day with Murat. What does he need?
w: das Brot;die Milch;der Käse;das Ei;das Wasser;das Eis;der Kuchen;die Schokolade
s: Ich habe Hunger. = I am hungry. = Acıktım.
s: Ich trinke Milch. = I drink milk. = Süt içerim.
s: Ich möchte ein Eis, bitte. = I would like an ice cream, please. = Bir dondurma istiyorum, lütfen.
talk: murat @ supermarkt
> Hast du Hunger? = Are you hungry? = Aç mısın?
+ Ja, ich habe Hunger. = Yes, I am hungry. = Evet, açım.
- Ja, ich bin ein Käse. = Yes, I am a cheese. = Evet, ben bir peynirim.
> Was trinkst du? = What do you drink? = Ne içersin?
+ Ich trinke Milch. = I drink milk. = Süt içerim.
- Ich trinke Brot. = I drink bread. = Ekmek içerim.
hol: murat @ supermarkt < supermarkt : die Milch
ask: Ich brauche Milch. Hol bitte Milch aus dem Supermarkt! = I need milk. Please get milk from the supermarket! = Bana süt lazım. Lütfen süpermarketten süt getir!
dank: Danke! Milch ist gesund. = Thank you! Milk is healthy. = Teşekkürler! Süt sağlıklıdır.
talk: murat @ supermarkt
> Möchtest du ein Eis? = Would you like an ice cream? = Dondurma ister misin?
+ Ja, bitte! = Yes, please! = Evet, lütfen!
- Gute Nacht! = Good night! = İyi geceler!
# bank | Die Zahlen | Numbers | Sayılar
i: Sayma zamanı! Birden ona kadar sayabilir misin? = Counting time! Can you count from one to ten?
w: eins;zwei;drei;vier;fünf;sechs;sieben;acht;neun;zehn
s: Ich habe zwei Hände. = I have two hands. = İki elim var.
s: Eins, zwei, drei! = One, two, three! = Bir, iki, üç!
s: Ich bin sieben. = I am seven. = Yedi yaşındayım.
talk: schmitt @ bank
> Eins, zwei, … = One, two, … = Bir, iki, …
+ drei! = three! = üç!
- acht! = eight! = sekiz!
> Wie viele Finger hat eine Hand? = How many fingers are on one hand? = Bir elde kaç parmak var?
+ Fünf. = Five. = Beş.
- Zwei. = Two. = İki.
> Wie alt bist du? = How old are you? = Kaç yaşındasın?
+ Ich bin acht. = I am eight. = Sekiz yaşındayım.
- Ich bin ein Ei. = I am an egg. = Ben bir yumurtayım.
fetch: markt :: Hol drei Äpfel und zwei Eier! = Get three apples and two eggs! = Üç elma ve iki yumurta topla! :: apfel*3,ei*2
talk: schmitt @ bank
> Acht, neun, … = Eight, nine, … = Sekiz, dokuz, …
+ zehn! = ten! = on!
- eins! = one! = bir!
# wohnung | Die Familie | Family | Aile
i: Oma Hilde sana ailesini anlatacak. Ona bir çiçek götürelim mi? = Oma Hilde will tell you about her family. Shall we bring her a flower?
w: die Mutter;der Vater;das Baby;die Oma;der Opa;die Familie;die Blume
s: Das ist meine Mutter. = This is my mother. = Bu benim annem.
s: Mein Vater ist groß. = My father is tall. = Babam uzun boylu.
s: Ich liebe meine Familie. = I love my family. = Ailemi seviyorum.
talk: hilde @ wohnung
> Hallo! Ich bin Oma Hilde. = Hello! I'm Grandma Hilde. = Merhaba! Ben Hilde Nine.
+ Hallo, Oma Hilde! = Hello, Grandma Hilde! = Merhaba Hilde Nine!
- Hallo, Baby! = Hello, baby! = Merhaba bebek!
> Hast du einen Bruder oder eine Schwester? = Have you got a brother or a sister? = Kardeşin var mı?
+ Ja, ich habe eine Schwester. = Yes, I have a sister. = Evet, bir kız kardeşim var.
- Ja, ich habe eine Kuh im Bett. = Yes, I have a cow in my bed. = Evet, yatağımda bir inek var.
hol: hilde @ wohnung < blumen : die Rose
ask: Ich mag Blumen. Bring mir bitte eine Rose! = I like flowers. Please bring me a rose! = Çiçekleri severim. Bana lütfen bir gül getir!
dank: Oh, wie schön! Danke, mein Schatz! = Oh, how beautiful! Thank you, my dear! = Ah, ne güzel! Teşekkürler canım!
talk: hilde @ wohnung
> Wer ist das? Das ist mein Mann, Opa Karl. = Who is this? This is my husband, Grandpa Karl. = Bu kim? Bu benim kocam, Karl Dede.
+ Hallo, Opa Karl! = Hello, Grandpa Karl! = Merhaba Karl Dede!
- Hallo, Mutter! = Hello, mother! = Merhaba anne!
# park | Die Tiere | Animals | Hayvanlar
i: Parkta hayvanlar var. Sesleri kime ait acaba? = There are animals in the park. Which one makes which sound?
w: der Hund;die Katze;der Vogel;das Pferd;die Kuh;der Fisch;die Maus;die Ente;der Bär
s: Der Hund ist groß. = The dog is big. = Köpek büyük.
s: Die Maus ist klein. = The mouse is small. = Fare küçük.
s: Ich habe eine Katze. = I have a cat. = Bir kedim var.
talk: lena @ park
> Was macht "Miau"? = What says "miaow"? = Kim "miyav" der?
+ Die Katze. = The cat. = Kedi.
- Die Kuh. = The cow. = İnek.
> Was macht "Muh"? = What says "moo"? = Kim "mö" der?
+ Die Kuh. = The cow. = İnek.
- Der Fisch. = The fish. = Balık.
> Kann ein Vogel fliegen? = Can a bird fly? = Kuş uçabilir mi?
+ Ja, ein Vogel kann fliegen. = Yes, a bird can fly. = Evet, kuş uçabilir.
- Nein, ein Vogel ist ein Auto. = No, a bird is a car. = Hayır, kuş bir arabadır.
sitz: lena @ park > cafe
ask: Ich bin müde. Geh ins Café und setz dich hin! = I am tired. Go into the café and sit down! = Yoruldum. Kafeye gir ve otur!
dank: Ah, sitzen ist schön! = Ah, sitting down is nice! = Oh, oturmak ne güzel!
talk: lena @ park
> Was ist groß? = What is big? = Hangisi büyük?
+ Der Bär ist groß. = The bear is big. = Ayı büyük.
- Die Maus ist groß. = The mouse is big. = Fare büyük.
# krankenhaus | Mein Körper | My body | Vücudum
i: Doktor Weber küçük doktorlar arıyor. Vücudunu ne kadar tanıyorsun? = Dr Weber is looking for little doctors. How well do you know your body?
w: das Auge;das Ohr;die Nase;der Mund;die Hand;der Fuß;der Zahn;das Herz
s: Ich habe zwei Augen. = I have two eyes. = İki gözüm var.
s: Mein Zahn tut weh. = My tooth hurts. = Dişim ağrıyor.
s: Ich wasche meine Hände. = I wash my hands. = Ellerimi yıkarım.
talk: weber @ krankenhaus
> Womit hörst du? = What do you hear with? = Neyle duyarsın?
+ Mit den Ohren. = With my ears. = Kulaklarımla.
- Mit den Füßen. = With my feet. = Ayaklarımla.
> Womit siehst du? = What do you see with? = Neyle görürsün?
+ Mit den Augen. = With my eyes. = Gözlerimle.
- Mit der Nase. = With my nose. = Burnumla.
> Aua! Was tut dir weh? = Ouch! What hurts? = Of! Neren ağrıyor?
+ Mein Fuß tut weh. = My foot hurts. = Ayağım ağrıyor.
- Mein Apfel tut weh. = My apple hurts. = Elmam ağrıyor.
sitz: weber @ krankenhaus > krankenhaus
ask: Geh bitte hinein und setz dich hin! = Please go in and sit down! = Lütfen içeri gir ve otur!
dank: Sehr gut! Du bist gesund! = Very good! You are healthy! = Çok iyi! Sağlıklısın!
talk: weber @ krankenhaus
> Was machst du vor dem Essen? = What do you do before you eat? = Yemekten önce ne yaparsın?
+ Ich wasche meine Hände. = I wash my hands. = Ellerimi yıkarım.
- Ich wasche meine Pizza. = I wash my pizza. = Pizzamı yıkarım.
# schule | In der Schule | At school | Okulda
i: Bugün okul günü! Çantanda neler olmalı? = It's a school day! What should be in your bag?
w: die Schule;das Buch;der Bleistift;die Schere;das Lineal;der Rucksack;die Uhr
s: Das ist mein Buch. = This is my book. = Bu benim kitabım.
s: Ich gehe in die Schule. = I go to school. = Okula giderim.
s: Wo ist mein Bleistift? = Where is my pencil? = Kurşun kalemim nerede?
talk: krause @ schule
> Was ist in deinem Rucksack? = What's in your rucksack? = Sırt çantanda ne var?
+ Ein Buch und ein Bleistift. = A book and a pencil. = Bir kitap ve bir kurşun kalem.
- Eine Kuh und ein Bett. = A cow and a bed. = Bir inek ve bir yatak.
> Kannst du lesen? = Can you read? = Okuyabiliyor musun?
+ Ja, ich kann lesen. = Yes, I can read. = Evet, okuyabilirim.
- Ja, ich bin ein Buch. = Yes, I am a book. = Evet, ben bir kitabım.
stell: krause @ schule < buchladen > schule : der Globus : der Schreibtisch,der Tisch
ask: Hol den Globus aus dem Buchladen und stell ihn in der Schule auf den Tisch! = Get the globe from the bookshop and put it on the table at school! = Kitapçıdan küreyi al ve okulda masanın üstüne koy!
dank: Toll! Das ist die Welt! = Great! That is the world! = Harika! İşte dünya!
talk: krause @ schule
> Magst du die Schule? = Do you like school? = Okulu sever misin?
+ Ja, ich mag die Schule. = Yes, I like school. = Evet, okulu severim.
- Ja, ich mag Schuhe essen. = Yes, I like eating shoes. = Evet, ayakkabı yemeyi severim.
# wohnung | Mein Haus | My house | Evim
i: Lena evi düzenliyor. Her şey yerine konmalı. = Lena is tidying the house. Everything needs to go in its place.
w: das Haus;das Bett;der Stuhl;die Tür;das Sofa;die Lampe;der Schlüssel
s: Das Bett ist weich. = The bed is soft. = Yatak yumuşak.
s: Mach bitte die Tür zu! = Close the door, please! = Lütfen kapıyı kapat!
s: Ich wohne in einem Haus. = I live in a house. = Bir evde oturuyorum.
talk: lena @ wohnung
> Wo schläfst du? = Where do you sleep? = Nerede uyursun?
+ Im Bett. = In my bed. = Yatağımda.
- Im Schuh. = In a shoe. = Ayakkabıda.
> Die Tür ist zu. Was brauchen wir? = The door is locked. What do we need? = Kapı kilitli. Bize ne lazım?
+ Einen Schlüssel. = A key. = Bir anahtar.
- Einen Kuchen. = A cake. = Bir pasta.
stell: lena @ wohnung < baeckerei > wohnung : das Brot : der Tisch,der Couchtisch
ask: Hol Brot aus der Bäckerei und leg es in der Wohnung auf den Tisch! = Get bread from the bakery and put it on the table in the flat! = Fırından ekmek al ve evde masanın üstüne koy!
dank: Danke! Jetzt essen wir. = Thank you! Now let's eat. = Teşekkürler! Şimdi yemek yiyelim.
talk: lena @ wohnung
> Wo ist die Katze? = Where is the cat? = Kedi nerede?
+ Die Katze ist auf dem Sofa. = The cat is on the sofa. = Kedi kanepede.
- Die Katze ist im Käse. = The cat is in the cheese. = Kedi peynirin içinde.
# rathaus | Das Wetter | The weather | Hava nasıl?
i: Dışarıda hava değişiyor. Doğru giyinmek önemli! = The weather outside is changing. It's important to dress right!
w: die Sonne;der Regen;der Schnee;die Wolke;der Schuh;die Hose;der Schal;der Regenschirm
s: Heute ist es kalt. = It is cold today. = Bugün hava soğuk.
s: Die Sonne scheint. = The sun is shining. = Güneş parlıyor.
s: Es regnet. = It is raining. = Yağmur yağıyor.
talk: nina @ rathaus
> Es regnet! Was brauchst du? = It's raining! What do you need? = Yağmur yağıyor! Sana ne lazım?
+ Einen Regenschirm. = An umbrella. = Bir şemsiye.
- Ein Eis. = An ice cream. = Bir dondurma.
> Wann ist es kalt? = When is it cold? = Ne zaman soğuk olur?
+ Im Winter. = In winter. = Kışın.
- Im Sommer. = In summer. = Yazın.
trag: nina @ rathaus < markt : der Schal
ask: Heute ist es kalt. Hol einen Schal vom Markt und zieh ihn an! = It's cold today. Get a scarf from the market and put it on! = Bugün hava soğuk. Pazardan bir atkı al ve tak!
dank: Jetzt ist dir warm! = Now you are warm! = Artık üşümezsin!
talk: nina @ rathaus
> Was machst du im Schnee? = What do you do in the snow? = Karda ne yaparsın?
+ Ich baue einen Schneemann. = I build a snowman. = Kardan adam yaparım.
- Ich esse meinen Schuh. = I eat my shoe. = Ayakkabımı yerim.
# park | Die Party | The party | Doğum günü
i: Bugün Lena'nın doğum günü! Bütün arkadaşların parkta. = It's Lena's birthday! All your friends are in the park.
w: der Geburtstag;das Geschenk;tanzen;singen;malen;laufen;schwimmen;schlafen;lesen;der Ball
s: Alles Gute zum Geburtstag! = Happy birthday! = Doğum günün kutlu olsun!
s: Ich kann schwimmen. = I can swim. = Yüzebilirim.
s: Ich tanze gern. = I like dancing. = Dans etmeyi severim.
talk: murat @ park
> Lena hat heute Geburtstag! = It's Lena's birthday today! = Bugün Lena'nın doğum günü!
+ Super! Ich habe ein Geschenk. = Great! I have a present. = Harika! Bir hediyem var.
- Gute Nacht, Lena! = Good night, Lena! = İyi geceler Lena!
> Was machst du gern? = What do you like doing? = Ne yapmayı seversin?
+ Ich tanze und singe gern. = I like dancing and singing. = Dans etmeyi ve şarkı söylemeyi severim.
- Ich bin eine Lampe. = I am a lamp. = Ben bir lambayım.
hol: lena @ park < eis : das Eis
ask: Eine Party ohne Eis? Hol bitte ein Eis aus dem Eiscafé! = A party without ice cream? Please get an ice cream from the ice-cream parlour! = Dondurmasız parti olur mu? Lütfen dondurmacıdan dondurma getir!
dank: Juhu! Eis! Danke! = Yay! Ice cream! Thank you! = Yaşasın! Dondurma! Teşekkürler!
talk: lena @ park
> Du bist mein bester Freund! = You are my best friend! = Sen benim en iyi arkadaşımsın!
+ Alles Gute zum Geburtstag, Lena! = Happy birthday, Lena! = Doğum günün kutlu olsun Lena!
- Tschüss, Banane! = Bye, banana! = Hoşça kal muz!`;
/* her mekânda kısa bir konuşma: yer | kişi | soru | doğru | çocuk için yanlış | d yanlışlar | e yanlışlar */
const ORT_TXT = `
cafe | kellnerin | Was möchtest du trinken? = What would you like to drink? = Ne içmek istersin? | Einen Saft, bitte. = A juice, please. = Bir meyve suyu lütfen. | Einen Stuhl, bitte. = A chair, please. = Bir sandalye lütfen. | Eine Saft, bitte. ; Ein Saft, bitte. | An juice, please. ; Juices, please a.
hotel | rezeption | Hast du einen Koffer? = Have you got a suitcase? = Bavulun var mı? | Ja, ich habe einen Koffer. = Yes, I have a suitcase. = Evet, bir bavulum var. | Ja, ich bin ein Koffer. = Yes, I am a suitcase. = Evet, ben bir bavulum. | Ja, ich habe eine Koffer. ; Ja, ich hast einen Koffer. | Yes, I has a suitcase. ; Yes, I am have a suitcase.
wohnung | mitbew | Wie geht es dir heute? = How are you today? = Bugün nasılsın? | Mir geht es gut, danke. = I'm fine, thank you. = İyiyim, teşekkürler. | Ich bin eine Tomate. = I am a tomato. = Ben bir domatesim. | Ich gehe gut, danke. ; Mich geht es gut, danke. | I'm good fine, thank you. ; I fine, thank you.
schule | lehrerin | Was lernst du heute? = What are you learning today? = Bugün ne öğreniyorsun? | Ich lerne neue Wörter. = I am learning new words. = Yeni kelimeler öğreniyorum. | Ich lerne eine Hose. = I am learning trousers. = Pantolon öğreniyorum. | Ich lernen neue Wörter. ; Ich lerne neu Wörter. | I am learn new words. ; I learning new words.
rathaus | info | Kann ich dir helfen? = Can I help you? = Yardım edebilir miyim? | Ja, wo ist die Toilette? = Yes, where is the toilet? = Evet, tuvalet nerede? | Ja, ich bin die Toilette. = Yes, I am the toilet. = Evet, tuvalet benim. | Ja, wo ist der Toilette? ; Ja, wo die Toilette ist? | Yes, where the toilet is? ; Yes, where are the toilet?
krankenhaus | empfang | Was tut dir weh? = What hurts? = Neren ağrıyor? | Mein Bauch tut weh. = My tummy hurts. = Karnım ağrıyor. | Mein Stuhl tut weh. = My chair hurts. = Sandalyem ağrıyor. | Meine Bauch tut weh. ; Mein Bauch tun weh. | My tummy hurt. ; My tummy is hurts.
fabrik | meister | Was brauchst du hier auf dem Kopf? = What do you need on your head here? = Burada başına ne takman gerekir? | Einen Helm. = A helmet. = Bir baret. | Einen Kuchen. = A cake. = Bir pasta. | Eine Helm. ; Einem Helm. | An helmet. ; Helmet one.
park | rentner | Schönes Wetter heute, oder? = Nice weather today, isn't it? = Bugün hava güzel, değil mi? | Ja, die Sonne scheint. = Yes, the sun is shining. = Evet, güneş parlıyor. | Ja, die Sonne schläft im Schuh. = Yes, the sun is sleeping in a shoe. = Evet, güneş ayakkabıda uyuyor. | Ja, der Sonne scheint. ; Ja, die Sonne scheinen. | Yes, the sun is shine. ; Yes, sun shining.
supermarkt | regal | Was suchst du? = What are you looking for? = Ne arıyorsun? | Ich suche den Käse. = I am looking for the cheese. = Peyniri arıyorum. | Ich suche meine Nase. = I am looking for my nose. = Burnumu arıyorum. | Ich suche der Käse. ; Ich suche dem Käse. | I am looking the cheese. ; I looking for the cheese.
apotheke | apotheker | Bist du krank? = Are you ill? = Hasta mısın? | Ja, ich habe Husten. = Yes, I have a cough. = Evet, öksürüğüm var. | Ja, ich habe ein Pferd im Mund. = Yes, I have a horse in my mouth. = Evet, ağzımda bir at var. | Ja, ich bin Husten. ; Ja, ich hat Husten. | Yes, I am a cough. ; Yes, I has a cough.
bank | berater | Möchtest du sparen? = Would you like to save money? = Para biriktirmek ister misin? | Ja, ich spare für ein Fahrrad. = Yes, I'm saving for a bicycle. = Evet, bisiklet için biriktiriyorum. | Ja, ich esse Geld. = Yes, I eat money. = Evet, para yerim. | Ja, ich spare für einen Fahrrad. ; Ja, ich sparen für ein Fahrrad. | Yes, I saving for a bicycle. ; Yes, I'm save for a bicycle.
kino | kinokasse | Welchen Film möchtest du sehen? = Which film would you like to see? = Hangi filmi izlemek istersin? | Einen lustigen Film, bitte. = A funny film, please. = Komik bir film lütfen. | Einen lustigen Käse, bitte. = A funny cheese, please. = Komik bir peynir lütfen. | Ein lustiger Film, bitte. ; Eine lustige Film, bitte. | A film funny, please. ; An funny film, please.
polizei | wache | Hast du etwas verloren? = Have you lost something? = Bir şey mi kaybettin? | Ja, ich suche meinen Schlüssel. = Yes, I am looking for my key. = Evet, anahtarımı arıyorum. | Ja, ich suche den Mond. = Yes, I am looking for the moon. = Evet, ayı arıyorum. | Ja, ich suche mein Schlüssel. ; Ja, ich suche meine Schlüssel nicht. | Yes, I am looking my key. ; Yes, I look for mine key.
bahnhof | schalter | Wohin möchtest du fahren? = Where would you like to go? = Nereye gitmek istersin? | Eine Fahrkarte nach Berlin, bitte. = A ticket to Berlin, please. = Berlin'e bir bilet lütfen. | Eine Fahrkarte in den Kühlschrank, bitte. = A ticket to the fridge, please. = Buzdolabına bir bilet lütfen. | Ein Fahrkarte nach Berlin, bitte. ; Eine Fahrkarte zu Berlin, bitte. | A ticket at Berlin, please. ; One tickets to Berlin, please.
zeitung | redakteur | Liest du gern? = Do you like reading? = Okumayı sever misin? | Ja, ich lese gern Bücher. = Yes, I like reading books. = Evet, kitap okumayı severim. | Ja, ich esse gern Bücher. = Yes, I like eating books. = Evet, kitap yemeyi severim. | Ja, ich lese gern Buchen. ; Ja, ich liest gern Bücher. | Yes, I like read books. ; Yes, I likes reading books.
werkstatt | mechaniker | Was ist kaputt? = What is broken? = Ne bozuldu? | Mein Fahrrad ist kaputt. = My bicycle is broken. = Bisikletim bozuldu. | Meine Banane ist kaputt. = My banana is broken. = Muzum bozuldu. | Meine Fahrrad ist kaputt. ; Mein Fahrrad hat kaputt. | My bicycle broken. ; My bicycle are broken.
buero | personal | Was möchtest du werden? = What would you like to be? = Ne olmak istersin? | Ich möchte Ärztin werden. = I would like to be a doctor. = Doktor olmak istiyorum. | Ich möchte ein Sofa werden. = I would like to be a sofa. = Kanepe olmak istiyorum. | Ich möchte werden Ärztin. ; Ich möchtet Ärztin werden. | I would like be a doctor. ; I would like to be doctor.
kirche | fuehrerin | Siehst du die Glocke? = Can you see the bell? = Çanı görüyor musun? | Ja, sie ist sehr groß. = Yes, it is very big. = Evet, çok büyük. | Ja, sie ist sehr lecker. = Yes, it is very tasty. = Evet, çok lezzetli. | Ja, er ist sehr groß. ; Ja, sie sind sehr groß. | Yes, it are very big. ; Yes, is very big.
baeckerei | baeckerin | Was darf es sein? = What can I get you? = Ne alırsın? | Zwei Brötchen, bitte. = Two bread rolls, please. = İki küçük ekmek lütfen. | Zwei Elefanten, bitte. = Two elephants, please. = İki fil lütfen. | Zwei Brötchens, bitte. ; Zwei Brote klein, bitte. | Two bread roll, please. ; Two breads rolls, please.
buchladen | buchhaendler | Welches Buch magst du? = Which book do you like? = Hangi kitabı seversin? | Ein Buch über Tiere. = A book about animals. = Hayvanlar hakkında bir kitap. | Ein Buch mit Ketchup. = A book with ketchup. = Ketçaplı bir kitap. | Eine Buch über Tiere. ; Ein Buch über Tier. | A book about animal. ; An book about animals.
friseur | friseurin | Wie möchtest du die Haare? = How would you like your hair? = Saçın nasıl olsun? | Kurz, bitte. = Short, please. = Kısa lütfen. | Mit Marmelade, bitte. = With jam, please. = Reçelli lütfen. | Kürze, bitte. ; Kurzen, bitte. | Shortly, please. ; Shorts, please.
blumen | floristin | Für wen sind die Blumen? = Who are the flowers for? = Çiçekler kime? | Für meine Mutter. = For my mother. = Annem için. | Für mein Auto zum Essen. = For my car to eat. = Arabam yesin diye. | Für meiner Mutter. ; Für mein Mutter. | For me mother. ; For mother of me.
eis | eisverk | Welches Eis möchtest du? = Which ice cream would you like? = Hangi dondurmayı istersin? | Schokolade und Erdbeere, bitte. = Chocolate and strawberry, please. = Çikolata ve çilek lütfen. | Käse und Schuh, bitte. = Cheese and shoe, please. = Peynir ve ayakkabı lütfen. | Schokolade oder und Erdbeere, bitte. ; Schokoladen mit Erdbeer, bitte. | Chocolate and an strawberry, please. ; Chocolates or and strawberry, please.
metzgerei | metzger | Guten Tag! Was möchtest du? = Hello! What would you like? = İyi günler! Ne istersin? | Eine Wurst, bitte. = A sausage, please. = Bir sosis lütfen. | Eine Wolke, bitte. = A cloud, please. = Bir bulut lütfen. | Ein Wurst, bitte. ; Einen Wurst, bitte. | An sausage, please. ; A sausages, please.
schuh | schuhverk | Passt der Schuh? = Does the shoe fit? = Ayakkabı oldu mu? | Nein, er ist zu klein. = No, it is too small. = Hayır, çok küçük. | Nein, er ist zu laut. = No, it is too loud. = Hayır, çok gürültülü. | Nein, sie ist zu klein. ; Nein, er sind zu klein. | No, it is to small. ; No, it too small.
optiker | optikerin | Kannst du das lesen? = Can you read this? = Bunu okuyabiliyor musun? | Ja, das ist ein A. = Yes, that is an A. = Evet, o bir A. | Ja, das ist ein Hund. = Yes, that is a dog. = Evet, o bir köpek. | Ja, das ist eine A. ; Ja, das sind ein A. | Yes, that is a A. ; Yes, that are an A.`;
