/* Ayrıntılı açıklamalar. NED: cümle|konular|çözümleme|yanlış şık|neden|yanlış şık|neden. Çözümleme harfleri neden.js başında. */
const NED_TXT = `Guten Tag! Ja, bitte.|ric|X4|Gute Nacht! Nein, danke.|"Gute Nacht" yalnız yatmaya giderken söylenir, "Nein, danke" de yardımı geri çevirir.|Tschüss! Ja, bitte.|"Tschüss" ayrılırken söylenir. Konuşma başlarken kullanılmaz.
Ich heiße {n}.|kon|S1V1Y1|Ich heißt {n}.|"heißt" du, er ve ihr için kullanılır: du heißt, er heißt. Ben derken fiil -e alır.|Ich heißen {n}.|"heißen" wir, sie (onlar) ve Sie içindir: wir heißen.
Ich komme aus der Türkei.|ort,kon|S1V1O3|Ich komme in der Türkei.|"in" içinde demektir. Nereden geldiğini, memleketini söylerken "aus" gerekir.|Ich kommt aus der Türkei.|Edat doğru ama "kommt" er/sie biçimidir. ich ile "komme" olur.
Mein Koffer ist weg!|sh,kon|S2V1Y1|Mein Koffer bin weg!|"bin" yalnız ich ile kullanılır. Mein Koffer yerine "er" koyabilirsin: er ist.|Mein Koffer sind weg!|"sind" çoğuldur. Tek bir valizden söz ediyorsun.
Vielen Dank! Auf Wiedersehen!|ric|X4|Bitte sehr! Guten Morgen!|"Bitte sehr" teşekküre verilen karşılıktır, "Guten Morgen" de sabah selamıdır. Vedalaşma değildir.|Nein, ich bin Murat!|Bu bir isim düzeltmesidir, vedalaşmaya uymaz.
Hallo! Ich bin {n}.|sh,kon|X1S1V1Y1|Hallo! Du bist {n}.|"Du bist" karşındaki kişiyi anlatır. Kendini tanıtırken "ich" gerekir.|Hallo! Ich ist {n}.|"ist" er/sie/es biçimidir. ich yanında hep "bin" olur.
Ich wohne jetzt in Neustadt.|kon,ort|S1V1Z1O2|Ich wohnst jetzt in Neustadt.|"wohnst" du biçimidir: du wohnst. ich ile fiil -e alır.|Ich komme jetzt in Neustadt.|"kommen" gelmek demektir. Oturduğun yeri "wohnen in" ile söylersin.
Was möchten Sie trinken?|mod,v2|W1V1S1F1|Was möchten Sie trinkt?|"möchten" zaten çekimli. Bir cümlede tek fiil çekilir, ikincisi mastar kalır: trinken.|Was Sie möchten trinken?|Soru kelimesinden hemen sonra çekimli fiil gelir, özne ondan sonradır.
Mit Milch oder ohne Milch?|neg,pa|P2B1P2|Mit Milch oder kein Milch?|"kein" hiç yok demektir. "sütsüz" gibi -siz anlamını edat verir: ohne Milch.|Mit Milch oder nicht Milch?|"nicht" fiili ya da cümleyi olumsuz yapar, ismin önünde -siz anlamı vermez.
Nein, wir haben heute keine Suppe.|neg,art|X1S1V1Z1K2|Nein, wir haben heute nicht Suppe.|Artikelsiz ya da "ein" ile gelen bir isim "nicht" ile değil "kein" ile olumsuz olur.|Nein, wir haben heute keinen Suppe.|"keinen" eril Akkusativ biçimidir. die Suppe dişil olduğu için "keine" kalır.
Gern! Der Kuchen ist sehr lecker.|akk,art|X1S2V1Y2|Gern! Den Kuchen ist sehr lecker.|"Den Kuchen" nesne biçimidir. Burada kek lezzetli olan şeydir, yani özne: der Kuchen.|Gern! Das Kuchen ist sehr lecker.|Kuchen eril bir isimdir, "das" onun artikeli değildir.
Ja, ich habe das Brot, die Milch und die Eier.|akk,kon|X1S1V1K7|Ja, ich hast das Brot, die Milch und die Eier.|"hast" du biçimidir. ich ile "habe" kullanılır.|Ja, ich habe den Brot, der Milch und die Eier.|das Brot Akkusativ'de değişmez, "den" olmaz. "der Milch" ise Dativ biçimidir.
Danke! Ich nehme jetzt einen Tee.|akk,art|X1S1V1Z1K2|Danke! Ich nehme jetzt ein Tee.|"ein Tee" özne biçimidir. Çayı alıyorsun, yani nesne: eril isimde ein → einen.|Danke! Ich nehme jetzt der Tee.|"der Tee" özne biçimi. Ayrıca belirsiz bir çay istediğin için "einen" gerekir.
Was kosten die Äpfel?|plu,kon|W1V1S2|Was kostet die Äpfel?|"kostet" tekil içindir: Was kostet der Apfel? Elmalar çoğul.|Was koste die Äpfel?|"koste" ich biçimidir. Elma ile kullanılmaz.
Gut, ich nehme zwei Kilo.|kon,unr|X1S1V1K2|Gut, ich nehmen zwei Kilo.|"nehmen" wir/sie/Sie biçimidir.|Gut, ich nimmt zwei Kilo.|"nimmt" er/sie biçimidir. Ünlü değişimi (e → i) yalnız du ve er/sie/es'te olur.
Ja, ich suche eine alte Uhr.|akk,art|X1S1V1K3|Ja, ich suche einen alte Uhr.|"einen" yalnız eril isimle kullanılır. die Uhr dişil.|Ja, ich suche ein alte Uhr.|"ein" eril özne ya da nötr içindir. die Uhr için "eine" gerekir.
Wo ist der Mann jetzt?|fra|W1V1S2Z1|Wer ist der Mann jetzt?|"Wer" kim diye sorar. Adamın kim olduğunu değil yerini öğrenmek istiyorsun.|Was ist der Mann jetzt?|"Was" ne diye sorar. Yer için "wo" kullanılır.
Vielen Dank, Oma Hilde!|ric,adj|X4|Viele Danke, Oma Hilde!|"Danke" burada isim değil. Kalıp eril isimle kurulur: der Dank → vielen Dank.|Vieler Dank, Oma Hilde!|"Vieler" Nominativ olurdu. Kalıpta gizli bir "ediyorum" var, o yüzden Akkusativ: vielen.
Wohin fährt er?|unr,ort|W1V1S1|Wohin fahrt er?|"fahrt" yalnız ihr ile kullanılır: ihr fahrt. er/sie için a → ä olur.|Wo fährt er?|"Wo" nerede demektir, durulan yeri sorar. Gidilen yön için "wohin" gerekir.
Ja, ich kann gut fahren.|mod|X1S1V1R1F1|Ja, ich kann gut fahre.|Modal fiilden sonra gelen fiil çekilmez, mastar kalır: fahren.|Ja, ich könne gut fahren.|"könne" bu cümlede yanlış. Modal fiiller ich ile ek almaz: ich kann.
Bitte sprechen Sie langsam!|imp|X1V1S1R1|Bitte sprechen langsam Sie!|"Sie" fiilin hemen arkasına gelir, araya zarf girmez.|Bitte Sie spricht langsam!|Emirde fiil Sie'den önce gelir. "spricht" de er/sie biçimidir, Sie ile "sprechen" olur.
Das ist schade!|ric|S1V1Y1|Das ist lecker!|"lecker" lezzetli demektir. Yemek için söylenir, üzücü bir habere uymaz.|Das ist billig!|"billig" ucuz demektir. Burada fiyattan söz edilmiyor.
Gern! Wann kann ich anfangen?|mod,fra|X1W1V1S1F1|Gern! Wann kann ich fange an?|"anfangen" ayrılabilir ama modal fiilden sonra birleşik mastar olarak kalır.|Gern! Wann ich kann anfangen?|Soru kelimesinden sonra önce fiil, sonra özne gelir: Wann kann ich …
Ja! Kann ich das Zimmer sehen?|mod|X1V1S1K2F1|Ja! Kann ich das Zimmer sehe?|"sehe" çekimli biçim. Modal fiilin yanında mastar gerekir: sehen.|Ja! Kann ich sehen das Zimmer?|Mastar en sona gider. Nesne "das Zimmer" ondan önce gelir.
Es gefällt mir! Wie hoch ist die Miete?|art,fra|S1V1D1W2V1S2|Es gefällt mir! Wie viel ist das Miete?|Miete dişil: die Miete. Kira miktarı da "wie hoch" ile sorulur.|Es gefällt mir! Wie groß bist die Miete?|"bist" du biçimidir. "groß" da metrekare için kullanılır, para için değil.
Kein Problem, ich rauche nicht.|neg|X2S1V1N1|Kein Problem, ich rauche kein.|"kein" bir isim ister: keine Zigaretten. Fiili olumsuzlarken "nicht" kullanılır.|Kein Problem, ich nicht rauche.|Ana cümlede fiil 2. sıradadır, "nicht" fiilin arkasına gelir.
Das kann ich machen.|v2,mod|K1V1S1F1|Das ich kann machen.|Başta "Das" varsa hemen arkasından fiil gelir. Özne fiilin arkasına geçer.|Das kann ich mache.|"mache" çekimli biçim. Modal fiilden sonra mastar gerekir: machen.
Danke, Lena! Ich will jetzt schlafen.|mod,kon|X2S1V1Z1F1|Danke, Lena! Ich willst jetzt schlafen.|"willst" du biçimidir. ich ve er aynı biçimi alır: ich will, er will.|Danke, Lena! Ich will schlafen jetzt gehe.|Üst üste iki ayrı istek var ve "gehe" çekimli. Sonda tek mastar bulunur.
Es ist halb acht.|zei|S1V1Z2|Es ist halbe acht.|Saat söylerken "halb" ek almaz.|Er ist halb acht.|Saat, hava gibi konularda özne kişi değil "es" olur.
Ich stehe um sechs Uhr auf.|sep,zei|S1V1Z3F1|Ich aufstehe um sechs Uhr.|Ayrılan fiil ana cümlede bölünür: stehe … auf.|Ich stehe auf um sechs Uhr.|Ön ek hemen fiilin arkasında kalmaz, cümlenin en sonuna gider.
Nein, ich komme nie zu spät.|v2,neg|X1S1V1Z1R2|Nein, ich nie komme zu spät.|Fiil 3. sıraya düşmüş. Çekimli fiil hep 2. sırada durur.|Nein, ich komme immer zu spät.|"immer" her zaman demektir. Tam tersini söylemiş olursun.
Ja, ich rufe ihn sofort an.|sep,pro|X1S1V1K1Z1F1|Ja, ich anrufe ihn sofort.|"an" ayrılıp sona gitmeli: ich rufe … an.|Ja, ich rufe er sofort an.|"er" özne biçimi. Aranan kişi nesnedir: ihn.
Gern! Wann fange ich an?|sep,fra|X1W1V1S1F1|Gern! Wann ich fange an?|Özne fiilin önüne geçmiş. Soruda W-kelimesi + fiil + özne sırası olur.|Gern! Wann anfange ich?|Ön ek fiilin başında kalmaz. "fange" 2. sırada, "an" sonda durur.
Ja, und die Uhr von meinem Großvater.|pd,poss|X1B1S2P3|Ja, und die Uhr von mein Großvater.|"von" Dativ ister. "mein" ise Nominativ biçimidir.|Ja, und der Uhr von meine Großvater.|Uhr dişil olduğu için "die Uhr". "meine" de Großvater ile olmaz, eril Dativ "meinem"dir.
Er trägt einen roten Pullover und eine Jeans.|adj,unr|S1V1K6|Er tragt ein roter Pullover und eine Jeans.|"tragt" ihr biçimi. Ayrıca kazak nesne: einen roten Pullover.|Er trägt eine rote Pullover und einen Jeans.|Artikeller karışmış: der Pullover → einen, die Jeans → eine.
Wo ist seine Schwester jetzt?|poss|W1V1S2Z1|Wo ist ihre Schwester jetzt?|"ihre" bir kadının kız kardeşini anlatır. Bir erkekten söz ediyorsun.|Wo ist sein Schwester jetzt?|Kelime doğru ama eki eksik. Schwester dişil olduğu için "seine" olur.
Ja, er hat meinen Koffer.|akk,poss|X1S1V1K2|Ja, er hat mein Koffer.|"mein Koffer" özne biçimi. Adamda olan şey nesnedir: meinen Koffer.|Ja, er haben meinen Koffer.|"haben" çoğul ya da Sie içindir. er ile "hat" olur.
Warum braucht er Geld?|fra,kon|W1V1S1K1|Warum er braucht Geld?|Soruda fiil özneden önce gelir.|Warum brauchst er Geld?|"brauchst" du biçimidir. er ile fiil -t alır: braucht.
Mein Kopf tut weh.|kon,art|S2V1F1|Mein Kopf tun weh.|"tun" çoğul içindir: Meine Beine tun weh. Tek baş var.|Meine Kopf tut weh.|Kopf eril: der Kopf → mein Kopf.
Meine Beine tun auch weh.|plu,poss|S2V1R1F1|Meine Beine tut auch weh.|"tut" tekildir. Bacaklar birden fazla.|Mein Beine tun auch weh.|"Mein" tekil isimle kullanılır. Çoğulda "meine" olur.
Das geht nicht! Ich muss einen Mann finden!|akk,mod|S1V1N1S1V1K2F1|Das geht nicht! Ich muss ein Mann finden!|"ein Mann" özne biçimi. Bulunacak kişi nesne: einen Mann.|Das geht nicht! Ich muss finden einen Mann!|Modal fiilden sonraki mastar cümlenin sonuna gider.
Danke, Frau Doktor! Auf Wiedersehen!|ric|X5|Danke, Herr Doktor! Gute Nacht!|Doktor kadın. Ayrıca "Gute Nacht" yalnız yatarken söylenir.|Bitte, Frau Doktor! Guten Appetit!|"Guten Appetit" yemekten önce söylenir, vedalaşma değildir.
Mein Koffer! Aber die Uhr ist nicht da.|art,neg|X2B1S2V1N1O1|Mein Koffer! Aber der Uhr ist nicht da.|Uhr dişil: die Uhr. Özne olduğu için de değişmez.|Meine Koffer! Aber die Uhr ist kein da.|Koffer eril: mein Koffer. "da" isim olmadığı için "kein" ile değil "nicht" ile olumsuzlanır.
Danke, ich lerne jeden Tag.|zei,akk|X1S1V1Z2|Danke, ich lerne jeder Tag.|"jeder Tag" özne biçimi. "Her gün" zaman bildirdiğinde Akkusativ kullanılır.|Danke, ich lernen jeden Tag.|"lernen" wir/Sie biçimidir. ich ile "lerne" olur.
Ich habe im Café gearbeitet.|per,par|S1V1O2F1|Ich habe im Café arbeiten.|haben'den sonra mastar değil Partizip gelir: gearbeitet.|Ich bin im Café gearbeitet.|Çalışmak yer değiştirme değildir, yardımcı fiili "haben" olur.
Ja, ich habe ihn beim Kino gesehen.|par,per|X1S1V1K1O2F1|Ja, ich habe ihn beim Kino geseht.|"sehen" düzensizdir ve -t almaz: gesehen.|Ja, ich habe gesehen ihn beim Kino.|Partizip cümlenin en sonunda durur.
Er hat mit einem Mann im Anzug gesprochen.|pd,par|S1V1P5F1|Er hat mit einen Mann im Anzug gesprochen.|"mit" her zaman Dativ ister. "einen" Akkusativ biçimidir.|Er hat mit einem Mann im Anzug gesprecht.|"sprechen" düzensizdir, ünlüsü değişir: gesprochen.
Ich habe eine Karte gefunden.|par|S1V1K2F1|Ich habe eine Karte gefindet.|"finden" düzensizdir: gefunden.|Ich habe eine Karte finden.|Geçmiş zamanda haben'in yanında mastar kalmaz, Partizip gerekir.
Niemand. Ich habe nur eine Frage.|art,akk|X1S1V1R1K2|Niemand. Ich habe nur einen Frage.|Frage dişil: die Frage → eine Frage.|Niemand. Ich bin nur eine Frage.|"sein" olmak demektir. Sorun var diyorsun, yani "haben".
Ich habe noch nichts von einer Uhr gesagt.|par,per|S1V1Z1K1P3F1|Ich habe noch nichts von einer Uhr gesagen.|"sagen" düzenlidir, -t alır: gesagt.|Ich bin noch nichts von einer Uhr gesagt.|"sagen" yer ya da durum değişimi değildir, "haben" ile kurulur.
Wohin ist er gegangen?|per,par|W1V1S1F1|Wohin hat er gegangen?|Bir yere gitmek yer değiştirmedir. Yardımcı fiil "sein" olur.|Wohin ist er gegeht?|"gehen" düzensizdir: gegangen.
Und was ist danach passiert?|per,par|B1W1V1Z1F1|Und was hat danach passiert?|"passieren" bir olayın oluşudur, "sein" ile kurulur.|Und was ist danach gepassiert?|Sonu -ieren olan fiiller ge- almaz: passiert.
Ist er allein gefahren?|per,par|V1S1R1F1|Hat er allein gefahren?|Yer değiştirme var, yardımcı fiil "sein" olur.|Ist er allein fahren?|"fahren" mastar. sein'in yanında Partizip gerekir: gefahren.
Danke! Ich bin froh, dass du geblieben bist.|neb,per|X1S1V1Y1B1S1F1V1|Danke! Ich bin froh, dass du bist geblieben.|"dass" cümlesinde çekimli fiil en sona gider, Partizip ondan hemen önce durur.|Danke! Ich bin froh, dass du geblieben hast.|"bleiben" istisnadır, hareket olmasa da "sein" ile kurulur.
Was hat er hier gemacht?|per,par|W1V1S1O1F1|Was ist er hier gemacht?|"machen" haben ile kurulur, yer değiştirme yoktur.|Was hat er hier gemachen?|"machen" düzenlidir: gemacht. -en almaz.
Ja, ich zeige Ihnen den Führerschein.|dat,akk|X1S1V1D1K2|Ja, ich zeige Sie den Führerschein.|"Sie" Akkusativ biçimi. Gösterilen kişi "kime" sorusunun cevabıdır: Ihnen.|Ja, ich zeige Ihnen dem Führerschein.|Gösterilen şey nesnedir ve Akkusativ olur: den Führerschein. "dem" Dativ'dir.
Seit einem Jahr.|pd,zei|Z3|Seit ein Jahr.|"seit" Dativ ister. "ein Jahr" değişmemiş biçimdir.|Seit einen Jahr.|"einen" eril Akkusativ. Jahr nötr ve Dativ'de "einem" olur.
Natürlich helfe ich ihr.|dat,pro|R1V1S1D1|Natürlich helfe ich sie.|"sie" Akkusativ. "helfen" Türkçedeki gibi "kime" ister, yani Dativ: ihr.|Natürlich helfe ich ihn.|"ihn" hem erkek hem Akkusativ biçimidir. Kadına yardım ediyorsun.
Gehört Ihnen das Haus?|dat,pro|V1D1S2|Gehört Sie das Haus?|"gehören" Dativ ister: Ihnen (size).|Gehört Ihr das Haus?|Kibar "Sie"nin Dativ'i "Ihnen"dir. "ihr" sie (o, kadın) için olur.
Ich helfe Ihnen, das verspreche ich!|dat,v2|S1V1D1K1V1S1|Ich helfe Sie, das verspreche ich!|"helfen" Akkusativ almaz. Sie → Ihnen.|Ich helfe Ihnen, das ich verspreche!|İkinci cümlede "das" 1. sırada, hemen arkasından fiil gelmeli: das verspreche ich.
Sie liegt auf dem Tisch.|wo|S1V1O3|Sie liegt auf den Tisch.|"auf den" yön bildirir (nereye). Kamera zaten masada duruyor: auf dem.|Sie legt auf dem Tisch.|"legen" koymak demektir. Duran bir şey için "liegen" kullanılır.
Wir stellen sie ins Regal.|wo|S1V1K1O2|Wir stellen sie im Regal.|"im" içeride, duruyor demek. Koyma hareketinde "ins" gerekir.|Wir stehen sie ins Regal.|"stehen" durmak demektir ve nesne almaz. Koymak "stellen"dir.
Ich warte hinter dem Haus.|wo|S1V1O3|Ich warte hinter das Haus.|"hinter das Haus" evin arkasına doğru gitmektir. Sen orada bekliyorsun.|Ich warte hinter den Haus.|"den" eril Akkusativ. Haus nötr, Dativ'de "dem" olur.
Ich hänge nur das Bild an die Wand.|wo|S1V1R1K2O3|Ich hänge nur das Bild an der Wand.|"an der Wand" zaten asılı duruyor demek. Sen şimdi asıyorsun.|Ich hänge nur das Bild an den Wand.|Wand dişildir, Akkusativ'de "die" kalır.
Entschuldigung, dann gehe ich in die Küche.|wo,ort|X1R1V1S1O3|Entschuldigung, dann gehe ich in der Küche.|"in der Küche" mutfakta demek. Mutfağa giriyorsun, yön var.|Entschuldigung, dann gehe ich im Küche.|"im" = in dem, eril ve nötr içindir. Küche dişildir.
Weil ich mit Nina gearbeitet habe.|neb,per|B1S1P2F1V1|Weil ich habe mit Nina gearbeitet.|"weil" fiili sona atar, "habe" en sonda olmalı.|Weil habe ich mit Nina gearbeitet.|Özne "weil"den hemen sonra gelir, fiil en sona gider.
Ich glaube, dass sie die Wahrheit sagt.|neb|S1V1B1S1K2V1|Ich glaube, dass sie sagt die Wahrheit.|Bu ana cümle sırası. "dass" cümlesinde fiil en sonda durur.|Ich glaube, dass die Wahrheit sagt sie.|Özne "sie" bağlaçtan hemen sonra gelir, sonra nesne, en sonda fiil.
Wenn er uns sieht, laufen wir weg.|neb,v2|B1S1K1V1V1S1F1|Wenn er uns sieht, wir laufen weg.|Yan cümle 1. sırayı doldurur, virgülden hemen sonra fiil gelmeli.|Wenn er sieht uns, laufen wir weg.|Yan cümlede "sieht" en sonda olmalı: wenn er uns sieht.
Danke! Ich hoffe, dass alles gut geht.|neb|X1S1V1B1S1R1V1|Danke! Ich hoffe, dass alles geht gut.|"geht" en sona gitmeli: gut geht.|Danke! Ich hoffe, dass geht alles gut.|"dass"tan sonra özne gelir, fiil değil.
Der blaue ist schneller als der rote.|kom|S2V1Y1P3|Der blaue ist schneller wie der rote.|"wie" eşitlikte kullanılır. Farkta "als" gerekir.|Der blaue ist mehr schnell als der rote.|Almanca karşılaştırmayı "mehr" ile değil sıfata -er ekleyerek kurar.
Dann nehme ich lieber den roten.|kom,akk|R1V1S1R1K2|Dann nehme ich gerner den roten.|"gern" düzensizdir: gern, lieber, am liebsten. "gerner" yoktur.|Dann nehme ich lieber der rote.|Aldığın araba nesnedir: den roten.
Ich fahre genauso gut wie er.|kom|S1V1R2P2|Ich fahre genauso gut als er.|Eşitlikte "genauso … wie" kullanılır. "als" fark bildirir.|Ich fahre genauso besser wie er.|"besser" daha iyi demek. Eşitlikte sıfat yalın kalır: genauso gut.
Wo ist die Uhr von meinem Großvater?|pd,poss|W1V1S2P3|Wo ist die Uhr von meinen Großvater?|"meinen" Akkusativ. "von" Dativ ister: meinem.|Wo ist der Uhr von meinem Großvater?|Uhr dişil: die Uhr.
Warum arbeitest du für ihn?|pa,pro|W1V1S1P2|Warum arbeitest du für ihm?|"ihm" Dativ. "für" her zaman Akkusativ ister: ihn.|Warum du arbeitest für ihn?|Soruda fiil özneden önce gelir: Warum arbeitest du …
Wie sehen sie aus?|sep|W1V1S1F1|Wie sehen aus sie?|Ön ek "aus" cümlenin en sonunda durur.|Wie aussehen sie?|"aussehen" bölünmeli: sehen … aus.
Trägt er auch einen langen Mantel?|adj,unr|V1S1R1K3|Trägt er auch ein langer Mantel?|"ein langer" özne biçimi. Palto nesne: einen langen.|Trägt er auch einen lange Mantel?|"einen"den sonra sıfat -en alır: langen.
Gut, ich finde den starken Mann.|adj,akk|X1S1V1K3|Gut, ich finde der starke Mann.|Aranan adam nesne: den.|Gut, ich finde den starke Mann.|Eril Akkusativ'de sıfat da -en alır: starken.
Der kleine Mann war sehr nervös.|adj|S3V1Y2|Der kleiner Mann war sehr nervös.|Artikel "der" cinsiyeti zaten gösteriyor. Sıfat yalnız -e alır.|Der kleinen Mann war sehr nervös.|"-en" Akkusativ'de ya da çoğulda olurdu. Burada özne: der kleine.
Wirklich? Das wusste ich nicht!|pra|X1K1V1S1N1|Wirklich? Das wissen ich nicht!|"wissen" mastar. Geçmişte ich ile "wusste" olur.|Wirklich? Das gewusst ich nicht!|"gewusst" Partizip. Yalnız haben ile kullanılır: Das habe ich nicht gewusst.
Wie war die Stadt damals?|pra,sh|W1V1S2Z1|Wie hatte die Stadt damals?|"hatte" sahipti demek. Şehrin nasıl olduğu "sein" ile sorulur.|Wie bist die Stadt damals?|"bist" hem şimdiki zaman hem du biçimidir.
Ja, ich erinnere mich gut an ihn.|ref,vpr|X1S1V1H1R1P2|Ja, ich erinnere gut an ihn.|"erinnern" kendin hatırladığında "mich" ister. Tek başına "hatırlatmak" olur.|Ja, ich erinnere sich gut an ihn.|"sich" er/sie/Sie içindir. ich ile "mich" kullanılır.
Als ich klein war, hat er mir davon erzählt.|als,neb|B1S1Y1V1V1S1D1P1F1|Wenn ich klein war, hat er mir davon erzählt.|"wenn" tekrarlanan ya da gelecekteki olay içindir. Geçmişte tek dönem için "als" kullanılır.|Als ich war klein, hat er mir davon erzählt.|"als" cümlesinde fiil sona gider: als ich klein war.
Was? Ich muss mich setzen!|ref,mod|X1S1V1H1F1|Was? Ich muss sich setzen!|"sich" er/sie içindir. ich ile "mich" olur.|Was? Ich muss mir setzen!|"mir" Dativ. sich setzen Akkusativ ister: mich.
Ich suche den Vertrag, den mein Großvater unterschrieben hat.|rel,akk|S1V1K2J1S2F1V1|Ich suche den Vertrag, der mein Großvater unterschrieben hat.|"der" özne olurdu, yani sözleşme imzalamış gibi. İmzalanan şey nesne: den.|Ich suche den Vertrag, den mein Großvater hat unterschrieben.|İlgi cümlesinde çekimli fiil "hat" en sonda durur.
Das Haus, das neben der Kirche steht.|rel|S2J1O3V1|Das Haus, der neben der Kirche steht.|İlgi zamiri Haus'un cinsiyetine uyar: das.|Das Haus, das steht neben der Kirche.|İlgi cümlesinde fiil sona gider: … steht.
War das der Mann, dem die Baufirma gehört?|rel,dat|V1S1Y2J1S2V1|War das der Mann, den die Baufirma gehört?|"gehören" Dativ ister, "den" Akkusativ'dir.|War das der Mann, der die Baufirma gehört?|"der" özne olurdu. Şirket ait olan şeydir, adam ise "kime" sorusunun cevabı.
Kennen Sie den Ort, an dem er wohnt?|rel,wo|V1S1K2J2S1V1|Kennen Sie den Ort, an den er wohnt?|"an den" yön bildirir. Oturmak yön değil yerdir: an dem.|Kennen Sie den Ort, in das er wohnt?|Ort eril, "das" ona uymaz. Ayrıca "wohnen" Dativ ister.
Ich will nur das Dokument, das Sie gestohlen haben.|rel|S1V1R1K2J1S1F1V1|Ich will nur das Dokument, die Sie gestohlen haben.|Dokument nötr: das.|Ich will nur das Dokument, das Sie haben gestohlen.|Çekimli fiil "haben" Partizip'ten sonra en sona gelir.
Könnten Sie das bitte wiederholen?|kj,mod|V1S1K1X1F1|Könnten Sie das bitte wiederholt?|"wiederholt" çekimli biçim ya da Partizip. Modal fiilden sonra mastar gerekir.|Konnten Sie das bitte wiederholen?|Noktasız "konnten" geçmiş zamandır. Kibar rica nokta ister: könnten.
Ich würde es den Nachbarn geben.|kj|S1V1K1D2F1|Ich wäre es den Nachbarn geben.|"wäre" sein'in biçimidir. "verirdim" için würde + mastar kullanılır.|Ich würde es den Nachbarn gegeben.|"würde"nin yanında mastar olur, Partizip değil.
Wenn das Haus wertlos wäre, würden Sie es nicht wollen.|kj,neb|B1S2Y1V1V1S1K1N1F1|Wenn das Haus wertlos ist, würden Sie es nicht wollten.|"ist" gerçek bir durumu anlatır. Hayalî durumda "wäre", sonra da mastar "wollen" gerekir.|Wenn das Haus wäre wertlos, würden Sie es nicht wollen.|"wenn" cümlesinde "wäre" en sona gider.
Danke, aber ich möchte das Angebot ablehnen.|mod|X1B1S1V1K2F1|Danke, aber ich möchte das Angebot abgelehnt.|"abgelehnt" Partizip. möchte ile mastar gerekir.|Danke, aber ich möchte ablehnen das Angebot.|Mastar en sonda durur, nesne ondan önce gelir.
Ich wäre um die Welt gereist.|kj,per|S1V1O3F1|Ich hätte um die Welt gereist.|"reisen" yer değiştirmedir ve "sein" ile kurulur: wäre gereist.|Ich würde um die Welt gereist.|"würde" mastar ister. Geçmişteki hayal için "wäre/hätte + Partizip" kullanılır.
Wir sollten einen Artikel schreiben.|kj,mod|S1V1K2F1|Wir sollten einen Artikel geschrieben.|"geschrieben" Partizip. Modal fiilden sonra mastar gelir.|Wir sollten schreiben einen Artikel.|Mastar "schreiben" cümlenin en sonunda durur.
Das darf nicht erlaubt werden!|pas,mod|S1V1N1F2|Das darf nicht erlaubt worden!|"worden" yalnız Perfekt'te kullanılır. Modal fiilden sonra "werden" gerekir.|Das darf nicht erlauben wird!|Önce Partizip "erlaubt", sonra "werden" gelir. İkisi de çekilmez.
Es wurde bestimmt von Herrn Falk bestellt.|pas,pd|S1V1R1P3F1|Es wurde bestimmt durch Herr Falk bestellt.|Yapan kişi "von" ile söylenir. Herr de Dativ'de -n alır: Herrn.|Es würde bestimmt von Herrn Falk bestellt.|"würde" hayal bildirir. Geçmiş edilgen noktasızdır: wurde.
Dann muss die Genehmigung geprüft werden.|pas,mod|R1V1S2F2|Dann muss die Genehmigung prüfen werden.|"prüfen" mastar. Edilgende Partizip gerekir: geprüft.|Dann muss die Genehmigung geprüft worden.|"worden" Perfekt içindir. Modal ile "werden" olur.
Wird die Baustelle jetzt gestoppt?|pas|V1S2Z1F1|Wirst die Baustelle jetzt gestoppt?|"Wirst" du biçimidir. Şantiye tekil: wird.|Wird die Baustelle jetzt stoppen?|"wird … stoppen" gelecek zaman olur: şantiye durduracak. Edilgende Partizip gerekir.
Er muss gefunden werden, bevor er flieht.|pas,neb|S1V1F2B1S1V1|Er muss gefunden worden, bevor er flieht.|"worden" yalnız "ist … worden" yapısında kullanılır.|Er muss gefunden werden, bevor er flieht hat.|"bevor" cümlesinde tek çekimli fiil yeter: flieht. "hat" fazladan.
Er kam 1965 mit dem Zug.|pra|S1V1Z1P3|Er kommte 1965 mit dem Zug.|"kommen" düzensizdir, -te almaz.|Er kamte 1965 mit dem Zug.|"kam" zaten geçmiş biçimdir, üstüne ek gelmez.
Er arbeitete in der Werkstatt und wohnte bei Hilde.|wo,pra|S1V1O3B1V1P2|Er arbeitete in die Werkstatt und wohnte bei Hilde.|"in die" yön bildirir. Orada çalıştı, yani yer: in der.|Er arbeitet in der Werkstatt und wohnte bei Hilde.|"arbeitet" şimdiki zaman. Geçmişte -ete olur: arbeitete.
Er bekam die Uhr von Hildes Vater.|pra,gen|S1V1K2P3|Er bekommte die Uhr von Hildes Vater.|"bekommen", kommen gibi düzensizdir: bekam.|Er bekam die Uhr von Hilde Vater.|Hilde'nin babası derken isme -s gelir: Hildes Vater.
Er verließ die Stadt, weil seine Mutter krank wurde.|pra,neb|S1V1K2B1S2Y1V1|Er verlasste die Stadt, weil seine Mutter krank wurde.|"verlassen" düzensizdir: verließ.|Er verließ die Stadt, weil wurde seine Mutter krank.|"weil" cümlesinde "wurde" en sona gider.
Um die Bürger zu informieren.|zu|B1K2F2|Um die Bürger informieren.|"um" tek başına yetmez, mastarın önüne "zu" gelir.|Damit die Bürger zu informieren.|"damit" ile zu kullanılmaz. Onda özne ve çekimli fiil bulunur.
Damit uns alle hören.|zu,neb|B1K1S1V1|Um uns alle hören.|"um … zu" için iki cümlenin öznesi aynı olmalı. Burada duyan "alle".|Damit alle uns zu hören.|"damit" cümlesinde fiil çekilir: hören. "zu" gelmez.
Kein Problem, ich versuche, sie zu erreichen.|zu|X2S1V1K1F2|Kein Problem, ich versuche, sie erreichen.|"versuchen"den sonra gelen fiil "zu" ister.|Kein Problem, ich versuche, sie zu erreiche.|"zu"dan sonra mastar gelir: erreichen.
Es ist wichtig, gemeinsam zu kämpfen.|zu|S1V1Y1R1F2|Es ist wichtig, gemeinsam kämpfen.|"Es ist wichtig" kalıbından sonra "zu" gerekir.|Es ist wichtig, zu gemeinsam kämpfen.|"zu" mastarın hemen önünde durur, zarfın önünde değil.
Ja, sie haben versprochen, daran teilzunehmen.|zu,sep|X1S1V1F1P1F1|Ja, sie haben versprochen, daran zu teilnehmen.|Ayrılan fiilde "zu" ön ek ile fiilin arasına girer: teilzunehmen.|Ja, sie haben versprochen, daran teilnehmen.|"versprechen"den sonra "zu" zorunludur.
Könnten Sie mir sagen, ob Herr Falk hier wohnt?|ind,neb|V1S1D1F1B1S2O1V1|Könnten Sie mir sagen, ob wohnt Herr Falk hier?|Dolaylı soruda fiil sona gider: ob … wohnt.|Könnten Sie mir sagen, wenn Herr Falk hier wohnt?|"wenn" eğer ya da -dığında demektir. "-ip -mediğini" için "ob" gerekir.
Ich verstehe. Wissen Sie vielleicht, wann er zurückkommt?|ind,sep|X2V1S1R1W1S1V1|Ich verstehe. Wissen Sie vielleicht, wann kommt er zurück?|Bu doğrudan soru sırası. Dolaylı soruda fiil sonda durur.|Ich verstehe. Wissen Sie vielleicht, wann er kommt zurück?|Fiil sona gidince ön ekiyle birleşir: zurückkommt.
Ich frage mich, warum er sich versteckt.|ind,ref|S1V1H1W1S1H1V1|Ich frage mich, warum versteckt er sich.|Doğrudan soru sırası kalmış. Dolaylı soruda fiil sonda olur.|Ich frage mich, warum er versteckt sich.|"versteckt" en sona gitmeli, "sich" ondan önce gelir.
Danke! Haben Sie gesehen, welches Auto er fährt?|ind,art|X1V1S1F1W2S1V1|Danke! Haben Sie gesehen, welches Auto fährt er?|Dolaylı soruda fiil en sona gider: er fährt.|Danke! Haben Sie gesehen, welcher Auto er fährt?|Auto nötr: welches Auto.
Ich bin nicht sicher, ob er die Stadt verlassen hat.|ind,per|S1V1N1Y1B1S1K2F1V1|Ich bin nicht sicher, ob er hat die Stadt verlassen.|"hat" en sonda durmalı: verlassen hat.|Ich bin nicht sicher, dass hat er die Stadt verlassen.|"dass" kesin bilgide kullanılır. Emin değilsen "ob" gerekir. Sıra da bozuk.
Obwohl es Vorteile gibt, zerstört es die Altstadt.|obw,neb|B1S1K1V1V1S1K2|Obwohl es gibt Vorteile, zerstört es die Altstadt.|"obwohl" fiili sona atar: gibt en sonda.|Trotzdem es Vorteile gibt, zerstört es die Altstadt.|"trotzdem" yan cümle kurmaz. "-e rağmen" için "obwohl" gerekir.
Das stimmt nicht. Meiner Meinung nach sind sie wertvoll.|v2,dat|S1V1N1P3V1S1Y1|Das stimmt nicht. Meiner Meinung nach sie sind wertvoll.|Öbek 1. sırayı doldurur. Hemen arkasından fiil gelir: sind sie.|Das stimmt nicht. Meine Meinung nach sind sie wertvoll.|"nach" bu kalıpta Dativ ister: meiner Meinung nach.
Das ist mir egal. Trotzdem kämpfen wir weiter.|obw,v2|S1V1D1Y1B1V1S1R1|Das ist mir egal. Trotzdem wir kämpfen weiter.|"trotzdem" 1. sırada, hemen arkasından fiil gelir.|Das ist mir egal. Obwohl kämpfen wir weiter.|"obwohl" yan cümle kurar. "Buna rağmen" için "trotzdem" kullanılır.
Entweder Sie stoppen das Projekt, oder wir gehen vor Gericht.|paar|B1S1V1K2B1S1V1O2|Entweder Sie stoppen das Projekt, noch wir gehen vor Gericht.|"noch" yalnız "weder" ile eşleşir. "entweder"in eşi "oder"dir.|Weder Sie stoppen das Projekt, oder wir gehen vor Gericht.|"weder" ne … ne demektir ve "noch" ister.
Ich weiß, wo sie ist. Deshalb brauche ich ein schnelles Auto.|obw,ind|S1V1W1S1V1R1V1S1K3|Ich weiß, wo sie ist. Deshalb ich brauche ein schnelles Auto.|"deshalb" 1. sırada, ardından fiil gelir: brauche ich.|Ich weiß, wo ist sie. Deshalb brauche ich ein schnelles Auto.|Dolaylı soruda fiil sona gider: wo sie ist.
Wir müssen ihn finden, bevor der Zug abfährt.|neb,sep|S1V1K1F1B1S2V1|Wir müssen ihn finden, bevor der Zug fährt ab.|Yan cümlede ön ek ile fiil birleşir: abfährt.|Wir müssen ihn finden, nachdem der Zug abfährt.|"nachdem" -dikten sonra demek. Tren kalkmadan bulmanız gerekiyor.
Schon gut. Jeder verdient eine zweite Chance.|kon,akk|X2S1V1K3|Schon gut. Jeder verdienen eine zweite Chance.|"jeder" tekildir ve fiil -t alır: verdient.|Schon gut. Jeder verdient ein zweite Chance.|Chance dişil: eine.
Je mehr ich gelernt habe, desto stärker wurde ich.|paar,kom|B1K1S1F1V1B1Y1V1S1|Je mehr ich gelernt habe, als stärker wurde ich.|"je"nin eşi "desto"dur, "als" değil.|Je mehr habe ich gelernt, desto stärker ich wurde.|"je" cümlesinde fiil sonda, "desto" cümlesinde ise hemen arkada durur.
Stimmt. Aber seitdem ich hier bin, übe ich jeden Tag.|neb,v2|X1B1B1S1O1V1V1S1Z2|Stimmt. Aber seitdem ich bin hier, übe ich jeden Tag.|"seitdem" fiili sona atar: ich hier bin.|Stimmt. Aber seit ich hier bin, ich übe jeden Tag.|Yan cümleden sonra ana cümle fiille başlar: übe ich.
Nein. Ich werde bleiben. Neustadt ist meine Heimat geworden.|fut,per|X1S1V1F1S1V1Y2F1|Nein. Ich werde geblieben. Neustadt ist meine Heimat geworden.|Gelecek zamanda "werden"in yanında mastar durur: bleiben.|Nein. Ich werde bleiben. Neustadt ist meine Heimat worden.|"worden" edilgene aittir. "Oldu" derken "geworden" kullanılır.
Nein, haben Sie noch einen Tisch frei?|akk,kon|X1V1S1R1K2Y1|Nein, haben Sie noch ein Tisch frei?|Masa istediğin şey, yani nesne: einen Tisch.|Nein, hast Sie noch einen Tisch frei?|"hast" du biçimidir. Garsona "Sie" dersin: haben Sie.
Ich hätte gern einen Milchkaffee und ein Wasser.|kj,akk|S1V1R1K5|Ich hätte gern ein Milchkaffee und einen Wasser.|İki artikel yer değiştirmiş. der Kaffee → einen, das Wasser → ein.|Ich habe gern einen Milchkaffee und ein Wasser.|"Ich habe gern" severim gibi durur. İstek için "hätte" gerekir.
Ohne Kohlensäure, bitte.|neg|P2X1|Kein Kohlensäure, bitte.|"kein" gazı yok demektir. -siz için "ohne" kullanılır. Kohlensäure dişil olduğu için "kein" zaten uymaz.|Nicht Kohlensäure, bitte.|"nicht" ismin önünde -siz anlamı vermez.
Ja, ein Stück Apfelkuchen mit Sahne, bitte.|art,pd|X1K3P2X1|Ja, eine Stück Apfelkuchen mit Sahne, bitte.|Stück nötr: ein Stück.|Ja, ein Stück von der Apfelkuchen mit Sahne, bitte.|Ölçüden sonra isim doğrudan gelir: ein Stück Apfelkuchen. "von" gerekmez.
Entschuldigung, ich habe die Kartoffelsuppe bestellt.|per,par|X1S1V1K2F1|Entschuldigung, ich bin die Kartoffelsuppe bestellt.|"bestellen" nesne alır ve "haben" ile kurulur.|Entschuldigung, ich habe die Kartoffelsuppe gebestellt.|be- ile başlayan fiiller ge- almaz: bestellt.
Danke. Enthält die Suppe Nüsse? Ich bin allergisch dagegen.|unr,vpr|X1V1S2K1S1V1Y1P1|Danke. Enthaltet die Suppe Nüsse? Ich bin allergisch dagegen.|"enthalten", halten gibi değişir: sie enthält.|Danke. Enthält die Suppe Nüsse? Ich habe allergisch dagegen.|"allergisch" sıfattır, "sein" ile kullanılır: ich bin allergisch.
Dann bringen Sie mir bitte kein Brot.|dat,neg|R1V1S1D1X1K2|Dann bringen Sie mich bitte kein Brot.|"mich" Akkusativ. "Bana getir" Dativ ister: mir.|Dann bringen Sie mir bitte nicht Brot.|Artikelsiz isim "kein" ile olumsuz olur.
Das ist sehr nett von Ihnen!|pd,ric|S1V1Y2P2|Das ist sehr nett von Sie!|"von" Dativ ister: von Ihnen.|Das ist sehr nett mit Ihnen!|Nazikliğin geldiği kişi "von" ile söylenir.
Ja, es war sehr lecker. Ich möchte bitte zahlen.|mod,per|X1S1V1Y2S1V1X1F1|Ja, es war sehr lecker. Ich möchte bitte zahle.|Modal fiilden sonra mastar gelir: zahlen.|Ja, es ist sehr geschmeckt. Ich möchte bitte zahlen.|İkisi karışmış. Ya "Es hat gut geschmeckt" ya "Es war lecker" denir.
Zusammen, bitte.|ric|R1X1|Alles getrennt zusammen, bitte.|"getrennt" ayrı, "zusammen" birlikte demek. İkisi bir arada olmaz.|Miteinander, bitte.|"miteinander" birbiriyle demektir. Hesap öderken "zusammen" denir.
Machen Sie zwanzig, bitte. Stimmt so!|ric,imp|V1S1K1X1V1R1|Machst du zwanzig, bitte. Stimmt so!|"machst" du biçimi. Garsona "Sie" ile konuşulur.|Machen Sie zwanzig, bitte. Stimme so!|Kalıp değişmez: (Es) stimmt so. "Stimme" ich biçimidir.
Mit Karte, bitte. Kann ich den Kassenbon haben?|pd,mod|P2X1V1S1K2F1|Mit der Karten, bitte. Kann ich den Kassenbon haben?|Ödeme şeklinde artikel gelmez: mit Karte. "Karten" de çoğuldur.|Mit Karte, bitte. Kann ich haben den Kassenbon?|Mastar "haben" en sonda durur.
Ja, ich bin vor ein paar Monaten hierhergezogen.|per,zei|X1S1V1Z4F1|Ja, ich habe vor ein paar Monaten hierhergezogen.|Taşınmak yer değiştirmedir ve "sein" ile kurulur.|Ja, ich bin vor ein paar Monate hierhergezogen.|"vor" (önce) Dativ ister. Çoğul Dativ -n alır: Monaten.
Sehr gut, obwohl ich das Wetter etwas gewöhnungsbedürftig finde.|obw,neb|X2B1S1K2R1Y1V1|Sehr gut, obwohl ich finde das Wetter etwas gewöhnungsbedürftig.|"obwohl" cümlesinde "finde" en sona gider.|Sehr gut, trotzdem ich das Wetter etwas gewöhnungsbedürftig finde.|"trotzdem" yan cümle kurmaz. "-e rağmen" için "obwohl" gerekir.
Zurzeit fahre ich Taxi, aber ich würde gern in meinem Beruf arbeiten.|v2,kj|Z1V1S1K1B1S1V1R1O3F1|Zurzeit fahre ich Taxi, aber ich würde gern in meinem Beruf gearbeitet.|"würde" mastar ister: arbeiten.|Zurzeit ich fahre Taxi, aber ich würde gern in meinem Beruf arbeiten.|"Zurzeit" 1. sırada, hemen arkasından fiil gelir: fahre ich.
Vielen Dank für den Tipp! Darum werde ich mich kümmern.|pa,ref|X2P3P1V1S1H1F1|Vielen Dank für dem Tipp! Darum werde ich mich kümmern.|"für" Akkusativ ister: den Tipp.|Vielen Dank für den Tipp! Darum werde ich kümmern.|"sich kümmern" dönüşlüdür, "mich" düşmez.
Guten Abend, ich habe ein Zimmer für zwei Nächte reserviert.|par,plu|X2S1V1K2P3F1|Guten Abend, ich habe ein Zimmer für zwei Nächte gereserviert.|-ieren ile biten fiiller ge- almaz: reserviert.|Guten Abend, ich habe ein Zimmer für zwei Nacht reserviert.|İki gece çoğul: Nächte.
Auf den Namen {n} Kaya.|pa,wo|P5|An den Namen {n} Kaya.|Rezervasyon kalıbı "auf" ile kurulur, "an" ile değil.|Auf dem Namen {n} Kaya.|Bu kalıp Akkusativ ister: auf den Namen.
Natürlich, hier bitte. Ist das Frühstück im Preis inbegriffen?|wo,sh|X3V1S2P2F1|Natürlich, hier bitte. Ist das Frühstück in Preis inbegriffen?|"in" yanında artikel gerekir: in dem = im Preis.|Natürlich, hier bitte. Hat das Frühstück im Preis inbegriffen?|"inbegriffen" bir durumdur ve "sein" ile kullanılır.
Vielen Dank. Wo finde ich den Aufzug?|akk,fra|X2W1V1S1K2|Vielen Dank. Wo finde ich der Aufzug?|Aradığın asansör nesne: den Aufzug.|Vielen Dank. Wohin finde ich den Aufzug?|"wohin" yön sorar. Bir şeyin bulunduğu yer "wo" ile sorulur.
Leider nicht. Ich muss mich leider über mein Zimmer beschweren.|ref,vpr|X2S1V1H1R1P3F1|Leider nicht. Ich muss leider über mein Zimmer beschweren.|"sich beschweren" dönüşlüdür, "mich" gerekir.|Leider nicht. Ich muss mich leider auf mein Zimmer beschweren.|Şikâyet konusu "über" + Akkusativ ile söylenir.
Die Klimaanlage tropft, und die Nachbarn waren bis zwei Uhr laut.|adj,kon|S2V1B1S2V1Z3Y1|Die Klimaanlage tropft, und die Nachbarn waren bis zwei Uhr lauten.|sein'den sonra gelen sıfat ek almaz: laut.|Die Klimaanlage tropfst, und die Nachbarn waren bis zwei Uhr laut.|"tropfst" du biçimidir. Klima tekil: tropft.
Das wäre schön. Wäre es möglich, ein ruhigeres Zimmer zu bekommen?|zu,kj|S1V1Y1V1S1Y1K3F2|Das wäre schön. Wäre es möglich, ein ruhigeres Zimmer bekommen?|"möglich"ten sonra gelen fiil "zu" ister.|Das war schön. Wäre es möglich, ein ruhiger Zimmer zu bekommen?|"war" geçmiş, kibar biçim "wäre". Zimmer nötr: ein ruhigeres.
Danke, damit bin ich einverstanden.|vpr,sh|X1P1V1S1Y1|Danke, darauf bin ich einverstanden.|Bu sıfatın edatı "mit"tir: mit etwas einverstanden → damit.|Danke, damit habe ich einverstanden.|"einverstanden" sıfattır, "sein" ile kullanılır.
Ja, bitte. Hier ist meine Schlüsselkarte.|poss,art|X2O1V1S2|Ja, bitte. Hier ist mein Schlüsselkarte.|Karte dişil: meine.|Ja, bitte. Hier sind meine Schlüsselkarte.|"sind" çoğul içindir. Tek kart var.
Nein, ich habe nichts aus der Minibar genommen.|neg,pd|X1S1V1K1P3F1|Nein, ich habe nicht aus der Minibar genommen.|"nicht" değil demek. "Hiçbir şey" için "nichts" gerekir.|Nein, ich habe nichts aus die Minibar genommen.|"aus" Dativ ister: aus der Minibar.
Das muss ein Irrtum sein. Könnten Sie das bitte prüfen?|mod,sh|S1V1Y2F1V1S1K1X1F1|Das muss ein Irrtum ist. Könnten Sie das bitte prüfen?|Modal fiilden sonra mastar gelir: sein.|Das muss einen Irrtum sein. Könnten Sie das bitte prüfen?|"sein" nesne almaz. İki yanı da Nominativ kalır: ein Irrtum.
Danke. Kann ich meinen Koffer bis heute Nachmittag hier lassen?|akk,mod|X1V1S1K2Z3O1F1|Danke. Kann ich mein Koffer bis heute Nachmittag hier lassen?|Bırakılan valiz nesne: meinen Koffer.|Danke. Kann ich meinen Koffer bis heute Nachmittag hier gelassen?|"gelassen" Partizip. Modal ile mastar gerekir: lassen.
Ja, bitte. Ich brauche noch zwei Handtücher.|plu,kon|X2S1V1R1K2|Ja, bitte. Ich brauche noch zwei Handtuch.|İki tane olduğu için çoğul gerekir: Handtücher.|Ja, bitte. Ich brauchen noch zwei Handtücher.|"brauchen" wir/Sie biçimidir. ich ile "brauche" olur.
Ja, das wäre nett. Und die Lampe ist kaputt.|sh,art|X1S1V1Y1B1S2V1Y1|Ja, das wäre nett. Und die Lampe hat kaputt.|"kaputt" sıfattır, durum "sein" ile söylenir.|Ja, das wäre nett. Und der Lampe ist kaputt.|Lampe dişil: die Lampe.
Nein, das ist alles. Vielen Dank!|kon|X1S1V1Y1X2|Nein, das sind alles. Vielen Dank!|"alles" tekil sayılır: das ist alles.|Nein, das ist aller. Vielen Dank!|Kalıp değişmez: "alles". "aller" Genitiv biçimidir.
Schön! Das Sofa ist sehr bequem.|art,kon|X1S2V1Y2|Schön! Der Sofa ist sehr bequem.|Sofa nötr: das Sofa.|Schön! Das Sofa bist sehr bequem.|"bist" du biçimidir. Kanepe için "ist" gerekir.
Wo sind die Teller und die Gläser?|plu|W1V1S5|Wo ist die Teller und die Gläser?|İki isim yan yana, çoğul: sind.|Wo sind die Tellers und die Glases?|Teller çoğulda değişmez, Glas ise die Gläser olur. -s eki burada yanlış.
Darf ich jetzt duschen?|mod|V1S1Z1F1|Darf ich jetzt dusche?|Modal fiilden sonra mastar gelir: duschen.|Darf ich duschen jetzt?|Mastar en sonda durur: jetzt duschen.
Das Zimmer gefällt mir sehr gut!|dat,unr|S2V1D1R2|Das Zimmer gefällt mich sehr gut!|"gefallen" Dativ ister: mir (bana hoş geliyor).|Das Zimmer gefallt mir sehr gut!|Ünlü değişir: es gefällt.
Ich glaube, du bist dran. Ich habe letzte Woche geputzt.|sh,par|S1V1S1V1Y1S1V1Z2F1|Ich glaube, du bist dran. Ich habe letzte Woche putzen.|Geçmiş için Partizip gerekir: geputzt.|Ich glaube, du hast dran. Ich habe letzte Woche geputzt.|Kalıp "sein" ile: dran sein (sırası gelmek).
Ja, wenn du mir einen Einkaufszettel schreibst.|neb,dat|X1B1S1D1K2V1|Ja, wenn du schreibst mir einen Einkaufszettel.|"wenn" cümlesinde "schreibst" en sona gider.|Ja, wenn du mich einen Einkaufszettel schreibst.|"mich" Akkusativ. "Bana yazmak" Dativ ister: mir.
Kein Problem, ich nehme ihn gleich mit.|pro,sep|X2S1V1K1R1F1|Kein Problem, ich nehme es gleich mit.|Müll eril, yerine "ihn" geçer. "es" nötr içindir.|Kein Problem, ich mitnehme ihn gleich.|"mit" ayrılıp en sona gider: nehme … mit.
Mache ich. In welche Tonne kommt das Papier?|wo|V1S1O3V1S2|Mache ich. In welcher Tonne kommt das Papier?|"in welcher" yer bildirir. Kâğıt bir yere atılıyor, yön var.|Mache ich. In welchen Tonne kommt das Papier?|Tonne dişil. "welchen" eril Akkusativ ya da çoğul Dativ olurdu.
Ja, das Rohr unter der Spüle ist undicht. Alles ist nass!|wo,art|X1S5V1Y1S1V1Y1|Ja, das Rohr unter die Spüle ist undicht. Alles ist nass!|Boru lavabonun altında duruyor, yer: unter der.|Ja, der Rohr unter der Spüle ist undicht. Alles ist nass!|Rohr nötr: das Rohr.
Noch nicht. Können Sie mir zeigen, wo er ist?|ind,neb|N2V1S1D1F1W1S1V1|Noch nicht. Können Sie mir zeigen, wo ist er?|Dolaylı soruda fiil sona gider: wo er ist.|Nicht noch. Können Sie mir zeigen, wo er ist?|"Henüz değil" kalıbı "noch nicht" sırasıyla söylenir.
Seit heute Morgen. Als ich aufgestanden bin, war der Boden schon nass.|als,neb|Z3B1S1F1V1V1S2R1Y1|Seit heute Morgen. Wenn ich aufgestanden bin, war der Boden schon nass.|Geçmişte bir kez olmuş olay için "als" kullanılır.|Seit heute Morgen. Als ich bin aufgestanden, war der Boden schon nass.|"als" cümlesinde "bin" en sona gider.
Einverstanden. Wer bezahlt eigentlich die Reparatur?|fra,kon|X1W1V1R1K2|Einverstanden. Wer bezahlst eigentlich die Reparatur?|"bezahlst" du biçimidir. Wer tekil 3. kişi gibi çekilir: bezahlt.|Einverstanden. Wem bezahlt eigentlich die Reparatur?|"Wem" kime demektir. Ödeyen kişi özne: wer.
Das tut mir wirklich leid. Uns war nicht klar, dass man das hört.|neb,dat|S1V1D1R1F1D1V1N1Y1B1S1K1V1|Das tut mir wirklich leid. Uns war nicht klar, dass man hört das.|"dass" cümlesinde "hört" en sona gider.|Das tut mich wirklich leid. Uns war nicht klar, dass man das hört.|Kalıp Dativ ister: Das tut mir leid.
Sie haben völlig recht. Wir machen die Musik sofort leiser.|kom,sh|S1V1R1F1S1V1K2R2|Sie haben völlig recht. Wir machen die Musik sofort leise mehr.|"Daha" anlamı sıfata -er ekleyerek verilir: leiser.|Sie sind völlig recht. Wir machen die Musik sofort leiser.|"recht haben" kalıbı "haben" ile kurulur.
Das verspreche ich Ihnen. Darf ich Sie morgen zum Kaffee einladen?|dat,akk|K1V1S1D1V1S1K1Z1P2F1|Das verspreche ich Sie. Darf ich Sie morgen zum Kaffee einladen?|"versprechen" kime söz verildiğini Dativ ile söyler: Ihnen.|Das verspreche ich Ihnen. Darf ich Ihnen morgen zum Kaffee einladen?|"einladen" Akkusativ ister: Sie einladen.
Ich möchte mich für einen Deutschkurs anmelden.|ref,vpr|S1V1H1P3F1|Ich möchte für einen Deutschkurs anmelden.|"sich anmelden" kendini kaydettirmektir, "mich" gerekir.|Ich möchte mich für einen Deutschkurs angemeldet.|möchte'den sonra mastar gelir: anmelden.
Ich habe A2 abgeschlossen und möchte jetzt B1 machen.|par,per|S1V1K1F1B1V1Z1K1F1|Ich habe A2 abgeschließt und möchte jetzt B1 machen.|"schließen" düzensizdir: geschlossen → abgeschlossen.|Ich bin A2 abgeschlossen und möchte jetzt B1 machen.|Nesnesi olan fiil "haben" ile kurulur.
Lieber abends, weil ich tagsüber arbeite.|neb,kom|R1Z1B1S1Z1V1|Lieber abends, weil ich arbeite tagsüber.|"weil" cümlesinde "arbeite" en sona gider.|Mehr gern abends, weil ich tagsüber arbeite.|"gern"in karşılaştırması "lieber"dir.
Kann ich die Kursgebühr in Raten bezahlen?|mod,akk|V1S1K2P2F1|Kann ich die Kursgebühr auf Raten bezahlt?|Kalıp "in Raten", ardından mastar gelir: bezahlen.|Kann ich der Kursgebühr in Raten bezahlen?|Ödenen ücret nesne: die Kursgebühr.
Entschuldigung, auf welcher Seite sind wir?|wo|X1O3V1S1|Entschuldigung, auf welche Seite sind wir?|"auf welche" yön bildirir. Hangi sayfada olduğunu soruyorsun: Dativ.|Entschuldigung, an welcher Seite sind wir?|Sayfa için edat "auf"tur: auf Seite zehn.
Nicht ganz. Könnten Sie das bitte noch einmal erklären?|kj,mod|N2V1S1K1X1R2F1|Nicht ganz. Könnten Sie das bitte noch einmal erklärt?|Modal fiilden sonra mastar gelir: erklären.|Nicht ganz. Können das Sie bitte noch einmal erklären?|Soruda sıra: fiil + Sie + das. Kibarlık için de "könnten" kullanılır.
Ach so! Das Verb steht im Nebensatz am Ende, oder?|wo|X2S2V1O2O2X1|Ach so! Das Verb stellt im Nebensatz am Ende, oder?|"stellt" koyar demek. Durmak "stehen"dir.|Ach so! Das Verb steht in Nebensatz am Ende, oder?|"Nebensatz" önünde artikel gerekir: in dem = im.
Bis wann sollen wir den Text abgeben?|akk,mod|Z2V1S1K2F1|Bis wann sollen wir der Text abgeben?|Teslim edilen metin nesne: den Text.|Seit wann sollen wir den Text abgeben?|"Seit wann" ne zamandan beri demek. Son tarih "bis wann" ile sorulur.
Ja, ich habe Angst davor, durchzufallen.|zu,vpr|X1S1V1K1P1F1|Ja, ich habe Angst davor, zu durchfallen.|"durchfallen" ayrılır, "zu" ortaya girer: durchzufallen.|Ja, ich habe Angst daran, durchzufallen.|"Angst haben" "vor" ile kurulur: davor.
Das Hören fällt mir schwer, wenn die Leute schnell sprechen.|dat,neb|S2V1D1F1B1S2R1V1|Das Hören fällt mich schwer, wenn die Leute schnell sprechen.|"schwerfallen" Dativ ister: mir.|Das Hören fällt mir schwer, wenn die Leute sprechen schnell.|"wenn" cümlesinde "sprechen" en sona gider.
Das werde ich ausprobieren. Hätten Sie noch einen Tipp fürs Sprechen?|fut,akk|K1V1S1F1V1S1R1K2P2|Das werde ich ausprobiert. Hätten Sie noch einen Tipp fürs Sprechen?|Gelecek zamanda mastar gelir: ausprobieren.|Das werde ich ausprobieren. Hätten Sie noch ein Tipp fürs Sprechen?|Tipp eril ve nesne: einen Tipp.
Vielen Dank, jetzt fühle ich mich schon viel sicherer.|ref,kom|X2Z1V1S1H1R2Y1|Vielen Dank, jetzt fühle ich schon viel sicherer.|"sich fühlen" dönüşlüdür, "mich" gerekir.|Vielen Dank, jetzt fühle ich mich schon viel sicher.|"viel" (çok daha) karşılaştırma ister: sicherer.
Seit sechs Monaten. Und du?|zei,pd|Z3B1S1|Vor sechs Monate. Und du?|"vor" -önce demek. Hâlâ sürüyorsa "seit" kullanılır.|Seit sechs Monate. Und du?|Çoğul Dativ -n alır: Monaten.
Ja, aber die zweite Aufgabe war schwer.|art,sh|X1B1S3V1Y1|Ja, aber der zweite Aufgabe war schwer.|Aufgabe dişil: die.|Ja, aber die zweite Aufgabe hat schwer.|"schwer" sıfattır, "sein" ile kullanılır: war schwer.
Gute Idee! Hast du am Samstag Zeit?|zei,adj|X2V1S1Z2K1|Gute Idee! Hast du im Samstag Zeit?|Günlerde "am" kullanılır. "im" aylar ve mevsimler içindir.|Guter Idee! Hast du am Samstag Zeit?|Idee dişil: gute Idee.
Ja, um zehn Uhr bei Herrn Maurer.|zei,pd|X1Z3P3|Ja, am zehn Uhr bei Herr Maurer.|Saat "um" ile söylenir. Ayrıca Herr, Dativ'de Herrn olur.|Ja, um zehn Uhr mit Herr Maurer.|Bir öğretmenin dersi "bei" ile söylenir. Herr de -n almalı.
Wo ist der Wartebereich?|fra,art|W1V1S2|Wohin ist der Wartebereich?|"wohin" yön sorar. Bir yerin nerede olduğu "wo" ile sorulur.|Wo ist die Wartebereich?|Bereich eril: der Wartebereich.
Danke. Wie lange muss ich warten?|mod,fra|X1W2V1S1F1|Danke. Wie lang muss ich warte?|Modal fiilden sonra mastar gelir: warten.|Danke. Wie lange ich muss warten?|Soru öbeğinden sonra önce fiil gelir: muss ich.
Ich bin umgezogen und möchte mich anmelden.|per,ref|S1V1F1B1V1H1F1|Ich habe umgezogen und möchte mich anmelden.|Taşınmak yer değiştirmedir: ist umgezogen.|Ich bin umgezogen und möchte anmelden mich.|"mich" fiilden önce gelir, mastar en sonda durur.
Ja, aber bei Punkt fünf war ich mir nicht sicher.|ref,dat|X1B1P3V1S1D1N1Y1|Ja, aber auf Punkt fünf war ich mir nicht sicher.|Bir konuyu kastederken burada "bei" kullanılır.|Ja, aber bei Punkt fünf war ich mich nicht sicher.|Bu kalıpta zamir Dativ'dir: sich (mir) sicher sein.
Die habe ich leider vergessen. Kann ich sie nachreichen?|par,pro|K1V1S1R1F1V1S1K1F1|Die habe ich leider vergesst. Kann ich sie nachreichen?|"vergessen" düzensizdir ve Partizip'i mastarla aynıdır.|Die habe ich leider vergessen. Kann ich ihr nachreichen?|"ihr" Dativ. Getirilecek belge nesne: sie.
Vielen Dank für Ihre Hilfe. Auf Wiedersehen!|pa,ric|X2P3X2|Vielen Dank für Ihrer Hilfe. Auf Wiedersehen!|"für" Akkusativ ister: Ihre Hilfe.|Vielen Dank für Ihre Hilfe. Bis Wiedersehen!|Veda kalıbı "Auf Wiedersehen"dir. "Bis" ile "Bis bald" denir.
Es geht um meinen türkischen Führerschein, den ich umschreiben lassen möchte.|rel,vpr|S1V1P4J1S1F2V1|Es geht um meinen türkischen Führerschein, der ich umschreiben lassen möchte.|Çevrilecek ehliyet nesne: den.|Es geht um meinem türkischen Führerschein, den ich umschreiben lassen möchte.|"um" Akkusativ ister: meinen.
Wissen Sie, wo ich den Sehtest machen kann?|ind,neb|V1S1W1S1K2F1V1|Wissen Sie, wo ich kann den Sehtest machen?|Dolaylı soruda çekimli fiil "kann" en sona gider.|Wissen Sie, wohin ich den Sehtest machen kann?|Test yapılan yer sorulur: wo. "wohin" yöndür.
Obwohl ich seit zehn Jahren Auto fahre?|obw,zei|B1S1Z3K1V1|Obwohl ich fahre seit zehn Jahren Auto?|"obwohl" cümlesinde "fahre" en sona gider.|Trotzdem ich seit zehn Jahren Auto fahre?|"trotzdem" yan cümle kurmaz.
Gut. Wie lange dauert es, bis der Antrag bearbeitet wird?|pas,neb|X1W2V1S1B1S2F1V1|Gut. Wie lange dauert es, bis der Antrag wird bearbeitet?|"bis" cümlesinde "wird" en sona gider.|Gut. Wie lange dauert es, bis der Antrag bearbeitet worden?|"worden" tek başına olmaz. Süren edilgende "wird" kullanılır.
Ja, hier bitte. Ich bin gestürzt und mein Fuß tut weh.|per,kon|X3S1V1F1B1S2V1F1|Ja, hier bitte. Ich habe gestürzt und mein Fuß tut weh.|"stürzen" düşmek demek, yer değiştirme: ist gestürzt.|Ja, hier bitte. Ich bin gestürzt und mein Fuß tun weh.|Tek ayak: tut weh. "tun" çoğul içindir.
Vor einer Stunde, als ich die Treppe hinuntergegangen bin.|zei,als|Z3B1S1K2F1V1|Vor eine Stunde, als ich die Treppe hinuntergegangen bin.|"vor" (önce) Dativ ister: einer Stunde.|Vor einer Stunde, wenn ich die Treppe hinuntergegangen bin.|Geçmişte bir kez olduğu için "als" kullanılır.
Kaum, der Fuß ist stark geschwollen.|per,art|R1S2V1R1F1|Kaum, der Fuß hat stark geschwollen.|Şişme bir durum değişimidir ve "sein" ile söylenir.|Kaum, die Fuß ist stark geschwollen.|Fuß eril: der Fuß.
Danke. Könnte ich etwas zum Kühlen bekommen?|zu,kj|X1V1S1K1P2F1|Danke. Könnte ich etwas zum Kühlen bekomme?|Modal fiilden sonra mastar gelir: bekommen.|Danke. Könnte ich etwas zu Kühlen bekommen?|İsimleşen fiil artikel ister: zu dem = zum Kühlen.
Mir ist seit drei Tagen schwindlig, und ich habe keinen Appetit.|dat,pd|D1V1Z3Y1B1S1V1K2|Ich bin seit drei Tagen schwindlig, und ich habe kein Appetit.|Baş dönmesi Dativ ile söylenir: mir. Appetit de eril: keinen.|Mir ist seit drei Tage schwindlig, und ich habe keinen Appetit.|"seit" + çoğul Dativ: Tagen.
Ich nehme etwas gegen Bluthochdruck, sonst bin ich gesund.|pa,v2|S1V1K1P2R1V1S1Y1|Ich nehme etwas für Bluthochdruck, sonst ich bin gesund.|Hastalığa karşı ilaç "gegen" ile söylenir. "sonst"tan sonra da fiil gelir.|Ich nehme etwas gegen dem Bluthochdruck, sonst bin ich gesund.|"gegen" Akkusativ ister. Hastalık adı burada artikelsizdir.
In Ordnung. Wann bekomme ich die Ergebnisse?|fra,akk|X2W1V1S1K2|In Ordnung. Wann ich bekomme die Ergebnisse?|Soruda fiil özneden önce gelir: bekomme ich.|In Ordnung. Wann bekomme ich den Ergebnisse?|"den" çoğulda Dativ olurdu. Sonuçları alıyorsun, nesne: die.
Könnten Sie mir bitte eine Krankschreibung geben?|dat,akk|V1S1D1X1K2F1|Könnten Sie mich bitte eine Krankschreibung geben?|"mich" Akkusativ. Bir şey verilen kişi Dativ olur: mir.|Könnten Sie mir bitte einen Krankschreibung geben?|Krankschreibung dişil (-ung): eine.
Noch nicht. Zuerst muss die tägliche Qualitätssicherung durchgeführt werden.|pas,v2|N2R1V1S3F2|Noch nicht. Zuerst muss die tägliche Qualitätssicherung durchgeführt worden.|Modal fiilden sonra "worden" değil "werden" gelir.|Noch nicht. Zuerst die tägliche Qualitätssicherung muss durchgeführt werden.|"Zuerst" 1. sırada, hemen arkasından fiil gelir: muss die …
Nein, unsere Toleranz liegt bei zwei Prozent. Wir müssen nachmessen.|wo,art|X1S2V1P3S1V1F1|Nein, unsere Toleranz legt bei zwei Prozent. Wir müssen nachmessen.|"legt" koyar demek. Bir değerin bulunduğu nokta "liegen bei" ile söylenir.|Nein, unser Toleranz liegt bei zwei Prozent. Wir müssen nachgemessen.|Toleranz dişil: unsere. müssen'den sonra da mastar gelir: nachmessen.
Ja, bitte. Und sagen Sie der Anmeldung, dass es später wird.|dat,neb|X2B1V1S1D2B1S1Y1V1|Ja, bitte. Und sagen Sie die Anmeldung, dass es später wird.|Haber verilen yer "kime" sorusudur: der Anmeldung. "die" Akkusativ'dir.|Ja, bitte. Und sagen Sie der Anmeldung, dass es wird später.|"dass" cümlesinde "wird" en sona gider.
Gut, ich dokumentiere beide Werte und gebe das Gerät frei.|sep,akk|X1S1V1K2B1V1K2F1|Gut, ich dokumentiere beide Werte und freigebe das Gerät.|"freigeben" ana cümlede ayrılır: gebe … frei.|Gut, ich dokumentiere beiden Werte und gebe das Gerät frei.|"beiden" Dativ ya da artikelle olurdu. Artikelsiz Akkusativ çoğul: beide.
Ja, ich habe zwei Varianten erstellt, die ich Ihnen zeigen möchte.|rel,mod|X1S1V1K2F1J1S1D1F1V1|Ja, ich habe zwei Varianten erstellt, denen ich Ihnen zeigen möchte.|"zeigen" gösterilen şeyi Akkusativ ister: die. "denen" Dativ'dir.|Ja, ich habe zwei Varianten erstellt, die ich möchte Ihnen zeigen.|İlgi cümlesinde "möchte" en sonda durur.
Bei der zweiten Variante ist sie niedriger, dafür dauert die Bestrahlung länger.|pd,v2|P4V1S1Y1R1V1S2R1|Bei die zweite Variante ist sie niedriger, dafür dauert die Bestrahlung länger.|"bei" Dativ ister: der zweiten.|Bei der zweiten Variante ist sie niedriger, dafür die Bestrahlung dauert länger.|"dafür" 1. sırada, ardından fiil gelir: dauert die Bestrahlung.
Dann würde ich die zweite Variante empfehlen.|kj|R1V1S1K3F1|Dann werde ich die zweite Variante empfehlen würde.|İki ayrı yapı karışmış. Öneri için tek "würde" + mastar yeter.|Dann würde ich die zweite Variante empfohlen.|"empfohlen" Partizip. würde mastar ister: empfehlen.
Ja, er wird unabhängig geprüft, bevor wir ihn beide unterschreiben.|pas,neb|X1S1V1R1F1B1S1K1S1V1|Ja, er wird unabhängig geprüft, bevor wir unterschreiben ihn beide.|"bevor" cümlesinde "unterschreiben" en sona gider.|Ja, er wurde unabhängig prüfen, bevor wir ihn beide unterschreiben.|"wurde" geçmiş. Edilgende de mastar değil Partizip olur: geprüft.
Das kann ich gut verstehen. Ich erkläre Ihnen gern, was passiert.|dat,ind|K1V1S1R1F1S1V1D1R1W1V1|Das kann ich gut verstehen. Ich erkläre Sie gern, was passiert.|"erklären" kime açıkladığını Dativ ile söyler: Ihnen.|Das kann ich gut verstehen. Ich erkläre Ihnen gern, was ist passiert.|"was" cümlesinde fiil sona gider. Ayrıca olacak şeyi anlatıyorsun: was passiert.
Nein, Sie spüren nichts. Sie hören nur ein leises Geräusch.|neg,adj|X1S1V1K1S1V1R1K3|Nein, Sie spüren nicht. Sie hören nur ein leises Geräusch.|"nicht" değil demek. "Hiçbir şey" için "nichts" gerekir.|Nein, Sie spüren nichts. Sie hören nur ein leiser Geräusch.|Geräusch nötr: ein leises.
Nein. Sobald das Gerät ausgeschaltet ist, gibt es keine Strahlung mehr.|neb,v2|X1B1S2F1V1V1S1K2R1|Nein. Sobald ist das Gerät ausgeschaltet, gibt es keine Strahlung mehr.|"sobald" cümlesinde "ist" en sona gider.|Nein. Sobald das Gerät ausgeschaltet ist, es gibt keine Strahlung mehr.|Yan cümleden sonra ana cümle fiille başlar: gibt es.
Ja, aber wir sehen Sie über die Kamera und können jederzeit mit Ihnen sprechen.|akk,pd|X1B1S1V1K1P3B1V1Z1P2F1|Ja, aber wir sehen Ihnen über die Kamera und können jederzeit mit Ihnen sprechen.|"sehen" Akkusativ ister: Sie.|Ja, aber wir sehen Sie über die Kamera und können jederzeit mit Sie sprechen.|"mit" Dativ ister: Ihnen.
Tragen Sie immer Ihr Dosimeter und achten Sie auf die Warnlampe.|vpr,poss|V1S1R1K2B1V1S1P3|Tragen Sie immer Ihr Dosimeter und achten Sie an die Warnlampe.|"achten"in edatı "auf"tur, "an" değil.|Tragen Sie immer Ihren Dosimeter und achten Sie auf die Warnlampe.|Dosimeter nötr: Ihr Dosimeter. "Ihren" eril içindir.
Dann läuft die Bestrahlung, und niemand darf den Raum betreten.|akk,unr|R1V1S2B1S1V1K2F1|Dann läuft die Bestrahlung, und niemand darf dem Raum betreten.|"betreten" edatsız Akkusativ alır: den Raum.|Dann lauft die Bestrahlung, und niemand darf den Raum betreten.|Ünlü değişir: sie läuft.
Drücken Sie sofort den Notausschalter und informieren Sie mich.|imp,akk|V1S1R1K2B1V1S1K1|Drücken Sie sofort dem Notausschalter und informieren Sie mir.|İki fiil de Akkusativ ister: den Schalter, mich.|Sie drücken sofort den Notausschalter und informieren mich Sie.|Resmî emirde fiil başta, "Sie" hemen arkasında durur.
Einmal im Monat. Die Ergebnisse können Sie jederzeit einsehen.|zei,v2|R1P2K2V1S1Z1F1|Einmal in Monat. Die Ergebnisse können Sie jederzeit einsehen.|"in" yanında artikel gerekir: in dem = im Monat.|Einmal im Monat. Die Ergebnisse Sie können jederzeit einsehen.|Nesne başta olsa da fiil 2. sıradadır: können Sie.
Ja, ich heiße {n} und fange heute an.|sep|X1S1V1Y1B1V1Z1F1|Ja, ich heiße {n} und anfange heute.|"anfangen" ana cümlede bölünür: fange … an.|Ja, ich heiße {n} und fange heute.|Ön ek "an" unutulmuş. "fange" tek başına yakalarım demektir.
In welcher Schicht arbeite ich diese Woche?|wo,fra|P3V1S1Z2|In welche Schicht arbeite ich diese Woche?|"in welche" yön bildirir. Vardiyada bulunuyorsun: Dativ.|In welcher Schicht ich arbeite diese Woche?|Soru öbeğinden sonra önce fiil, sonra özne gelir.
Den Helm schon, aber mir fehlen noch Sicherheitsschuhe.|akk,dat|K2R1B1D1V1R1S1|Der Helm schon, aber mir fehlen noch Sicherheitsschuhe.|Aldığın baret nesne: den Helm.|Den Helm schon, aber ich fehle noch Sicherheitsschuhe.|"fehlen"de eksik olan şey özne, kişi Dativ olur: mir fehlen.
Alles klar. An wen kann ich mich bei Fragen wenden?|vpr,ref|X2P2V1S1H1P2F1|Alles klar. An wem kann ich mich bei Fragen wenden?|"sich wenden an" Akkusativ ister: an wen.|Alles klar. An wen kann ich bei Fragen wenden?|Fiil dönüşlüdür, "mich" gerekir.
Ja, hier muss man einen Gehörschutz tragen.|mod|X1O1V1S1K2F1|Ja, hier muss man einen Gehörschutz trägt.|Modal fiilden sonra mastar gelir: tragen.|Ja, hier darf man einen Gehörschutz tragen.|"darf" izin bildirir. Mavi levha zorunluluktur: muss.
Ich gehe durch den Notausgang zum Sammelplatz.|pa,pd|S1V1O3O2|Ich gehe durch dem Notausgang zum Sammelplatz.|"durch" Akkusativ ister: den Notausgang.|Ich gehe durch den Notausgang zu der Sammelplatz.|Platz eril: zu dem = zum.
Ja, wo hängt der nächste Feuerlöscher?|fra,akk|X1W1V1S3|Ja, wohin hängt der nächste Feuerlöscher?|"wohin" yön sorar. Asılı duran bir şeyin yeri "wo" ile sorulur.|Ja, wo hängt den nächsten Feuerlöscher?|Söndürücü burada özne: der nächste.
Muss die Unterweisung jedes Jahr wiederholt werden?|pas,mod|V1S2Z2F2|Muss die Unterweisung jedes Jahr wiederholt worden?|Modal fiilden sonra "worden" değil "werden" gelir.|Muss die Unterweisung jeden Jahr wiederholt werden?|Jahr nötr: jedes Jahr.
Warte bitte! Du trägst keine Schutzbrille, das ist gefährlich.|neg,imp|V1X1S1V1K2S1V1Y1|Warte bitte! Du trägst kein Schutzbrille, das ist gefährlich.|Schutzbrille dişil: keine.|Wartest bitte! Du trägst keine Schutzbrille, das ist gefährlich.|du emrinde -st düşer: Warte!
Genau so ist letztes Jahr ein Unfall passiert. Es geht um deine Augen!|per,vpr|R2V1Z2S2F1S1V1P3|Genau so hat letztes Jahr ein Unfall passiert. Es geht um deine Augen!|"passieren" "sein" ile kurulur.|Genau so ist letztes Jahr ein Unfall passiert. Es geht für deine Augen!|Kalıp "es geht um"dur. "für" burada kullanılmaz.
Die darf auf keinen Fall entfernt werden. Lass uns mit dem Meister sprechen.|pas,pd|S1V1P3F2V1K1P3F1|Die darf auf keinen Fall entfernen werden. Lass uns mit dem Meister sprechen.|Edilgende Partizip gerekir: entfernt werden.|Die darf auf kein Fall entfernt werden. Lass uns mit den Meister sprechen.|"auf keinen Fall" kalıbı Akkusativ. "mit" de Dativ ister: dem Meister.
Gern. Wir wollen doch alle gesund nach Hause kommen.|mod,ort|R1S1V1R1S1R1O2F1|Gern. Wir wollen doch alle gesund nach Hause gekommen.|Modal fiilden sonra mastar gelir: kommen.|Gern. Wir wollen doch alle gesund zu Hause kommen.|"zu Hause" evde demek. Eve doğru "nach Hause" denir.
Schalte sofort die Maschine aus! Ich hole den Verbandkasten.|sep,imp|V1R1K2F1S1V1K2|Schalte sofort die Maschine! Ich hole den Verbandkasten aus.|Ön ek "aus" ilk cümlenin sonunda olmalı, ikinci cümleye ait değil.|Schaltest sofort die Maschine aus! Ich hole der Verbandkasten.|du emrinde -st olmaz: Schalte! Verbandkasten da nesne: den.
Ja, ruf die 112 an und sag, wo wir genau sind.|sep,ind|X1V1K2F1B1V1W1S1R1V1|Ja, ruf die 112 an und sag, wo sind wir genau.|Dolaylı soruda "sind" en sona gider.|Ja, anruf die 112 und sag, wo wir genau sind.|Emirde de "anrufen" bölünür: ruf … an.
Ja, wir müssen ihn ins Verbandbuch eintragen und den Meister informieren.|pro,wo|X1S1V1K1O2F1B1K2F1|Ja, wir müssen es ins Verbandbuch eintragen und dem Meister informieren.|Unfall eril: ihn. "informieren" de Akkusativ ister: den Meister.|Ja, wir müssen ihn im Verbandbuch eintragen und den Meister informiert.|Deftere yazmak yöndür: ins. Sonda da mastar gerekir: informieren.
Bei mehr als drei Tagen muss der Betrieb eine Unfallanzeige schicken.|pd,v2|P5V1S2K2F1|Bei mehr als drei Tage muss der Betrieb eine Unfallanzeige schicken.|"bei" Dativ ister, çoğul -n alır: Tagen.|Bei mehr als drei Tagen der Betrieb muss eine Unfallanzeige schicken.|Öbek 1. sırayı doldurur, ardından fiil gelir: muss der Betrieb.
Ja, der Notausgang ist mit Paletten zugestellt.|pas,pd|X1S2V1P2F1|Ja, der Notausgang ist mit Palette zugestellen.|"mit" + çoğul Dativ: Paletten. sein ile de Partizip gerekir: zugestellt.|Ja, den Notausgang ist mit Paletten zugestellt.|Kapı özne: der Notausgang.
An der Presse fehlt die Schutzeinrichtung. Sie muss sofort stillgelegt werden.|pas,art|O3V1S2S1V1R1F2|An der Presse fehlt der Schutzeinrichtung. Sie muss sofort stillgelegt werden.|Einrichtung dişil (-ung): die.|An der Presse fehlt die Schutzeinrichtung. Sie muss sofort stilllegen werden.|Edilgende Partizip gerekir: stillgelegt.
Ich verstehe den Zeitdruck, aber die Sicherheit geht vor.|sep,akk|S1V1K2B1S2V1F1|Ich verstehe der Zeitdruck, aber die Sicherheit geht vor.|Anlaşılan şey nesne: den Zeitdruck.|Ich verstehe den Zeitdruck, aber die Sicherheit vorgeht.|"vorgehen" ana cümlede bölünür: geht vor.
Sie sollte aktualisiert werden, bevor die Maschine wieder läuft.|pas,neb|S1V1F2B1S2R1V1|Sie sollte aktualisiert werden, bevor die Maschine läuft wieder.|"bevor" cümlesinde "läuft" en sona gider.|Sie sollte aktualisieren werden, bevor die Maschine wieder läuft.|Edilgende Partizip gerekir: aktualisiert.
Dann muss der Bereich als Lärmbereich gekennzeichnet werden.|pas,v2|R1V1S2P2F2|Dann der Bereich muss als Lärmbereich gekennzeichnet werden.|"Dann" 1. sırada, ardından fiil gelir: muss der Bereich.|Dann muss den Bereich als Lärmbereich gekennzeichnet werden.|Edilgen cümlede işaretlenen alan öznedir: der Bereich.
Nein, technische Maßnahmen haben Vorrang vor persönlicher Schutzausrüstung.|vpr,adj|X1S2V1K1P3|Nein, technische Maßnahmen haben Vorrang für persönlicher Schutzausrüstung.|Kalıp "Vorrang haben vor"dur.|Nein, technischen Maßnahmen haben Vorrang vor persönlicher Schutzausrüstung.|Önlemler özne, artikelsiz çoğul: technische.
Man könnte die Säge einhausen, damit weniger Lärm nach außen dringt.|zu,neb|S1V1K2F1B1S2O2V1|Man könnte die Säge einhausen, damit weniger Lärm dringt nach außen.|"damit" cümlesinde "dringt" en sona gider.|Man könnte die Säge einhausen, um weniger Lärm nach außen dringt.|"um … zu" için özne aynı olmalı ve "zu" gerekir. Burada özne Lärm.
Wir brauchen eine Absaugung, weil Staub die Lunge schädigen kann.|neb,art|S1V1K2B1S1K2F1V1|Wir brauchen eine Absaugung, weil Staub kann die Lunge schädigen.|"weil" cümlesinde "kann" en sona gider.|Wir brauchen einen Absaugung, weil Staub die Lunge schädigen kann.|Absaugung dişil (-ung): eine.
Ich möchte im August zwei Wochen Urlaub nehmen.|zei,mod|S1V1Z2Z2K1F1|Ich möchte am August zwei Wochen Urlaub nehmen.|Aylarda "im" kullanılır.|Ich möchte im August zwei Wochen Urlaub genommen.|möchte'den sonra mastar gelir: nehmen.
Leider nicht, weil meine Kinder dann wieder Schule haben.|neb,poss|R1N1B1S2Z1R1K1V1|Leider nicht, weil meine Kinder haben dann wieder Schule.|"weil" cümlesinde "haben" en sona gider.|Leider nicht, weil mein Kinder dann wieder Schule haben.|Kinder çoğul: meine.
Ja. Was muss ich tun, wenn ich krank bin?|neb,fra|X1W1V1S1F1B1S1Y1V1|Ja. Was muss ich tun, wenn ich bin krank?|"wenn" cümlesinde "bin" en sona gider.|Ja. Was ich muss tun, wenn ich krank bin?|Soruda fiil özneden önce gelir: muss ich.
Verstanden, ich melde mich dann sofort bei Ihnen.|ref,pd|X1S1V1H1R1R1P2|Verstanden, ich melde dann sofort bei Ihnen.|"sich melden" (haber vermek) dönüşlüdür, "mich" gerekir.|Verstanden, ich melde mich dann sofort bei Sie.|"bei" Dativ ister: Ihnen.
Ja, die Sonne scheint. Ist dieser Platz noch frei?|art|X1S2V1V1S2R1Y1|Ja, die Sonne scheint. Ist diese Platz noch frei?|Platz eril: dieser Platz.|Ja, der Sonne scheint. Ist dieser Platz noch frei?|Sonne dişil: die Sonne.
Ja, ich gehe gern im Park spazieren.|sep,wo|X1S1V1R1O2F1|Ja, ich gehe gern in den Park spaziere.|"spazieren" sonda mastar kalır. Parkın içinde dolaşırken "im Park" denir.|Ja, ich spazieren gehe gern im Park.|İki fiil yan yana durmaz: gehe … spazieren.
Wie viele Enten gibt es hier?|fra,plu|W3V1S1O1|Wie viel Ente gibt es hier?|Sayılabilen çoğul için "wie viele" kullanılır.|Wie viele Enten geben es hier?|"es gibt" hep tekil kalır.
Vielleicht. Trägt er ein rotes Halsband?|adj,unr|R1V1S1K3|Vielleicht. Trägt er einen rotes Halsband?|Halsband nötr: ein. "einen" eril içindir.|Vielleicht. Tragt er ein rotes Halsband?|Ünlü değişir: er trägt.
Ich glaube, er ist zum Spielplatz gelaufen.|per,pd|S1V1S1V1O2F1|Ich glaube, er hat zum Spielplatz gelaufen.|Koşup gitmek yer değiştirmedir: ist gelaufen.|Ich glaube, er ist zur Spielplatz gelaufen.|Spielplatz eril: zu dem = zum.
Natürlich helfe ich Ihnen. Rufen wir ihn zusammen!|dat,akk|R1V1S1D1V1S1K1R1|Natürlich helfe ich Sie. Rufen wir ihn zusammen!|"helfen" Dativ ister: Ihnen.|Natürlich helfe ich Ihnen. Rufen wir ihm zusammen!|"rufen" Akkusativ ister: ihn.
Gern geschehen! Darf ich ihn streicheln?|akk,ric|X2V1S1K1F1|Gern geschehen! Darf ich ihm streicheln?|"streicheln" Akkusativ ister: ihn.|Gern passiert! Darf ich ihn streicheln?|"passieren" başa gelmek demek. Teşekküre "Gern geschehen" denir.
Ja, wo finde ich den Reis?|akk,fra|X1W1V1S1K2|Ja, wo finde ich der Reis?|Bulduğun pirinç nesne: den Reis.|Ja, wo ich finde den Reis?|Soruda fiil özneden önce gelir: finde ich.
Danke! Und haben Sie auch frisches Brot?|adj,kon|X1B1V1S1R1K2|Danke! Und haben Sie auch frische Brot?|Brot nötr ve artikel yok, eki sıfat taşır: frisches.|Danke! Und hast Sie auch frisches Brot?|"Sie" ile "haben" kullanılır.
Super, dann nehme ich zwei Flaschen.|v2,plu|X1R1V1S1K2|Super, dann ich nehme zwei Flaschen.|"dann" 1. sırada, ardından fiil gelir: nehme ich.|Super, dann nehme ich zwei Flasche.|İki şişe çoğul: Flaschen.
Nein, aber ich brauche bitte eine Tüte.|akk,kon|X1B1S1V1X1K2|Nein, aber ich brauche bitte einen Tüte.|Tüte dişil: eine.|Nein, aber ich brauchen bitte eine Tüte.|ich ile "brauche" olur.
Moment, der Käse war doch im Angebot.|akk,sh|X1S2V1R1P2|Moment, den Käse war doch im Angebot.|Peynir özne: der Käse.|Moment, der Käse hat doch im Angebot.|"im Angebot" "sein" ile söylenir.
Kein Problem. Kann ich mit Karte zahlen?|mod,fra|X2V1S1P2F1|Kein Problem. Kann ich mit Karte gezahlt?|Modal fiilden sonra mastar gelir: zahlen.|Kein Problem. Ich kann mit Karte zahlen?|Evet/hayır sorusu fiille başlar: Kann ich.
Ja, bitte, falls ich etwas umtauschen muss.|neb,mod|X2B1S1K1F1V1|Ja, bitte, falls ich muss etwas umtauschen.|"falls" cümlesinde "muss" en sona gider.|Ja, bitte, falls etwas ich umtauschen muss.|Özne "ich" bağlaçtan hemen sonra gelir.
Ich brauche etwas gegen Husten und Halsschmerzen.|pa|S1V1K1P4|Ich brauche etwas für Husten und Halsschmerzen.|"für" için demek. Hastalığa karşı "gegen" kullanılır.|Ich brauche etwas gegen dem Husten und Halsschmerzen.|"gegen" Akkusativ ister ve hastalık adı genelde artikelsizdir.
Seit vorgestern, aber Fieber habe ich keins.|zei,v2|Z2B1K1V1S1K1|Seit vorgestern, aber Fieber ich habe keins.|"Fieber" öne alınınca ardından fiil gelir: habe ich.|Vor vorgestern, aber Fieber habe ich keins.|"vor" -önce demek. Ne zamandan beri "seit" ile söylenir.
Nein. Wie oft muss ich ihn einnehmen?|pro,mod|X1W2V1S1K1F1|Nein. Wie oft muss ich es einnehmen?|Saft eril: ihn.|Nein. Wie oft muss ich ihn nehme ein?|Modal fiilden sonra "einnehmen" birleşik mastar kalır.
Vielen Dank! Was kostet der Saft?|kon,akk|X2W1V1S2|Vielen Dank! Was kosten der Saft?|Şurup tekil: kostet.|Vielen Dank! Was kostet den Saft?|Fiyatı olan şey öznedir: der Saft.
Ja, mein Arzt hat es mir heute ausgestellt.|dat,per|X1S2V1K1D1Z1F1|Ja, mein Arzt hat es mich heute ausgestellt.|Bana yazdı: Dativ, mir.|Ja, mein Arzt ist es mir heute ausgestellt.|"ausstellen" nesne alır ve "haben" ile kurulur.
Gut, dann hole ich es morgen ab.|pro,sep|X1R1V1S1K1Z1F1|Gut, dann hole ich ihn morgen ab.|Medikament nötr: es.|Gut, dann abhole ich es morgen.|"abholen" bölünür: hole … ab.
Ja, darf man danach Auto fahren?|mod|X1V1S1Z1K1F1|Ja, darf man danach Auto fahrt?|Modal fiilden sonra mastar gelir: fahren.|Ja, muss man danach Auto fahren?|"muss" zorunluluk bildirir. İzin "darf" ile sorulur.
Ja, ich brauche ein Girokonto für mein Gehalt.|art,pa|X1S1V1K2P3|Ja, ich brauche einen Girokonto für mein Gehalt.|Konto nötr: ein.|Ja, ich brauche ein Girokonto für meinem Gehalt.|"für" Akkusativ ister. Gehalt nötr: mein.
Hier, bitte. Kostet das Konto monatliche Gebühren?|adj,kon|O1X1V1S2K2|Hier, bitte. Kostet das Konto monatlichen Gebühren?|Artikelsiz çoğul Akkusativ'de sıfat -e alır: monatliche.|Hier, bitte. Kosten das Konto monatliche Gebühren?|Hesap tekil: kostet.
Prima. Wann bekomme ich die Karte und die Geheimzahl?|fra,akk|X1W1V1S1K5|Prima. Wann ich bekomme die Karte und die Geheimzahl?|Soruda fiil özneden önce gelir: bekomme ich.|Prima. Wann bekomme ich der Karte und die Geheimzahl?|Karte dişil: die. "der Karte" Dativ olurdu.
Alles klar. Wo muss ich unterschreiben?|mod,fra|X2W1V1S1F1|Alles klar. Wo muss ich unterschrieben?|Modal fiilden sonra mastar gelir: unterschreiben.|Alles klar. Wohin muss ich unterschreiben?|"wohin" yön sorar. İmza yeri "wo" ile sorulur.
Zwei Karten für den Krimi um acht, bitte.|pa,plu|K2P3Z2X1|Zwei Karten für der Krimi um acht, bitte.|"für" Akkusativ ister: den Krimi.|Zwei Karte für den Krimi um acht, bitte.|İki bilet çoğul: Karten.
Lieber hinten in der Mitte.|wo,kom|R1O1O3|Lieber hinten in die Mitte.|"in die Mitte" ortaya doğru demek. Oturulan yer Dativ: in der Mitte.|Mehr gern hinten in der Mitte.|"gern"in karşılaştırması "lieber"dir.
Hier, bitte. Hat der Film Untertitel?|akk,sh|O1X1V1S2K1|Hier, bitte. Hat den Film Untertitel?|Film özne: der Film.|Hier, bitte. Ist der Film Untertitel?|Altyazıya sahip olmak "haben" ile söylenir.
Ja, einmal Popcorn und zwei Wasser.|plu|X1R1K1B1K2|Ja, einmal Popcorn und zwei Wassers.|Siparişte içecek ölçü gibi sayılır: zwei Wasser. "Wassers" Genitiv'dir.|Ja, eine Popcorn und zwei Wasser.|Popcorn nötr. Sayı belirtirken "einmal" denir.
Mir ist im Zug das Handy gestohlen worden.|pas,dat|D1V1O2S2F2|Ich bin im Zug das Handy gestohlen worden.|Telefon çalındı, ben değil. Etkilenen kişi Dativ olur: mir.|Mir ist im Zug das Handy gestohlen geworden.|Edilgen Perfekt'te ge- düşer: worden.
Kurz bevor ich eingestiegen bin, also gegen neun Uhr.|neb,per|R1B1S1F1V1R1Z3|Kurz bevor ich bin eingestiegen, also gegen neun Uhr.|"bevor" cümlesinde "bin" en sona gider.|Kurz nachdem ich eingestiegen bin, also gegen neun Uhr.|"nachdem" -dikten sonra demek. Binmeden önceyi anlatıyorsun.
Ja, ein Mann, der die ganze Zeit neben mir stand.|rel|X1S2J1Z3O2V1|Ja, ein Mann, den die ganze Zeit neben mir stand.|Yanında duran adam ilgi cümlesinin öznesi: der.|Ja, ein Mann, der stand die ganze Zeit neben mir.|İlgi cümlesinde "stand" en sona gider.
Könnte ich eine Kopie für die Versicherung bekommen?|pa,kj|V1S1K2P3F1|Könnte ich eine Kopie für der Versicherung bekommen?|"für" Akkusativ ister. Versicherung dişil: die.|Könnte ich eine Kopie für die Versicherung bekomme?|Modal fiilden sonra mastar gelir: bekommen.
Nach Köln, hin und zurück, bitte.|ort|O2R3X1|Zu Köln, hin und zurück, bitte.|"zu" kişi ya da binaya gidişte kullanılır. Şehre "nach" denir.|In Köln, hin und zurück, bitte.|"in" şehirde bulunmayı anlatır. Gidiş için "nach" gerekir.
Am Samstagmorgen, und zurück am Sonntagabend.|zei|Z2B1R1Z2|Im Samstagmorgen, und zurück im Sonntagabend.|Gün ve gün bölümünde "am" kullanılır. "im" aylar içindir.|Um Samstagmorgen, und zurück um Sonntagabend.|"um" saat içindir.
Wie viel Zeit habe ich zum Umsteigen?|fra,zu|W3V1S1P2|Wie viel Zeit habe ich zu Umsteigen?|İsimleşen fiil artikel ister: zu dem = zum.|Wie viele Zeit habe ich zum Umsteigen?|Zeit sayılamaz: wie viel.
Und was passiert, wenn der Zug Verspätung hat?|neb,sh|B1W1V1B1S2K1V1|Und was passiert, wenn der Zug hat Verspätung?|"wenn" cümlesinde "hat" en sona gider.|Und was passiert, wenn der Zug ist Verspätung?|Gecikmek "Verspätung haben" kalıbıyla söylenir.
Eigentlich war es Zufall, aber inzwischen fühle ich mich hier wohl.|v2,ref|R1V1S1Y1B1Z1V1S1H1O1F1|Eigentlich es war Zufall, aber inzwischen fühle ich mich hier wohl.|"Eigentlich" 1. sırada, ardından fiil gelir.|Eigentlich war es Zufall, aber inzwischen fühle ich hier wohl.|"sich wohlfühlen" dönüşlüdür, "mich" gerekir.
Am schwierigsten war es, die Behörden zu verstehen.|zu,kom|Y2V1S1K2F2|Am schwierigsten war es, die Behörden verstehen.|"Es war …" yapısından sonra "zu" gerekir.|Am schwierigste war es, die Behörden zu verstehen.|En üstünlük "am …sten" ile kurulur: schwierigsten.
Man sollte keine Angst haben, Fehler zu machen.|zu,neg|S1V1K2F1K1F2|Man sollte kein Angst haben, Fehler zu machen.|Angst dişil: keine.|Man sollte keine Angst haben, Fehler machen.|"Angst haben"dan sonra "zu" gerekir.
Gern, solange mein Nachname nicht genannt wird.|pas,neb|R1B1S2N1F1V1|Gern, solange mein Nachname wird nicht genannt.|"solange" cümlesinde "wird" en sona gider.|Gern, solange mein Nachname nicht genannt worden.|"worden" tek başına olmaz. Süren edilgen: genannt wird.
Er macht komische Geräusche, wenn ich bremse.|pro,neb|S1V1K2B1S1V1|Er macht komische Geräusche, wenn bremse ich.|"wenn" cümlesinde fiil en sonda, özne önde olur.|Es macht komischen Geräusche, wenn ich bremse.|Wagen eril: er. Artikelsiz çoğul da -e alır: komische.
Ich glaube, vor zwei Jahren.|zei|S1V1Z3|Ich glaube, seit zwei Jahren.|"seit" hâlâ süren durum içindir. Bitmiş bir olay "vor" ile anlatılır.|Ich glaube, vor zwei Jahre.|"vor" + çoğul Dativ: Jahren.
Wie lange wird die Reparatur dauern?|fut,fra|W2V1S2F1|Wie lange wird die Reparatur gedauert?|Gelecek zamanda mastar gelir: dauern.|Wie lange die Reparatur wird dauern?|Soruda fiil özneden önce gelir: wird die Reparatur.
Gut. Machen Sie mir bitte vorher einen Kostenvoranschlag.|dat,akk|X1V1S1D1X1Z1K2|Gut. Machen Sie mich bitte vorher einen Kostenvoranschlag.|Bana hazırlayın: Dativ, mir.|Gut. Machen Sie mir bitte vorher ein Kostenvoranschlag.|Voranschlag eril ve nesne: einen.
Ich habe mehrere Jahre in der Industrie gearbeitet und lerne seit einem Jahr Deutsch.|per,pd|S1V1Z2O3F1B1V1Z3K1|Ich habe mehrere Jahre in der Industrie gearbeitet und lerne seit ein Jahr Deutsch.|"seit" Dativ ister: einem Jahr.|Ich bin mehrere Jahre in der Industrie gearbeitet und lerne seit einem Jahr Deutsch.|Çalışmak yer değiştirme değildir: habe gearbeitet.
Weil mich die Aufgabe interessiert und ich mich weiterentwickeln möchte.|neb,akk|B1K1S2V1B1S1H1F1V1|Weil die Aufgabe interessiert mich und ich möchte mich weiterentwickeln.|"weil" cümlesinde iki fiil de sona gider.|Weil mir die Aufgabe interessiert und ich mich weiterentwickeln möchte.|"interessieren" Akkusativ ister: mich.
Manchmal bin ich zu genau, aber ich arbeite daran.|v2,vpr|Z1V1S1Y2B1S1V1P1|Manchmal ich bin zu genau, aber ich arbeite daran.|"Manchmal" 1. sırada, ardından fiil gelir: bin ich.|Manchmal bin ich zu genau, aber ich arbeite darauf.|"arbeiten an" (üzerinde çalışmak): daran.
Ja, wie sieht ein typischer Arbeitstag bei Ihnen aus?|sep,adj|X1W1V1S3P2F1|Ja, wie sieht ein typische Arbeitstag bei Ihnen aus?|Tag eril ve özne: ein typischer.|Ja, wie aussieht ein typischer Arbeitstag bei Ihnen?|"aussehen" bölünür: sieht … aus.
Wirklich? Wann wurde sie gebaut?|pas,pro|X1W1V1S1F1|Wirklich? Wann wurde es gebaut?|Kirche dişil: sie.|Wirklich? Wann hat sie gebaut?|Kilise inşa etmez, inşa edilir: edilgen, wurde.
Darf ich hier drinnen Fotos machen?|mod|V1S1O2K1F1|Darf ich hier drinnen Fotos mache?|Modal fiilden sonra mastar gelir: machen.|Muss ich hier drinnen Fotos machen?|"muss" zorunda mıyım diye sorar. İzin "darf" ile istenir.
Kostet das Konzert Eintritt?|art,kon|V1S2K1|Kostet der Konzert Eintritt?|Konzert nötr: das.|Kosten das Konzert Eintritt?|Konser tekil: kostet.
Ich hätte gern vier Brötchen und eine Brezel.|plu,art|S1V1R1K5|Ich hätte gern vier Brötchens und eine Brezel.|-chen ile biten isimler çoğulda değişmez.|Ich hätte gern vier Brötchen und einen Brezel.|Brezel dişil: eine.
Ja, ein Vollkornbrot, bitte geschnitten.|art,par|X1K2X1F1|Ja, einen Vollkornbrot, bitte geschnitten.|Brot nötr: ein.|Ja, ein Vollkornbrot, bitte geschneidet.|"schneiden" düzensizdir: geschnitten.
Hier sind zehn Euro.|plu|O1V1S2|Hier ist zehn Euros.|"zehn" çoğul: sind. Tutarda Euro ek almaz.|Hier sind zehn Euros.|Fiil doğru ama Euro tutarda -s almaz.
Danke, ebenfalls!|ric|X2|Danke, gleich!|"gleich" birazdan ya da aynı demek. Karşılık için "gleichfalls" ya da "ebenfalls" denir.|Danke, bitte!|"bitte" teşekküre karşılıktır, iyi dileğe değil.
Ja, einen spannenden Krimi, der nicht zu schwer ist.|adj,rel|X1K3J1N1Y2V1|Ja, ein spannenden Krimi, der nicht zu schwer ist.|Krimi eril ve istenen nesne: einen.|Ja, einen spannenden Krimi, den nicht zu schwer ist.|Zor olmayan şey ilgi cümlesinin öznesi: der.
Worum geht es in dem Buch?|vpr,wo|W1V1S1O3|Warum geht es in dem Buch?|"warum" neden demek. Konu "worum geht es" ile sorulur.|Worum geht es in das Buch?|Kitabın içinde: yer, Dativ: in dem Buch.
Das klingt interessant! Ich nehme es.|pro,adj|S1V1Y1S1V1K1|Das klingt interessant! Ich nehme ihn.|Buch nötr: es.|Das klingt interessantes! Ich nehme es.|"klingen"den sonra sıfat ek almaz.
Nein, geht es auch ohne Termin?|pa,kon|X1V1S1R1P2|Nein, geht es auch ohne einem Termin?|"ohne" Akkusativ ister ve burada artikelsiz kullanılır.|Nein, gehst es auch ohne Termin?|"es" ile "geht" olur. "gehst" du biçimidir.
An den Seiten kurz, oben bitte etwas länger.|wo,kom|O3Y1O1X1R1Y1|An die Seiten kurz, oben bitte etwas länger.|Yanlardaki saç, yer: Dativ, an den Seiten.|An den Seiten kurz, oben bitte etwas langer.|"lang" karşılaştırmada nokta alır: länger.
Ja, aber nur ein bisschen.|neg|X1B1R3|Ja, aber nur ein bisschens.|"ein bisschen" hiç değişmez.|Ja, aber nur einen bisschen.|Kalıpta "einen" olmaz, hep "ein bisschen".
Ja, es sieht super aus! Was bekommen Sie?|sep|X1S1V1Y1F1W1V1S1|Ja, es sieht super! Was bekommen Sie?|Ön ek "aus" unutulmuş. "aussehen" görünmek demektir.|Ja, es aussieht super! Was bekommen Sie?|"aussehen" bölünür: sieht … aus.
Für den Geburtstag einer alten Dame.|pa,gen|P3G3|Für dem Geburtstag einer alten Dame.|"für" Akkusativ ister: den Geburtstag.|Für den Geburtstag eine alte Dame.|"Yaşlı bir hanımın" Genitiv ister: einer alten Dame.
Ich glaube, sie mag gelbe Tulpen am liebsten.|adj,kom|S1V1S1V1K2R2|Ich glaube, sie mag gelben Tulpen am liebsten.|Artikelsiz çoğul Akkusativ'de sıfat -e alır.|Ich glaube, sie mag gelbe Tulpen am gernsten.|"gern" düzensizdir: am liebsten.
Nicht mehr als zwanzig Euro.|kom|N1R2K2|Nicht mehr wie zwanzig Euro.|Farkta "als" kullanılır, "wie" eşitlikte.|Nicht viel als zwanzig Euro.|"-den fazla" için "mehr" gerekir.
Zwei Kugeln, bitte: Vanille und Erdbeere.|plu|K2X1K3|Zwei Kugel, bitte: Vanille und Erdbeere.|İki top çoğul: Kugeln.|Zwei Kugelns, bitte: Vanille und Erdbeere.|Çoğul eki yalnız -n, üstüne -s gelmez.
In der Waffel, bitte.|wo|O3X1|In die Waffel, bitte.|"in die" yön bildirir. Dondurma külahın içinde: in der.|Im Waffel, bitte.|"im" eril ve nötr içindir. Waffel dişil.
Nein danke, ohne Sahne.|neg|X2P2|Nein danke, kein Sahne.|"kein" kremayı yok sayar ve burada zaten "keine" olurdu. -siz için "ohne" denir.|Nein danke, nicht Sahne.|"nicht" ismin önünde -siz anlamı vermez.
Ich, bitte. Fünfhundert Gramm Hackfleisch.|pro,plu|S1X1K3|Mich, bitte. Fünfhundert Gramm Hackfleisch.|Sıra bende derken özne biçimi kullanılır: ich.|Ich, bitte. Fünfhundert Gramms Hackfleisch.|Ölçü birimleri çoğul ek almaz: 500 Gramm.
Vom Rind, bitte. Ist in der Wurst Schweinefleisch?|wo,pd|P2X1V1O3S1|Vom Rind, bitte. Ist in die Wurst Schweinefleisch?|Sosisin içinde: yer, Dativ: in der Wurst.|Von Rind, bitte. Ist in der Wurst Schweinefleisch?|Kalıp artikelle söylenir: von dem = vom Rind.
Dann nehme ich zehn Scheiben von der Geflügelwurst.|pd,v2|R1V1S1K2P3|Dann nehme ich zehn Scheiben von die Geflügelwurst.|"von" Dativ ister: der Geflügelwurst.|Dann ich nehme zehn Scheiben von der Geflügelwurst.|"dann" 1. sırada, ardından fiil gelir: nehme ich.
Ja, haben Sie diese Schuhe auch in Größe 42?|plu,akk|X1V1S1K2R1P3|Ja, haben Sie dieser Schuhe auch in Größe 42?|Schuhe çoğul: diese.|Ja, haben Sie diese Schuhe auch auf Größe 42?|Beden "in" ile söylenir: in Größe 42.
Kann ich sie anprobieren?|pro,mod|V1S1K1F1|Kann ich ihnen anprobieren?|"ihnen" Dativ. Denenen ayakkabılar nesne: sie.|Kann ich sie anzuprobieren?|Modal fiilden sonra "zu" gelmez.
Der linke drückt ein bisschen. Haben Sie eine Nummer größer?|kom,art|S2V1R2V1S1K2Y1|Der linke drückt ein bisschen. Haben Sie eine Nummer großer?|"groß" karşılaştırmada nokta alır: größer.|Die linke drückt ein bisschen. Haben Sie eine Nummer größer?|Schuh eril: der linke.
Perfekt, die nehme ich.|v2,pro|X1K1V1S1|Perfekt, die ich nehme.|Nesne başta olsa da fiil 2. sıradadır: die nehme ich.|Perfekt, den nehme ich.|Ayakkabılar çoğul: die.
Ich brauche einen Sehtest für den Führerschein.|akk,pa|S1V1K2P3|Ich brauche ein Sehtest für den Führerschein.|Sehtest eril: einen.|Ich brauche einen Sehtest für dem Führerschein.|"für" Akkusativ ister: den Führerschein.
Nein, die Buchstaben sind mir zu klein.|dat,plu|X1S2V1D1Y2|Nein, die Buchstaben sind mich zu klein.|"Bana göre fazla" Dativ ile söylenir: mir zu klein.|Nein, die Buchstaben ist mir zu klein.|Harfler çoğul: sind.
Nicht schlecht, aber das runde steht mir besser.|dat,adj|N1Y1B1S2V1D1R1|Nicht schlecht, aber das runde steht mich besser.|"stehen" yakışmak anlamında Dativ ister: mir.|Nicht schlecht, aber das rund steht mir besser.|Artikelden sonra sıfat ek alır: das runde.
Du bist mein Freund.|kon,sh|S1V1Y2|bin|"bin" yalnız ich ile kullanılır.|ist|"ist" er/sie/es biçimidir.
Er kommt aus Berlin.|kon|S1V1O2|komme|"komme" ich biçimidir.|kommst|"kommst" du biçimidir.
Wo wohnen Sie?|fra|W1V1S1|Wer|"Wer" kim demektir.|Was|"Was" ne demektir.
Wir sind müde.|kon,sh|S1V1Y1|seid|"seid" ihr biçimidir: ihr seid.|ist|"ist" tekildir.
Wie heißt du?|kon|W1V1S1|heiße|"heiße" ich biçimidir.|heißen|"heißen" wir ve Sie biçimidir.
Das ist Frau Krause.|kon,sh|S1V1Y2|sind|"sind" çoğul ya da Sie içindir.|bist|"bist" du biçimidir.
Ich trinke einen Tee.|akk|S1V1K2|ein|"ein" özne biçimi. İçilen çay nesne.|eine|"eine" dişil içindir. Tee eril.
Er hat keinen Hunger.|neg,akk|S1V1K2|kein|"kein" özne biçimi. Hunger burada nesne.|keine|"keine" dişil ve çoğul içindir.
Wir haben keine Milch.|neg,art|S1V1K2|keinen|"keinen" eril içindir. Milch dişil.|kein|"kein" nötr ya da eril özne içindir.
Sie möchte eine Suppe.|mod,kon|S1V1K2|möchten|"möchten" wir, sie (onlar) ve Sie biçimidir.|möchtest|"möchtest" du biçimidir.
Ich nehme den Salat.|akk|S1V1K2|der|"der" özne biçimi. Alınan salata nesne.|das|"das" nötr içindir. Salat eril.
Ich mag das nicht.|neg|S1V1K1N1|kein|"kein" bir isim ister, burada isim yok.|keine|"keine" de isim ister.
Das kostet zehn Euro. (tekil)|kon|S1V1K2|kosten|"kosten" çoğul içindir.|koste|"koste" ich biçimidir.
58 = achtundfünfzig|plu||fünfundachtzig|Bu 85. Almancada önce birler söylenir: fünfundachtzig = 5 ve 80.|achtzehn|Bu 18: achtzehn.
zwei Brote|plu|K2|Brot|"Brot" tekildir.|Broten|"Broten" çoğul Dativ'dir: mit zwei Broten.
drei Tomaten|plu|K2|Tomate|"Tomate" tekildir.|Tomates|-e ile biten dişiller -n alır, -s almaz.
Ich sehe den Mann.|akk|S1V1K2|der|"der" özne biçimidir.|dem|"dem" Dativ'dir. sehen Akkusativ ister.
Die Eier sind frisch.|plu,sh|S2V1Y1|ist|"ist" tekil içindir.|seid|"seid" ihr biçimidir.
Biegen Sie links ab!|imp|V1S1R1F1|Biegst|"Biegst" du biçimidir.|Biege|"Bieg(e)!" du emridir, Sie ile olmaz.
Fahr langsam! (du)|imp|V1R1|Fahrst|Emirde -st düşer.|Fährst|du emrinde nokta da düşer: fahr!
Nimm das! (du)|imp,unr|V1K1|Nehm|e → i değişimi emirde de olur: nimm.|Nimmst|Emirde -st düşer.
Ich gehe zur Bank.|pd,ort|S1V1O2|zum|"zum" = zu dem, eril ve nötr içindir. Bank dişil.|zu|Artikel eksik: zu der = zur.
Wie komme ich zum Bahnhof?|pd,ort|W1V1S1O2|zur|"zur" = zu der, dişil içindir. Bahnhof eril.|zu|Artikel eksik: zu dem = zum.
Er fährt Auto.|unr|S1V1K1|fahrt|"fahrt" ihr biçimidir.|fahre|"fahre" ich biçimidir.
Du darfst hier nicht parken.|mod|S1V1O1N1F1|darf|"darf" ich ve er biçimidir.|dürft|"dürft" ihr biçimidir.
Wir müssen jetzt gehen.|mod|S1V1Z1F1|muss|"muss" tekil: ich, er.|musst|"musst" du biçimidir.
Ich kann schwimmen.|mod|S1V1F1|könne|Modal fiilde ich ek almaz ve ünlü a olur: kann.|kannst|"kannst" du biçimidir.
Er will heute kochen.|mod|S1V1Z1F1|kocht|"kocht" çekimli. Modaldan sonra mastar gelir.|gekocht|"gekocht" Partizip, haben ile kullanılır.
Kannst du mir helfen?|mod,kon|V1S1D1F1|Kann|"Kann" ich ve er içindir.|Können|"Können" wir ve Sie içindir.
Sie möchten (kibar) Kaffee?|mod,ric|S1V1K1|mögt|"mögt" ihr biçimi ve severim anlamında.|möchtest|"möchtest" du biçimidir.
Der Film fängt um acht an.|sep|S2V1Z2F1|auf|"auffangen" yakalamak olur.|ab|"abfangen" önünü kesmek olur.
Wir kaufen am Samstag ein.|sep|S1V1Z2F1|an|"ankaufen" satın almak (toptan, resmî) demek. Alışveriş "einkaufen"dir.|aus|"auskaufen" hepsini satın alıp bitirmek demek.
Ich komme um 7 Uhr an.|zei|S1V1Z3F1|am|"am" gün için kullanılır.|im|"im" ay ve mevsim için kullanılır.
Er arbeitet am Abend.|zei|S1V1Z2|im|"im" ay ve mevsim içindir.|um|"um" saat içindir.
Im Juli habe ich Urlaub.|zei|Z2V1S1K1|Am|"Am" gün ve tarih içindir.|Um|"Um" saat içindir.
Wann stehst du auf?|sep,fra|W1V1S1F1|stehe|"stehe" ich biçimidir.|aufstehst|Ana cümlede ön ek ayrılır: stehst … auf.
Das ist mein Bruder. (benim)|poss|S1V1Y2|meine|Bruder eril. "meine" dişil ve çoğul içindir.|meinen|"meinen" Akkusativ. sein'den sonra Nominativ gelir.
Ich besuche meinen Bruder.|poss,akk|S1V1K2|mein|"mein" özne biçimi. Ziyaret edilen kişi nesne.|meine|"meine" dişil içindir.
Anna liebt ihre Mutter.|poss|S1V1K2|seine|"seine" erkeğin annesi olur.|ihren|"ihren" eril Akkusativ. Mutter dişil.
Peter liebt seine Mutter.|poss|S1V1K2|ihre|"ihre" kadının annesi olur.|seinen|"seinen" eril Akkusativ. Mutter dişil.
Sie trägt eine rote Bluse.|art,akk|S1V1K3|einen|"einen" eril içindir.|ein|"ein" nötr ya da eril özne içindir.
Er trägt eine Brille.|unr|S1V1K2|tragt|"tragt" ihr biçimidir.|trage|"trage" ich biçimidir.
Meine Augen tun weh.|plu,kon|S2V1F1|tut|"tut" tekildir.|tust|"tust" du biçimidir.
Trink viel Wasser! (du)|imp|V1K2|Trinkst|Emirde -st düşer.|Trinken|"Trinken Sie!" resmî emir olur.
Du sollst im Bett bleiben.|mod|S1V1O2F1|soll|"soll" ich ve er içindir.|sollt|"sollt" ihr biçimidir.
Ich habe Fieber. Der Arzt hilft mir.|dat,pro|S1V1K1S2V1D1|mich|"mich" Akkusativ. helfen Dativ ister.|ich|"ich" özne biçimidir.
Kennst du ihn? (onu, erkek)|akk,pro|V1S1K1|er|"er" özne biçimidir.|ihm|"ihm" Dativ. kennen Akkusativ ister.
Ich rufe dich an. (seni)|akk,pro|S1V1K1F1|dir|"dir" Dativ. anrufen Akkusativ ister.|du|"du" özne biçimidir.
Ich habe lange geschlafen.|par|S1V1R1F1|geschlaft|"schlafen" düzensizdir, -en alır.|schlafen|Bu mastar. haben'in yanında Partizip gerekir.
Hast du das Buch gelesen?|par|V1S1K2F1|gelest|"lesen" düzensizdir, -en alır.|geliest|Ünlü değişimi yalnız du/er biçiminde olur: er liest.
Er hat mir eine Mail geschickt.|par|S1V1D1K2F1|geschicken|"schicken" düzenlidir, sonuna -t gelir.|schickt|ge- eksik.
Wir haben ihn gefunden.|par|S1V1K1F1|gefindet|"finden" düzensizdir: i → u.|gefand|"fand" Präteritum. Partizip "gefunden".
Sie hat gestern angerufen.|par,sep|S1V1Z1F1|geanrufen|ge- ön ekten sonra girer: an-ge-rufen.|anruft|Bu çekimli biçim, Partizip değil.
Ich habe Deutsch studiert.|par|S1V1K1F1|gestudiert|-ieren fiilleri ge- almaz.|studieren|Bu mastar.
Wir sind nach Rom geflogen.|per|S1V1O2F1|haben|Uçmak yer değiştirmedir, "haben" olmaz.|seid|"seid" ihr biçimidir.
Sie hat ein Eis gegessen.|per|S1V1K2F1|ist|essen nesne alır, yer değiştirme yoktur.|bin|"bin" ich biçimi ve sein, ikisi de uymaz.
Wann bist du aufgestanden?|par,sep|W1V1S1F1|geaufstanden|ge- ön ekten sonra girer.|aufgesteht|"stehen" düzensizdir: gestanden.
Er ist zu Hause geblieben.|par|S1V1O2F1|gebleibt|"bleiben" düzensizdir: ei → ie, -en.|bleiben|Bu mastar.
Was ist passiert?|par|W1V1F1|gepassiert|-ieren fiilleri ge- almaz.|passieren|Bu mastar.
Ich bin zu schnell gefahren.|per|S1V1R2F1|habe|Araçla gitmek yer değiştirmedir: sein.|ist|"ist" er/sie biçimidir.
Ich fahre mit dem Zug.|pd|S1V1P3|den|"den" Akkusativ. mit Dativ ister.|der|"der" özne biçimi, Zug ile Dativ'de "dem" olur.
Sie kommt aus der Schweiz.|pd,ort|S1V1O3|die|"die" değişmemiş biçim. aus Dativ ister.|dem|"dem" eril ve nötr içindir. Schweiz dişil.
Das Buch gefällt ihr.|dat,pro|S2V1D1|sie|"sie" özne ya da Akkusativ. gefallen Dativ ister.|ihren|"ihren" iyelik biçimidir, zamir değildir.
Er wohnt bei seinen Eltern.|pd,plu|S1V1P3|seine|"seine" değişmemiş biçim. bei Dativ ister.|seinem|"seinem" tekil içindir. Eltern çoğul.
Ich danke dir.|dat,pro|S1V1D1|dich|"dich" Akkusativ. danken Dativ ister.|du|"du" özne biçimidir.
Seit einer Woche regnet es.|zei,pd|Z3V1S1|eine|"eine" değişmemiş biçim. seit Dativ ister.|einem|"einem" eril ve nötr içindir. Woche dişil.
Das Auto steht vor dem Haus.|wo|S2V1O3|das|"das" yön olurdu. Araba duruyor.|den|"den" eril Akkusativ. Haus nötr.
Ich stelle das Auto vor das Haus.|wo|S1V1K2O3|dem|"dem" yer bildirir. Burada koyma hareketi var.|den|"den" eril içindir. Haus nötr.
Wir gehen ins Kino.|wo,ort|S1V1O2|im|"im" sinemada demek. Gidiş için "ins" gerekir.|in|Artikel eksik: in das = ins.
Er ist im Kino.|wo|S1V1O2|ins|"ins" sinemaya demek. Zaten orada.|am|"am" yanında demek. İçinde ise "im".
Das Buch liegt auf dem Tisch.|wo|S2V1O3|legt|"legt" koyar demek, bir kişi ister.|legen|"legen" hem koymak hem çoğul biçim.
Sie sitzt zwischen ihren Freunden.|wo,plu|S1V1O3|ihre|"ihre" yön olurdu. Oturuyor, yer bildirir.|ihrem|"ihrem" tekil içindir. Freunde çoğul.
Ich bleibe hier, weil es regnet.|neb|S1V1O1B1S1V1|regnen|Mastar çekilmemiş biçim. es ile -t alır.|regent|Yazımı yanlış: regnen → es regnet.
Er sagt, dass er keine Zeit hat.|neb|S1V1B1S1K2V1|haben|"haben" çoğul ya da mastar biçimidir.|habe ich|Özne zaten "er". İkinci bir özne ve ich biçimi gelmez.
Wenn du willst, gehen wir.|neb,v2|B1S1V1V1S1|wir gehen|Yan cümleden hemen sonra fiil gelir, özne değil.|geht|"geht" wir ile uyuşmaz.
Sie ist müde, denn sie hat viel gearbeitet.|obw,neb|S1V1Y1B1S1V1R1F1|weil|"weil" fiili sona atardı: weil sie viel gearbeitet hat.|dass|"dass" -dığını demektir, neden bildirmez.
Ich weiß nicht, ob er kommt.|ind|S1V1N1B1S1V1|wenn ob|İki bağlaç yan yana olmaz.|denn|"denn" çünkü demektir.
Es tut mir leid, dass ich zu spät bin.|neb|S1V1D1F1B1S1Y2V1|das|"das" artikel ya da "bu" demektir. Bağlaç çift s ile yazılır.|denn|"denn" sonrası fiil 2. sırada olurdu. Burada fiil sonda.
Berlin ist größer als Bonn.|kom|S1V1Y1P2|großer|Tek heceli sıfatlarda çoğu kez nokta gelir: größer.|am größten|"am größten" en büyük demek. "als" iki şeyi karşılaştırır.
Er ist der beste Spieler.|kom,adj|S1V1Y3|besser|"besser" daha iyi demek. "der" ile en üstünlük kurulur.|gutste|"gut" düzensizdir: gut, besser, best-.
Tee ist nicht so teuer wie Wein.|kom|S1V1N1Y2P2|als|"als" farkta kullanılır.|denn|"denn" çünkü demektir.
Ich schlafe heute länger.|kom|S1V1Z1R1|langer|Karşılaştırmada nokta gelir: länger.|mehr lang|Almanca "mehr" ile değil -er ile kurar.
Das ist am einfachsten.|kom|S1V1Y2|einfachst|"am" yanında -sten olur, -st yetmez.|einfacher|"einfacher" daha kolay demek, "am" ile olmaz.
Dieses Auto kostet mehr.|kom|S2V1R1|vieler|"viel" düzensizdir: viel, mehr, am meisten.|mehrer|"mehr" zaten karşılaştırma, ek almaz.
Ich suche einen warmen Mantel.|adj,akk|S1V1K3|warmer|"warmer" özne biçimi. Aranan palto nesne.|warme|Eril Akkusativ'de sıfat -en alır.
Das ist ein kleines Kind.|adj|S1V1Y3|kleine|"ein" cinsiyeti göstermez. Nötr eki -es sıfata gelir.|kleiner|"-er" eril içindir.
Die neuen Schuhe sind schön.|adj,plu|S3V1Y1|neue|"die" ile çoğulda sıfat -en alır, -e değil.|neuer|"-er" bu biçimde olmaz.
Sie wohnt in einem alten Haus.|adj,wo|S1V1O4|altes|"-es" Nominativ/Akkusativ'dir. Burada Dativ var.|altem|Artikel zaten -em taşıyor, sıfat -en alır.
Er hat kurze Haare.|adj|S1V1K2|kurzen|Artikel yok, eki "die" gibi sıfat taşır: -e.|kurzer|"-er" çoğul Genitiv olurdu.
Mit freundlichen Grüßen|adj,pd|P3|freundliche|"mit" Dativ ister: -en.|freundlicher|"-er" dişil Dativ olurdu. Grüße çoğul.
Als ich jung war, spielte ich Fußball.|als,pra|B1S1Y1V1V1S1K1|bin|"bin" şimdiki zaman. als geçmişi anlatır.|wäre|"wäre" hayal bildirir.
Wir hatten keine Zeit.|pra|S1V1K2|hätten|"hätten" hayal bildirir: olsaydı.|haben gehabt|İki yardımcı fiil gerekmez ve sırası da bozuk.
Sie musste gestern arbeiten.|pra,mod|S1V1Z1F1|müsste|"müsste" gerekirdi anlamında, hayal ya da tahmin bildirir.|gemusst|"gemusst" Partizip, tek başına yüklem olmaz.
Freust du dich auf morgen?|ref|V1S1H1P2|sich|"sich" er/sie/Sie içindir.|dir|"dir" Dativ. sich freuen Akkusativ ister.
Wenn ich Zeit habe, lese ich.|als|B1S1K1V1V1S1|Als|"als" geçmişte tek olay içindir.|Wann|"wann" soru kelimesidir: ne zaman?
Wir treffen uns um acht.|ref|S1V1H1Z2|sich|"sich" er/sie/Sie içindir.|euch|"euch" ihr içindir.
Der Kuchen, den du gebacken hast, ist lecker.|rel|S2J1S1F1V1V1Y1|der|"der" özne olurdu. Pişiren sensin, kek nesne.|dem|"dem" Dativ. backen Akkusativ ister.
Die Frau, der ich danke, ist nett.|rel,dat|S2J1S1V1V1Y1|die|"die" özne ya da Akkusativ. danken Dativ ister.|den|"den" eril ya da çoğul biçimdir.
Das Kind, das dort spielt, ist mein Sohn.|rel|S2J1O1V1V1Y2|der|"der" eril içindir. Kind nötr.|dem|"dem" Dativ. Oynayan çocuk özne.
Die Freunde, mit denen ich reise, sind lustig.|rel,pd|S2J2S1V1V1Y1|die|"die" Akkusativ/Nominativ. mit Dativ ister.|den|Çoğul Dativ ilgi zamiri "den" değil "denen"dir.
Der Mann, dessen Auto kaputt ist, wartet.|rel,gen|S2J1S1Y1V1V1|der|"der" özne olurdu. Arabası derken sahiplik var.|dem|"dem" Dativ. Sahiplik için "dessen" gerekir.
Alles, was ich weiß, ist wahr.|rel|S1J1S1V1V1Y1|das|"alles"ten sonra "das" değil "was" gelir.|dass|"dass" bağlaçtır, ilgi zamiri değildir.
Ich würde gern ein Zimmer reservieren.|kj|S1V1R1K2F1|werde|"werde" gelecek zaman: edeceğim.|wurde|"wurde" geçmiş ya da edilgen: oldu.
Hätte ich doch mehr Zeit!|kj|V1S1R1K2|Habe|"Habe" gerçek durum bildirir, dilek değil.|Hatte|"Hatte" geçmiş zaman: vardı.
Wenn er hier wäre, wäre alles gut.|kj|B1S1O1V1V1S1Y1|war|"war" geçmişte gerçek olanı anlatır.|ist|"ist" gerçek ve olası durum içindir.
Du solltest mehr schlafen.|kj,mod|S1V1R1F1|sollst du|İkinci bir "du" gelmez.|solltet|"solltet" ihr biçimidir.
Dürfte ich Sie etwas fragen?|kj,ric|V1S1K1K1F1|Durfte|"Durfte" geçmiş: izinliydim.|Darfte|Böyle bir biçim yok. Kök dürf- olur: dürfte.
Was würdest du an meiner Stelle tun?|kj|W1V1S1P3F1|wirst|"wirst" gelecek zaman.|wurdest|"wurdest" geçmiş zaman: oldun.
Die Tür wird um acht geschlossen.|pas|S2V1Z2F1|ist worden|"worden" sonda olurdu: ist … geschlossen worden.|werden|"werden" çoğul içindir. Tür tekil.
Die Briefe wurden gestern geschickt.|pas,plu|S2V1Z1F1|wurde|"wurde" tekil içindir.|würden|"würden" hayal bildirir.
Das Auto muss repariert werden.|pas,mod|S2V1F2|worden|"worden" yalnız "ist … worden" yapısında olur.|sein geworden|İki fazladan fiil. Modal + Partizip + werden yeter.
Der Dieb ist gefasst worden.|pas|S2V1F2|geworden|"geworden" oldu demek. Edilgende ge- düşer.|werden|"ist" yanında Perfekt gerekir: worden.
Das Buch wurde von Goethe geschrieben.|pas,pd|S2V1P2F1|mit|"mit" araç bildirir: mit dem Computer.|bei|"bei" yanında demek.
Hier wird nicht geraucht.|pas|O1V1N1F1|wurde|Bu geçmiş olurdu. Kural şimdi geçerli.|werden|"werden" çoğul biçim. Öznesiz edilgen tekil kalır.
Er ging nach Hause. (gehen)|pra|S1V1O2|gehte|"gehen" düzensizdir, -te almaz.|gang|"gang" fiil biçimi değildir (der Gang isimdir).
Sie half ihm nicht. (helfen)|pra,dat|S1V1D1N1|helfte|"helfen" düzensizdir, -te almaz.|holf|Ünlü a olur: half. "geholfen"deki o Partizip'tedir.
Wir nahmen den Zug. (nehmen)|pra|S1V1K2|nehmten|"nehmen" düzensizdir, -te almaz.|nahm|"nahm" tekil içindir. wir -en alır.
Das Haus des Mannes|gen|S2G2|dem|"dem" Dativ'dir.|der|"der" dişil ve çoğul Genitiv'dir. Mann eril.
Wegen des Regens blieben wir da.|gen|P3V1S1O1|Weil|"Weil" bağlaçtır, cümle ister, isim değil.|Denn|"Denn" de cümle ister.
Es war einmal ein König.|pra|S1V1Z1S2|wurde|"wurde" oldu demek. Masal "vardı" diye başlar.|wäre|"wäre" hayal bildirir.
Ich habe vergessen, dich anzurufen.|zu,sep|S1V1F1K1F1|zu anrufen|"zu" ön ek ile fiilin arasına girer.|anrufen|"vergessen"den sonra "zu" gerekir.
Er spart, um ein Auto zu kaufen.|zu|S1V1B1K2F2|damit|"damit" özne ve çekimli fiil ister.|für|"für" isim ister: für ein Auto.
Ich mache das Licht an, damit du besser siehst.|zu,neb|S1V1K2F1B1S1R1V1|um|"um" zu ister ve özne aynı olmalı.|dass zu|Böyle bir bağlaç yok.
Es ist verboten, hier zu parken.|zu|S1V1Y1O1F2|parken|"Es ist verboten"den sonra "zu" gerekir.|parkt|"parkt" çekimli biçim, öznesi yok.
Hast du Lust, ins Kino zu gehen?|zu,ort|V1S1K1O2F2|gehen|"Lust haben"dan sonra "zu" gerekir.|gegangen|"gegangen" Partizip.
Er ging, ohne sich zu verabschieden.|zu|S1V1B1H1F2|um|"um" amaç bildirir: vedalaşmak için.|damit|"damit" zu almaz.
Weißt du, wie viel das kostet?|ind|V1S1W2S1V1|ob viel|"ob" soru kelimesiyle birleşmez.|dass|"dass" kesin bilgi içindir. Miktarı soruyorsun.
Ich frage mich, ob das stimmt.|ind|S1V1H1B1S1V1|wenn|"wenn" eğer ya da -dığında demek.|dass|"dass" kesin bilgi içindir.
Er fragt, wann der Zug ankommt.|ind,sep|S1V1W1S2V1|kommt an|Yan cümlede ön ek ayrılmaz.|ankommen|"ankommen" mastar. Zug tekil: ankommt.
Können Sie mir sagen, wo ich Herrn Falk finde?|ind|V1S1D1F1W1S1K2V1|finden|ich ile "finde" olur.|ich finde|Özne zaten var, ikinci "ich" gelmez.
Sie möchte wissen, wie du heißt.|ind|S1V1F1W1S1V1|ob|"ob" evet/hayır sorusu içindir.|was|Almancada isim "wie" ile sorulur, "was" ile değil.
Mich interessiert, ob er wirklich krank ist.|ind|K1V1B1S1R1Y1V1|als|"als" geçmişte bir zamanı anlatır.|wenn|"wenn" eğer ya da -dığında demek.
Obwohl er krank war, kam er.|obw|B1S1Y1V1V1S1|Trotzdem|"Trotzdem"den sonra hemen fiil gelirdi ve cümle orada biterdi.|Deshalb|"Deshalb" bu yüzden demek ve ana cümle kurar.
Ich habe Hunger, deshalb koche ich.|obw,v2|S1V1K1B1V1S1|weil|"weil" fiili sona atardı ve neden bildirirdi. Burada sonuç var.|obwohl|"obwohl" karşıtlık bildirir.
Er spricht nicht nur Deutsch, sondern auch Türkisch.|paar|S1V1N1R1K1B1R1K1|aber|"nicht nur"un eşi "sondern auch"tur.|und|"und" bu çifti kurmaz.
Entweder kommst du, oder ich gehe.|paar|B1V1S1B1S1V1|Weder|"Weder" "noch" ister.|Sowohl|"Sowohl" "als auch" ister.
Es ist teuer. Trotzdem kaufe ich es.|obw,v2|S1V1Y1B1V1S1K1|Obwohl|"Obwohl" fiili sona atar.|Weil|"Weil" neden bildirir ve fiili sona atar.
Ich mag weder Tee noch Kaffee.|paar|S1V1B1K1B1K1|entweder|"entweder" "oder" ister.|sowohl|"sowohl" "als auch" ister.
Nachdem wir gegessen hatten, gingen wir.|pra,neb|B1S1F1V1V1S1|haben gehabt|Böyle ikili geçmiş yazı dilinde kullanılmaz. hatten + Partizip yeter.|waren|essen "haben" ile kurulur.
Bevor du gehst, ruf mich an.|neb,imp|B1S1V1V1K1F1|gehen|du ile -st gerekir.|gegangen|Partizip tek başına yüklem olmaz.
Je länger, desto besser.|paar,kom|B1Y1B1Y1|als|"als" iki şeyi karşılaştırır, "je" ile eşleşmez.|so|"so" "wie" ile eşleşir.
Nächstes Jahr werde ich umziehen.|fut|Z2V1S1F1|würde|"würde" hayal bildirir.|wurde|"wurde" geçmiş: oldu.
Er war schon gegangen, als ich kam.|per,pra|S1V1Z1F1B1S1V1|gehen|Mastar. war'ın yanında Partizip gerekir.|ging|"ging" Präteritum, war ile birleşmez.
Während ich koche, liest er.|neb|B1S1V1V1S1|Bevor dass|İki bağlaç yan yana olmaz.|Seitdem dass|İki bağlaç yan yana olmaz.
Hier ist mein Ausweis.|poss,sh|O1V1S2|Hier bin mein Ausweis.|"bin" ich biçimidir. Kimlik için "ist" gerekir.|Hier ist meine Ausweis.|Ausweis eril: mein.
Entschuldigung, ich bin zu spät.|sh|X1S1V1Y2|Entschuldigung, ich habe zu spät.|Geç kalmak "sein" ile söylenir: zu spät sein.|Entschuldigung, ich ist zu spät.|"ist" er/sie biçimidir.
Nein, das Auto ist von meinem Chef.|pd,art|X1S2V1P3|Nein, der Auto ist von mein Chef.|Auto nötr: das. "von" da Dativ ister: meinem.|Nein, das Auto sind von Chef.|Auto tekil: ist. Chef'in önünde iyelik gerekir.
Das tut mir leid.|dat|S1V1D1F1|Das tut mich leid.|Kalıp Dativ ister: mir.|Das tun mir leid.|"das" tekil: tut.
Nein, ich habe nur Wasser getrunken.|par,per|X1S1V1R1K1F1|Nein, ich habe nur Wasser getrinkt.|"trinken" düzensizdir: getrunken.|Nein, ich bin nur Wasser getrunken.|İçmek yer değiştirme değildir: haben.
Es tut mir leid, ich habe das Schild nicht gesehen.|par,per|S1V1D1F1S1V1K2N1F1|Es tut mir leid, ich habe das Schild nicht geseht.|"sehen" düzensizdir: gesehen.|Es tut mir leid, ich bin das Schild nicht gesehen.|Görmek yer değiştirme değildir: haben.
Weil ich Sie nicht gehört habe.|neb,per|B1S1K1N1F1V1|Weil ich habe Sie nicht gehört.|"weil" cümlesinde "habe" en sona gider.|Weil habe ich Sie nicht gehört.|Özne "weil"den hemen sonra gelir, fiil sonda durur.
Ich fahre zur Werkstatt.|pd,ort|S1V1O2|Ich fahre zum Werkstatt.|"zum" eril ve nötr içindir. Werkstatt dişil.|Ich fahre zu die Werkstatt.|"zu" Dativ ister: zu der = zur.
Nein, ich weiß nicht, wie schnell ich war.|ind|X1S1V1N1W2S1V1|Nein, ich weiß nicht, wie schnell war ich.|Dolaylı soruda "war" en sona gider.|Nein, ich weiß nicht, ob schnell ich war.|"wie schnell" zaten soru öbeği, "ob" gelmez.
Könnten Sie mir bitte sagen, warum?|kj,dat|V1S1D1X1F1W1|Konnten Sie mich bitte sagen, warum?|Kibar rica nokta ister: könnten. Söylenen kişi de Dativ: mir.|Könnten Sie mir bitte gesagt, warum?|Modal fiilden sonra mastar gelir: sagen.
Wenn ich das Schild gesehen hätte, wäre ich langsamer gefahren.|kj,neb|B1S1K2F1V1V1S1R1F1|Wenn ich das Schild gesehen hatte, war ich langsamer gefahren.|Noktasız "hatte" ve "war" gerçek geçmiştir. Olmamış bir şeyi "hätte/wäre" anlatır.|Wenn ich hätte das Schild gesehen, ich wäre langsamer gefahren.|"wenn" cümlesinde "hätte" sona gider, ana cümle de fiille başlar.
Obwohl ich es eilig hatte, war das ein Fehler.|obw,neb|B1S1K1R1V1V1S1Y2|Trotzdem ich es eilig hatte, war das ein Fehler.|"trotzdem" yan cümle kurmaz.|Obwohl ich hatte es eilig, war das ein Fehler.|"obwohl" cümlesinde "hatte" en sona gider.
Ich heiße Deniz.|kon|S1V1Y1
Ich komme aus der Türkei.|ort,kon|S1V1O3
Mein Koffer ist weg!|sh|S2V1Y1
Wie heißen Sie?|kon,fra|W1V1S1
Ich wohne jetzt in Neustadt.|ort,kon|S1V1Z1O2
Ich möchte einen Kaffee, bitte.|akk,mod|S1V1K2X1
Ich trinke Tee ohne Zucker.|neg,pa|S1V1K1P2
Die Rechnung, bitte!|art|K2X1
Haben Sie heute Kuchen?|fra|V1S1Z1K1
Ich habe keinen Hunger.|neg,akk|S1V1K2
Was kostet die alte Uhr?|kon,adj|W1V1S3
Das ist zu teuer!|sh|S1V1Y2
Ich brauche zwei Kilo Kartoffeln.|plu|S1V1K3
Die Äpfel kosten drei Euro.|plu,kon|S2V1K2
Ich kaufe das Gemüse auf dem Markt.|wo|S1V1K2O3
Fahren Sie geradeaus und dann links.|imp|V1S1O1B1R1O1
Wo ist die Bank?|fra|W1V1S2
Die Bank ist neben der Kirche.|wo|S2V1O3
Entschuldigung, wie komme ich zum Bahnhof?|pd,ort|X1W1V1S1O2
Das ist nicht weit.|neg|S1V1N1Y1
Ich muss heute arbeiten.|mod|S1V1Z1F1
Kann ich das Zimmer sehen?|mod|V1S1K2F1
Hier darf man nicht rauchen.|mod|O1V1S1N1F1
Das Zimmer ist klein, aber ruhig.|sh|S2V1Y1B1Y1
Wie hoch ist die Miete?|fra|W2V1S2
Ich stehe um sechs Uhr auf.|sep,zei|S1V1Z3F1
Die Arbeit fängt um halb acht an.|sep,zei|S2V1Z3F1
Ich rufe dich morgen an.|sep,akk|S1V1K1Z1F1
Wie spät ist es?|zei|W2V1S1
Am Montag komme ich immer pünktlich.|v2,zei|Z2V1S1Z1R1
Das ist meine Schwester.|poss|S1V1Y2
Sein Bruder trägt eine Brille.|poss,unr|S2V1K2
Sie hat lange, schwarze Haare.|adj|S1V1K3
Kennen Sie diesen Mann?|akk|V1S1K2
Er trägt einen schwarzen Hut.|adj,akk|S1V1K3
Mein Kopf tut weh.|kon|S2V1F1
Ich soll viel Wasser trinken.|mod|S1V1K2F1
Nehmen Sie die Tablette nach dem Essen!|imp,pd|V1S1K2Z3
Ich bin müde, aber nicht krank.|neg,sh|S1V1Y1B1N1Y1
Sie müssen im Bett bleiben.|mod,wo|S1V1O2F1
Ich habe gestern einen Mann gesehen.|per,par|S1V1Z1K2F1
Hast du den Koffer gefunden?|par,akk|V1S1K2F1
Er hat die Uhr verkauft.|par|S1V1K2F1
Wir haben lange gesprochen.|par|S1V1R1F1
Das habe ich nicht verstanden.|v2,par|K1V1S1N1F1
Er ist mit dem Zug gefahren.|per,pd|S1V1P3F1
Wann bist du gekommen?|per,fra|W1V1S1F1
Zuerst ist sie ins Kino gegangen.|per,v2|R1V1S1O2F1
Was ist gestern passiert?|per|W1V1Z1F1
Wir sind zu Hause geblieben.|per|S1V1O2F1
Ich fahre mit dem Taxi zur Arbeit.|pd,ort|S1V1P3O2
Können Sie mir helfen?|dat,mod|V1S1D1F1
Das Auto gehört meinem Chef.|dat|S2V1D2
Seit einem Monat wohne ich hier.|zei,pd|Z3V1S1O1
Die Stadt gefällt mir sehr.|dat|S2V1D1R1
Die Kamera liegt auf dem Tisch.|wo|S2V1O3
Ich stelle die Lampe neben das Bett.|wo|S1V1K2O3
Das Bild hängt an der Wand.|wo|S2V1O3
Der Mann steht hinter der Tür.|wo|S2V1O3
Leg das Buch bitte in den Schrank!|wo,imp|V1K2X1O3
Ich bin müde, weil ich viel gearbeitet habe.|neb,per|S1V1Y1B1S1R1F1V1
Ich glaube, dass er lügt.|neb|S1V1B1S1V1
Wenn es regnet, bleibe ich zu Hause.|neb,v2|B1S1V1V1S1O2
Ich weiß, dass du recht hast.|neb,sh|S1V1B1S1F1V1
Ruf mich an, wenn du Zeit hast!|neb,imp|V1K1F1B1S1K1V1
Mein Auto ist schneller als dein Auto.|kom|S2V1Y1P3
Er fährt so gut wie ich.|kom|S1V1R2P2
Ich trinke lieber Tee als Kaffee.|kom|S1V1R1K1P2
Das ist der schnellste Wagen der Stadt.|kom,gen|S1V1Y3G2
Am besten fahren wir sofort los.|kom,sep|R2V1S1R1F1
Er trägt einen grauen Anzug.|adj,akk|S1V1K3
Die junge Frau hat ein neues Kleid.|adj|S3V1K3
Der Mann mit dem langen Bart ist nett.|adj,pd|S2P4V1Y1
Das ist ein sehr schönes Auto.|adj|S1V1Y4
Sie sieht heute sehr freundlich aus.|sep|S1V1Z1R2F1
Als ich ein Kind war, wohnte ich in einem Dorf.|als,pra|B1S1Y2V1V1S1O3
Ich freue mich sehr auf das Wochenende.|ref,vpr|S1V1H1R1P3
Früher hatten wir kein Handy.|pra,neg|Z1V1S1K2
Ich konnte gestern nicht schlafen.|pra,mod|S1V1Z1N1F1
Erinnerst du dich an deinen Großvater?|ref,vpr|V1S1H1P3
Das ist der Mann, der mir geholfen hat.|rel,dat|S1V1Y2J1D1F1V1
Das Haus, in dem ich wohne, ist sehr alt.|rel,wo|S2J2S1V1V1Y2
Die Frau, die dort steht, ist meine Chefin.|rel|S2J1O1V1V1Y2
Ich suche ein Dokument, das sehr wichtig ist.|rel|S1V1K2J1Y2V1
Sie müssen das Formular ausfüllen und unterschreiben.|mod|S1V1K2F3
Wenn ich reich wäre, würde ich reisen.|kj,neb|B1S1Y1V1V1S1F1
Könnten Sie mir bitte helfen?|kj,dat|V1S1D1X1F1
Ich hätte gern mehr Zeit.|kj|S1V1R1K2
An deiner Stelle würde ich ablehnen.|kj|P3V1S1F1
Du solltest dich bald entscheiden.|kj,ref|S1V1H1Z1F1
Das Haus wurde vor hundert Jahren gebaut.|pas,zei|S2V1Z3F1
Hier wird ein neues Hotel gebaut.|pas|O1V1S3F1
Die Arbeit muss sofort gestoppt werden.|pas,mod|S2V1R1F2
Auf der Baustelle muss ein Helm getragen werden.|pas,wo|O3V1S2F2
Der Vertrag ist gestern unterschrieben worden.|pas|S2V1Z1F2
Mein Großvater kam 1965 nach Deutschland.|pra,ort|S2V1Z1O2
Er fand Arbeit und blieb zehn Jahre.|pra|S1V1K1B1V1Z2
Die Farbe des Autos war dunkelblau.|gen,pra|S2G2V1Y1
Eines Tages verschwand die Uhr.|gen,pra|Z2V1S2
Sie schrieb einen Artikel über die Geschichte der Stadt.|pra,gen|S1V1K2P3G2
Wir treffen uns, um einen Plan zu machen.|zu,ref|S1V1H1B1K2F2
Ich spreche langsam, damit du mich verstehst.|zu,neb|S1V1R1B1S1K1V1
Es ist wichtig, die Bürger zu informieren.|zu|S1V1Y1K2F2
Er ging, ohne ein Wort zu sagen.|zu|S1V1B1K2F2
Vergiss nicht, mich morgen anzurufen!|zu,imp|V1N1K1Z1F1
Können Sie mir sagen, wo der Aufzug ist?|ind,neb|V1S1D1F1W1S2V1
Ich weiß nicht, ob er noch hier wohnt.|ind|S1V1N1B1S1Z1O1V1
Ich möchte wissen, wann der Zug abfährt.|ind,sep|S1V1F1W1S2V1
Ich frage mich, warum er gelogen hat.|ind,per|S1V1H1W1S1F1V1
Haben Sie bemerkt, dass er seltsam war?|neb|V1S1F1B1S1Y1V1
Obwohl es regnet, sind viele Leute gekommen.|obw,per|B1S1V1V1S2F1
Ich hatte Angst, trotzdem habe ich gesprochen.|obw,v2|S1V1K1B1V1S1F1
Meiner Meinung nach ist das keine gute Idee.|v2,neg|P3V1S1Y3
Das Projekt hat sowohl Vorteile als auch Nachteile.|paar|S2V1B1K1B2K1
Deshalb müssen wir gemeinsam handeln.|obw,v2|R1V1S1R1F1
Nachdem ich angekommen war, verlor ich meinen Koffer.|neb,per|B1S1F1V1V1S1K2
Je mehr ich übe, desto besser spreche ich.|paar,kom|B1R1S1V1B1R1V1S1
Bevor der Zug abfährt, müssen wir ihn finden.|neb,mod|B1S2V1V1S1K1F1
Ich werde in Neustadt bleiben.|fut|S1V1O2F1
Seitdem ich hier wohne, bin ich glücklich.|neb,v2|B1S1O1V1V1S1Y1
Einen Tisch für zwei Personen, bitte.|akk,pa|K2P3X1
Was können Sie mir empfehlen?|dat,mod|W1V1S1D1F1
Ich hätte gern einen Milchkaffee.|kj,akk|S1V1R1K2
Zusammen oder getrennt?|ric|R1B1R1
Ich möchte bitte zahlen.|mod|S1V1X1F1
Machen Sie zwanzig Euro, bitte.|imp,ric|V1S1K2X1
Ich habe ein Zimmer auf den Namen Kaya reserviert.|par,pa|S1V1K2P4F1
Haben Sie noch ein Zimmer frei?|fra|V1S1R1K2Y1
Ist das Frühstück inbegriffen?|sh|V1S2Y1
Bis wann muss ich auschecken?|mod,sep|Z2V1S1F1
In meinem Zimmer funktioniert die Heizung nicht.|wo,neg|O3V1S2N1
Könnten Sie mir bitte ein Taxi rufen?|kj,dat|V1S1D1X1K2F1
Wer ist heute mit dem Putzen dran?|sh|W1V1Z1P3Y1
Ich bringe schnell den Müll raus.|sep|S1V1R1K2F1
Der Wasserhahn tropft seit gestern.|zei|S2V1Z2
Könnten Sie bitte etwas leiser sein?|kj,kom|V1S1X1R1Y1F1
Fühl dich wie zu Hause!|ref,imp|V1H1R1O2
Können Sie das bitte wiederholen?|mod|V1S1K1X1F1
Wie sagt man das auf Deutsch?|kon|W1V1S1K1P2
Ich habe die Frage nicht verstanden.|par,neg|S1V1K2N1F1
Wie spricht man dieses Wort aus?|sep|W1V1S1K2F1
Bis wann müssen wir das abgeben?|mod,sep|Z2V1S1K1F1
Ich möchte mich anmelden, ich bin umgezogen.|ref,per|S1V1H1F1S1V1F1
Welche Unterlagen brauche ich dafür?|akk,vpr|K2V1S1P1
Wie lange dauert die Bearbeitung?|fra|W2V1S2
Kann ich das Dokument später nachreichen?|mod,sep|V1S1K2Z1F1
Könnten Sie mir das bitte schriftlich geben?|kj,dat|V1S1D1K1X1R1F1
Ich habe starke Schmerzen in der Brust.|adj,wo|S1V1K2P3
Seit wann haben Sie die Beschwerden?|zei|Z2V1S1K2
Nehmen Sie regelmäßig Medikamente?|fra|V1S1R1K1
Bitte liegen Sie ganz ruhig und atmen Sie normal weiter.|imp,sep|X1V1S1R2B1V1S1R1F1
Die Bestrahlung dauert nur wenige Minuten und tut nicht weh.|dat,kon|S2V1R1K2B1V1N1F1
Die Messwerte liegen innerhalb der Toleranz.|gen|S2V1P3
Der Plan muss noch freigegeben werden.|pas,mod|S2V1R1F2
Bitte tragen Sie im Kontrollbereich immer Ihr Dosimeter.|imp,wo|X1V1S1O2R1K2
Tragen Sie hier bitte immer Ihren Schutzhelm.|imp,poss|V1S1O1X1R1K2
Wo ist der nächste Notausgang?|kom,adj|W1V1S3
Achtung, Stolpergefahr!|plu|X1S1
Ich möchte einen Beinaheunfall melden.|akk,mod|S1V1K2F1
Die Schutzeinrichtung darf nicht entfernt werden.|pas,mod|S2V1N1F2
Dieser Mangel muss bis Freitag behoben werden.|pas,mod|S2V1Z2F2
Bei Alarm gehen Sie bitte sofort zum Sammelplatz.|imp,zei|Z2V1S1X1R1O2
Die Maschine muss zuerst ausgeschaltet und gesichert werden.|pas,mod|S2V1R1F3F1
Ist dieser Platz noch frei?|art|V1S2R1Y1
Schönes Wetter heute, nicht wahr?|adj|S2Z1N1Y1
Darf ich Ihren Hund streicheln?|akk,mod|V1S1K2F1
Den Rasen bitte nicht betreten!|akk,imp|K2X1N1F1
Wo finde ich den Reis?|akk,fra|W1V1S1K2
Brauchen Sie eine Tüte?|akk|V1S1K2
Haben Sie das auch in Bio?|fra|V1S1K1R1P2
Kann ich hier Flaschen zurückgeben?|mod,sep|V1S1O1K1F1
Ich brauche etwas gegen Husten.|pa|S1V1K1P2
Wie oft muss ich das einnehmen?|mod|W2V1S1K1F1
Vor oder nach dem Essen?|pd,wo|Z1B1Z3
Ist das Medikament rezeptfrei?|sh|V1S2Y1
Ich möchte ein Konto eröffnen.|mod|S1V1K2F1
Meine Karte wurde eingezogen.|pas|S2V1F1
Wie hoch sind die Gebühren?|fra|W2V1S2
Zwei Karten für die Vorstellung um acht, bitte.|pa,plu|K2P3Z2X1
Gibt es noch Plätze in der Mitte?|wo,plu|V1S1R1K1O3
Ich möchte eine Anzeige erstatten.|mod,akk|S1V1K2F1
Mir wurde die Tasche gestohlen.|pas,dat|D1V1S2F1
Einmal nach Köln und zurück, bitte.|ort|R1O2B1R1X1
Muss ich umsteigen?|mod|V1S1F1
Von welchem Gleis fährt der Zug ab?|pd,sep|P3V1S2F1
Darf ich Ihre Antwort zitieren?|mod,poss|V1S1K2F1
Woher haben Sie diese Information?|fra|W1V1S1K2
Mein Auto springt nicht an.|sep|S2V1N1F1
Was wird die Reparatur ungefähr kosten?|fut|W1V1S2R1F1
Ich habe einen Termin mit Frau Richter.|akk,pd|S1V1K2P3
Meine Stärken sind Zuverlässigkeit und Geduld.|plu,poss|S2V1Y3
Darf man hier fotografieren?|mod|V1S1O1F1
Wann wurde die Kirche gebaut?|pas|W1V1S2F1
Ich hätte gern vier Brötchen.|kj,plu|S1V1R1K2
Geschnitten, bitte.|par|F1X1
Ist das Brot von heute?|pd|V1S2P2
Ich suche ein Buch für Deutschlerner.|pa,akk|S1V1K2P2
Könnten Sie es als Geschenk einpacken?|kj,mod|V1S1K1P2F1
Nur die Spitzen, bitte.|art|R1K2X1
An den Seiten bitte etwas kürzer.|wo,kom|O3X1R1Y1
Ich suche Blumen für einen Geburtstag.|pa|S1V1K1P3
Wie oft muss ich die Pflanze gießen?|mod,fra|W2V1S1K2F1
Zwei Kugeln in der Waffel, bitte.|wo,plu|K2O3X1
Welche Sorten haben Sie?|fra,akk|K2V1S1
Fünfhundert Gramm Hackfleisch vom Rind, bitte.|pd,plu|K3P2X1
Ist da Schweinefleisch drin?|fra|V1O1S1O1
Haben Sie die auch in Größe 42?|fra|V1S1K1R1P3
Die Schuhe drücken vorn ein bisschen.|plu|S2V1O1R2
Ich sehe in der Ferne unscharf.|wo|S1V1O3R1
Ich möchte einen Sehtest machen.|mod,akk|S1V1K2F1`;
/* Dilbilgisi konuları: @ ad, = temel, - ek bilgi, | tablo satırı, + örnek, ! püf noktası */
const KONU_TXT = `@ kon|Fiil çekimi: hangi ek kime?
= Almancada fiilin sonu öznenin kim olduğunu söyler. Türkçedeki -im, -sin gibi düşün.
- Mastardan -en'i at, kalan köke özneye göre ek getir: wohnen → wohn-.
- Türkçeden farkı: özneyi ("ich", "du") düşüremezsin, ek olsa bile yazılır.
| Kim | Ek | wohnen | arbeiten
| ich | -e | wohne | arbeite
| du | -st | wohnst | arbeitest
| er/sie/es | -t | wohnt | arbeitet
| wir | -en | wohnen | arbeiten
| ihr | -t | wohnt | arbeitet
| sie/Sie | -en | wohnen | arbeiten
+ Mein Bruder wohnt in Köln. = Kardeşim Köln'de oturuyor.
+ Wohnen Sie hier? = Burada mı oturuyorsunuz?
! Özne isimse yerine zamir koy: mein Koffer = er, die Uhr = sie, die Äpfel = sie (çoğul). Eki öyle seç.
! Kök -t ya da -d ile bitiyorsa araya e girer: du arbeitest, er findet.
@ unr|Ünlüsü değişen fiiller
= Bazı fiillerde yalnız du ve er/sie/es biçiminde ünlü değişir. Diğer kişiler düzenlidir.
| Değişim | Mastar | du | er/sie/es
| a → ä | fahren | fährst | fährt
| a → ä | tragen | trägst | trägt
| au → äu | laufen | läufst | läuft
| e → i | nehmen | nimmst | nimmt
| e → i | sprechen | sprichst | spricht
| e → ie | sehen | siehst | sieht
+ Ich fahre langsam, er fährt schnell. = Ben yavaş sürüyorum, o hızlı sürüyor.
! ihr biçiminde değişim olmaz: ihr fahrt. O yüzden "fahrt" ile "fährt" ayrı kişilerdir.
! Fiili tek başına değil "er" biçimiyle ezberle: nehmen, er nimmt.
@ sh|sein mi haben mi?
= sein "olmak", haben "sahip olmak" demektir. Türkçedeki "var" çoğu kez haben ile söylenir.
- sein: kim, ne, nasıl, nerede. Ich bin müde. Die Lampe ist kaputt.
- haben: neyin var. Ich habe Zeit, Hunger, Angst, eine Frage.
| | sein | haben
| ich | bin | habe
| du | bist | hast
| er/sie/es | ist | hat
| wir | sind | haben
| ihr | seid | habt
| sie/Sie | sind | haben
+ Ich habe Hunger. = Açım.
+ Du hast recht. = Haklısın.
+ Ich bin zu spät. = Geç kaldım.
! Türkçede sıfat, Almancada isim olabilir: açım = ich habe Hunger, haklıyım = ich habe recht. Arkasında isim varsa haben, sıfat varsa sein.
! sein'den sonra gelen isim nesne değildir, Nominativ kalır: Das ist ein Irrtum.
@ v2|Fiil neden 2. sırada?
= Ana cümlede çekimli fiil her zaman 2. sıradadır. Sıra kelime değil öbek olarak sayılır.
- 1. sıraya özne, zaman, yer ya da nesne gelebilir.
- 1. sırada özne yoksa özne fiilin hemen arkasına geçer.
| 1 | 2 (fiil) | sonrası
| Ich | nehme | heute zwei Flaschen.
| Heute | nehme | ich zwei Flaschen.
| Zwei Flaschen | nehme | ich heute.
| Meiner Meinung nach | ist | das falsch.
+ Dann fahre ich nach Hause. = O zaman eve gidiyorum.
! und, oder, aber, denn, sondern sıra saymaz: …, aber ich komme.
! ja, nein, danke, gut da virgülle dışarıda kalır: Ja, ich komme.
! Türkçede fiil sonda olduğu için bu en sık yapılan hatadır. Cümleye başlarken önce fiili düşün.
@ fra|Soru cümlesi ve soru kelimeleri
= Soru kelimesi başta, fiil 2. sırada, özne fiilin arkasında durur. Evet/hayır sorusu fiille başlar.
| Soru | Anlam | Ne sorar
| wer | kim | özne olan kişi
| wen | kimi | Akkusativ
| wem | kime | Dativ
| was | ne | nesne ya da olay
| wo | nerede | durulan yer
| wohin | nereye | yön
| woher | nereden | çıkış yeri
| wann | ne zaman | zaman
| warum | neden | neden
| wie | nasıl | biçim
| wie lange | ne kadar süre | süre
+ Wann kommst du? = Ne zaman geliyorsun?
+ Kommst du heute? = Bugün geliyor musun?
! "wie viel" sayılamayanlarla (wie viel Zeit), "wie viele" sayılabilenlerle (wie viele Enten) kullanılır.
! wo mu wohin mi? Türkçede "nerede" diyorsan wo, "nereye" diyorsan wohin.
@ art|der, die, das: cinsiyet nereden anlaşılır?
= Her ismin bir artikeli vardır ve çoğu mantıkla bulunmaz. Ama kelimenin sonu sık sık ipucu verir.
| Artikel | Tipik son | Örnek
| der | -er (kişi, alet), -ling, -ismus | der Lehrer
| der | gün, ay, mevsim | der Montag, der Juli
| die | -ung, -heit, -keit, -schaft | die Rechnung
| die | -ion, -tät, -ei, -ik, -in | die Information
| die | çoğu -e | die Lampe, die Karte
| das | -chen, -lein | das Brötchen
| das | -ment, -um, isimleşmiş fiil | das Dokument, das Essen
- Birleşik kelimede artikeli son parça belirler: die Wand + die Uhr → die Wanduhr, das Brot + der Korb → der Brotkorb.
+ die Wohnung, die Zeitung, die Versicherung = hepsi -ung, hepsi die
! İstisnalar vardır (der Käse, der Name, das Ende). Kelimeyi her zaman artikeliyle birlikte ezberle.
! Oyunda mavi der, pembe die, yeşil das.
@ akk|Akkusativ: neyi, kimi?
= Fiilin doğrudan etkilediği şey nesnedir ve Akkusativ olur. Türkçedeki "-i" halinin karşılığıdır.
- Türkçede "çay istiyorum" derken ek düşer ama Almancada nesne yine Akkusativ'dir.
- Yalnız eril (der) isimler değişir. die, das ve çoğul aynı kalır.
| | der | die | das | çoğul
| Özne (Nom.) | der / ein | die / eine | das / ein | die
| Nesne (Akk.) | den / einen | die / eine | das / ein | die
| kein, mein | keinen | keine | kein | keine
+ Der Kaffee ist heiß. = Kahve sıcak. (özne)
+ Ich trinke den Kaffee. = Kahveyi içiyorum. (nesne)
+ Ich brauche einen Koffer. = Bir valize ihtiyacım var.
! Akkusativ isteyen sık fiiller: haben, nehmen, kaufen, suchen, brauchen, sehen, möchten, kennen, anrufen, fragen, es gibt.
! Sınama: "Kim yapıyor?" sorusunun cevabı özne (der). "Neyi, kimi?" sorusunun cevabı nesne (den).
! sein nesne almaz: Das ist der Mann.
@ dat|Dativ: kime?
= Bir şeyin verildiği, söylendiği, gösterildiği kişi Dativ olur. Türkçedeki "-e, -a" haline yakındır.
| | der | die | das | çoğul
| Dativ | dem / einem | der / einer | dem / einem | den … -n
| mein | meinem | meiner | meinem | meinen … -n
- İki nesne varsa: kişi Dativ, şey Akkusativ. Ich gebe dem Mann den Schlüssel.
- Bazı fiiller yalnız Dativ ister: helfen, danken, gefallen, gehören, schmecken, antworten, passen, fehlen, wehtun, leidtun.
+ Ich helfe dir. = Sana yardım ediyorum.
+ Das Auto gehört meinem Chef. = Araba patronuma ait.
+ Die Stadt gefällt mir. = Şehir hoşuma gidiyor.
! Neden Akkusativ değil? Kişi bir şey alan taraftır, işlenen şey değil. "Bana ver" dersin, "beni ver" demezsin: Gib mir das Buch.
! Türkçe her zaman tutmaz: fragen ve anrufen Türkçede "-e" ister ama Almancada Akkusativ alır: Ich frage dich, ich rufe dich an.
@ pro|Kişi zamirleri: ich, mich, mir
= Zamir de isim gibi hal değiştirir. Özne, nesne ve "kime" biçimleri ayrıdır.
| Özne | Akk. (kimi) | Dativ (kime)
| ich | mich | mir
| du | dich | dir
| er | ihn | ihm
| sie (tekil) | sie | ihr
| es | es | ihm
| wir | uns | uns
| ihr | euch | euch
| sie / Sie | sie / Sie | ihnen / Ihnen
- "O" derken ismin cinsiyetine bak: der Saft → er/ihn, die Karte → sie, das Buch → es.
+ Der Müll? Ich nehme ihn mit. = Çöp mü? Onu götürürüm.
+ Das Buch ist gut, ich nehme es. = Kitap iyi, onu alıyorum.
! Eşyaya da er, sie denir. "es" yalnız das isimler içindir.
@ pd|Hep Dativ isteyen edatlar
= aus, bei, mit, nach, seit, von, zu her zaman Dativ ister. Yön ya da yer olması fark etmez.
| Edat | Anlam | Örnek
| aus | -den, içinden | aus der Türkei
| bei | yanında, -de | bei meiner Oma
| mit | ile | mit dem Zug
| nach | -den sonra, -e (şehir) | nach dem Essen
| seit | -den beri | seit einem Jahr
| von | -den, -in | von meinem Chef
| zu | -e (kişi, yer) | zum Bahnhof
- Kısaltmalar: bei dem = beim, von dem = vom, zu dem = zum, zu der = zur.
- Çoğul Dativ'de isim de -n alır: mit den Kindern, seit drei Tagen.
+ Ich fahre mit dem Taxi zur Arbeit. = İşe taksiyle gidiyorum.
! Neden "mit den Zug" olmaz? Çünkü hali fiil değil edat seçiyor. mit gördüğünde soru sormadan Dativ kullan.
! Karıştırma: "mit Karte, mit Milch" gibi genel ifadelerde artikel hiç gelmez.
@ pa|Hep Akkusativ isteyen edatlar
= durch, für, gegen, ohne, um her zaman Akkusativ ister.
| Edat | Anlam | Örnek
| durch | içinden, yoluyla | durch den Park
| für | için | für meinen Bruder
| gegen | karşı, -e doğru (saat) | gegen den Husten
| ohne | -siz | ohne einen Fehler
| um | çevresinde, saat -de | um den Tisch
+ Das ist für dich. = Bu senin için.
+ Ich gehe durch den Notausgang. = Acil çıkıştan geçiyorum.
! Neden "für dem" değil? Bu beş edatta yer ya da yön diye bakılmaz, Akkusativ sabittir.
! İlaç alırken: für Husten değil gegen Husten. Almanca "öksürüğe karşı" der.
! ohne genelde artikelsizdir: ohne Zucker, ohne Termin.
@ wo|Wo mu Wohin mi? Dativ ile Akkusativ arasında seçim
= in, an, auf, unter, über, vor, hinter, neben, zwischen iki hal de alır. Kararı hareket değil, yer değişip değişmediği verir.
- Wo? Bir şey orada duruyor ya da olay orada geçiyor → Dativ.
- Wohin? Bir şey oraya gidiyor, yeni bir yere geçiyor → Akkusativ.
| | der | die | das
| Wo? Dativ | im / auf dem | in der | im / auf dem
| Wohin? Akk. | in den / auf den | in die | ins / auf das
| Duruyor (Dativ) | Koyuyor (Akkusativ)
| liegen (yatık duruyor) | legen (yatık koyar)
| stehen (dik duruyor) | stellen (dik koyar)
| hängen (asılı) | hängen (asar)
| sitzen (oturuyor) | sich setzen (oturur)
+ Das Buch liegt auf dem Tisch. = Kitap masada duruyor.
+ Ich lege das Buch auf den Tisch. = Kitabı masaya koyuyorum.
+ Ich gehe in die Küche. Ich koche in der Küche. = Mutfağa gidiyorum. Mutfakta pişiriyorum.
! Türkçe burada tam yardımcı: "-de" diyorsan Dativ, "-e" diyorsan Akkusativ.
! Hareket var ama yer değişmiyorsa Dativ: Ich spaziere im Park.
@ ort|Yer ve yön: in, nach, zu, aus
= "-e gitmek" Almancada gidilen yere göre değişir.
| Nereye? | Edat | Örnek
| şehir, artikelsiz ülke | nach | nach Köln, nach Deutschland
| artikelli ülke | in + Akk. | in die Türkei
| bina içi, kapalı yer | in + Akk. | ins Kino, in die Schule
| kişi, durak, uğranan yer | zu + Dativ | zum Arzt, zur Bank
| ev | nach Hause | Ich gehe nach Hause.
| Nerede? | in, bei, zu Hause | in Köln, beim Arzt, zu Hause
| Nereden? | aus (içinden, memleket), von (yanından) | aus der Türkei, vom Arzt
+ Ich fahre nach Berlin. = Berlin'e gidiyorum.
+ Ich komme aus Izmir. = İzmirliyim.
! nach Hause eve doğru, zu Hause evde.
! zur Bank gidip iş yapmak, in die Bank binanın içine girmek.
@ mod|Modal fiiller: können, müssen, dürfen …
= Modal fiil 2. sırada çekilir, asıl fiil mastar olarak cümlenin en sonuna gider. Araya "zu" girmez.
| Fiil | Anlam | ich / er | du
| können | -ebilmek | kann | kannst
| müssen | zorunda olmak | muss | musst
| dürfen | izinli olmak | darf | darfst
| sollen | -meli (başkası istiyor) | soll | sollst
| wollen | istemek | will | willst
| möchten | istemek (kibar) | möchte | möchtest
+ Ich muss heute arbeiten. = Bugün çalışmak zorundayım.
+ Darf ich hier rauchen? = Burada sigara içebilir miyim?
! ich ve er biçimleri aynıdır ve ek almaz: ich kann, er kann.
! nicht müssen "gerek yok", nicht dürfen "yasak" demektir. Du musst nicht kommen ile Du darfst nicht kommen çok farklıdır.
! Neden son fiil çekilmez? Bir cümlede yalnız bir fiil kişiyi gösterir, o da modal.
@ sep|Ayrılan fiiller: aufstehen, anrufen …
= an, auf, aus, ab, ein, mit, vor, zurück gibi vurgulu ön ekler ana cümlede kopup en sona gider.
| Yapı | Örnek
| Ana cümle | Ich rufe dich morgen an.
| Soru | Wann rufst du mich an?
| Emir | Ruf mich an!
| Modal ile (birleşik) | Ich möchte dich anrufen.
| Partizip (ge ortada) | Ich habe dich angerufen.
| zu ile (zu ortada) | Vergiss nicht, mich anzurufen.
| Yan cümle (birleşik) | …, wenn du mich anrufst.
- Ayrılmayan ön ekler: be-, ge-, er-, ver-, zer-, ent-, emp-, miss-. Vurgu almazlar: Ich verstehe dich.
+ Ich stehe um sechs Uhr auf. = Altıda kalkıyorum.
! Ön eki unutursan anlam değişir: fange an = başlıyorum, fange = yakalıyorum.
@ neg|nicht, kein, ohne, nichts farkı
= Dördü de olumsuzdur ama görevleri ayrıdır. Neyi olumsuz yaptığına bak.
| Kelime | Neyi olumsuz yapar | Örnek
| nicht | fiili, sıfatı, belirli ismi | Ich rauche nicht. Das ist nicht teuer.
| kein | artikelsiz ya da "ein"li ismi | Ich habe kein Auto. Ich trinke keinen Kaffee.
| ohne | "-siz" (edat) | Tee ohne Zucker
| nichts | "hiçbir şey" | Ich sehe nichts.
| niemand | "hiç kimse" | Niemand ist da.
| nie | "asla" | Ich rauche nie.
- kein, ein gibi çekilir: keinen (der, nesne), keine (die, çoğul), kein (das).
+ Ich möchte keine Sahne. = Krema istemiyorum. (cümlede fiil var)
+ Einen Eisbecher ohne Sahne, bitte. = Kremasız bir dondurma lütfen. (nasıl olsun?)
! Sipariş verirken "kremasız olsun" diyorsan ohne Sahne. Krema istemediğini tam cümleyle söylüyorsan Ich möchte keine Sahne. Yalnız "nicht Sahne" denmez.
! nicht genelde sonda durur ama sıfat, yer ve ikinci fiilden önce gelir: Ich kann heute nicht kommen.
@ imp|Emir ve rica
= Kime söylediğine göre üç biçim vardır.
| Kime | Nasıl | kommen | nehmen | anrufen
| du | du ve -st düşer | Komm! | Nimm! | Ruf an!
| ihr | ihr düşer | Kommt! | Nehmt! | Ruft an!
| Sie | fiil + Sie | Kommen Sie! | Nehmen Sie! | Rufen Sie an!
- e → i değişimi emirde kalır (Nimm! Sprich!), a → ä kalmaz (Fahr!).
+ Warten Sie bitte einen Moment! = Lütfen bir dakika bekleyin!
! Resmî emirde "Sie" söylenir ve fiilin hemen arkasında durur.
! "bitte" eklemek emri ricaya çevirir. Daha kibarı: Könnten Sie bitte …?
@ plu|Çoğul nasıl yapılır?
= Çoğulda artikel hep "die" olur. Ek ise kelimeye göre değişir, birlikte öğrenilir.
| Ek | Kimlerde | Örnek
| -(e)n | çoğu die | die Karte → Karten
| -e (bazen nokta) | çoğu der | der Schuh → Schuhe, der Platz → Plätze
| -er (nokta) | çoğu kısa das | das Glas → Gläser
| ek yok | -er, -el, -en, -chen | der Teller → Teller, das Brötchen → Brötchen
| -s | yabancı kelimeler | das Handy → Handys
+ Die Eier sind frisch. = Yumurtalar taze.
! Türkçede "iki bilet" tekildir, Almancada çoğul gerekir: zwei Karten.
! Ölçü ve para birimleri ek almaz: zwei Kilo, 500 Gramm, zehn Euro, zwei Wasser (sipariş).
! Sayılarda önce birler söylenir: 58 = achtundfünfzig.
@ poss|mein, dein, sein, ihr: iyelik
= İki şeye bakılır: kimin olduğu kelimeyi, neye ait olduğu eki belirler.
| Kimin | Kelime
| benim, senin | mein, dein
| onun (erkek, nesne) | sein
| onun (kadın) | ihr
| bizim, sizin | unser, euer
| onların, sizin (resmî) | ihr, Ihr
| Ek | der | die | das | çoğul
| Özne | mein | meine | mein | meine
| Nesne | meinen | meine | mein | meine
| Dativ | meinem | meiner | meinem | meinen
+ Peter liebt seine Mutter. = Peter annesini seviyor.
+ Anna liebt ihre Mutter. = Anna annesini seviyor.
! Türkçede "onun" tektir. Almancada sahibi erkekse sein, kadınsa ihr.
! seine'deki -e sahibin değil, sahip olunan ismin (die Mutter) ekidir.
@ adj|Sıfat ekleri
= Sıfat ismin önündeyse ek alır, sein'den sonra tek başınaysa almaz.
- Ana fikir: cinsiyeti bir kelime göstermeli. Artikel gösteriyorsa sıfat -e ya da -en alır, göstermiyorsa sıfat gösterir.
| | der | die | das | çoğul
| der/die/das ile, özne | der rote | die rote | das rote | die roten
| der/die/das ile, nesne | den roten | die rote | das rote | die roten
| ein ile, özne | ein roter | eine rote | ein rotes | keine roten
| ein ile, nesne | einen roten | eine rote | ein rotes | keine roten
| Dativ (hepsi) | -en | -en | -en | -en
| artikelsiz, nesne | roten | rote | rotes | rote
+ Das Auto ist rot. = Araba kırmızı. (ek yok)
+ Ich sehe ein rotes Auto. = Kırmızı bir araba görüyorum.
! "ein" cinsiyeti söylemez, bu yüzden sıfat söyler: ein roter Koffer, ein rotes Auto.
! Dativ'de ve belirli çoğulda düşünme, hep -en.
@ kom|Karşılaştırma: schneller als, so schnell wie
= Daha = sıfat + -er + als. Aynı = so + sıfat + wie. En = am …-sten ya da der …-ste.
| Yalın | Daha | En
| schnell | schneller | am schnellsten
| groß | größer | am größten
| lang | länger | am längsten
| gut | besser | am besten
| viel | mehr | am meisten
| gern | lieber | am liebsten
+ Der Zug ist schneller als der Bus. = Tren otobüsten hızlı.
+ Ich bin so groß wie du. = Seninle aynı boydayım.
! als farkta, wie eşitlikte. "schneller wie" günlük konuşmada duyulur ama sınavda yanlıştır.
! "mehr schnell" denmez, ek -er gelir.
! Kısa sıfatlar sık sık nokta alır: alt → älter, jung → jünger, kurz → kürzer.
@ per|Geçmiş zaman (Perfekt): haben mi sein mi?
= haben ya da sein 2. sırada çekilir, Partizip en sonda durur.
- sein: yer değişimi (gehen, fahren, kommen, fliegen, umziehen), durum değişimi (aufstehen, einschlafen, sterben) ve sein, bleiben, passieren.
- haben: geri kalan hemen her şey. Nesnesi olan ve dönüşlü fiiller her zaman haben alır.
| sein | haben
| Ich bin gefahren. | Ich habe gearbeitet.
| Er ist gekommen. | Er hat gegessen.
| Was ist passiert? | Was hast du gemacht?
+ Ich bin nach Hause gegangen und habe geschlafen. = Eve gittim ve uyudum.
! Sınama: A noktasından B noktasına geçtin mi? Evetse sein.
! Tanzen ya da arbeiten harekettir ama yer değişimi değildir: haben.
@ par|Partizip nasıl kurulur?
= Düzenliler ge-…-t, düzensizler ge-…-en alır. Bazı fiiller ge- almaz.
| Tür | Kalıp | Örnek
| düzenli | ge- … -t | machen → gemacht
| düzensiz | ge- … -en | sehen → gesehen
| ünlü değişir | ge- … -en | finden → gefunden, sprechen → gesprochen
| ayrılan | ön ek + ge | anrufen → angerufen
| be-, ver-, er-, ent- | ge- yok | bestellen → bestellt, vergessen → vergessen
| -ieren | ge- yok | studieren → studiert
| karışık | ge- … -t, ünlü değişir | denken → gedacht, bringen → gebracht
+ Ich habe ein Zimmer reserviert. = Bir oda ayırttım.
! Düzensizler kuralla bulunmaz. Üç biçimi birlikte ezberle: sehen, sah, gesehen.
@ pra|Präteritum: yazılı geçmiş zaman
= Hikâyede, haberde ve sein, haben, modal fiillerde kullanılır. Konuşmada diğer fiiller genelde Perfekt olur.
| | sein | haben | können | arbeiten | kommen
| ich, er | war | hatte | konnte | arbeitete | kam
| du | warst | hattest | konntest | arbeitetest | kamst
| wir, sie | waren | hatten | konnten | arbeiteten | kamen
- Düzenli: kök + -te. Düzensiz: ünlü değişir, ich ve er ek almaz (ging, kam, half, verließ).
- Daha önce olmuş olay: hatte / war + Partizip. Er war schon gegangen, als ich kam.
+ Früher hatten wir kein Handy. = Eskiden cep telefonumuz yoktu.
! war = idi, hatte = vardı. Noktalı wäre ve hätte geçmiş değil, hayaldir.
@ neb|Yan cümle: fiil neden sonda?
= weil, dass, wenn, als, ob, obwohl, bevor, nachdem, damit gibi bağlaçlar çekimli fiili cümlenin en sonuna gönderir.
| Bağlaç | Anlam
| weil | çünkü, -diği için
| dass | -dığını
| wenn | -ince, eğer
| falls | olur da
| bevor / nachdem | -meden önce / -dikten sonra
| seitdem / sobald | -den beri / -er -mez
| während / solange | -iken / -diği sürece
| bis | -e kadar
- Yan cümle başta ise ana cümle hemen fiille başlar: Wenn es regnet, bleibe ich zu Hause.
- İki fiil varsa çekimli olan en son gelir: …, weil ich gearbeitet habe.
+ Ich komme nicht, weil ich krank bin. = Hastayım, o yüzden gelmiyorum.
! Türkçeye çok benzer: "hasta olduğum için" derken fiil sondadır. Yan cümlede Türkçe gibi düşünebilirsin.
! denn de çünkü demektir ama sırayı bozmaz: …, denn ich bin krank.
@ als|als, wenn, wann farkı
= Üçü de Türkçede "-ince, ne zaman" gibi çevrilir ama yerleri ayrıdır.
| Kelime | Ne zaman | Örnek
| als | geçmişte bir kez, tek dönem | Als ich klein war, …
| wenn | şimdi, gelecek, tekrar, eğer | Wenn ich Zeit habe, …
| wann | soru: ne zaman? | Wann kommst du?
+ Als ich gestern kam, regnete es. = Dün geldiğimde yağmur yağıyordu.
+ Immer wenn ich kam, regnete es. = Her geldiğimde yağmur yağıyordu.
! Geçmiş + bir kez = als. Geçmiş ama her seferinde = (immer) wenn.
! als karşılaştırmada "-den" demektir: größer als. Karıştırma.
@ obw|obwohl, trotzdem, deshalb: hangisi hangi sırayı ister?
= obwohl ve weil yan cümle kurar, fiil sonda durur. trotzdem ve deshalb ana cümle kurar, hemen arkalarından fiil gelir.
| İlişki | Yan cümle (fiil sonda) | Ana cümle (fiil hemen sonra)
| neden, sonuç | weil | deshalb, darum, deswegen
| karşıtlık | obwohl | trotzdem
| Sıra bozmaz | denn (çünkü) | aber, und, oder, sondern
+ Ich gehe raus, obwohl es regnet. = Yağmur yağdığı hâlde dışarı çıkıyorum.
+ Es regnet. Trotzdem gehe ich raus. = Yağmur yağıyor. Yine de dışarı çıkıyorum.
+ Ich bin krank. Deshalb bleibe ich hier. = Hastayım. Bu yüzden burada kalıyorum.
! obwohl olayın önündeki engeli, trotzdem sonucu söyler. İkisi yer değiştirmez.
@ ind|Dolaylı soru: ob, wenn, dass, W-kelimesi
= Soru bir cümlenin içine girince soru sırası kaybolur, fiil sona gider.
| Doğrudan | Dolaylı
| Wo ist der Aufzug? | Können Sie mir sagen, wo der Aufzug ist?
| Wann kommt er zurück? | Ich weiß nicht, wann er zurückkommt.
| Wohnt er hier? | Ich frage mich, ob er hier wohnt.
- Soru kelimesi varsa o kalır. Evet/hayır sorusunda "ob" gelir.
+ Ich weiß nicht, ob er kommt. = Gelip gelmeyeceğini bilmiyorum.
+ Ich weiß, dass er kommt. = Geleceğini biliyorum.
! ob = -ip -mediğini (belirsiz), dass = -dığını (kesin), wenn = eğer, -ince.
! B1 sınavında kibar soru sormanın en kolay yoludur: Könnten Sie mir sagen, …?
@ rel|İlgi cümlesi: der, den, dem, dessen
= Türkçedeki "-en, -dığı" yapısıdır. Cinsiyeti öndeki isimden, hali kendi cümlesindeki görevinden alır.
| | der | die | das | çoğul
| Özne | der | die | das | die
| Nesne (Akk.) | den | die | das | die
| Dativ | dem | der | dem | denen
| Genitiv | dessen | deren | dessen | deren
- Virgülle başlar, çekimli fiil sonda durur.
- Edat zamirden önce gelir: das Haus, in dem ich wohne.
+ Der Mann, der dort steht, … = Orada duran adam (özne)
+ Der Mann, den ich sehe, … = Gördüğüm adam (nesne)
+ Der Mann, dem ich helfe, … = Yardım ettiğim adam (helfen + Dativ)
! İki adımda bul: 1) İsim der mi die mi das mı? 2) İlgi cümlesinde kim yapıyor, neyi, kime?
! alles, etwas, nichts'ten sonra "was" gelir: alles, was ich weiß.
@ zu|zu + mastar, um … zu, damit
= İkinci bir fiil, modal değilse genelde "zu" ile bağlanır. zu mastarın hemen önünde, en sonda durur.
| Yapı | Anlam | Örnek
| … zu + mastar | -mek | Ich versuche, dich zu verstehen.
| um … zu | -mek için | Ich lerne, um zu arbeiten.
| ohne … zu | -meden | Er ging, ohne zu fragen.
| damit | -sin diye | Ich helfe dir, damit du lernst.
- zu isteyenler: versuchen, vergessen, versprechen, Lust / Angst / Zeit haben, Es ist wichtig / möglich / verboten.
- zu istemeyenler: modal fiiller, lassen, werden, würde.
- Ayrılan fiilde zu ortaya girer: anzurufen, teilzunehmen.
+ Es ist wichtig, pünktlich zu sein. = Dakik olmak önemli.
! um … zu mu damit mi? İki eylemi aynı kişi yapıyorsa um … zu, başka kişi yapıyorsa damit.
! Fiil isimleşince "zum" gelir ve büyük yazılır: zum Umsteigen, zum Kühlen.
@ kj|Konjunktiv II: wäre, hätte, würde, könnte
= Gerçek olmayan durum, hayal, tavsiye ve kibarlık için kullanılır. Türkçedeki "-erdi, -se" yapısıdır.
| Fiil | Geçmiş (gerçek) | Konjunktiv II (hayal)
| sein | war | wäre
| haben | hatte | hätte
| können | konnte | könnte
| werden | wurde | würde
| müssen | musste | müsste
| diğerleri | Präteritum | würde + mastar
+ Wenn ich reich wäre, würde ich reisen. = Zengin olsaydım gezerdim.
+ Könnten Sie mir helfen? = Bana yardım edebilir misiniz?
+ Du solltest mehr schlafen. = Daha çok uyumalısın.
- Geçmişteki hayal: hätte / wäre + Partizip. Ich wäre gekommen. = Gelirdim.
! Bütün fark noktalarda: hatte = vardı, hätte = olsaydı. konnte = yapabildi, könnte = yapabilirdi.
! würde'den sonra her zaman mastar gelir, Partizip gelmez.
@ pas|Edilgen (Passiv): wird gemacht
= Kimin yaptığı değil ne yapıldığı önemliyse kullanılır. werden + Partizip.
| Zaman | Örnek | Anlam
| şimdiki | Das Haus wird gebaut. | yapılıyor
| Präteritum | Das Haus wurde gebaut. | yapıldı
| Perfekt | Das Haus ist gebaut worden. | yapılmış
| modal | Das Haus muss gebaut werden. | yapılmalı
| durum | Die Tür ist geschlossen. | kapalı
- Yapan söylenecekse von + Dativ: von Herrn Falk. Araç mit ile söylenir.
- Etkin cümlenin nesnesi edilgende özne olur ve Nominativ'e geçer: den Bereich → der Bereich.
+ Der Helm muss getragen werden. = Baret takılmalıdır.
! werden mi worden mi? Modalın yanında werden, "ist"in yanında worden.
! worden = edilgen, geworden = "oldu": Er ist Arzt geworden.
! İSG talimatlarında çok geçer: muss geprüft werden, darf nicht entfernt werden.
@ ref|Dönüşlü fiiller: sich
= Bazı fiiller "sich" ister. Bu zamir özneye göre değişir ve düşürülmez.
| Kim | Akkusativ | Dativ
| ich | mich | mir
| du | dich | dir
| er/sie/es, sie/Sie | sich | sich
| wir | uns | uns
| ihr | euch | euch
- Sık olanlar: sich freuen, sich setzen, sich anmelden, sich beschweren, sich erinnern, sich kümmern, sich fühlen, sich melden.
+ Ich freue mich auf das Wochenende. = Hafta sonunu iple çekiyorum.
! Cümlede ayrıca bir Akkusativ nesne varsa zamir Dativ olur: Ich wasche mir die Hände.
! Türkçede "-in-" eki çoğu kez aynı işi görür: yıkamak, yıkanmak. Ama birebir tutmaz, fiili sich ile ezberle.
@ vpr|Belli edat isteyen fiiller, darauf ve worauf
= Bazı fiil, sıfat ve isimlerin edatı sabittir. Türkçeden çevirmek yerine birlikte ezberlenir.
| Kalıp | Anlam
| warten auf + Akk. | -i beklemek
| sich freuen auf + Akk. | -i iple çekmek
| sich erinnern an + Akk. | -i hatırlamak
| sich kümmern um + Akk. | ile ilgilenmek
| sich beschweren über + Akk. | -den şikâyet etmek
| sich wenden an + Akk. | -e başvurmak
| achten auf + Akk. | -e dikkat etmek
| es geht um + Akk. | konu …
| arbeiten an + Dativ | üzerinde çalışmak
| Angst haben vor + Dativ | -den korkmak
| einverstanden mit + Dativ | -i kabul etmek
- Şey için da(r)- + edat: darauf, daran, damit, davor. Soru için wo(r)-: worauf, woran, worum.
- Kişi için edat + zamir: auf ihn, an wen.
+ Worauf wartest du? Auf den Bus. = Neyi bekliyorsun? Otobüsü.
! "darauf bin ich einverstanden" yanlıştır çünkü edat seçilemez, einverstanden hep mit ister: damit.
@ zei|Zaman: um, am, im, vor, seit, halb
= Zaman edatı zamanın türüne göre seçilir.
| Ne | Edat | Örnek
| saat | um | um acht Uhr
| gün, tarih, günün bölümü | am | am Montag, am Abend
| ay, mevsim | im | im Juli, im Winter
| -den beri (sürüyor) | seit + Dativ | seit einem Jahr
| -önce (bitti) | vor + Dativ | vor zwei Jahren
| -e kadar | bis | bis Freitag
| Saat | halb acht = 7:30 | Viertel nach acht = 8:15
- Edatsız zaman Akkusativ olur: jeden Tag, letzte Woche, nächstes Jahr.
+ Ich wohne seit einem Jahr hier. = Bir yıldır burada oturuyorum.
+ Ich bin vor einem Jahr gekommen. = Bir yıl önce geldim.
! seit ile şimdiki zaman kullanılır, çünkü durum sürüyor.
! halb acht sekize yarım saat var demektir, yani 7:30. Sekiz buçuk halb neun'dur.
! İstisna: in der Nacht.
@ gen|Genitiv: kimin?
= Türkçedeki "-in" halidir. Yazılı dilde kullanılır, konuşmada yerine çoğu kez von + Dativ gelir.
| | der / das | die / çoğul
| Belirli | des Mannes | der Frau
| Belirsiz | eines Mannes | einer Frau
| İyelik | meines Vaters | meiner Eltern
- Eril ve nötr isim -(e)s alır, dişil almaz.
- Kişi adına -s gelir ve kesme işareti konmaz: Hildes Vater.
- wegen, während, trotz, innerhalb Genitiv ister: wegen des Regens.
+ die Farbe des Autos = arabanın rengi
! Sıra Türkçenin tersidir: önce ait olan şey (die Farbe), sonra sahibi (des Autos).
@ fut|werden'in üç işi
= Aynı fiil üç ayrı yapıda kullanılır. Yanındaki kelimeye bak.
| Yanında ne var | Anlam | Örnek
| mastar | gelecek: -ecek | Ich werde bleiben.
| Partizip | edilgen: -ilir | Das wird gemacht.
| isim ya da sıfat | olmak | Er wird Arzt. Es wird kalt.
- Çekim: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden.
+ Wie lange wird die Reparatur dauern? = Onarım ne kadar sürecek?
! Zaman belliyse şimdiki zaman yeter: Morgen komme ich.
! "oldu" = ist geworden, "yapıldı" = ist gemacht worden.
@ paar|Çift bağlaçlar
= Bu bağlaçlar eşleriyle birlikte gelir, yarısı değiştirilemez.
| Çift | Anlam
| entweder … oder | ya … ya
| weder … noch | ne … ne
| sowohl … als auch | hem … hem
| nicht nur … sondern auch | yalnız … değil … de
| zwar … aber | gerçi … ama
| je … desto | ne kadar … o kadar
+ Ich trinke weder Tee noch Kaffee. = Ne çay ne kahve içerim.
+ Je mehr ich übe, desto besser spreche ich. = Ne kadar çalışırsam o kadar iyi konuşurum.
! je cümlesinde fiil sonda, desto + -er'den hemen sonra fiil gelir.
! weder … noch zaten olumsuzdur, ayrıca nicht eklenmez.
@ ric|Selam, kibarlık ve kalıplar
= Kalıplar kelime kelime çevrilmez, bir bütün olarak ezberlenir.
| Durum | Ne denir
| gündüz selam | Guten Tag!
| ayrılırken resmî / samimi | Auf Wiedersehen! / Tschüss!
| yatarken | Gute Nacht!
| teşekkür, cevap | Vielen Dank! / Bitte sehr! Gern geschehen!
| iyi dileğe karşılık | Danke, ebenfalls!
| sipariş | Ich hätte gern …
| rica | Könnten Sie bitte …?
| bahşiş | Stimmt so!
- Tanımadığın yetişkine Sie, aile, arkadaş ve çocuğa du.
+ Ich hätte gern einen Tee. = Bir çay rica edeyim.
! "Ich will einen Tee" kaba gelir. Möchte ya da hätte gern kullan.
! bitte hem lütfen hem rica ederim demektir.`;
/* Dokununca çıkan sözlük: kök=anlam: biçimler */
const SOZ_TXT = `sein=olmak: bin bist ist sind seid war waren gewesen wäre
haben=sahip olmak, var: habe hast hat habt hatte hatten gehabt hätte hätten hättest
werden=olmak; -ecek; -ilmek: werde wird wirst wurde wurden wurdest würde würden würdest geworden worden
können=-ebilmek: kann kannst könnt könne konnte konnten könnte könnten gekonnt
müssen=zorunda olmak, -meli: muss musst müsse müsste musste gemusst
dürfen=izinli olmak, -ebilmek: darf darfst darft dürft durfte durften dürfte darfte
sollen=-meli, gerekmek: soll sollst sollt sollte sollten solltest solltet
wollen=istemek: will willst wollt wollte wollten
möchten=istemek (kibar): möchte möchtest
mögen=sevmek, hoşlanmak: mag mögt
wissen=bilmek: weiß weißt wusste gewusst
abfahren=kalkmak, hareket etmek: abfährt
abgeben=teslim etmek: abgeben
abdrehen=kapatmak (gaz, su): abgedreht
ablehnen=reddetmek: abgelehnt
abreißen=yıkmak: abgerissen
abschließen=tamamlamak, bitirmek: abgeschlossen abgeschließt
abholen=gidip almak: abhole
ablegen=bırakmak; (sınava) girmek: ablegen
achten=dikkat etmek (auf): achten
aktualisieren=güncellemek: aktualisieren aktualisiert
anfangen=başlamak: anfange fängt
fangen=yakalamak: fange
ankommen=varmak: angekommen ankamen ankommt
anmelden=kaydettirmek: angemeldet
anrufen=telefon etmek, aramak: angerufen anrufe anruft anzurufen geanrufen
ansprechen=hitap etmek, konuşmaya başlamak: ansprechen
anprobieren=üstünde denemek: anzuprobieren
arbeiten=çalışmak: arbeite arbeitest arbeitet arbeitete gearbeitet
auffallen=göze çarpmak: aufgefallen
aufstehen=kalkmak: aufgestanden aufgesteht aufstehe aufstehst geaufstanden
auftreten=sahneye çıkmak; ayağa basmak; ortaya çıkmak: auftreten
ausfallen=iptal olmak, düşmek: ausfällt
ausfüllen=(form) doldurmak: ausgefüllt
ausschalten=kapatmak (cihaz): ausgeschaltet
ausstellen=(belge) düzenlemek: ausgestellt
austauschen=değiştirmek: ausgetauscht
auswerten=değerlendirmek: ausgewertet
ausprobieren=denemek: ausprobieren ausprobiert
sich ausruhen=dinlenmek: ausruhen
aussehen=görünmek: aussieht
beachten=dikkate almak, uymak: beachten
bearbeiten=işleme almak: bearbeitet
bedeuten=anlamına gelmek: bedeutet
beginnen=başlamak: beginnt
behalten=saklamak, tutmak: behalten
beheben=gidermek: behoben
bekommen=almak, elde etmek: bekam bekomme bekommt bekommte
bemerken=fark etmek: bemerkt
benutzen=kullanmak: benutzt
berechnen=hesaplamak: berechnet
beruhigen=sakinleştirmek: beruhigt
sich beschweren=şikâyet etmek (über): beschweren
besichtigen=gezmek, görmek: besichtigt
bestehen=(sınavı) geçmek: bestehe
bestellen=sipariş etmek: bestellt gebestellt
besuchen=ziyaret etmek, gitmek: besuche
betreten=girmek, ayak basmak: betrete betreten
sich bewerben=başvurmak (iş): bewerben
bezahlen=ödemek: bezahlst bezahlt
abbiegen=dönmek (yolda): biege biegen biegst
bieten=sunmak: bieten
bleiben=kalmak: bleibe bleibt blieb blieben geblieben gebleibt
bluten=kanamak: blutet
brauchen=ihtiyacı olmak: brauche brauchst braucht
bringen=getirmek, götürmek: bring bringe bringt gebracht
denken=düşünmek: denkt gedacht
dokumentieren=belgelemek: dokumentiere
dringen=(ses, su) sızmak, ulaşmak: dringt
drücken=basmak; (ayakkabı) sıkmak: drückt
durchführen=yapmak, yürütmek: durchgeführt
durchfallen=(sınavda) kalmak: durchzufallen
eingehen=ulaşmak, girmek: eingeht
einsteigen=(araca) binmek: eingestiegen
einziehen=taşınmak; (kartı) yutmak: eingezogen
einhalten=(kurala) uymak: einhalten
einhausen=kabin içine almak (gürültü için): einhausen
einlösen=(reçete, çek) kullanmak, bozdurmak: einlösen
einsehen=incelemek, bakmak: einsehen
eintragen=kaydetmek, yazmak: eintragen
einladen=davet etmek: einzuladen
empfehlen=tavsiye etmek: empfehle empfohlen
entfernen=çıkarmak, uzaklaştırmak: entfernen entfernt
enthalten=içermek: enthaltet enthält
sich entscheiden=karar vermek: entscheiden entschieden
entschuldigen=özür dilemek, affetmek: entschuldigen
ergeben=sonuç vermek: ergeben
sich erinnern=hatırlamak (an): erinnere erinnerst
erkennen=tanımak, fark etmek: erkannt
erklären=açıklamak: erkläre erklärt
erlauben=izin vermek: erlaubt
ermitteln=belirlemek, soruşturmak: ermittelt
erreichen=ulaşmak: erreiche
erstatten=(ihbar) yapmak; geri ödemek: erstatten
erstellen=hazırlamak, oluşturmak: erstellt
erzählen=anlatmak: erzähl erzählt
eröffnen=açmak (hesap, dükkân): eröffnen
fahren=gitmek (araçla), sürmek: fahr fahre fahrst fahrt fährst fährt gefahren
fehlen=eksik olmak: fehle fehlen fehlt
finden=bulmak: fand finde findete gefunden gefindet gefand
fliehen=kaçmak: flieht
fragen=sormak: fragt gefragt
freigeben=onaylamak, serbest bırakmak: freigebe freigegeben
sich freuen=sevinmek: freue freust
frieren=üşümek, donmak: friert
funktionieren=çalışmak (cihaz): funktioniert
fallen=düşmek: fällt
sich fühlen=hissetmek: fühl fühle fühlt fühlten
füllen=doldurmak: füllen
füttern=(hayvan) beslemek: füttere
geben=vermek: gab gabte gebe gebte gegeben gibt
backen=(fırında) pişirmek: gebacken gebackenen
bauen=inşa etmek: gebaut
dauern=sürmek: gedauert dauert
gefallen=hoşuna gitmek: gefällt gefallt
fassen=yakalamak: gefasst
feiern=kutlamak: gefeiert
fliegen=uçmak: geflogen
fälschen=sahtesini yapmak: gefälscht
gehen=gitmek: gegangen gegeht geh gehe gehst geht gehte ging ginge gingen gingte
essen=yemek: gegessen
glauben=sanmak, inanmak: geglaubt
halten=tutmak, durmak: gehalten halt halte
helfen=yardım etmek (+ Dativ): geholfen half helfe helfte hilft holf
holen=gidip getirmek: geholt hol hole
gehören=ait olmak (+ Dativ): gehört
hören=duymak, dinlemek: hörst hört
kaufen=satın almak: gekauft kaufe
kennzeichnen=işaretlemek: gekennzeichnet
kochen=yemek yapmak, pişirmek: gekocht koche kocht
kommen=gelmek: gekommen kam kamt kamte komm komme kommst kommt kommte
lassen=bırakmak; -tirmek: gelassen lass lassen
laufen=koşmak, yürümek, işlemek: gelaufen lauft läuft
lernen=öğrenmek: gelernt lerne lernst lernt lernte
lesen=okumak: gelesen gelest geliest lese liest
lügen=yalan söylemek: gelogen lügt
gelten=geçerli olmak: gelten
machen=yapmak: gemachen gemacht mache machst machte
mischen=karıştırmak: gemischt
nennen=adını vermek, demek: genannt
nehmen=almak: genommen nahm nahmen nahmte nehm nehme nehmte nehmten nimm nimmst nimmt
passieren=olmak (olay): gepassiert passiert
planen=planlamak: geplant plant
prüfen=kontrol etmek: geprüft
putzen=temizlemek: geputzt
rauchen=sigara içmek: geraucht rauche
regnen=yağmur yağmak: geregnet regnet regent
reisen=seyahat etmek: gereist
reservieren=ayırtmak: reserviert gereserviert
retten=kurtarmak: gerettet
sagen=söylemek: gesagen gesagt sag sage sagst sagt sagte
sammeln=toplamak: gesammelt sammelt
schaffen=başarmak: geschafft
geschehen=olmak, gerçekleşmek: geschehen
schenken=hediye etmek: geschenkt
schicken=göndermek: geschicken geschickt schickt
schlafen=uyumak: geschlafen geschlaft schlafe
schmecken=tadı hoş olmak: geschmeckt
schneiden=kesmek: geschneidet geschnitten
schonen=korumak, yormamak: geschont
schreiben=yazmak: geschreibt geschrieben schreibst schreibte schrieb schrieben schrob
anschwellen=şişmek: geschwollen
sehen=görmek: gesehen geseht gesieht sah sahte sehe sehte sieh siehst sieht
sichern=emniyete almak: gesichert
sperren=kapatmak, engellemek: gesperrt
sprechen=konuşmak: gesprecht gesprochen sprach spreche spricht
gestehen=itiraf etmek: gestehe
stehlen=çalmak: gestohlen
stoppen=durdurmak: gestoppt
studieren=üniversite okumak: gestudiert studiert
stürzen=düşmek: gestürzt
suchen=aramak: gesucht suche sucht
tun=yapmak: getan tun tust tut
tragen=taşımak, giymek: getragen trage tragt trägst trägt trug
trinken=içmek: getrinkt getrunken trink trinke trinkst trinkt
vergessen=unutmak: gevergessen vergesst vergiss
verkaufen=satmak: geverkauft verkauft
gewinnen=kazanmak: gewinne gewinnt gewonnen
wirken=etki etmek, görünmek: gewirkt
gewöhnen=alıştırmak, alışmak: gewöhnt
zahlen=ödemek: gezahlt zahle
zeigen=göstermek: gezeigt zeige
öffnen=açmak: geöffnet
handeln=harekete geçmek, davranmak: handeln
heißen=adı … olmak: heiße heißt heißen
hereinkommen=içeri girmek: hereinkommen
hierherziehen=buraya taşınmak: hierhergezogen
hinuntergehen=aşağı inmek: hinuntergegangen
hoffen=ummak: hoffe
hängen=asmak, asılı olmak: häng hänge hängt
informieren=bilgilendirmek: informiert
interessieren=ilgilendirmek: interessiert
kennen=tanımak: kennst kannte
klingen=(kulağa) gelmek: klingt
kontrollieren=kontrol etmek: kontrolliert
korrigieren=düzeltmek: korrigiere
kosten=fiyatı … olmak: koste kostet
kühlen=soğutmak: kühlen
sich kümmern=ilgilenmek (um): kümmern
legen=(yatık) koymak: leg legt
leuchten=parlamak, yanmak: leuchtet
lieben=sevmek: liebt
liegen=(yatık) durmak, yatmak: liegt
melden=bildirmek: melde melden
sich merken=aklında tutmak; fark etmek: merkt
messen=ölçmek: messen
mitnehmen=yanında götürmek: mitgenommen mitnehme
mitmachen=katılmak: mitzumachen
nachmessen=yeniden ölçmek: nachgemessen nachmessen
parken=park etmek: parkt
positionieren=konumlandırmak: positioniert
räumen=boşaltmak, toplamak: räumen
reden=konuşmak: reden
reichen=yetmek; uzatmak: reichen reicht
renovieren=yenilemek, tadilat yapmak: renoviert
reparieren=tamir etmek: repariert
rufen=çağırmak: ruf rufe rufen ruft
schalten=(cihaz) açıp kapatmak: schalte schaltest
scheinen=parlamak; görünmek: scheint
schlagen=vurmak, çarpmak: schlagen
schließen=kapatmak: schließt
schwimmen=yüzmek: schwimme
schädigen=zarar vermek: schädigen
sitzen=oturmak: sitzt
sparen=para biriktirmek: spart
spazieren=gezinmek, dolaşmak: spaziere spazieren
spielen=oynamak, çalmak: spielt spielte spielten
anspringen=(motor) çalışmak: springt
spüren=hissetmek: spüren
stehen=(ayakta, dik) durmak: stand stehe stehst steht gestanden
stellen=(dik) koymak: stell stellt
stilllegen=devre dışı bırakmak: stillgelegt stilllegen
stimmen=doğru olmak: stimmt stimme
stören=rahatsız etmek: stört
teilnehmen=katılmak (an): teilzunehmen
telefonieren=telefonla konuşmak: telefoniert
trennen=ayırmak: trenn
tropfen=damlamak: tropfst tropft
übernachten=gecelemek: übernachtet
übernehmen=üstlenmek, devralmak: übernommen
üben=alıştırma yapmak: übe
umziehen=(başka eve) taşınmak: umgezogen
umgehen=(bir şeyle) baş etmek, davranmak: umzugehen
unterschreiben=imzalamak: unterschrieben
unterweisen=(iş güvenliği) bilgilendirme yapmak: unterwiesen
sich verabschieden=vedalaşmak: verabschieden
verbieten=yasaklamak: verbietet
verdienen=kazanmak; hak etmek: verdiene verdient verdienen
verhaften=tutuklamak: verhaftet
verlassen=terk etmek, ayrılmak: verlasste verließ verlässt
verlieren=kaybetmek: verlor
verpassen=kaçırmak: verpasst
verschwinden=kaybolmak: verschwand verschwunden
versprechen=söz vermek: verspreche versprochen
verstehen=anlamak: verstanden verstehe verstehst
verstecken=saklamak: versteckt
versuchen=denemek, çalışmak: versuche
vorgehen=önce gelmek: vorgeht
warten=beklemek (auf): wart warte wartest wartet
weggehen=ayrılıp gitmek: wegging
wegfahren=arabayla uzaklaşmak: weggefahren
weglaufen=kaçmak: weggelaufen
weiterarbeiten=çalışmaya devam etmek: weiterarbeiten
sich weiterentwickeln=kendini geliştirmek: weiterentwickeln
wiederholen=tekrarlamak: wiederholt
wohnen=oturmak (ikamet): wohne wohnst wohnt wohnte
zustellen=önünü kapatmak: zugestellen zugestellt
zustimmen=onaylamak, katılmak: zugestimmt
zurückkommen=geri gelmek: zurückkommt
zurücklegen=ayırmak, kenara koymak: zurücklegen
schulden=borçlu olmak: schulde
lachen=gülmek:
verzeihen=affetmek:
ich=ben: ich
du=sen: du
er=o (erkek, der): er
sie=o (kadın, die) / onu; onlar: sie
Sie=siz (resmî) / sizi: Sie
es=o (das) / onu: es
wir=biz: wir
ihr=siz (samimi); ona (kadın); onun, onların: ihr
Ihr=sizin (resmî): Ihr
mich=beni: mich
mir=bana: mir
dich=seni: dich
dir=sana: dir
ihn=onu (erkek, der): ihn
ihm=ona (erkek, das): ihm
uns=bizi, bize: uns
euch=sizi, size (samimi): euch
ihnen=onlara: ihnen
Ihnen=size (resmî): Ihnen
sich=kendini, kendine: sich
man=insan, kişi (genel): man
mein=benim: mein meine meinem meinen meiner
dein=senin: dein deine deinen deiner
sein (iyelik)=onun (erkek): seine seinem seinen
ihr (iyelik)=onun (kadın), onların: ihre ihrem ihren ihrer
Ihr (iyelik)=sizin (resmî): Ihre Ihrem Ihren Ihrer
unser=bizim: unser unsere unseren unserer
der=belirli artikel (eril): der
die=belirli artikel (dişil, çoğul): die
das=belirli artikel (nötr); bu, şu: das
den=belirli artikel: der (Akkusativ); çoğul (Dativ): den
dem=belirli artikel: der ve das (Dativ): dem
des=belirli artikel: der ve das (Genitiv), -in: des
denen=ki onlara (ilgi zamiri): denen
dessen=onun, ki onun (ilgi zamiri): dessen
ein=bir: ein eine einem einen einer eines eins
kein=hiç yok, değil: kein keine keinen keiner keins
dieser=bu: diese diesen dieser dieses
jeder=her, her biri: jede jedem jeden jeder jedes
welcher=hangi: welche welchem welchen welcher welches
jemand=birisi: jemandem
niemand=hiç kimse: niemanden
alle=hepsi, bütün: alle aller
alles=her şey: alles
beide=ikisi de, her iki: beide beiden
mancher=bazı: manche
mehrere=birkaç: mehrer mehrere
viel=çok: viele vielen vieler
wenig=az: wenige
wen=kimi: wen
wem=kime: wem
worum=ne hakkında: worum
wozu=ne için: wozu
als=-den daha; -diğinde (geçmiş); olarak: als
ob=-ip -mediğini: ob
denn=çünkü: denn
doch=ama; yahu, hani (pekiştirir): doch
sondern=aksine, bilakis: sondern
sowohl=hem (… als auch): sowohl
weder=ne (… noch): weder
entweder=ya (… oder): entweder
desto=o kadar: desto
umso=o kadar, bir o kadar: umso
je=ne kadar (… desto); -er: je
also=yani, o hâlde: also
so=böyle, o kadar: so
da=orada; o zaman; çünkü: da
dabei=yanında, bu sırada: dabei
dahin=oraya: dahin
daneben=onun yanında: daneben
daran=ona, onda, onun üzerinde: daran
darauf=onun üzerine; ona: darauf
darum=bu yüzden; onunla (kümmern): darum
darüber=onun hakkında: darüber
davon=ondan: davon
davor=ondan önce; ondan (Angst): davor
dazu=buna, bunun için: dazu
damit=bununla; -sin diye: damit
drin=içinde: drin
dran=sırası gelmiş: dran
ab=-den itibaren; ayrılan ön ek: ab
am=an dem: -de, -da (gün, yer): am
an=yanında, -e; ayrılan ön ek: an
aufs=auf das: üzerine: aufs
beim=bei dem: -de, yanında; -irken: beim
im=in dem: -de, içinde: im
ins=in das: -e, içine: ins
zum=zu dem: -e; -mek için: zum
zur=zu der: -e: zur
vom=von dem: -den: vom
fürs=für das: için: fürs
für=için: für
gegen=karşı; -e doğru (saat): gegen
per=ile, yoluyla: per
pro=başına: pro
um=saat …de; çevresinde; -mek için: um
durch=içinden, yoluyla: durch
raus=dışarı: raus
rein=içeri; saf: rein
hin=oraya, gidiş: hin
her=buraya; -den beri: her
herein=içeri: herein
hierher=buraya: hierher
los=haydi; kopmuş: los
weg=gitmiş, yok: weg
weh=acı (wehtun = acımak): weh
leid=üzgün (leidtun): leid
weiter=devam, ileri: weiter
innen=içeride: innen
außen=dışarıda: außen
abends=akşamları: abends
morgens=sabahları: morgens
vormittags=öğleden önceleri: vormittags
tagsüber=gündüzleri: tagsüber
jederzeit=her zaman: jederzeit
zurzeit=şu sıralar: zurzeit
normalerweise=normalde: normalerweise
nun=şimdi: nun
erst=ancak, daha yeni: erst
eben=işte; az önce: eben
etwa=yaklaşık: etwa
extra=ayrıca, ek: extra
bar=nakit: bar
bisschen=biraz (ein bisschen): bisschen bisschens
genauso=aynı şekilde, o kadar: genauso
gern=severek: gerner gernsten
lieber=tercihen, daha çok: liebsten
mal=bir, kez (yumuşatır): mal
mehr=daha çok: mehr
meist=çoğu; çoğunlukla: meist meiste
öfter=daha sık: öfter
sonst=yoksa; başka: sonst
völlig=tamamen: völlig
wohl=iyi, rahat; galiba: wohl
vermutlich=muhtemelen: vermutlich
selbst=kendisi: selbst
selbstverständlich=elbette: selbstverständlich
schade=yazık: schade
herzlich=içten: herzlich
willkommen=hoş geldin: willkommen
bis=-e kadar: bis
hallo=merhaba: Hallo hallo
hey=hey: Hey Hi hi
tschüss=hoşça kal: Tschüss
ach=ah: Ach ach oh Oh
hm=hım: Hm Na na Haha
okay=tamam: Okay okay
prima=harika: Prima super
verzeihung=pardon: Verzeihung
alt=eski, yaşlı: alte altem alten altes älter ältere älterer ältest älteste
andere=başka, diğer: anderen anderes
allergisch=alerjik: allergisch
bekannt=tanınmış: bekannter
besondere=özel: besondere
gut=iyi: beste besten bester gute guten guter gutes gutesten gutste
blau=mavi: blaue blauen hellblaues
blond=sarışın: blonde
braun=kahverengi: braune braunen
bunt=renkli: bunte
deutsch=Almanca, Alman: deutsche
dritte=üçüncü: dritten
dunkel=karanlık, koyu: dunkle dunklen dunkelblau dunkelrotes
eilig=acele: eilig
einfach=kolay, basit: einfacher einfachst einfachsten
einverstanden=kabul, razı (mit): einverstanden
erster=ilk: ersten
fertig=hazır, bitmiş: fertig
flexibel=esnek: flexible
freundlich=güler yüzlü, nazik: freundliche freundlichen freundlicher
frisch=taze: frische frisches
ganz=bütün; oldukça: ganze ganzen
gebraucht=kullanılmış, ikinci el: gebraucht
gelb=sarı: gelbe gelben
gesund=sağlıklı: gesunde
gewöhnungsbedürftig=alışması zaman alan: gewöhnungsbedürftig
grau=gri: graue grauen graues
groß=büyük: große großen großer größer größten
grün=yeşil: grünen
halb=yarım, buçuk: halbe halbes
interessant=ilginç: interessantes
illegal=yasa dışı: illegal
jung=genç: junger jüngste
kariert=kareli: kariertes
klein=küçük: kleine kleinen kleiner kleines
komisch=tuhaf: komische komischen
kurz=kısa: kurze kurzen kurzer
lang=uzun: lange langen langer länger
langsam=yavaş: langsamer
laut=gürültülü: lauten
leise=sessiz: leise leiser leises
letzter=son, geçen: letzten Letzter letztes
link=sol: linke
monatelang=aylarca: monatelang
monatlich=aylık: monatliche monatlichen
naiv=saf: Naiv
nächster=bir sonraki, en yakın: nächste nächsten nächstes
neu=yeni: neue neuen neuer neues
niedrig=düşük, alçak: niedriger
normal=normal: normal
offen=açık: offene
passend=uygun: passendes
persönlich=kişisel: persönlicher
radioaktiv=radyoaktif: radioaktiv
regelmäßig=düzenli: regelmäßig
richtig=doğru: richtige
rot=kırmızı: rote rotem roten roter rotes
ruhig=sakin, sessiz: ruhiger ruhigeres
rund=yuvarlak: runde
beruflich=meslekle ilgili, iş için: beruflich
beglaubigt=onaylı (tasdikli): beglaubigte
schlank=ince, zayıf: schlanke
schnell=hızlı: schneller schnelles schnellste
schwarz=siyah: schwarze schwarzen
schwer=ağır, zor: schwersten
schwierig=zor: schwierig schwierigste schwierigsten
schön=güzel: Schönen schöner schönes
spannend=heyecanlı, sürükleyici: spannenden
stark=güçlü: starke starken starker stärker
sympathisch=sempatik: sympathisch
technisch=teknik: technische technischen
teuer=pahalı: teurer
türkisch=Türk, Türkçe: türkischen
täglich=günlük: tägliche
typisch=tipik: typische typischer
unabhängig=bağımsız: unabhängig
unglücklich=mutsuz: unglücklich
unterster=en alttaki: unterste
verantwortungsvoll=sorumluluk sahibi: verantwortungsvoll
verrückt=çılgın: verrückter
warm=sıcak, ılık: warme warmen warmer
weich=yumuşak: weicht
wichtig=önemli: wichtigsten
zweiter=ikinci: zweiten
fünf=beş: fünf
drei=üç: drei
zwei=iki: zwei
vier=dört: vier
sechs=altı: sechs
sieben=yedi: sieben
acht=sekiz: acht
neun=dokuz: neun
zehn=on: zehn
elf=on bir: elf
zwölf=on iki: zwölf
vierzehn=on dört: vierzehn
sechzehn=on altı: sechzehn
siebzehn=on yedi: siebzehn siebenzehn
achtzehn=on sekiz: achtzehn
zwanzig=yirmi: zwanzig
einundzwanzig=yirmi bir: einundzwanzig zwanzigeins
zweiundzwanzig=yirmi iki: zweiundzwanzig
vierundzwanzig=yirmi dört: vierundzwanzig
vierunddreißig=otuz dört: vierunddreißig dreißigvier
dreiundvierzig=kırk üç: dreiundvierzig
fünfzig=elli: fünfzig
achtundfünfzig=elli sekiz: achtundfünfzig
sechzig=altmış: sechzig sechszig
siebenundsechzig=altmış yedi: siebenundsechzig
siebzig=yetmiş: siebzig
sechsundsiebzig=yetmiş altı: sechsundsiebzig
achtzig=seksen: achtzig
fünfundachtzig=seksen beş: fünfundachtzig
dreihundert=üç yüz: Dreihundert
fünfhundert=beş yüz: Fünfhundert
zweihunderttausend=iki yüz bin: zweihunderttausend
die Million=milyon: Million
die Absaugung=emme, aspirasyon sistemi: Absaugung
die Achtung=dikkat: Achtung
der Alarm=alarm: Alarm
der Alkohol=alkol: Alkohol
das Angebot=teklif, indirim: Angebote
der Apfel=elma: Äpfel
der Apfelkuchen=elmalı kek: Apfelkuchen
der Appetit=iştah: Appetit
der Arbeitsbeginn=işe başlama: Arbeitsbeginn
der Arbeitsplatz=iş yeri: Arbeitsplätze
der Arbeitstag=iş günü: Arbeitstag
der Ärger=sorun, kızgınlık: Ärger
das Auge=göz: Augen
der Auftrag=görev, sipariş: Auftrag
die Ausgangsdosis=çıkış dozu: Ausgangsdosis
das Auto=araba: Autos
die Bearbeitung=işlem süresi, işleme: Bearbeitung
die Behörde=resmî daire: Behörden
das Bein=bacak: Beine
die Belastung=yük, maruziyet: Belastung
der Bereich=alan: Bereich
die Beschwerde=şikâyet: Beschwerden
das Bestimmte=belirli bir şey: Bestimmtes
der Bestrahlungsplan=ışınlama planı: Bestrahlungsplans
die Bestätigung=onay belgesi: Bestätigung
der Beweis=kanıt: Beweise
das Bio=organik ürün: Bio
der Blitz=şimşek: Blitz
die Blume=çiçek: Blumen
der Bluthochdruck=yüksek tansiyon: Bluthochdruck
der Bon=fiş: Bon
der Brief=mektup: Briefe Briefen
das Brot=ekmek: Brote Broten
das Brötchen=küçük ekmek: Brötchens
die Brückenstraße=Köprü Caddesi: Brückenstraße
der Buchstabe=harf: Buchstaben
das Buch=kitap: Bücher
die Deutschkenntnisse=Almanca bilgisi: Deutschkenntnisse
der Deutschkurs=Almanca kursu: Deutschkurs
der Deutschlerner=Almanca öğrenen: Deutschlerner
das Dezibel=desibel: Dezibel
der Doktor=doktor: Doktor
das Dokument=belge: Dokumente
der Dom=katedral: Dom
das Ei=yumurta: Eier
das Einzugsdatum=taşınma tarihi: Einzugsdatum
der Enkel=torun: Enkeln
die Ente=ördek: Enten
die Erdbeere=çilek: Erdbeeren
das Ergebnis=sonuç: Ergebnisse
der Euro=avro: Euro Euros
der Fahrgast=yolcu: Fahrgäste
das Fahrrad=bisiklet: Fahrräder
der Fall=durum, olay: Fall
die Ferne=uzak: Ferne
der Feueralarm=yangın alarmı: Feueralarm
der Film=film: Filme
die Flasche=şişe: Flaschen
das Forum=forum: Forum
das Foto=fotoğraf: Fotos
die Frau=kadın, hanım: Frauen
der Freitagabend=cuma akşamı: Freitagabend
der Freund=arkadaş: Freunde Freunden
die Frühschicht=sabah vardiyası: Frühschicht
der Frühstücksraum=kahvaltı salonu: Frühstücksraum
der Fuchs=tilki: Fuchs
die Führung=rehberli tur: Führung
die Gebühr=ücret, harç: Gebühren
das Geflügel=kümes hayvanı eti: Geflügel
die Geflügelwurst=tavuk/hindi salamı: Geflügelwurst
das Gerät=cihaz: Geräte
das Geräusch=ses, gürültü: Geräusch Geräusche
das Gestell=çerçeve, iskelet: Gestell
das Gewebe=doku: Gewebe
das Glas=bardak, cam: Glases Gläser
das Gramm=gram: Gramms
der Gruß=selam: Grüßen
das Haar=saç: Haaren
die Halle=salon, hol: Halle
das Handtuch=havlu: Handtücher
das Handy=cep telefonu: Handys
das Handyverbot=telefon yasağı: Handyverbot
das Haus=ev: Häuser Hause
das Haustier=evcil hayvan: Haustiere
die Haustür=dış kapı: Haustür
der Herr=bey: Herrn
die Industrie=sanayi: Industrie
der Irrtum=yanılgı, hata: Irrtum
das Jahr=yıl: Jahre Jahren
der Job=iş: Jobs
die Karte=kart, bilet: Karten
die Kammer=oda, bölme: Kammer
die Kartoffel=patates: Kartoffeln
die Kartoffelsuppe=patates çorbası: Kartoffelsuppe
das Kind=çocuk: Kinder Kindern
das Kleid=elbise: Kleider
die Kohlensäure=(içecekte) gaz: Kohlensäure
der Kommissar=komiser: Kommissar
die Krankmeldung=hastalık bildirimi: Krankmeldung
die Krankschreibung=istirahat raporu: Krankschreibung
die Kugel=top (dondurma), küre: Kugeln Kugelns
der Kunde=müşteri: Kunden
das Lager=depo: Lager
die Lunge=akciğer: Lunge
die Lust=istek: Lust
der Lärmbereich=gürültülü alan: Lärmbereich
die Mail=e-posta: Mail
der Mann=adam: Mannes Männern
der Marktplatz=pazar meydanı: Marktplatz
die Maßnahme=önlem: Maßnahmen
das Medikament=ilaç: Medikamente
der Mensch=insan: Mensch Menschen
das Merkblatt=bilgi föyü: Merkblatt
die Messung=ölçüm: Messung
der Messwert=ölçüm değeri: Messwerte
die Minute=dakika: Minuten
der Monat=ay: Monate Monaten
der Nachbar=komşu: Nachbarn
die Nachricht=haber, mesaj: Nachrichten
der Nachteil=dezavantaj: Nachteile
die Nacht=gece: Nächte
der Name=isim: Namen
der Nebensatz=yan cümle: Nebensatz
der Nebentisch=yan masa: Nebentisch
das Neustadt-Rennen=Neustadt yarışı: Neustadt-Rennen
das Niveau=seviye: Niveau
die Nuss=kuruyemiş, fındık: Nüsse
die Ordnung=düzen (in Ordnung = tamam): Ordnung
das Orgelkonzert=org konseri: Orgelkonzert
der Ort=yer: Ort
die Palette=palet: Paletten
der Patient=hasta: Patienten
die Person=kişi: Personen
das Plakat=afiş: Plakate
der Platz=yer, meydan: Plätze
das Problem=sorun: Probleme
die Rate=taksit: Raten
die Regel=kural: Regeln
der Regen=yağmur: Regens
der Rest=kalan, üstü: Rest
das Rind=sığır: Rind
die Rose=gül: Rosen
die Ruhezeit=sessizlik saati, dinlenme süresi: Ruhezeiten
der Rundgang=tur, dolaşma: Rundgang
die Rückfahrt=dönüş yolculuğu: Rückfahrt
der Samstagmorgen=cumartesi sabahı: Samstagmorgen
der Schatz=hazine; canım: Schatz
die Scheibe=dilim, cam: Scheiben
die Schicht=vardiya: Schichten
der Schmerz=ağrı: Schmerzen
der Schuh=ayakkabı: Schuhe
die Schutzausrüstung=koruyucu donanım: Schutzausrüstung
die Schutzhaube=koruma kapağı: Schutzhaube
die Schutzkleidung=koruyucu kıyafet: Schutzkleidung
die Schwäche=zayıf yön: Schwächen
die Seite=yan, sayfa: Seiten
der Senior=yaşlı, emekli: Senioren
der Sicherheitsgrund=güvenlik nedeni: Sicherheitsgründen
der Sicherheitsschuh=iş güvenliği ayakkabısı: Sicherheitsschuhe
die Sicherheitsunterweisung=iş güvenliği bilgilendirmesi: Sicherheitsunterweisung
der Smalltalk=ayaküstü sohbet: Smalltalk
das Sonderangebot=indirim: Sonderangebote
der Sonntagabend=pazar akşamı: Sonntagabend
die Sorge=kaygı: Sorgen
die Sorte=çeşit: Sorten
die Spitze=uç: Spitzen
die Sprache=dil: Sprachen
die Strahlenschutz-Unterweisung=radyasyondan korunma bilgilendirmesi: Strahlenschutz-Unterweisung
die Strecke=güzergâh: Strecke
die Stunde=saat, ders: Stunden
die Stärke=güçlü yön: Stärken
die Säge=testere: Säge
der Satz=cümle: Sätze
der Tag=gün: Tage Tagen Tages
das Taxi-Unternehmen=taksi şirketi: Taxi-Unternehmen
der Taxifahrer=taksici: Taxifahrer
das Team=ekip: Team
der Teil=parça, bölüm: Teil
der Teller=tabak: Tellers
der Tipp=ipucu, öneri: Tipp
die Tomate=domates: Tomaten Tomates
die Tomatensuppe=domates çorbası: Tomatensuppe
die Tonne=çöp bidonu; ton: Tonne
die Tulpe=lale: Tulpen
die Uhr=saat: Uhren
der Unternehmer=girişimci: Unternehmer
die Unterschrift=imza: Unterschriften
die Variante=seçenek: Variante Varianten
das Verb=fiil: Verb
der Voraus=ön (im Voraus = önceden): Voraus
die Vorerkrankung=önceki hastalık: Vorerkrankungen
der Vorrang=öncelik: Vorrang
der Vorteil=avantaj: Vorteile
der Wagen=araba: Wagen
das Wasserphantom=su fantomu: Wasserphantom
das Wasser=su: Wassers
der Wert=değer: Werte
die WG=ev arkadaşlığı, ortak ev: WG
die Woche=hafta: Wochen
der Wochenmarkt=haftalık pazar: Wochenmarkt
die Zeile=satır: Zeile
der Zeitdruck=zaman baskısı: Zeitdruck
die Zuverlässigkeit=güvenilirlik: Zuverlässigkeit
das Türkisch=Türkçe:
werden=olmak; -ecek; -ilmek: werden
grillen=mangal yapmak: grillen
meinen=kastetmek, düşünmek: meinte
gut=iyi: gutter
`;
