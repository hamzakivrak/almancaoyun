/* Dükkânlar ve diğer binalar; biçim places.js ile aynı */
const ORTE2_TXT = String.raw`
@ supermarkt | Im Supermarkt | Süpermarkette
w A1: die Kasse=kasa; der Einkaufswagen=alışveriş arabası; der Einkaufskorb=alışveriş sepeti; das Regal=raf; die Tüte=poşet; das Sonderangebot=indirimli ürün; das Obst=meyve; das Gemüse=sebze; das Mehl=un
w A2: der Pfandautomat=depozito makinesi; das Pfand=depozito; der Kassenbon=fiş; das Haltbarkeitsdatum=son tüketim tarihi; das Kühlregal=soğutucu raf; abgelaufen=tarihi geçmiş; die Kundenkarte=müşteri kartı; ausverkauft=tükenmiş
p: Wo finde ich den Reis? = Pirinci nerede bulabilirim?
p: Brauchen Sie eine Tüte? = Poşet lazım mı?
p: Haben Sie das auch in Bio? = Bunun organiği de var mı?
p: Kann ich hier Flaschen zurückgeben? = Burada şişe iade edebilir miyim?
# A1 | regal | Wo ist der Reis? | Pirinç nerede?
i: Aradığını bulamıyorsun. Çalışana sor.
> Kann ich Ihnen helfen? = Yardımcı olabilir miyim?
? Ja, wo finde ich den Reis? | Ja, wo finde ich der Reis? | Ja, wo ich finde den Reis? ~ der Reis Akkusativ'de den; fiil 2. sırada.
> Im dritten Gang, rechts oben im Regal. = Üçüncü koridorda, sağda rafın üstünde.
? Danke! Und haben Sie auch frisches Brot? | Danke! Und haben Sie auch frische Brot? | Danke! Und hast Sie auch frisches Brot? ~ das Brot, artikelsiz: frisches.
> Ja, vorn beim Eingang. Die Milch ist heute im Angebot. = Evet, önde girişte. Süt bugün indirimde.
? Super, dann nehme ich zwei Flaschen. | Super, dann ich nehme zwei Flaschen. | Super, dann nehme ich zwei Flasche. ~ dann + fiil; die Flasche → zwei Flaschen.
# A2 | kasse | An der Kasse | Kasada
i: Ödeme zamanı. Bir ürünün fiyatı yanlış çıkıyor.
> Hallo! Haben Sie eine Kundenkarte? = Merhaba! Müşteri kartınız var mı?
? Nein, aber ich brauche bitte eine Tüte. | Nein, aber ich brauche bitte einen Tüte. | Nein, aber ich brauchen bitte eine Tüte. ~ die Tüte → eine.
> Das macht dann 23,40 Euro. = 23,40 euro tutuyor.
? Moment, der Käse war doch im Angebot. | Moment, den Käse war doch im Angebot. | Moment, der Käse hat doch im Angebot. ~ Özne yalın: der Käse; im Angebot sein.
> Stimmt, Entschuldigung! Das macht 21,90 Euro. = Doğru, özür dilerim! 21,90 euro.
? Kein Problem. Kann ich mit Karte zahlen? | Kein Problem. Kann ich mit Karte gezahlt? | Kein Problem. Ich kann mit Karte zahlen? ~ Soru: fiil başta; asıl fiil yalın.
> Natürlich. Möchten Sie den Bon? = Elbette. Fişi ister misiniz?
? Ja, bitte, falls ich etwas umtauschen muss. | Ja, bitte, falls ich muss etwas umtauschen. | Ja, bitte, falls etwas ich umtauschen muss. ~ falls → modal en sonda.

@ apotheke | In der Apotheke | Eczanede
w A2: das Rezept=reçete; die Kopfschmerztablette=baş ağrısı hapı; der Hustensaft=öksürük şurubu; die Nasentropfen=burun damlası; die Packungsbeilage=prospektüs; rezeptfrei=reçetesiz; die Nebenwirkung=yan etki; die Dosierung=dozaj; dreimal täglich=günde üç kez; die Apothekerin=eczacı (kadın)
p: Ich brauche etwas gegen Husten. = Öksürüğe karşı bir şeye ihtiyacım var.
p: Wie oft muss ich das einnehmen? = Bunu ne sıklıkta almalıyım?
p: Vor oder nach dem Essen? = Yemekten önce mi sonra mı?
p: Ist das Medikament rezeptfrei? = İlaç reçetesiz mi?
# A2 | apotheker | Etwas gegen Husten | Öksürük için bir şey
i: Üşüttün. Eczacıya derdini anlat, kullanımını sor.
> Guten Tag! Was kann ich für Sie tun? = İyi günler! Size nasıl yardımcı olabilirim?
? Ich brauche etwas gegen Husten und Halsschmerzen. | Ich brauche etwas für Husten und Halsschmerzen. | Ich brauche etwas gegen dem Husten und Halsschmerzen. ~ -e karşı = gegen + Akkusativ.
> Seit wann haben Sie die Beschwerden? Haben Sie auch Fieber? = Şikâyetiniz ne zamandır var? Ateşiniz de var mı?
? Seit vorgestern, aber Fieber habe ich keins. | Seit vorgestern, aber Fieber ich habe keins. | Vor vorgestern, aber Fieber habe ich keins. ~ Süren durum: seit; fiil 2. sırada.
> Dann empfehle ich Ihnen diesen Saft. Sind Sie gegen etwas allergisch? = O zaman size bu şurubu öneririm. Bir şeye alerjiniz var mı?
? Nein. Wie oft muss ich ihn einnehmen? | Nein. Wie oft muss ich es einnehmen? | Nein. Wie oft muss ich ihn nehme ein? ~ der Saft → ihn; modal + einnehmen.
> Das steht auf der Packung. Wenn es nach drei Tagen nicht besser wird, gehen Sie zum Arzt. = Kutunun üzerinde yazıyor. Üç günde düzelmezse doktora gidin.
? Vielen Dank! Was kostet der Saft? | Vielen Dank! Was kosten der Saft? | Vielen Dank! Was kostet den Saft? ~ Tekil özne: der Saft kostet.
# A2 | apotheker | Ein Rezept einlösen | Reçeteyle ilaç almak
i: Doktorun yazdığı ilacı alacaksın.
> Haben Sie ein Rezept? = Reçeteniz var mı?
? Ja, mein Arzt hat es mir heute ausgestellt. | Ja, mein Arzt hat es mich heute ausgestellt. | Ja, mein Arzt ist es mir heute ausgestellt. ~ Kişiye Dativ: mir; ausstellen: haben.
> Das Medikament müssen wir bestellen. Es kommt morgen um zehn. = İlacı sipariş etmemiz gerek. Yarın onda gelir.
? Gut, dann hole ich es morgen ab. | Gut, dann hole ich ihn morgen ab. | Gut, dann abhole ich es morgen. ~ das Medikament → es; abholen ayrılır.
> Haben Sie sonst noch Fragen? = Başka sorunuz var mı?
? Ja, darf man danach Auto fahren? | Ja, darf man danach Auto fahrt? | Ja, muss man danach Auto fahren? ~ İzin: dürfen + yalın fiil.

@ bank | In der Bank | Bankada
w A2: das Girokonto=vadesiz hesap; der Geldautomat=bankamatik; das Geld abheben=para çekmek; das Geld einzahlen=para yatırmak; die Überweisung=havale; die Geheimzahl=şifre (PIN); der Kontoauszug=hesap özeti; die Bankkarte=banka kartı; das Onlinebanking=internet bankacılığı; der Bankberater=banka danışmanı
p: Ich möchte ein Konto eröffnen. = Bir hesap açmak istiyorum.
p: Meine Karte wurde eingezogen. = Kartım makinede kaldı.
p: Wie hoch sind die Gebühren? = Ücretler ne kadar?
# A2 | berater | Ein Konto eröffnen | Hesap açmak
i: Maaşın için bir hesap lazım.
> Guten Tag! Sie möchten ein Konto eröffnen? = İyi günler! Hesap mı açmak istiyorsunuz?
? Ja, ich brauche ein Girokonto für mein Gehalt. | Ja, ich brauche einen Girokonto für mein Gehalt. | Ja, ich brauche ein Girokonto für meinem Gehalt. ~ das Konto → ein; für + Akkusativ: mein Gehalt.
> Dafür brauche ich Ihren Ausweis und Ihre Meldebescheinigung. = Bunun için kimliğiniz ve ikamet belgeniz gerekiyor.
? Hier, bitte. Kostet das Konto monatliche Gebühren? | Hier, bitte. Kostet das Konto monatlichen Gebühren? | Hier, bitte. Kosten das Konto monatliche Gebühren? ~ Çoğul Akkusativ, artikelsiz: monatliche Gebühren.
> Nein, wenn jeden Monat Geld eingeht, ist es kostenlos. = Hayır, her ay para girerse ücretsiz.
? Prima. Wann bekomme ich die Karte und die Geheimzahl? | Prima. Wann ich bekomme die Karte und die Geheimzahl? | Prima. Wann bekomme ich der Karte und die Geheimzahl? ~ W-soru + fiil + özne; die Karte.
> In etwa einer Woche mit der Post, aus Sicherheitsgründen in zwei Briefen. = Yaklaşık bir haftada postayla, güvenlik için iki ayrı mektupta.
? Alles klar. Wo muss ich unterschreiben? | Alles klar. Wo muss ich unterschrieben? | Alles klar. Wohin muss ich unterschreiben? ~ modal + yalın fiil: unterschreiben.

@ kino | Im Kino | Sinemada
w A1: die Eintrittskarte=giriş bileti; die Leinwand=perde (sinema); die Reihe=sıra; der Sitzplatz=koltuk, oturma yeri; die Vorstellung=gösterim; der Kinosaal=salon; die Cola=kola
w A2: der Untertitel=altyazı; die Originalfassung=orijinal dilinde gösterim; synchronisiert=dublajlı; ermäßigt=indirimli
p: Zwei Karten für die Vorstellung um acht, bitte. = Sekiz seansına iki bilet lütfen.
p: Gibt es noch Plätze in der Mitte? = Ortada hâlâ yer var mı?
# A1 | kinokasse | Zwei Karten, bitte! | İki bilet lütfen!
i: Akşam seansına bilet al.
> Hallo! Für welchen Film? = Merhaba! Hangi film için?
? Zwei Karten für den Krimi um acht, bitte. | Zwei Karten für der Krimi um acht, bitte. | Zwei Karte für den Krimi um acht, bitte. ~ für + Akkusativ: den; die Karte → Karten.
> Vorn oder hinten? = Önden mi arkadan mı?
? Lieber hinten in der Mitte. | Lieber hinten in die Mitte. | Mehr gern hinten in der Mitte. ~ Konum: in der Mitte (Dativ); gern → lieber.
> Reihe zehn, Platz fünf und sechs. Das macht vierundzwanzig Euro. = Onuncu sıra, beş ve altı numara. Yirmi dört euro.
? Hier, bitte. Hat der Film Untertitel? | Hier, bitte. Hat den Film Untertitel? | Hier, bitte. Ist der Film Untertitel? ~ Özne yalın: der Film hat …
> Ja, auf Deutsch. Möchten Sie noch Popcorn? = Evet, Almanca. Patlamış mısır da ister misiniz?
? Ja, einmal Popcorn und zwei Wasser. | Ja, einmal Popcorn und zwei Wassers. | Ja, eine Popcorn und zwei Wasser. ~ Siparişte: einmal/zweimal; içecekte çoğul eki gelmez.

@ polizei | Auf der Polizeiwache | Karakolda
w A2: die Anzeige erstatten=suç duyurusunda bulunmak; der Diebstahl=hırsızlık; das Protokoll=tutanak; der Zeuge=tanık; der Tatort=olay yeri; beschreiben=tarif etmek; der Fundort=bulunduğu yer; die Wache=karakol
p: Ich möchte eine Anzeige erstatten. = Şikâyetçi olmak istiyorum.
p: Mir wurde die Tasche gestohlen. = Çantam çalındı.
# B1 | wache | Eine Anzeige erstatten | Şikâyetçi olmak
i: Trende telefonun çalındı. Olayı anlat.
> Guten Tag. Was ist passiert? = İyi günler. Ne oldu?
? Mir ist im Zug das Handy gestohlen worden. | Ich bin im Zug das Handy gestohlen worden. | Mir ist im Zug das Handy gestohlen geworden. ~ Edilgen Perfekt: ist … worden; kimden: Dativ (mir).
> Wann haben Sie es zuletzt benutzt? = En son ne zaman kullandınız?
? Kurz bevor ich eingestiegen bin, also gegen neun Uhr. | Kurz bevor ich bin eingestiegen, also gegen neun Uhr. | Kurz nachdem ich eingestiegen bin, also gegen neun Uhr. ~ -meden önce: bevor; fiil sonda.
> Ist Ihnen jemand aufgefallen? = Dikkatinizi çeken biri oldu mu?
? Ja, ein Mann, der die ganze Zeit neben mir stand. | Ja, ein Mann, den die ganze Zeit neben mir stand. | Ja, ein Mann, der stand die ganze Zeit neben mir. ~ Relativ özne: der; fiil sonda.
> Bitte lesen Sie das Protokoll durch und unterschreiben Sie es. = Lütfen tutanağı okuyup imzalayın.
? Könnte ich eine Kopie für die Versicherung bekommen? | Könnte ich eine Kopie für der Versicherung bekommen? | Könnte ich eine Kopie für die Versicherung bekomme? ~ für + Akkusativ: die; modal + yalın fiil.

@ bahnhof | Im Bahnhof | İstasyonda
w A1: das Gleis=peron, ray; die Fahrkarte=bilet; die Anzeigetafel=sefer panosu; der Fahrkartenautomat=bilet makinesi; das Schließfach=emanet dolabı; der Bahnsteig=peron; die Rückfahrkarte=gidiş dönüş bileti
w A2: der Anschluss=aktarma bağlantısı; die Verspätung=rötar; einen Sitzplatz reservieren=yer ayırtmak; einfache Fahrt=tek yön; ausfallen=iptal olmak
p: Einmal nach Köln und zurück, bitte. = Köln'e bir gidiş dönüş lütfen.
p: Muss ich umsteigen? = Aktarma yapmam gerekiyor mu?
p: Von welchem Gleis fährt der Zug ab? = Tren hangi perondan kalkıyor?
# A2 | schalter | Eine Fahrkarte kaufen | Bilet almak
i: Hafta sonu Köln'e gidiyorsun.
> Der Nächste, bitte! Wohin möchten Sie? = Sıradaki lütfen! Nereye gitmek istiyorsunuz?
? Nach Köln, hin und zurück, bitte. | Zu Köln, hin und zurück, bitte. | In Köln, hin und zurück, bitte. ~ Şehre gidiş: nach.
> Wann möchten Sie fahren? = Ne zaman gitmek istiyorsunuz?
? Am Samstagmorgen, und zurück am Sonntagabend. | Im Samstagmorgen, und zurück im Sonntagabend. | Um Samstagmorgen, und zurück um Sonntagabend. ~ Gün ve gün bölümü: am.
> Um 8:14 Uhr gibt es einen Zug. Sie müssen in Hannover umsteigen. = 8:14'te bir tren var. Hannover'de aktarma yapmalısınız.
? Wie viel Zeit habe ich zum Umsteigen? | Wie viel Zeit habe ich zu Umsteigen? | Wie viele Zeit habe ich zum Umsteigen? ~ Sayılamaz: wie viel; zum + isimleşmiş fiil.
> Zwölf Minuten. Das reicht normalerweise. = On iki dakika. Normalde yeter.
? Und was passiert, wenn der Zug Verspätung hat? | Und was passiert, wenn der Zug hat Verspätung? | Und was passiert, wenn der Zug ist Verspätung? ~ wenn → fiil sonda; Verspätung haben.

@ zeitung | In der Redaktion | Gazetede
w B1: die Redaktion=yazı işleri; der Redakteur=editör; das Interview=röportaj; die Schlagzeile=manşet; der Leserbrief=okur mektubu; recherchieren=araştırmak; die Quelle=kaynak; das Titelbild=kapak resmi; der Druck=baskı; die Auflage=tiraj
p: Darf ich Ihre Antwort zitieren? = Cevabınızı alıntılayabilir miyim?
p: Woher haben Sie diese Information? = Bu bilgiyi nereden aldınız?
# B1 | redakteur | Ein Interview geben | Röportaj vermek
i: Gazete, şehre yeni gelenleri yazıyor. Sorulara cevap ver.
> Danke, dass Sie gekommen sind. Warum haben Sie sich für Neustadt entschieden? = Geldiğiniz için teşekkürler. Neden Neustadt'ı seçtiniz?
? Eigentlich war es Zufall, aber inzwischen fühle ich mich hier wohl. | Eigentlich es war Zufall, aber inzwischen fühle ich mich hier wohl. | Eigentlich war es Zufall, aber inzwischen fühle ich hier wohl. ~ Zarftan sonra fiil; sich wohlfühlen.
> Was war am Anfang am schwierigsten? = Başta en zoru neydi?
? Am schwierigsten war es, die Behörden zu verstehen. | Am schwierigsten war es, die Behörden verstehen. | Am schwierigste war es, die Behörden zu verstehen. ~ es war …, … zu + mastar; am …-sten.
> Welchen Rat würden Sie anderen geben? = Başkalarına ne tavsiye edersiniz?
? Man sollte keine Angst haben, Fehler zu machen. | Man sollte kein Angst haben, Fehler zu machen. | Man sollte keine Angst haben, Fehler machen. ~ die Angst → keine; Angst haben, … zu machen.
> Ein schöner Satz! Dürfen wir den als Schlagzeile nehmen? = Güzel cümle! Bunu manşet yapabilir miyiz?
? Gern, solange mein Nachname nicht genannt wird. | Gern, solange mein Nachname wird nicht genannt. | Gern, solange mein Nachname nicht genannt worden. ~ solange → fiil sonda; edilgen.

@ werkstatt | In der Werkstatt | Tamirhanede
w A2: die Hebebühne=araç lifti; der Werkzeugkasten=alet çantası; das Motoröl=motor yağı; die Bremse=fren; der Auspuff=egzoz; die Batterie=akü, pil; der Kostenvoranschlag=ön maliyet teklifi; die Inspektion=bakım; der Winterreifen=kış lastiği; das Ersatzteil=yedek parça
p: Mein Auto springt nicht an. = Arabam çalışmıyor.
p: Was wird die Reparatur ungefähr kosten? = Tamir yaklaşık ne tutar?
# A2 | mechaniker | Das Auto macht Geräusche | Arabadan ses geliyor
i: Fren yaparken garip bir ses geliyor. Arabayı bırak.
> Na, was fehlt dem Wagen denn? = Eee, arabanın nesi var?
? Er macht komische Geräusche, wenn ich bremse. | Er macht komische Geräusche, wenn bremse ich. | Es macht komischen Geräusche, wenn ich bremse. ~ der Wagen → er; wenn → fiil sonda.
> Das sind bestimmt die Bremsen. Wann waren Sie zuletzt bei der Inspektion? = Kesin frenlerdir. En son ne zaman bakıma gittiniz?
? Ich glaube, vor zwei Jahren. | Ich glaube, seit zwei Jahren. | Ich glaube, vor zwei Jahre. ~ -önce = vor + Dativ: Jahren.
> Oh je. Lassen Sie den Wagen hier, ich sehe ihn mir an. = Eyvah. Arabayı burada bırakın, bir bakayım.
? Wie lange wird die Reparatur dauern? | Wie lange wird die Reparatur gedauert? | Wie lange die Reparatur wird dauern? ~ Gelecek: wird + mastar sonda.
> Bis morgen Abend. Ich rufe Sie an, sobald er fertig ist. = Yarın akşama kadar. Biter bitmez ararım.
? Gut. Machen Sie mir bitte vorher einen Kostenvoranschlag. | Gut. Machen Sie mich bitte vorher einen Kostenvoranschlag. | Gut. Machen Sie mir bitte vorher ein Kostenvoranschlag. ~ Kişiye Dativ: mir; der Voranschlag → einen.

@ buero | Im Büro | Ofiste
w A2: der Schreibtisch=çalışma masası; der Bildschirm=ekran; der Bürostuhl=ofis sandalyesi; die Besprechung=toplantı; der Kopierer=fotokopi makinesi; das Vorstellungsgespräch=iş görüşmesi; der Lebenslauf=özgeçmiş; der Vertrag=sözleşme; der Papierkorb=çöp sepeti; die Akte=dosya
p: Ich habe einen Termin mit Frau Richter. = Richter Hanım'la randevum var.
p: Meine Stärken sind Zuverlässigkeit und Geduld. = Güçlü yanlarım güvenilirlik ve sabır.
# B1 | personal | Ein Vorstellungsgespräch | İş görüşmesi
i: İş görüşmesindesin. Kendini tanıt ve iyi bir soru sor.
> Schön, dass Sie da sind. Erzählen Sie bitte kurz etwas über sich. = Hoş geldiniz. Lütfen kısaca kendinizden bahsedin.
? Ich habe mehrere Jahre in der Industrie gearbeitet und lerne seit einem Jahr Deutsch. | Ich habe mehrere Jahre in der Industrie gearbeitet und lerne seit ein Jahr Deutsch. | Ich bin mehrere Jahre in der Industrie gearbeitet und lerne seit einem Jahr Deutsch. ~ arbeiten: haben; seit + Dativ: einem Jahr.
> Warum möchten Sie bei uns arbeiten? = Neden bizimle çalışmak istiyorsunuz?
? Weil mich die Aufgabe interessiert und ich mich weiterentwickeln möchte. | Weil die Aufgabe interessiert mich und ich möchte mich weiterentwickeln. | Weil mir die Aufgabe interessiert und ich mich weiterentwickeln möchte. ~ interessieren + Akkusativ (mich); weil → fiil sonda.
> Wo sehen Sie Ihre Schwächen? = Zayıf yanlarınız nelerdir?
? Manchmal bin ich zu genau, aber ich arbeite daran. | Manchmal ich bin zu genau, aber ich arbeite daran. | Manchmal bin ich zu genau, aber ich arbeite darauf. ~ Zarftan sonra fiil; arbeiten an → daran.
> Haben Sie noch Fragen an uns? = Bize sorunuz var mı?
? Ja, wie sieht ein typischer Arbeitstag bei Ihnen aus? | Ja, wie sieht ein typische Arbeitstag bei Ihnen aus? | Ja, wie aussieht ein typischer Arbeitstag bei Ihnen? ~ aussehen ayrılır; ein typischer Tag.

@ kirche | In der Kirche | Kilisede
w A2: die Orgel=org; die Kerze=mum; der Altar=sunak; die Kirchenbank=kilise sırası; das Kirchenfenster=vitray; die Glocke=çan; das Konzert=konser; der Eintritt=giriş ücreti; besichtigen=gezmek
p: Darf man hier fotografieren? = Burada fotoğraf çekilebilir mi?
p: Wann wurde die Kirche gebaut? = Kilise ne zaman yapıldı?
# A2 | fuehrerin | Eine Führung | Rehberli tur
i: Tarihî binayı geziyorsun. Rehbere sorular sor.
> Willkommen! Die Kirche ist über 250 Jahre alt. = Hoş geldiniz! Kilise 250 yıldan daha eski.
? Wirklich? Wann wurde sie gebaut? | Wirklich? Wann wurde es gebaut? | Wirklich? Wann hat sie gebaut? ~ die Kirche → sie; edilgen: wurde gebaut.
> 1750. Der Turm ist sogar noch älter. = 1750'de. Kule daha da eski.
? Darf ich hier drinnen Fotos machen? | Darf ich hier drinnen Fotos mache? | Muss ich hier drinnen Fotos machen? ~ İzin istemek: dürfen + yalın fiil.
> Ja, aber bitte ohne Blitz. Am Sonntag gibt es ein Orgelkonzert. = Evet ama flaşsız lütfen. Pazar günü org konseri var.
? Kostet das Konzert Eintritt? | Kostet der Konzert Eintritt? | Kosten das Konzert Eintritt? ~ das Konzert, tekil: kostet.

@ baeckerei | In der Bäckerei | Fırında
w A1: das Vollkornbrot=tam buğday ekmeği; das Mohnbrötchen=haşhaşlı ekmek; geschnitten=dilimlenmiş; der Bäcker=fırıncı; das Stück=adet, dilim; das Rosinenbrötchen=üzümlü çörek
p: Ich hätte gern vier Brötchen. = Dört küçük ekmek rica ediyorum.
p: Geschnitten, bitte. = Dilimlenmiş lütfen.
p: Ist das Brot von heute? = Ekmek bugünün mü?
# A1 | baeckerin | Frische Brötchen | Taze ekmek
i: Kahvaltı için ekmek al.
> Guten Morgen! Was darf es sein? = Günaydın! Ne vereyim?
? Ich hätte gern vier Brötchen und eine Brezel. | Ich hätte gern vier Brötchens und eine Brezel. | Ich hätte gern vier Brötchen und einen Brezel. ~ das Brötchen → die Brötchen; die Brezel → eine.
> Gern. Darf es sonst noch etwas sein? = Tabii. Başka bir şey?
? Ja, ein Vollkornbrot, bitte geschnitten. | Ja, einen Vollkornbrot, bitte geschnitten. | Ja, ein Vollkornbrot, bitte geschneidet. ~ das Brot → ein; schneiden → geschnitten.
> Das macht acht Euro zwanzig. = Sekiz euro yirmi.
? Hier sind zehn Euro. | Hier ist zehn Euros. | Hier sind zehn Euros. ~ Tutarda Euro ek almaz.
> Und eins achtzig zurück. Schönen Tag noch! = Bir seksen de para üstü. İyi günler!
? Danke, ebenfalls! | Danke, gleich! | Danke, bitte! ~ Karşılık: ebenfalls / gleichfalls = size de.

@ buchladen | Im Buchladen | Kitapçıda
w A2: der Roman=roman; das Kinderbuch=çocuk kitabı; das Wörterbuch=sözlük; der Reiseführer=gezi rehberi; der Bestseller=çok satan; der Autor=yazar; als Geschenk einpacken=hediye paketi yapmak; das Lesezeichen=kitap ayracı
p: Ich suche ein Buch für Deutschlerner. = Almanca öğrenenler için bir kitap arıyorum.
p: Könnten Sie es als Geschenk einpacken? = Hediye paketi yapar mısınız?
# A2 | buchhaendler | Ein passendes Buch | Uygun bir kitap
i: Seviyene uygun bir roman arıyorsun.
> Suchen Sie etwas Bestimmtes? = Belirli bir şey mi arıyorsunuz?
? Ja, einen spannenden Krimi, der nicht zu schwer ist. | Ja, ein spannenden Krimi, der nicht zu schwer ist. | Ja, einen spannenden Krimi, den nicht zu schwer ist. ~ der Krimi → einen spannenden; relativ özne: der.
> Lernen Sie noch Deutsch? Dann empfehle ich Ihnen dieses hier. = Hâlâ Almanca mı öğreniyorsunuz? O zaman size bunu öneririm.
? Worum geht es in dem Buch? | Warum geht es in dem Buch? | Worum geht es in das Buch? ~ Konusu ne: worum geht es; Wo? in dem Buch.
> Um einen Taxifahrer, der einen Dieb sucht. = Bir hırsızı arayan taksiciyi anlatıyor.
? Das klingt interessant! Ich nehme es. | Das klingt interessant! Ich nehme ihn. | Das klingt interessantes! Ich nehme es. ~ das Buch → es; klingen'den sonra sıfat eksiz.

@ friseur | Beim Friseur | Kuaförde
w A2: der Haarschnitt=saç kesimi; die Spitzen schneiden=uçlardan almak; der Pony=kâkül; der Bart=sakal; färben=boyamak; föhnen=fönlemek; der Rasierer=tıraş makinesi; der Umhang=kuaför önlüğü; kürzer=daha kısa
p: Nur die Spitzen, bitte. = Yalnızca uçlardan lütfen.
p: An den Seiten bitte etwas kürzer. = Yanlardan biraz daha kısa lütfen.
# A2 | friseurin | Einmal schneiden, bitte | Saç kesimi
i: Saçını nasıl istediğini anlat, yoksa vay hâline!
> Hallo! Haben Sie einen Termin? = Merhaba! Randevunuz var mı?
? Nein, geht es auch ohne Termin? | Nein, geht es auch ohne einem Termin? | Nein, gehst es auch ohne Termin? ~ ohne + Akkusativ; es geht = olur.
> Klar, setzen Sie sich. Wie hätten Sie es denn gern? = Tabii, oturun. Nasıl olsun?
? An den Seiten kurz, oben bitte etwas länger. | An die Seiten kurz, oben bitte etwas länger. | An den Seiten kurz, oben bitte etwas langer. ~ Wo? an den Seiten; lang → länger.
> Soll ich den Bart auch schneiden? = Sakalı da keseyim mi?
? Ja, aber nur ein bisschen. | Ja, aber nur ein bisschens. | Ja, aber nur einen bisschen. ~ Kalıp: ein bisschen (değişmez).
> So, fertig! Gefällt es Ihnen? = Evet, bitti! Beğendiniz mi?
? Ja, es sieht super aus! Was bekommen Sie? | Ja, es sieht super! Was bekommen Sie? | Ja, es aussieht super! Was bekommen Sie? ~ aussehen ayrılır; borcum ne: Was bekommen Sie?

@ blumen | Im Blumengeschäft | Çiçekçide
w A2: der Strauß=buket; die Vase=vazo; die Sonnenblume=ayçiçeği; die Blüte=çiçek (taç); gießen=sulamak; die Erde=toprak; der Anlass=vesile; das Geschenkband=hediye kurdelesi; verwelken=solmak
p: Ich suche Blumen für einen Geburtstag. = Bir doğum günü için çiçek arıyorum.
p: Wie oft muss ich die Pflanze gießen? = Bitkiyi ne sıklıkta sulamalıyım?
# A2 | floristin | Ein Strauß für Oma Hilde | Hilde Nine'ye buket
i: Doğum günü için çiçek seç.
> Guten Tag! Für welchen Anlass suchen Sie Blumen? = İyi günler! Ne vesileyle çiçek arıyorsunuz?
? Für den Geburtstag einer alten Dame. | Für dem Geburtstag einer alten Dame. | Für den Geburtstag eine alte Dame. ~ für + Akkusativ: den; "-nın" Genitiv: einer alten Dame.
> Wie schön! Mag sie lieber Rosen oder Tulpen? = Ne güzel! Gülleri mi laleleri mi tercih eder?
? Ich glaube, sie mag gelbe Tulpen am liebsten. | Ich glaube, sie mag gelben Tulpen am liebsten. | Ich glaube, sie mag gelbe Tulpen am gernsten. ~ Çoğul Akk.: gelbe; gern → am liebsten.
> Wie viel möchten Sie ungefähr ausgeben? = Yaklaşık ne kadar harcamak istersiniz?
? Nicht mehr als zwanzig Euro. | Nicht mehr wie zwanzig Euro. | Nicht viel als zwanzig Euro. ~ -den fazla: mehr als.

@ eis | Im Eiscafé | Dondurmacıda
w A1: die Kugel=top (dondurma); die Waffel=külah; der Becher=kap; die Sorte=çeşit; die Erdbeere=çilek; die Vanille=vanilya; die Sahne=krema; die Streusel=süsleme şekeri
p: Zwei Kugeln in der Waffel, bitte. = Külahta iki top lütfen.
p: Welche Sorten haben Sie? = Hangi çeşitleriniz var?
# A1 | eisverk | Zwei Kugeln, bitte | İki top lütfen
i: Dondurma zamanı!
> Hallo! Was möchtest du? = Merhaba! Ne istersin?
? Zwei Kugeln, bitte: Vanille und Erdbeere. | Zwei Kugel, bitte: Vanille und Erdbeere. | Zwei Kugelns, bitte: Vanille und Erdbeere. ~ die Kugel → zwei Kugeln.
> In der Waffel oder im Becher? = Külahta mı kapta mı?
? In der Waffel, bitte. | In die Waffel, bitte. | Im Waffel, bitte. ~ Wo? die Waffel → in der Waffel.
> Mit Sahne? = Krema ister misin?
? Nein danke, ohne Sahne. | Nein danke, kein Sahne. | Nein danke, nicht Sahne. ~ -siz: ohne.

@ metzgerei | In der Metzgerei | Kasapta
w A2: das Hackfleisch=kıyma; das Hähnchenfilet=tavuk göğsü; das Rindfleisch=dana eti; das Lammfleisch=kuzu eti; der Aufschnitt=dilimlenmiş söğüş; die Scheibe=dilim; das Gramm=gram; mager=yağsız; die Waage=terazi
p: Fünfhundert Gramm Hackfleisch vom Rind, bitte. = Beş yüz gram dana kıyma lütfen.
p: Ist da Schweinefleisch drin? = Bunun içinde domuz eti var mı?
# A2 | metzger | Ein halbes Kilo, bitte | Yarım kilo lütfen
i: Akşam yemeği için et al, içeriğini sor.
> Wer ist der Nächste? = Sıradaki kim?
? Ich, bitte. Fünfhundert Gramm Hackfleisch. | Mich, bitte. Fünfhundert Gramm Hackfleisch. | Ich, bitte. Fünfhundert Gramms Hackfleisch. ~ Özne: ich; ölçü birimi çoğul ek almaz.
> Vom Rind oder gemischt? = Dana mı karışık mı?
? Vom Rind, bitte. Ist in der Wurst Schweinefleisch? | Vom Rind, bitte. Ist in die Wurst Schweinefleisch? | Von Rind, bitte. Ist in der Wurst Schweinefleisch? ~ Wo? in der Wurst; das Rind → vom.
> In dieser ja, aber die daneben ist aus Geflügel. = Bunda var ama yanındaki tavuktan.
? Dann nehme ich zehn Scheiben von der Geflügelwurst. | Dann nehme ich zehn Scheiben von die Geflügelwurst. | Dann ich nehme zehn Scheiben von der Geflügelwurst. ~ von + Dativ; dann + fiil.

@ schuh | Im Schuhgeschäft | Ayakkabıcıda
w A2: die Schuhgröße=ayakkabı numarası; anprobieren=denemek; drücken=sıkmak; bequem=rahat; das Leder=deri; der Absatz=topuk; der Schnürsenkel=bağcık; umtauschen=değiştirmek; der Schuhlöffel=kerata
p: Haben Sie die auch in Größe 42? = Bunun 42 numarası da var mı?
p: Die Schuhe drücken vorn ein bisschen. = Ayakkabılar önden biraz sıkıyor.
# A2 | schuhverk | Größe 42, bitte | 42 numara lütfen
i: Rahat bir ayakkabı arıyorsun.
> Kann ich Ihnen helfen? = Yardımcı olabilir miyim?
? Ja, haben Sie diese Schuhe auch in Größe 42? | Ja, haben Sie dieser Schuhe auch in Größe 42? | Ja, haben Sie diese Schuhe auch auf Größe 42? ~ Çoğul: diese Schuhe; beden: in Größe.
> Einen Moment, ich sehe nach. Hier, bitte. = Bir dakika, bakayım. Buyurun.
? Kann ich sie anprobieren? | Kann ich ihnen anprobieren? | Kann ich sie anzuprobieren? ~ Çoğul Akk.: sie; modaldan sonra zu yok.
> Natürlich. Und, passen sie? = Tabii. Nasıl, oldu mu?
? Der linke drückt ein bisschen. Haben Sie eine Nummer größer? | Der linke drückt ein bisschen. Haben Sie eine Nummer großer? | Die linke drückt ein bisschen. Haben Sie eine Nummer größer? ~ der Schuh → der linke; groß → größer.
> Ja, in Schwarz. Sie können sie vierzehn Tage lang umtauschen. = Evet, siyahı var. On dört gün içinde değiştirebilirsiniz.
? Perfekt, die nehme ich. | Perfekt, die ich nehme. | Perfekt, den nehme ich. ~ Nesne başta olsa da fiil 2.; çoğul: die.

@ optiker | Beim Optiker | Gözlükçüde
w A2: der Sehtest=göz testi; das Brillengestell=gözlük çerçevesi; die Kontaktlinse=kontakt lens; das Brillenglas=gözlük camı; kurzsichtig=miyop; weitsichtig=hipermetrop; die Sehstärke=görme derecesi; das Etui=kılıf; unscharf=bulanık
p: Ich sehe in der Ferne unscharf. = Uzağı bulanık görüyorum.
p: Ich möchte einen Sehtest machen. = Göz testi yaptırmak istiyorum.
# A2 | optikerin | Der Sehtest | Göz testi
i: Ehliyet için göz testi yaptıracaksın.
> Guten Tag! Was kann ich für Sie tun? = İyi günler! Size nasıl yardımcı olabilirim?
? Ich brauche einen Sehtest für den Führerschein. | Ich brauche ein Sehtest für den Führerschein. | Ich brauche einen Sehtest für dem Führerschein. ~ der Test → einen; für + Akkusativ: den.
> Setzen Sie sich. Können Sie die unterste Zeile lesen? = Oturun. En alt satırı okuyabiliyor musunuz?
? Nein, die Buchstaben sind mir zu klein. | Nein, die Buchstaben sind mich zu klein. | Nein, die Buchstaben ist mir zu klein. ~ Bana göre fazla: mir zu klein; çoğul: sind.
> Dann brauchen Sie wohl eine Brille. Wie gefällt Ihnen dieses Gestell? = O zaman galiba gözlüğe ihtiyacınız var. Bu çerçeveyi nasıl buldunuz?
? Nicht schlecht, aber das runde steht mir besser. | Nicht schlecht, aber das runde steht mich besser. | Nicht schlecht, aber das rund steht mir besser. ~ yakışmak: stehen + Dativ; das runde (Gestell).
`;
