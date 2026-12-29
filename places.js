/* İçine girilen mekânlar: kelimeler, hazır cümleler ve konuşmalar.
   @ yer | Almanca | Türkçe      w A1: kelimeler      p: kalıp = çeviri
   # seviye | kişi | başlık | Türkçe başlık           i: rolün ne, ne istiyorsun     > ve ? satırları content.js ile aynı */
Object.assign(PEOPLE, {
  kellnerin: { name: 'Kellnerin Sophie', f: 1, pitch: 1.2 }, gast: { name: 'Herr Lorenz', f: 0, pitch: .9, model: 'p_sakko' },
  rezeption: { name: 'Frau Adomako', f: 1, pitch: 1.05 }, zimmer: { name: 'Frau Klein', f: 1, pitch: 1.1, model: 'p_bluse' },
  mitbew: { name: 'Lena', f: 1, pitch: 1.2, model: 'lena' }, hausm: { name: 'Herr Pohl, Hausmeister', f: 0, pitch: .75, model: 'schmitt' }, nachbar: { name: 'Frau Ott, Nachbarin', f: 1, pitch: 1, model: 'p_blazer' },
  empfang: { name: 'Schwester Amira', f: 1, pitch: 1.15, model: 'pflege' }, arzt: { name: 'Dr. Brandt', f: 0, pitch: .8 }, mtr: { name: 'Jonas, MTR', f: 0, pitch: 1 }, onko: { name: 'Dr. Weber', f: 1, pitch: 1, model: 'weber' }, patient: { name: 'Herr Vogt, Patient', f: 0, pitch: .85, model: 'p_weste' },
  lehrerin: { name: 'Frau Berger', f: 1, pitch: 1.05 }, sekret: { name: 'Frau Klein, Sekretariat', f: 1, pitch: 1.1, model: 'krause' }, mitsch: { name: 'Karim', f: 0, pitch: 1.05, model: 'p_jeans' },
  beamter: { name: 'Herr Maurer', f: 0, pitch: .8 }, info: { name: 'Frau Krause', f: 1, pitch: 1.05, model: 'krause' },
  meister: { name: 'Meister Kowalski', f: 0, pitch: .7 }, sifa: { name: 'Herr Demir, Sicherheitsfachkraft', f: 0, pitch: .85 }, arbeiter: { name: 'Tobias', f: 0, pitch: 1 }, kollegin: { name: 'Frau Wolf', f: 1, pitch: 1.1, model: 'p_bau' }, chefin: { name: 'Frau Richter, Personalabteilung', f: 1, pitch: 1, model: 'nina' },
  regal: { name: 'Karim, Verkäufer', f: 0, pitch: 1.05, model: 'p_jeans' }, kasse: { name: 'Kassiererin', f: 1, pitch: 1.1, model: 'p_pullover' }, apotheker: { name: 'Apothekerin Lenz', f: 1, pitch: 1, model: 'weber' }, berater: { name: 'Herr Falter, Bankberater', f: 0, pitch: .85, model: 'falk' },
  kinokasse: { name: 'Kinokasse', f: 0, pitch: 1.1, model: 'p_shirt' }, wache: { name: 'Polizeibeamter Kurz', f: 0, pitch: .8, model: 'vogel' }, schalter: { name: 'Fahrkartenschalter', f: 1, pitch: 1.05, model: 'krause' }, redakteur: { name: 'Frau Lang, Redakteurin', f: 1, pitch: 1.1, model: 'p_blazer' },
  mechaniker: { name: 'Mechaniker Rolf', f: 0, pitch: .75, model: 'arbeiter' }, personal: { name: 'Frau Richter', f: 1, pitch: 1, model: 'rezeption' }, fuehrerin: { name: 'Stadtführerin', f: 1, pitch: 1.05, model: 'lehrerin' }, baeckerin: { name: 'Bäckereiverkäuferin', f: 1, pitch: 1.15, model: 'kellnerin' },
  buchhaendler: { name: 'Buchhändler', f: 0, pitch: .85, model: 'p_sakko' }, friseurin: { name: 'Friseurin Jana', f: 1, pitch: 1.2, model: 'lena' }, floristin: { name: 'Floristin', f: 1, pitch: 1.1, model: 'p_bluse' }, eisverk: { name: 'Marco', f: 0, pitch: 1.05, model: 'p_lehrer' }, metzger: { name: 'Metzgermeister', f: 0, pitch: .7, model: 'beamter' }, schuhverk: { name: 'Schuhverkäuferin', f: 1, pitch: 1.1, model: 'nina' }, optikerin: { name: 'Optikerin', f: 1, pitch: 1, model: 'p_rock' },
  hund: { name: 'Frau Sommer', f: 1, pitch: 1.1, model: 'p_rock' }, rentner: { name: 'Herr Lorenz', f: 0, pitch: .8, model: 'p_sakko' }
});
const ORTE_TXT = String.raw`
@ cafe | Im Café | Kafede
w A1: die Theke=tezgâh; die Kaffeemaschine=kahve makinesi; der Barhocker=bar taburesi; das Tablett=tepsi; der Zuckerstreuer=şekerlik; die Bestellung=sipariş; der Milchkaffee=sütlü kahve; das Stück Kuchen=bir dilim pasta; das Bargeld=nakit para; die EC-Karte=banka kartı; stimmt so=üstü kalsın; zum Mitnehmen=paket (yanında götürmelik); zum Hieressen=burada yemelik
w A2: das Tagesgericht=günün yemeği; die Allergie=alerji; enthalten=içermek; empfehlen=tavsiye etmek; versalzen=fazla tuzlu; die Entschuldigung=özür; umtauschen=değiştirmek; die Beilage=garnitür; der Trinkgeldbetrag=bahşiş miktarı
p: Einen Tisch für zwei Personen, bitte. = İki kişilik bir masa lütfen.
p: Was können Sie mir empfehlen? = Bana ne tavsiye edersiniz?
p: Ich hätte gern einen Milchkaffee. = Bir sütlü kahve rica ediyorum.
p: Zusammen oder getrennt? = Hesap birlikte mi ayrı mı?
p: Ich möchte bitte zahlen. = Hesabı ödemek istiyorum.
p: Machen Sie zwanzig Euro, bitte. = Yirmi euro olsun lütfen (bahşiş dahil).
# A1 | kellnerin | Einen Platz finden und bestellen | Yer bulmak ve sipariş vermek
i: Aç ve yorgunsun. Bir masa bul, bir şeyler sipariş et.
> Guten Tag! Haben Sie reserviert? = İyi günler! Rezervasyonunuz var mı?
? Nein, haben Sie noch einen Tisch frei? | Nein, haben Sie noch ein Tisch frei? | Nein, hast Sie noch einen Tisch frei? ~ der Tisch, Akkusativ: einen Tisch.
> Ja, am Fenster. Hier ist die Speisekarte. Was möchten Sie trinken? = Evet, pencere kenarında. Buyurun menü. Ne içmek istersiniz?
? Ich hätte gern einen Milchkaffee und ein Wasser. | Ich hätte gern ein Milchkaffee und einen Wasser. | Ich habe gern einen Milchkaffee und ein Wasser. ~ Kibar istek: Ich hätte gern …; der Kaffee → einen, das Wasser → ein.
> Mit oder ohne Kohlensäure? = Gazlı mı gazsız mı?
? Ohne Kohlensäure, bitte. | Kein Kohlensäure, bitte. | Nicht Kohlensäure, bitte. ~ -siz = ohne. "Stilles Wasser" da dersin.
> Gern. Und möchten Sie auch etwas essen? = Tabii. Bir şey yemek de ister misiniz?
? Ja, ein Stück Apfelkuchen mit Sahne, bitte. | Ja, eine Stück Apfelkuchen mit Sahne, bitte. | Ja, ein Stück von der Apfelkuchen mit Sahne, bitte. ~ das Stück → ein Stück; ardından isim eksiz gelir.
# A2 | kellnerin | Etwas stimmt nicht | Bir sorun var
i: Yanlış yemek geldi, üstelik fındığa alerjin var. Kibarca hallet.
> So, einmal die Tomatensuppe. Guten Appetit! = Buyurun, bir domates çorbası. Afiyet olsun!
? Entschuldigung, ich habe die Kartoffelsuppe bestellt. | Entschuldigung, ich bin die Kartoffelsuppe bestellt. | Entschuldigung, ich habe die Kartoffelsuppe gebestellt. ~ bestellen → hat bestellt (be- ile ge- yok).
> Oh, das tut mir leid! Ich bringe Ihnen sofort die richtige. = Ah, çok özür dilerim! Hemen doğrusunu getiriyorum.
? Danke. Enthält die Suppe Nüsse? Ich bin allergisch dagegen. | Danke. Enthaltet die Suppe Nüsse? Ich bin allergisch dagegen. | Danke. Enthält die Suppe Nüsse? Ich habe allergisch dagegen. ~ enthalten → sie enthält; alerjik olmak: allergisch sein gegen.
> Nein, keine Nüsse. Aber im Brot sind welche. = Hayır, fındık yok. Ama ekmekte var.
? Dann bringen Sie mir bitte kein Brot. | Dann bringen Sie mich bitte kein Brot. | Dann bringen Sie mir bitte nicht Brot. ~ Kişiye Dativ: mir; isim olumsuzu: kein.
> Natürlich. Die Suppe geht heute aufs Haus. = Elbette. Çorba bugün müessesemizden.
? Das ist sehr nett von Ihnen! | Das ist sehr nett von Sie! | Das ist sehr nett mit Ihnen! ~ von + Dativ: von Ihnen.
# A1 | kellnerin | Die Rechnung, bitte! | Hesap, lütfen!
i: Kalkma vakti. Hesabı iste, bahşiş bırakmayı dene.
> Hat es Ihnen geschmeckt? = Beğendiniz mi?
? Ja, es war sehr lecker. Ich möchte bitte zahlen. | Ja, es war sehr lecker. Ich möchte bitte zahle. | Ja, es ist sehr geschmeckt. Ich möchte bitte zahlen. ~ möchte + yalın fiil sonda.
> Zusammen oder getrennt? = Birlikte mi, ayrı mı?
? Zusammen, bitte. | Alles getrennt zusammen, bitte. | Miteinander, bitte. ~ Tek hesap: zusammen; herkes kendi: getrennt.
> Das macht siebzehn Euro achtzig. = On yedi euro seksen tutuyor.
? Machen Sie zwanzig, bitte. Stimmt so! | Machst du zwanzig, bitte. Stimmt so! | Machen Sie zwanzig, bitte. Stimme so! ~ Bahşiş verirken yuvarladığın tutarı söylersin; "Stimmt so" = üstü kalsın.
> Vielen Dank! Zahlen Sie bar oder mit Karte? = Çok teşekkürler! Nakit mi kart mı?
? Mit Karte, bitte. Kann ich den Kassenbon haben? | Mit der Karten, bitte. Kann ich den Kassenbon haben? | Mit Karte, bitte. Kann ich haben den Kassenbon? ~ mit Karte / bar; asıl fiil sonda.
# B1 | gast | Smalltalk am Nebentisch | Yan masayla sohbet
i: Yan masadaki bey sohbet açıyor. Görüşünü söyle, karşılık ver.
> Entschuldigung, darf ich Sie etwas fragen? Sind Sie neu in der Stadt? = Affedersiniz, bir şey sorabilir miyim? Şehirde yeni misiniz?
? Ja, ich bin vor ein paar Monaten hierhergezogen. | Ja, ich habe vor ein paar Monaten hierhergezogen. | Ja, ich bin vor ein paar Monate hierhergezogen. ~ Taşınma hareket: sein; vor + Dativ: Monaten.
> Und wie gefällt es Ihnen bei uns? = Peki burayı nasıl buldunuz?
? Sehr gut, obwohl ich das Wetter etwas gewöhnungsbedürftig finde. | Sehr gut, obwohl ich finde das Wetter etwas gewöhnungsbedürftig. | Sehr gut, trotzdem ich das Wetter etwas gewöhnungsbedürftig finde. ~ obwohl → fiil sonda.
> Haha, daran gewöhnt man sich nie! Was machen Sie beruflich? = Haha, ona hiç alışılmaz! Ne iş yapıyorsunuz?
? Zurzeit fahre ich Taxi, aber ich würde gern in meinem Beruf arbeiten. | Zurzeit fahre ich Taxi, aber ich würde gern in meinem Beruf gearbeitet. | Zurzeit ich fahre Taxi, aber ich würde gern in meinem Beruf arbeiten. ~ Fiil 2. sırada; würde + yalın fiil.
> Dann sollten Sie sich im Krankenhaus oder in der Fabrik bewerben. Dort werden Leute gesucht. = O zaman hastaneye ya da fabrikaya başvurmalısınız. Oralarda eleman aranıyor.
? Vielen Dank für den Tipp! Darum werde ich mich kümmern. | Vielen Dank für dem Tipp! Darum werde ich mich kümmern. | Vielen Dank für den Tipp! Darum werde ich kümmern. ~ für + Akkusativ; sich kümmern um.

@ hotel | Im Hotel | Otelde
w A1: die Rezeption=resepsiyon; der Zimmerschlüssel=oda anahtarı; die Schlüsselkarte=kartlı anahtar; das Doppelbett=çift kişilik yatak; das Einzelbett=tek kişilik yatak; der Koffer=bavul; das Frühstücksbuffet=açık büfe kahvaltı; der Aufzug=asansör; die Lobby=lobi; das Handtuch=havlu; die Nacht=gece
w A2: einchecken=giriş yapmak; auschecken=çıkış yapmak; die Reservierung=rezervasyon; das Meldeformular=kayıt formu; der Ausweis=kimlik; die Klimaanlage=klima; der Föhn=saç kurutma makinesi; der Tresor=kasa (oda); die Minibar=minibar; die Unterschrift=imza
w B1: die Beschwerde=şikâyet; der Preisnachlass=fiyat indirimi; tropfen=damlamak; die Unannehmlichkeit=rahatsızlık; stornieren=iptal etmek; die Kurtaxe=konaklama vergisi; inbegriffen=dahil; der Weckruf=uyandırma servisi
p: Ich habe ein Zimmer auf den Namen Kaya reserviert. = Kaya adına bir oda ayırttım.
p: Haben Sie noch ein Zimmer frei? = Boş odanız var mı?
p: Ist das Frühstück inbegriffen? = Kahvaltı dahil mi?
p: Bis wann muss ich auschecken? = En geç ne zaman çıkış yapmalıyım?
p: In meinem Zimmer funktioniert die Heizung nicht. = Odamda kalorifer çalışmıyor.
p: Könnten Sie mir bitte ein Taxi rufen? = Bana bir taksi çağırabilir misiniz?
# A2 | rezeption | Einchecken | Otele giriş
i: İki gecelik rezervasyonun var. Giriş yap, bilmen gerekenleri sor.
> Guten Abend und herzlich willkommen! Was kann ich für Sie tun? = İyi akşamlar, hoş geldiniz! Sizin için ne yapabilirim?
? Guten Abend, ich habe ein Zimmer für zwei Nächte reserviert. | Guten Abend, ich habe ein Zimmer für zwei Nächte gereserviert. | Guten Abend, ich habe ein Zimmer für zwei Nacht reserviert. ~ -ieren fiillerinde ge- yok; die Nacht → zwei Nächte.
> Auf welchen Namen, bitte? = Hangi isme?
? Auf den Namen {n} Kaya. | An den Namen {n} Kaya. | Auf dem Namen {n} Kaya. ~ Kalıp: auf den Namen.
> Danke. Füllen Sie bitte das Meldeformular aus. Darf ich Ihren Ausweis sehen? = Teşekkürler. Lütfen kayıt formunu doldurun. Kimliğinizi görebilir miyim?
? Natürlich, hier bitte. Ist das Frühstück im Preis inbegriffen? | Natürlich, hier bitte. Ist das Frühstück in Preis inbegriffen? | Natürlich, hier bitte. Hat das Frühstück im Preis inbegriffen? ~ im Preis inbegriffen sein.
> Ja, von sieben bis halb elf im Erdgeschoss. Sie haben Zimmer 214 im zweiten Stock. = Evet, yediden on buçuğa kadar zemin katta. Odanız ikinci katta, 214.
? Vielen Dank. Wo finde ich den Aufzug? | Vielen Dank. Wo finde ich der Aufzug? | Vielen Dank. Wohin finde ich den Aufzug? ~ Konum: wo; der Aufzug Akkusativ: den.
# B1 | rezeption | Eine Beschwerde | Şikâyet
i: Gece uyuyamadın: klima damlıyor, yan oda gürültülü. Sakin ama net ol.
> Guten Morgen! Haben Sie gut geschlafen? = Günaydın! İyi uyudunuz mu?
? Leider nicht. Ich muss mich leider über mein Zimmer beschweren. | Leider nicht. Ich muss leider über mein Zimmer beschweren. | Leider nicht. Ich muss mich leider auf mein Zimmer beschweren. ~ sich beschweren über + Akkusativ.
> Oh, das tut mir leid. Was ist denn das Problem? = Ah, çok üzgünüm. Sorun nedir?
? Die Klimaanlage tropft, und die Nachbarn waren bis zwei Uhr laut. | Die Klimaanlage tropft, und die Nachbarn waren bis zwei Uhr lauten. | Die Klimaanlage tropfst, und die Nachbarn waren bis zwei Uhr laut. ~ sein'den sonra sıfat eksiz.
> Ich verstehe Ihren Ärger. Ich könnte Ihnen ein anderes Zimmer anbieten. = Kızgınlığınızı anlıyorum. Size başka bir oda önerebilirim.
? Das wäre schön. Wäre es möglich, ein ruhigeres Zimmer zu bekommen? | Das wäre schön. Wäre es möglich, ein ruhigeres Zimmer bekommen? | Das war schön. Wäre es möglich, ein ruhiger Zimmer zu bekommen? ~ Es ist möglich, … zu + mastar.
> Selbstverständlich, zum Hof hin. Und für die erste Nacht bekommen Sie einen Preisnachlass. = Elbette, avlu tarafında. İlk gece için de indirim alırsınız.
? Danke, damit bin ich einverstanden. | Danke, darauf bin ich einverstanden. | Danke, damit habe ich einverstanden. ~ einverstanden sein mit → damit.
# A2 | rezeption | Auschecken | Otelden çıkış
i: Çıkış yapıyorsun. Faturada bir tuhaflık var.
> Guten Morgen! Möchten Sie auschecken? = Günaydın! Çıkış mı yapacaksınız?
? Ja, bitte. Hier ist meine Schlüsselkarte. | Ja, bitte. Hier ist mein Schlüsselkarte. | Ja, bitte. Hier sind meine Schlüsselkarte. ~ die Karte → meine.
> Danke. Hatten Sie etwas aus der Minibar? = Teşekkürler. Minibardan bir şey aldınız mı?
? Nein, ich habe nichts aus der Minibar genommen. | Nein, ich habe nicht aus der Minibar genommen. | Nein, ich habe nichts aus die Minibar genommen. ~ hiçbir şey = nichts; aus + Dativ.
> Hier steht aber: zwei Flaschen Wasser. = Ama burada iki şişe su yazıyor.
? Das muss ein Irrtum sein. Könnten Sie das bitte prüfen? | Das muss ein Irrtum ist. Könnten Sie das bitte prüfen? | Das muss einen Irrtum sein. Könnten Sie das bitte prüfen? ~ müssen + sein: olsa gerek; sein nesne almaz.
> Sie haben recht, das war Zimmer 241. Ich korrigiere die Rechnung. = Haklısınız, o 241 numaralı odaymış. Faturayı düzeltiyorum.
? Danke. Kann ich meinen Koffer bis heute Nachmittag hier lassen? | Danke. Kann ich mein Koffer bis heute Nachmittag hier lassen? | Danke. Kann ich meinen Koffer bis heute Nachmittag hier gelassen? ~ der Koffer → meinen; modal + yalın fiil.
# A1 | zimmer | Beim Zimmerservice | Oda görevlisiyle
i: Odanda havlu eksik. İhtiyacını söyle.
> Guten Tag, Zimmerservice! Darf ich hereinkommen? = İyi günler, oda servisi! Girebilir miyim?
? Ja, bitte. Ich brauche noch zwei Handtücher. | Ja, bitte. Ich brauche noch zwei Handtuch. | Ja, bitte. Ich brauchen noch zwei Handtücher. ~ das Handtuch → die Handtücher.
> Gern. Soll ich auch das Bett machen? = Tabii. Yatağı da yapayım mı?
? Ja, das wäre nett. Und die Lampe ist kaputt. | Ja, das wäre nett. Und die Lampe hat kaputt. | Ja, das wäre nett. Und der Lampe ist kaputt. ~ kaputt sein; die Lampe.
> Ich sage dem Hausmeister Bescheid. Brauchen Sie sonst noch etwas? = Görevliye haber veririm. Başka bir şeye ihtiyacınız var mı?
? Nein, das ist alles. Vielen Dank! | Nein, das sind alles. Vielen Dank! | Nein, das ist aller. Vielen Dank! ~ Kalıp: Das ist alles.

@ wohnung | Zu Hause | Evde
w A1: der Teller=tabak; der Kühlschrank=buzdolabı; der Herd=ocak; die Spüle=evye; der Kleiderschrank=gardırop; das Bücherregal=kitaplık; die Dusche=duş; die Toilette=tuvalet; das Waschbecken=lavabo; das Kopfkissen=yastık; der Couchtisch=sehpa; der Wecker=çalar saat; der Topf=tencere
w A2: der Putzplan=temizlik çizelgesi; den Müll rausbringen=çöpü çıkarmak; Staub saugen=elektrik süpürgesi tutmak; Wäsche waschen=çamaşır yıkamak; das Geschirr spülen=bulaşık yıkamak; abtrocknen=kurulamak; dran sein=sırası olmak; der Einkaufszettel=alışveriş listesi; der Schimmel=küf
w B1: der Wasserhahn=musluk; undicht=sızdıran; das Rohr=boru; abdrehen=(vanayı) kapatmak; der Haupthahn=ana vana; der Wasserschaden=su hasarı; die Haftpflichtversicherung=sorumluluk sigortası; Rücksicht nehmen=anlayış göstermek; die Ruhezeit=sessizlik saati
p: Wer ist heute mit dem Putzen dran? = Bugün temizlik sırası kimde?
p: Ich bringe schnell den Müll raus. = Çöpü hemen çıkarıyorum.
p: Der Wasserhahn tropft seit gestern. = Musluk dünden beri damlıyor.
p: Könnten Sie bitte etwas leiser sein? = Biraz daha sessiz olabilir misiniz lütfen?
p: Fühl dich wie zu Hause! = Kendini evinde hisset!
# A1 | mitbew | Ein Rundgang durch die Wohnung | Evi gezelim
i: Lena sana evi gösteriyor. Odaların adını ve eşyaların yerini öğren.
> Komm rein! Das hier ist unser Wohnzimmer. = İçeri gel! Burası oturma odamız.
? Schön! Das Sofa ist sehr bequem. | Schön! Der Sofa ist sehr bequem. | Schön! Das Sofa bist sehr bequem. ~ das Sofa.
> Und hier ist die Küche. Der Kühlschrank ist für alle. = Burası da mutfak. Buzdolabı ortak.
? Wo sind die Teller und die Gläser? | Wo ist die Teller und die Gläser? | Wo sind die Tellers und die Glases? ~ Çoğul: wo sind; der Teller → die Teller, das Glas → die Gläser.
> Im Schrank über der Spüle. Das Bad ist gegenüber. = Evyenin üstündeki dolapta. Banyo karşıda.
? Darf ich jetzt duschen? | Darf ich jetzt dusche? | Darf ich duschen jetzt? ~ dürfen + yalın fiil sonda.
> Klar! Und das ist dein Schlafzimmer, mit Bett, Schrank und Schreibtisch. = Tabii! Burası da senin yatak odan: yatak, dolap ve çalışma masasıyla.
? Das Zimmer gefällt mir sehr gut! | Das Zimmer gefällt mich sehr gut! | Das Zimmer gefallt mir sehr gut! ~ gefallen + Dativ: mir; a → ä.
# A2 | mitbew | Der Putzplan | Temizlik sırası
i: Bu hafta sıra kimde? Ev işlerini paylaş.
> Sag mal, wer ist diese Woche mit dem Putzen dran? = Söylesene, bu hafta temizlik sırası kimde?
? Ich glaube, du bist dran. Ich habe letzte Woche geputzt. | Ich glaube, du bist dran. Ich habe letzte Woche putzen. | Ich glaube, du hast dran. Ich habe letzte Woche geputzt. ~ dran sein; putzen → geputzt.
> Stimmt. Kannst du dann einkaufen gehen? = Doğru. O zaman sen alışverişe gider misin?
? Ja, wenn du mir einen Einkaufszettel schreibst. | Ja, wenn du schreibst mir einen Einkaufszettel. | Ja, wenn du mich einen Einkaufszettel schreibst. ~ wenn → fiil sonda; kişiye Dativ: mir.
> Mache ich. Der Müll muss auch noch raus. = Yazarım. Çöpün de çıkması lazım.
? Kein Problem, ich nehme ihn gleich mit. | Kein Problem, ich nehme es gleich mit. | Kein Problem, ich mitnehme ihn gleich. ~ der Müll → ihn; mitnehmen ayrılır.
> Super! Und bitte trenn das Papier vom Plastik. = Süper! Kâğıdı da plastikten ayır lütfen.
? Mache ich. In welche Tonne kommt das Papier? | Mache ich. In welcher Tonne kommt das Papier? | Mache ich. In welchen Tonne kommt das Papier? ~ Wohin? die Tonne → in welche.
# B1 | hausm | Ein Wasserschaden | Su baskını
i: Mutfakta su akıyor. Kapıcıya durumu anlat.
> Pohl, guten Tag. Sie haben mich angerufen? = Ben Pohl, iyi günler. Beni aramışsınız?
? Ja, das Rohr unter der Spüle ist undicht. Alles ist nass! | Ja, das Rohr unter die Spüle ist undicht. Alles ist nass! | Ja, der Rohr unter der Spüle ist undicht. Alles ist nass! ~ das Rohr; Wo? unter der Spüle (Dativ).
> Haben Sie den Haupthahn abgedreht? = Ana vanayı kapattınız mı?
? Noch nicht. Können Sie mir zeigen, wo er ist? | Noch nicht. Können Sie mir zeigen, wo ist er? | Nicht noch. Können Sie mir zeigen, wo er ist? ~ Dolaylı soruda fiil sonda; henüz değil = noch nicht.
> Hier, hinter der Tür. So. Seit wann läuft das Wasser? = Burada, kapının arkasında. Tamam. Su ne zamandan beri akıyor?
? Seit heute Morgen. Als ich aufgestanden bin, war der Boden schon nass. | Seit heute Morgen. Wenn ich aufgestanden bin, war der Boden schon nass. | Seit heute Morgen. Als ich bin aufgestanden, war der Boden schon nass. ~ Geçmişte tek olay: als; fiil sonda.
> Das Rohr muss ausgetauscht werden. Ich komme morgen um acht wieder. = Borunun değişmesi lazım. Yarın sekizde yine gelirim.
? Einverstanden. Wer bezahlt eigentlich die Reparatur? | Einverstanden. Wer bezahlst eigentlich die Reparatur? | Einverstanden. Wem bezahlt eigentlich die Reparatur? ~ Özne sorusu: wer + tekil fiil.
# B1 | nachbar | Es ist zu laut! | Çok gürültülü!
i: Komşu şikâyete geldi. Özür dile, çözüm bul.
> Entschuldigen Sie, aber es ist schon elf Uhr! Meine Kinder können nicht schlafen. = Affedersiniz ama saat on bir oldu! Çocuklarım uyuyamıyor.
? Das tut mir wirklich leid. Uns war nicht klar, dass man das hört. | Das tut mir wirklich leid. Uns war nicht klar, dass man hört das. | Das tut mich wirklich leid. Uns war nicht klar, dass man das hört. ~ Es tut mir leid; dass → fiil sonda.
> Ab zweiundzwanzig Uhr ist Ruhezeit, das steht in der Hausordnung. = Saat yirmi ikiden sonra sessizlik saati, apartman kurallarında yazıyor.
? Sie haben völlig recht. Wir machen die Musik sofort leiser. | Sie haben völlig recht. Wir machen die Musik sofort leise mehr. | Sie sind völlig recht. Wir machen die Musik sofort leiser. ~ recht haben; Komparativ: leiser.
> Danke. Es wäre nett, wenn Sie beim nächsten Mal vorher Bescheid sagen würden. = Teşekkürler. Bir dahaki sefere önceden haber verirseniz iyi olur.
? Das verspreche ich Ihnen. Darf ich Sie morgen zum Kaffee einladen? | Das verspreche ich Sie. Darf ich Sie morgen zum Kaffee einladen? | Das verspreche ich Ihnen. Darf ich Ihnen morgen zum Kaffee einladen? ~ versprechen + Dativ (Ihnen), einladen + Akkusativ (Sie).

@ schule | In der Schule | Okulda
w A1: die Tafel=yazı tahtası; die Kreide=tebeşir; das Heft=defter; der Rucksack=sırt çantası; das Klassenzimmer=sınıf; die Pause=teneffüs; die Hausaufgabe=ev ödevi; der Stundenplan=ders programı; das Lehrerpult=öğretmen masası; der Sprachkurs=dil kursu; die Landkarte=harita
w A2: das Sekretariat=öğrenci işleri; die Anmeldung=kayıt; der Einstufungstest=seviye tespit sınavı; die Kursgebühr=kurs ücreti; das Lehrbuch=ders kitabı; das Arbeitsblatt=çalışma kâğıdı; aufschlagen=(kitabı) açmak; ergänzen=tamamlamak; ankreuzen=işaretlemek; die Aussprache=telaffuz; der Beamer=projeksiyon
w B1: sich vorbereiten auf=-e hazırlanmak; die Prüfungsangst=sınav kaygısı; der Fortschritt=ilerleme; durchfallen=sınavda kalmak; nachholen=telafi etmek; die Teilnahmebescheinigung=katılım belgesi; die Lernstrategie=öğrenme yöntemi; auswendig lernen=ezberlemek
p: Können Sie das bitte wiederholen? = Bunu tekrarlar mısınız lütfen?
p: Wie sagt man das auf Deutsch? = Bu Almanca nasıl denir?
p: Ich habe die Frage nicht verstanden. = Soruyu anlamadım.
p: Wie spricht man dieses Wort aus? = Bu kelime nasıl telaffuz edilir?
p: Bis wann müssen wir das abgeben? = Bunu ne zamana kadar teslim etmeliyiz?
# A2 | sekret | Anmeldung zum Deutschkurs | Kursa kayıt
i: B1 kursuna yazılmak istiyorsun. Gerekenleri öğren.
> Guten Tag, Sekretariat. Wie kann ich Ihnen helfen? = İyi günler, öğrenci işleri. Nasıl yardımcı olabilirim?
? Ich möchte mich für einen Deutschkurs anmelden. | Ich möchte für einen Deutschkurs anmelden. | Ich möchte mich für einen Deutschkurs angemeldet. ~ sich anmelden für + Akkusativ.
> Welches Niveau haben Sie? = Seviyeniz ne?
? Ich habe A2 abgeschlossen und möchte jetzt B1 machen. | Ich habe A2 abgeschließt und möchte jetzt B1 machen. | Ich bin A2 abgeschlossen und möchte jetzt B1 machen. ~ abschließen → hat abgeschlossen.
> Dann machen Sie bitte zuerst einen Einstufungstest. Vormittags oder abends? = O zaman önce seviye tespit sınavı yapın. Sabah mı akşam mı?
? Lieber abends, weil ich tagsüber arbeite. | Lieber abends, weil ich arbeite tagsüber. | Mehr gern abends, weil ich tagsüber arbeite. ~ weil → fiil sonda; gern → lieber.
> Gut. Der Kurs kostet 280 Euro und beginnt am ersten März. = Peki. Kurs 280 euro ve 1 Mart'ta başlıyor.
? Kann ich die Kursgebühr in Raten bezahlen? | Kann ich die Kursgebühr auf Raten bezahlt? | Kann ich der Kursgebühr in Raten bezahlen? ~ in Raten = taksitle; modal + yalın fiil.
# A2 | lehrerin | Im Unterricht | Derste
i: Ders başladı. Anlamadığını sor, derse katıl.
> Guten Morgen! Schlagen Sie bitte das Buch auf Seite 42 auf. = Günaydın! Lütfen kitabın 42. sayfasını açın.
? Entschuldigung, auf welcher Seite sind wir? | Entschuldigung, auf welche Seite sind wir? | Entschuldigung, an welcher Seite sind wir? ~ Wo? auf + Dativ: welcher Seite.
> Seite 42. Ergänzen Sie die Sätze. Haben Sie die Aufgabe verstanden? = 42. sayfa. Cümleleri tamamlayın. Görevi anladınız mı?
? Nicht ganz. Könnten Sie das bitte noch einmal erklären? | Nicht ganz. Könnten Sie das bitte noch einmal erklärt? | Nicht ganz. Können das Sie bitte noch einmal erklären? ~ Könnten Sie … + yalın fiil.
> Natürlich. Setzen Sie das Verb an die richtige Stelle. = Elbette. Fiili doğru yere koyun.
? Ach so! Das Verb steht im Nebensatz am Ende, oder? | Ach so! Das Verb stellt im Nebensatz am Ende, oder? | Ach so! Das Verb steht in Nebensatz am Ende, oder? ~ durmak = stehen; in dem = im.
> Genau! Sehr gut. Als Hausaufgabe schreiben Sie bitte einen kurzen Text. = Aynen! Çok iyi. Ödev olarak kısa bir metin yazın.
? Bis wann sollen wir den Text abgeben? | Bis wann sollen wir der Text abgeben? | Seit wann sollen wir den Text abgeben? ~ -e kadar = bis; der Text → den.
# B1 | lehrerin | Vor der Prüfung | Sınavdan önce
i: Sınav yaklaşıyor ve gerginsin. Öğretmeninden tavsiye al.
> Sie sehen nervös aus. Machen Sie sich Sorgen wegen der Prüfung? = Gergin görünüyorsunuz. Sınav için mi endişeleniyorsunuz?
? Ja, ich habe Angst davor, durchzufallen. | Ja, ich habe Angst davor, zu durchfallen. | Ja, ich habe Angst daran, durchzufallen. ~ Angst haben vor → davor; ayrılan fiilde zu ortada: durchzufallen.
> Das ist normal. Welcher Teil fällt Ihnen am schwersten? = Bu normal. En çok hangi bölüm zorluyor?
? Das Hören fällt mir schwer, wenn die Leute schnell sprechen. | Das Hören fällt mich schwer, wenn die Leute schnell sprechen. | Das Hören fällt mir schwer, wenn die Leute sprechen schnell. ~ schwerfallen + Dativ; wenn → fiil sonda.
> Hören Sie jeden Tag zehn Minuten Radio. Und lesen Sie immer zuerst die Fragen! = Her gün on dakika radyo dinleyin. Ve hep önce soruları okuyun!
? Das werde ich ausprobieren. Hätten Sie noch einen Tipp fürs Sprechen? | Das werde ich ausprobiert. Hätten Sie noch einen Tipp fürs Sprechen? | Das werde ich ausprobieren. Hätten Sie noch ein Tipp fürs Sprechen? ~ werden + mastar; der Tipp → einen.
> Sprechen Sie laut mit sich selbst. Je öfter, desto besser! = Kendi kendinize yüksek sesle konuşun. Ne kadar sık, o kadar iyi!
? Vielen Dank, jetzt fühle ich mich schon viel sicherer. | Vielen Dank, jetzt fühle ich schon viel sicherer. | Vielen Dank, jetzt fühle ich mich schon viel sicher. ~ sich fühlen; Komparativ: sicherer.
# A1 | mitsch | In der Pause | Teneffüste
i: Yeni kurs arkadaşınla tanış.
> Hi! Ich bin Karim. Lernst du schon lange Deutsch? = Selam! Ben Karim. Uzun zamandır mı Almanca öğreniyorsun?
? Seit sechs Monaten. Und du? | Vor sechs Monate. Und du? | Seit sechs Monate. Und du? ~ seit + Dativ çoğul: Monaten.
> Seit einem Jahr. Hast du die Hausaufgabe gemacht? = Bir yıldır. Ödevi yaptın mı?
? Ja, aber die zweite Aufgabe war schwer. | Ja, aber der zweite Aufgabe war schwer. | Ja, aber die zweite Aufgabe hat schwer. ~ die Aufgabe.
> Wollen wir zusammen lernen? = Birlikte çalışalım mı?
? Gute Idee! Hast du am Samstag Zeit? | Gute Idee! Hast du im Samstag Zeit? | Guter Idee! Hast du am Samstag Zeit? ~ Günlerde am; die Idee → gute Idee.

@ rathaus | Im Rathaus | Belediyede
w A2: das Bürgerbüro=vatandaş hizmet bürosu; die Wartenummer=sıra numarası; der Wartebereich=bekleme alanı; das Einwohnermeldeamt=nüfus kayıt dairesi; sich anmelden=kaydolmak; sich ummelden=adres değişikliği bildirmek; die Wohnungsgeberbestätigung=ev sahibi onay belgesi; der Schalter=gişe; das Passfoto=vesikalık; der Drucker=yazıcı; der Aktenordner=dosya klasörü
w B1: die Meldebescheinigung=ikamet belgesi; die Bearbeitungszeit=işlem süresi; der Bescheid=resmî karar yazısı; der Widerspruch=itiraz; umschreiben=(ehliyeti) dönüştürmek; beglaubigt=onaylı (belge); die Übersetzung=çeviri; nachreichen=sonradan teslim etmek; die Dienststelle=resmî birim; die Vollmacht=vekâletname
p: Ich möchte mich anmelden, ich bin umgezogen. = Kaydolmak istiyorum, taşındım.
p: Welche Unterlagen brauche ich dafür? = Bunun için hangi belgelere ihtiyacım var?
p: Wie lange dauert die Bearbeitung? = İşlem ne kadar sürer?
p: Kann ich das Dokument später nachreichen? = Belgeyi sonra getirebilir miyim?
p: Könnten Sie mir das bitte schriftlich geben? = Bunu yazılı verebilir misiniz lütfen?
# A1 | info | An der Information | Danışmada
i: Hangi odaya gideceğini bilmiyorsun. Sor.
> Guten Tag! Haben Sie einen Termin? = İyi günler! Randevunuz var mı?
? Ja, um zehn Uhr bei Herrn Maurer. | Ja, am zehn Uhr bei Herr Maurer. | Ja, um zehn Uhr mit Herr Maurer. ~ Saat: um; bei + Dativ: Herrn.
> Ziehen Sie bitte eine Nummer und warten Sie dort. = Lütfen bir numara alın ve orada bekleyin.
? Wo ist der Wartebereich? | Wohin ist der Wartebereich? | Wo ist die Wartebereich? ~ der Bereich; konum: wo.
> Gleich links. Ihre Nummer kommt auf den Bildschirm. = Hemen solda. Numaranız ekranda çıkar.
? Danke. Wie lange muss ich warten? | Danke. Wie lang muss ich warte? | Danke. Wie lange ich muss warten? ~ Soru + çekimli fiil + özne … + yalın fiil.
# A2 | beamter | Die Anmeldung | Adres kaydı
i: Yeni taşındın. İkamet kaydını yaptır.
> Nummer 47, bitte! Guten Tag, was kann ich für Sie tun? = 47 numara lütfen! İyi günler, sizin için ne yapabilirim?
? Ich bin umgezogen und möchte mich anmelden. | Ich habe umgezogen und möchte mich anmelden. | Ich bin umgezogen und möchte anmelden mich. ~ umziehen → ist umgezogen.
> Haben Sie das Formular ausgefüllt? = Formu doldurdunuz mu?
? Ja, aber bei Punkt fünf war ich mir nicht sicher. | Ja, aber auf Punkt fünf war ich mir nicht sicher. | Ja, aber bei Punkt fünf war ich mich nicht sicher. ~ sich (Dativ) sicher sein: mir.
> Da tragen Sie das Einzugsdatum ein. Und die Bestätigung vom Vermieter? = Oraya taşınma tarihini yazın. Peki ev sahibinin onay belgesi?
? Die habe ich leider vergessen. Kann ich sie nachreichen? | Die habe ich leider vergesst. Kann ich sie nachreichen? | Die habe ich leider vergessen. Kann ich ihr nachreichen? ~ vergessen → vergessen; die Bestätigung → sie.
> Ja, innerhalb von zwei Wochen. Hier ist schon mal Ihr Termin. = Evet, iki hafta içinde. Bu da randevunuz.
? Vielen Dank für Ihre Hilfe. Auf Wiedersehen! | Vielen Dank für Ihrer Hilfe. Auf Wiedersehen! | Vielen Dank für Ihre Hilfe. Bis Wiedersehen! ~ für + Akkusativ: Ihre Hilfe.
# B1 | beamter | Den Führerschein umschreiben | Ehliyeti çevirmek
i: Türk ehliyetini Alman ehliyetine çevirmek istiyorsun.
> Worum geht es bei Ihnen? = Konunuz nedir?
? Es geht um meinen türkischen Führerschein, den ich umschreiben lassen möchte. | Es geht um meinen türkischen Führerschein, der ich umschreiben lassen möchte. | Es geht um meinem türkischen Führerschein, den ich umschreiben lassen möchte. ~ um + Akkusativ; umschreiben + Akkusativ: den.
> Dafür brauchen Sie eine beglaubigte Übersetzung und einen Sehtest. = Bunun için onaylı çeviri ve göz testi gerekiyor.
? Wissen Sie, wo ich den Sehtest machen kann? | Wissen Sie, wo ich kann den Sehtest machen? | Wissen Sie, wohin ich den Sehtest machen kann? ~ Dolaylı soru: çekimli fiil en sonda.
> Bei jedem Optiker. Außerdem müssen Sie wahrscheinlich eine Prüfung ablegen. = Herhangi bir gözlükçüde. Ayrıca muhtemelen bir sınava girmeniz gerekecek.
? Obwohl ich seit zehn Jahren Auto fahre? | Obwohl ich fahre seit zehn Jahren Auto? | Trotzdem ich seit zehn Jahren Auto fahre? ~ obwohl → fiil sonda; süren durum: seit + Präsens.
> Das hängt vom Land ab. Ich gebe Ihnen ein Merkblatt mit. = Bu ülkeye bağlı. Size bir bilgi formu vereyim.
? Gut. Wie lange dauert es, bis der Antrag bearbeitet wird? | Gut. Wie lange dauert es, bis der Antrag wird bearbeitet? | Gut. Wie lange dauert es, bis der Antrag bearbeitet worden? ~ bis → fiil sonda; edilgen: bearbeitet wird.

@ krankenhaus | Im Krankenhaus | Hastanede
w A2: die Notaufnahme=acil servis; die Versichertenkarte=sigorta kartı; das Wartezimmer=bekleme odası; das Krankenbett=hasta yatağı; der Blutdruck=tansiyon; Blut abnehmen=kan almak; die Untersuchungsliege=muayene yatağı; das Stethoskop=stetoskop; die Infusion=serum; das Fieberthermometer=ateş ölçer; das Röntgenbild=röntgen filmi; die Überweisung=sevk, havale
w B1: die Strahlentherapie=radyoterapi; der Linearbeschleuniger=lineer hızlandırıcı; die Bestrahlung=ışınlama; der Bestrahlungsplan=ışınlama planı; der Bestrahlungsraum=ışınlama odası; die Dosis=doz; das Dosimeter=dozimetre; der Strahlenschutz=radyasyondan korunma; der Strahlenschutzbeauftragte=radyasyondan korunma sorumlusu; der Kontrollbereich=denetimli alan; die Strahlung=radyasyon; der Tumor=tümör; das gesunde Gewebe=sağlıklı doku; das Risikoorgan=riskli organ; die Lagerung=(hastayı) konumlandırma; die Maske=maske; die Qualitätssicherung=kalite güvencesi; die Abweichung=sapma; der Messwert=ölçüm değeri; die Ionisationskammer=iyon odası; das Phantom=fantom; die Freigabe=onay, serbest bırakma; die Bleischürze=kurşun önlük; die Nebenwirkung=yan etki; der Medizinphysiker=medikal fizikçi; der Notausschalter=acil durdurma düğmesi; die Sprechanlage=interkom
p: Ich habe starke Schmerzen in der Brust. = Göğsümde şiddetli ağrı var.
p: Seit wann haben Sie die Beschwerden? = Şikâyetiniz ne zamandan beri var?
p: Nehmen Sie regelmäßig Medikamente? = Düzenli ilaç kullanıyor musunuz?
p: Bitte liegen Sie ganz ruhig und atmen Sie normal weiter. = Lütfen hiç kıpırdamayın ve normal nefes almaya devam edin.
p: Die Bestrahlung dauert nur wenige Minuten und tut nicht weh. = Işınlama yalnızca birkaç dakika sürer ve acıtmaz.
p: Die Messwerte liegen innerhalb der Toleranz. = Ölçüm değerleri tolerans içinde.
p: Der Plan muss noch freigegeben werden. = Planın daha onaylanması gerekiyor.
p: Bitte tragen Sie im Kontrollbereich immer Ihr Dosimeter. = Denetimli alanda dozimetrenizi hep takın.
# A2 | empfang | Bei der Anmeldung | Hasta kabulde
i: Bileğini burktun. Kabulde derdini anlat.
> Guten Tag! Haben Sie Ihre Versichertenkarte dabei? = İyi günler! Sigorta kartınız yanınızda mı?
? Ja, hier bitte. Ich bin gestürzt und mein Fuß tut weh. | Ja, hier bitte. Ich habe gestürzt und mein Fuß tut weh. | Ja, hier bitte. Ich bin gestürzt und mein Fuß tun weh. ~ stürzen → ist gestürzt; tekil: tut weh.
> Wann ist das passiert? = Bu ne zaman oldu?
? Vor einer Stunde, als ich die Treppe hinuntergegangen bin. | Vor eine Stunde, als ich die Treppe hinuntergegangen bin. | Vor einer Stunde, wenn ich die Treppe hinuntergegangen bin. ~ vor + Dativ; geçmişte tek olay: als.
> Können Sie auftreten? = Üstüne basabiliyor musunuz?
? Kaum, der Fuß ist stark geschwollen. | Kaum, der Fuß hat stark geschwollen. | Kaum, die Fuß ist stark geschwollen. ~ der Fuß; anschwellen → ist geschwollen.
> Nehmen Sie bitte im Wartezimmer Platz. Der Arzt ruft Sie auf. = Lütfen bekleme odasında oturun. Doktor sizi çağıracak.
? Danke. Könnte ich etwas zum Kühlen bekommen? | Danke. Könnte ich etwas zum Kühlen bekomme? | Danke. Könnte ich etwas zu Kühlen bekommen? ~ zum + isimleşmiş fiil: zum Kühlen.
# B1 | arzt | Beim Arzt | Doktorda
i: Birkaç gündür halsizsin. Şikâyetini ayrıntılı anlat.
> Nehmen Sie Platz. Welche Beschwerden haben Sie? = Buyurun oturun. Şikâyetiniz nedir?
? Mir ist seit drei Tagen schwindlig, und ich habe keinen Appetit. | Ich bin seit drei Tagen schwindlig, und ich habe kein Appetit. | Mir ist seit drei Tage schwindlig, und ich habe keinen Appetit. ~ Başım dönüyor: Mir ist schwindlig; seit + Dativ: Tagen.
> Haben Sie Vorerkrankungen oder nehmen Sie Medikamente? = Önceden geçirdiğiniz hastalık var mı, ilaç alıyor musunuz?
? Ich nehme etwas gegen Bluthochdruck, sonst bin ich gesund. | Ich nehme etwas für Bluthochdruck, sonst ich bin gesund. | Ich nehme etwas gegen dem Bluthochdruck, sonst bin ich gesund. ~ gegen + Akkusativ; sonst'tan sonra hemen fiil.
> Ihr Blutdruck ist etwas niedrig. Wir nehmen Ihnen Blut ab. = Tansiyonunuz biraz düşük. Sizden kan alalım.
? In Ordnung. Wann bekomme ich die Ergebnisse? | In Ordnung. Wann ich bekomme die Ergebnisse? | In Ordnung. Wann bekomme ich den Ergebnisse? ~ Çoğul Akkusativ: die Ergebnisse.
> Morgen früh. Bis dahin sollten Sie viel trinken und sich ausruhen. = Yarın sabah. O zamana kadar bol su içip dinlenmelisiniz.
? Könnten Sie mir bitte eine Krankschreibung geben? | Könnten Sie mich bitte eine Krankschreibung geben? | Könnten Sie mir bitte einen Krankschreibung geben? ~ geben: kişi Dativ (mir), die Krankschreibung → eine.
# B1 | mtr | Morgens am Linearbeschleuniger | Sabah kontrolü
i: Rolün: medikal fizikçi. İlk hastadan önce cihazın günlük kontrolünü konuşuyorsun.
> Guten Morgen! Können wir mit dem ersten Patienten anfangen? = Günaydın! İlk hastayla başlayabilir miyiz?
? Noch nicht. Zuerst muss die tägliche Qualitätssicherung durchgeführt werden. | Noch nicht. Zuerst muss die tägliche Qualitätssicherung durchgeführt worden. | Noch nicht. Zuerst die tägliche Qualitätssicherung muss durchgeführt werden. ~ Modal edilgen: muss … durchgeführt werden; zuerst'ten sonra hemen fiil.
> Die Ausgangsdosis weicht heute um drei Prozent ab. Ist das noch in Ordnung? = Çıkış dozu bugün yüzde üç sapıyor. Bu hâlâ kabul edilebilir mi?
? Nein, unsere Toleranz liegt bei zwei Prozent. Wir müssen nachmessen. | Nein, unsere Toleranz legt bei zwei Prozent. Wir müssen nachmessen. | Nein, unser Toleranz liegt bei zwei Prozent. Wir müssen nachgemessen. ~ (değer) bulunmak: liegen bei; die Toleranz → unsere.
> Soll ich die Ionisationskammer und das Wasserphantom vorbereiten? = İyon odasını ve su fantomunu hazırlayayım mı?
? Ja, bitte. Und sagen Sie der Anmeldung, dass es später wird. | Ja, bitte. Und sagen Sie die Anmeldung, dass es später wird. | Ja, bitte. Und sagen Sie der Anmeldung, dass es wird später. ~ Kime? Dativ: der Anmeldung; dass → fiil sonda.
> Die zweite Messung liegt bei 0,8 Prozent. Vermutlich war die Kammer falsch positioniert. = İkinci ölçüm yüzde 0,8. Herhâlde oda yanlış konumlanmıştı.
? Gut, ich dokumentiere beide Werte und gebe das Gerät frei. | Gut, ich dokumentiere beide Werte und freigebe das Gerät. | Gut, ich dokumentiere beiden Werte und gebe das Gerät frei. ~ freigeben ayrılır: gebe … frei; beide Werte.
# B1 | onko | Besprechung des Bestrahlungsplans | Plan görüşmesi
i: Rolün: medikal fizikçi. Doktorla bir planı tartışıyorsun.
> Haben Sie den Plan für Herrn Vogt schon berechnet? = Vogt Bey'in planını hesapladınız mı?
? Ja, ich habe zwei Varianten erstellt, die ich Ihnen zeigen möchte. | Ja, ich habe zwei Varianten erstellt, denen ich Ihnen zeigen möchte. | Ja, ich habe zwei Varianten erstellt, die ich möchte Ihnen zeigen. ~ zeigen + Akkusativ: die; modal en sonda.
> Wie hoch ist die Belastung der Lunge? = Akciğerin aldığı yük ne kadar?
? Bei der zweiten Variante ist sie niedriger, dafür dauert die Bestrahlung länger. | Bei die zweite Variante ist sie niedriger, dafür dauert die Bestrahlung länger. | Bei der zweiten Variante ist sie niedriger, dafür die Bestrahlung dauert länger. ~ bei + Dativ; dafür'den sonra hemen fiil.
> Mir ist wichtig, dass das gesunde Gewebe geschont wird. = Benim için önemli olan sağlıklı dokunun korunması.
? Dann würde ich die zweite Variante empfehlen. | Dann werde ich die zweite Variante empfehlen würde. | Dann würde ich die zweite Variante empfohlen. ~ Öneri: würde + yalın fiil.
> Einverstanden. Wird der Plan noch von jemandem geprüft? = Anlaştık. Planı başka biri de kontrol edecek mi?
? Ja, er wird unabhängig geprüft, bevor wir ihn beide unterschreiben. | Ja, er wird unabhängig geprüft, bevor wir unterschreiben ihn beide. | Ja, er wurde unabhängig prüfen, bevor wir ihn beide unterschreiben. ~ Edilgen: wird geprüft; bevor → fiil sonda.
# B1 | patient | Ein Patient hat Angst | Endişeli hasta
i: Rolün: medikal fizikçi. İlk ışınlamasına gelen hastayı sakinleştir.
> Ehrlich gesagt habe ich ein bisschen Angst vor der Maschine. = Açıkçası makineden biraz korkuyorum.
? Das kann ich gut verstehen. Ich erkläre Ihnen gern, was passiert. | Das kann ich gut verstehen. Ich erkläre Sie gern, was passiert. | Das kann ich gut verstehen. Ich erkläre Ihnen gern, was ist passiert. ~ erklären: kişi Dativ (Ihnen).
> Tut die Bestrahlung weh? = Işınlama acıtır mı?
? Nein, Sie spüren nichts. Sie hören nur ein leises Geräusch. | Nein, Sie spüren nicht. Sie hören nur ein leises Geräusch. | Nein, Sie spüren nichts. Sie hören nur ein leiser Geräusch. ~ hiçbir şey: nichts; das Geräusch → ein leises.
> Und bin ich danach radioaktiv? = Peki sonrasında radyoaktif olur muyum?
? Nein. Sobald das Gerät ausgeschaltet ist, gibt es keine Strahlung mehr. | Nein. Sobald ist das Gerät ausgeschaltet, gibt es keine Strahlung mehr. | Nein. Sobald das Gerät ausgeschaltet ist, es gibt keine Strahlung mehr. ~ sobald → fiil sonda, ardından ana cümle fiille başlar.
> Das beruhigt mich. Bin ich dabei ganz allein im Raum? = Bu beni rahatlattı. O sırada odada tek başıma mı olacağım?
? Ja, aber wir sehen Sie über die Kamera und können jederzeit mit Ihnen sprechen. | Ja, aber wir sehen Ihnen über die Kamera und können jederzeit mit Ihnen sprechen. | Ja, aber wir sehen Sie über die Kamera und können jederzeit mit Sie sprechen. ~ sehen + Akkusativ (Sie), mit + Dativ (Ihnen).
# B1 | mtr | Strahlenschutz-Unterweisung | Radyasyondan korunma eğitimi
i: Rolün: radyasyondan korunma sorumlusu. Çalışanı bilgilendiriyorsun.
> Was muss ich beachten, bevor ich den Kontrollbereich betrete? = Denetimli alana girmeden önce neye dikkat etmeliyim?
? Tragen Sie immer Ihr Dosimeter und achten Sie auf die Warnlampe. | Tragen Sie immer Ihr Dosimeter und achten Sie an die Warnlampe. | Tragen Sie immer Ihren Dosimeter und achten Sie auf die Warnlampe. ~ achten auf + Akkusativ; das Dosimeter → Ihr.
> Was bedeutet es, wenn die rote Lampe leuchtet? = Kırmızı lamba yanınca ne anlama gelir?
? Dann läuft die Bestrahlung, und niemand darf den Raum betreten. | Dann läuft die Bestrahlung, und niemand darf dem Raum betreten. | Dann lauft die Bestrahlung, und niemand darf den Raum betreten. ~ laufen → läuft; betreten + Akkusativ.
> Und was mache ich, wenn doch jemand im Raum ist? = Ya odada yine de biri varsa?
? Drücken Sie sofort den Notausschalter und informieren Sie mich. | Drücken Sie sofort dem Notausschalter und informieren Sie mir. | Sie drücken sofort den Notausschalter und informieren mich Sie. ~ Emir: fiil + Sie; ikisi de Akkusativ: den, mich.
> Wie oft werden die Dosimeter ausgewertet? = Dozimetreler ne sıklıkla değerlendiriliyor?
? Einmal im Monat. Die Ergebnisse können Sie jederzeit einsehen. | Einmal in Monat. Die Ergebnisse können Sie jederzeit einsehen. | Einmal im Monat. Die Ergebnisse Sie können jederzeit einsehen. ~ im Monat; fiil 2. sırada.

@ fabrik | In der Fabrik | Fabrikada
w A2: der Schutzhelm=baret; die Schutzbrille=koruyucu gözlük; der Gehörschutz=kulak koruyucu; der Sicherheitsschuh=iş ayakkabısı; der Schutzhandschuh=koruyucu eldiven; die Warnweste=ikaz yeleği; der Feuerlöscher=yangın söndürücü; der Notausgang=acil çıkış; der Verbandkasten=ilk yardım dolabı; der Spind=soyunma dolabı; die Schicht=vardiya; die Stempeluhr=kart basma saati; der Gabelstapler=forklift; die Palette=palet; das Förderband=konveyör bant; die Presse=pres
w B1: der Arbeitsschutz=iş sağlığı ve güvenliği; die Sicherheitsfachkraft=iş güvenliği uzmanı; die Gefährdungsbeurteilung=risk değerlendirmesi; die Unterweisung=bilgilendirme, eğitim; die persönliche Schutzausrüstung=kişisel koruyucu donanım; die Betriebsanweisung=işletme talimatı; der Not-Aus-Schalter=acil durdurma düğmesi; der Arbeitsunfall=iş kazası; der Beinaheunfall=ramak kala; die Unfallanzeige=kaza bildirimi; der Ersthelfer=ilk yardımcı; das Verbandbuch=ilk yardım kayıt defteri; der Sammelplatz=toplanma yeri; die Berufsgenossenschaft=meslek kuruluşu (iş kazası sigortası); der Lärm=gürültü; der Gefahrstoff=tehlikeli madde; der Staub=toz; die Schutzeinrichtung=koruyucu tertibat; die Stolpergefahr=takılma tehlikesi; der Mangel=eksiklik, kusur; beheben=gidermek; die Frist=süre; der Betriebsrat=iş yeri işçi temsilciliği; die Begehung=saha denetimi; vorgeschrieben=zorunlu (kuralla); die Ursache=neden
p: Tragen Sie hier bitte immer Ihren Schutzhelm. = Burada lütfen baretinizi hep takın.
p: Wo ist der nächste Notausgang? = En yakın acil çıkış nerede?
p: Achtung, Stolpergefahr! = Dikkat, takılma tehlikesi!
p: Ich möchte einen Beinaheunfall melden. = Ramak kala bir olayı bildirmek istiyorum.
p: Die Schutzeinrichtung darf nicht entfernt werden. = Koruyucu tertibat sökülemez.
p: Dieser Mangel muss bis Freitag behoben werden. = Bu eksiklik cumaya kadar giderilmeli.
p: Bei Alarm gehen Sie bitte sofort zum Sammelplatz. = Alarm çalarsa hemen toplanma yerine gidin.
p: Die Maschine muss zuerst ausgeschaltet und gesichert werden. = Makine önce kapatılıp emniyete alınmalı.
# A2 | meister | Der erste Arbeitstag | İlk iş günü
i: Fabrikada ilk günün. Ustabaşıyla tanış.
> Kowalski, ich bin hier der Meister. Sie sind der Neue? = Ben Kowalski, buranın ustabaşıyım. Yeni gelen siz misiniz?
? Ja, ich heiße {n} und fange heute an. | Ja, ich heiße {n} und anfange heute. | Ja, ich heiße {n} und fange heute. ~ anfangen ayrılır: fange … an.
> Gut. Wir arbeiten in zwei Schichten. Die Frühschicht beginnt um sechs. = Güzel. İki vardiya çalışıyoruz. Sabah vardiyası altıda başlar.
? In welcher Schicht arbeite ich diese Woche? | In welche Schicht arbeite ich diese Woche? | In welcher Schicht ich arbeite diese Woche? ~ Wo? in + Dativ: welcher Schicht.
> In der Frühschicht. Haben Sie schon Ihre Schutzkleidung bekommen? = Sabah vardiyasında. Koruyucu giysinizi aldınız mı?
? Den Helm schon, aber mir fehlen noch Sicherheitsschuhe. | Der Helm schon, aber mir fehlen noch Sicherheitsschuhe. | Den Helm schon, aber ich fehle noch Sicherheitsschuhe. ~ Bana … lazım/eksik: mir fehlen; der Helm → den.
> Die bekommen Sie im Lager. Ohne die dürfen Sie nicht in die Halle. = Onları depodan alırsınız. Onlarsız hale giremezsiniz.
? Alles klar. An wen kann ich mich bei Fragen wenden? | Alles klar. An wem kann ich mich bei Fragen wenden? | Alles klar. An wen kann ich bei Fragen wenden? ~ sich wenden an + Akkusativ: an wen.
# A2 | sifa | Die Sicherheitsunterweisung | İSG eğitimi
i: Çalışmaya başlamadan önceki güvenlik eğitimi. Kuralları anla, sor.
> Willkommen zur Unterweisung. Wissen Sie, was dieses blaue Schild bedeutet? = Eğitime hoş geldiniz. Şu mavi levhanın anlamını biliyor musunuz?
? Ja, hier muss man einen Gehörschutz tragen. | Ja, hier muss man einen Gehörschutz trägt. | Ja, hier darf man einen Gehörschutz tragen. ~ Mavi yuvarlak levha zorunluluktur: müssen.
> Richtig. Ab 85 Dezibel ist das Pflicht. Und was tun Sie bei Feueralarm? = Doğru. 85 desibelden itibaren zorunlu. Peki yangın alarmında ne yaparsınız?
? Ich gehe durch den Notausgang zum Sammelplatz. | Ich gehe durch dem Notausgang zum Sammelplatz. | Ich gehe durch den Notausgang zu der Sammelplatz. ~ durch + Akkusativ; zu + dem = zum.
> Genau. Benutzen Sie dabei nie den Aufzug! Haben Sie noch Fragen? = Aynen. O sırada asansörü asla kullanmayın! Sorunuz var mı?
? Ja, wo hängt der nächste Feuerlöscher? | Ja, wohin hängt der nächste Feuerlöscher? | Ja, wo hängt den nächsten Feuerlöscher? ~ Konum: wo; özne yalın: der nächste.
> Neben der Tür. Unterschreiben Sie bitte hier, dass Sie unterwiesen wurden. = Kapının yanında. Eğitim aldığınıza dair burayı imzalayın lütfen.
? Muss die Unterweisung jedes Jahr wiederholt werden? | Muss die Unterweisung jedes Jahr wiederholt worden? | Muss die Unterweisung jeden Jahr wiederholt werden? ~ Modal edilgen: wiederholt werden; das Jahr → jedes. (Evet: en az yılda bir.)
# B1 | arbeiter | Eine Gefahr ansprechen | Tehlikeyi söylemek
i: İş arkadaşın koruyucusuz çalışıyor. Kırmadan uyar.
> Ich bin gleich fertig, das dauert nur zwei Minuten. = Birazdan bitiyor, iki dakikalık iş.
? Warte bitte! Du trägst keine Schutzbrille, das ist gefährlich. | Warte bitte! Du trägst kein Schutzbrille, das ist gefährlich. | Wartest bitte! Du trägst keine Schutzbrille, das ist gefährlich. ~ die Brille → keine; du-emri: Warte!
> Ach, da passiert schon nichts. Ich mache das seit Jahren so. = Aman, bir şey olmaz. Yıllardır böyle yapıyorum.
? Genau so ist letztes Jahr ein Unfall passiert. Es geht um deine Augen! | Genau so hat letztes Jahr ein Unfall passiert. Es geht um deine Augen! | Genau so ist letztes Jahr ein Unfall passiert. Es geht für deine Augen! ~ passieren → ist passiert; es geht um + Akkusativ.
> Hm. Und die Schutzhaube stört mich beim Arbeiten. = Hm. Bir de koruyucu kapak çalışırken beni rahatsız ediyor.
? Die darf auf keinen Fall entfernt werden. Lass uns mit dem Meister sprechen. | Die darf auf keinen Fall entfernen werden. Lass uns mit dem Meister sprechen. | Die darf auf kein Fall entfernt werden. Lass uns mit den Meister sprechen. ~ darf … entfernt werden; mit + Dativ: dem Meister.
> Na gut, du hast ja recht. Danke, dass du etwas gesagt hast. = Peki, haklısın. Söylediğin için sağ ol.
? Gern. Wir wollen doch alle gesund nach Hause kommen. | Gern. Wir wollen doch alle gesund nach Hause gekommen. | Gern. Wir wollen doch alle gesund zu Hause kommen. ~ wollen + yalın fiil; eve = nach Hause.
# B1 | kollegin | Ein Arbeitsunfall | İş kazası
i: Bir iş arkadaşın elini kesti. İlk yardım ve bildirim.
> Schnell! Tobias hat sich an der Presse in die Hand geschnitten! = Çabuk! Tobias preste elini kesti!
? Schalte sofort die Maschine aus! Ich hole den Verbandkasten. | Schalte sofort die Maschine! Ich hole den Verbandkasten aus. | Schaltest sofort die Maschine aus! Ich hole der Verbandkasten. ~ ausschalten ayrılır; der Verbandkasten → den.
> Es blutet stark. Soll ich den Notruf wählen? = Çok kanıyor. Acili arayayım mı?
? Ja, ruf die 112 an und sag, wo wir genau sind. | Ja, ruf die 112 an und sag, wo sind wir genau. | Ja, anruf die 112 und sag, wo wir genau sind. ~ anrufen ayrılır; dolaylı soruda fiil sonda.
> Der Krankenwagen ist unterwegs. Müssen wir den Unfall auch melden? = Ambulans yolda. Kazayı bildirmemiz de gerekiyor mu?
? Ja, wir müssen ihn ins Verbandbuch eintragen und den Meister informieren. | Ja, wir müssen es ins Verbandbuch eintragen und dem Meister informieren. | Ja, wir müssen ihn im Verbandbuch eintragen und den Meister informiert. ~ der Unfall → ihn; ins Verbandbuch (Wohin?); informieren + Akkusativ.
> Und wenn er länger ausfällt? = Peki uzun süre çalışamazsa?
? Bei mehr als drei Tagen muss der Betrieb eine Unfallanzeige schicken. | Bei mehr als drei Tage muss der Betrieb eine Unfallanzeige schicken. | Bei mehr als drei Tagen der Betrieb muss eine Unfallanzeige schicken. ~ bei + Dativ: Tagen; fiil 2. sırada.
# B1 | meister | Die Begehung | Saha denetimi
i: Rolün: iş güvenliği uzmanı. Ustabaşıyla hali geziyor, eksikleri konuşuyorsun.
> So, das ist unsere Halle. Ist Ihnen etwas aufgefallen? = İşte halimiz burası. Dikkatinizi çeken bir şey oldu mu?
? Ja, der Notausgang ist mit Paletten zugestellt. | Ja, der Notausgang ist mit Palette zugestellen. | Ja, den Notausgang ist mit Paletten zugestellt. ~ Durum edilgeni: ist zugestellt; mit + Dativ çoğul.
> Die räumen wir gleich weg. Sonst noch etwas? = Hemen kaldırırız. Başka?
? An der Presse fehlt die Schutzeinrichtung. Sie muss sofort stillgelegt werden. | An der Presse fehlt der Schutzeinrichtung. Sie muss sofort stillgelegt werden. | An der Presse fehlt die Schutzeinrichtung. Sie muss sofort stilllegen werden. ~ die Einrichtung; muss … stillgelegt werden.
> Sofort? Dann schaffen wir den Auftrag nicht! = Hemen mi? O zaman siparişi yetiştiremeyiz!
? Ich verstehe den Zeitdruck, aber die Sicherheit geht vor. | Ich verstehe der Zeitdruck, aber die Sicherheit geht vor. | Ich verstehe den Zeitdruck, aber die Sicherheit vorgeht. ~ vorgehen ayrılır: geht vor = önce gelir.
> Na schön. Bis wann brauchen Sie die Gefährdungsbeurteilung? = Pekâlâ. Risk değerlendirmesi ne zamana lazım?
? Sie sollte aktualisiert werden, bevor die Maschine wieder läuft. | Sie sollte aktualisiert werden, bevor die Maschine läuft wieder. | Sie sollte aktualisieren werden, bevor die Maschine wieder läuft. ~ sollte … aktualisiert werden; bevor → fiil sonda.
# B1 | sifa | Lärm und Staub messen | Gürültü ve toz ölçümü
i: Rolün: iş güvenliği uzmanı. Meslektaşınla ölçüm sonuçlarını değerlendir.
> Die Messung an der Säge hat 91 Dezibel ergeben. = Testeredeki ölçüm 91 desibel çıktı.
? Dann muss der Bereich als Lärmbereich gekennzeichnet werden. | Dann der Bereich muss als Lärmbereich gekennzeichnet werden. | Dann muss den Bereich als Lärmbereich gekennzeichnet werden. ~ dann'dan sonra hemen fiil; edilgende özne: der Bereich.
> Die Mitarbeiter haben schon Gehörschutz. Reicht das nicht? = Çalışanların kulak koruyucusu var zaten. Yetmez mi?
? Nein, technische Maßnahmen haben Vorrang vor persönlicher Schutzausrüstung. | Nein, technische Maßnahmen haben Vorrang für persönlicher Schutzausrüstung. | Nein, technischen Maßnahmen haben Vorrang vor persönlicher Schutzausrüstung. ~ Vorrang haben vor + Dativ.
> Was schlagen Sie vor? = Ne öneriyorsunuz?
? Man könnte die Säge einhausen, damit weniger Lärm nach außen dringt. | Man könnte die Säge einhausen, damit weniger Lärm dringt nach außen. | Man könnte die Säge einhausen, um weniger Lärm nach außen dringt. ~ Farklı özne: damit; fiil sonda.
> Und der Staub? = Ya toz?
? Wir brauchen eine Absaugung, weil Staub die Lunge schädigen kann. | Wir brauchen eine Absaugung, weil Staub kann die Lunge schädigen. | Wir brauchen einen Absaugung, weil Staub die Lunge schädigen kann. ~ die Absaugung → eine; weil → modal en sonda.
# A2 | chefin | Urlaub und Krankmeldung | İzin ve rapor
i: İnsan kaynaklarında izin iste, hastalık kuralını öğren.
> Kommen Sie herein! Was gibt es? = Buyurun girin! Ne vardı?
? Ich möchte im August zwei Wochen Urlaub nehmen. | Ich möchte am August zwei Wochen Urlaub nehmen. | Ich möchte im August zwei Wochen Urlaub genommen. ~ Ay: im; möchte + yalın fiil.
> Im August ist es schwierig. Ginge es auch im September? = Ağustos zor. Eylülde de olur mu?
? Leider nicht, weil meine Kinder dann wieder Schule haben. | Leider nicht, weil meine Kinder haben dann wieder Schule. | Leider nicht, weil mein Kinder dann wieder Schule haben. ~ weil → fiil sonda.
> Gut, stellen Sie bitte einen Antrag. Noch etwas? = Peki, lütfen dilekçe verin. Başka bir şey?
? Ja. Was muss ich tun, wenn ich krank bin? | Ja. Was muss ich tun, wenn ich bin krank? | Ja. Was ich muss tun, wenn ich krank bin? ~ wenn → fiil sonda.
> Rufen Sie vor Arbeitsbeginn an und gehen Sie zum Arzt. = Mesai başlamadan arayın ve doktora gidin.
? Verstanden, ich melde mich dann sofort bei Ihnen. | Verstanden, ich melde dann sofort bei Ihnen. | Verstanden, ich melde mich dann sofort bei Sie. ~ sich melden bei + Dativ.

@ park | Im Park | Parkta
w A1: die Schaukel=salıncak; die Rutsche=kaydırak; der Sandkasten=kum havuzu; der Spielplatz=oyun parkı; die Parkbank=park bankı; der Mülleimer=çöp kutusu; die Ente=ördek; der Rasen=çim; das Fahrrad=bisiklet; das Eichhörnchen=sincap
w A2: der Fahrradständer=bisiklet park yeri; das Klettergerüst=tırmanma iskelesi; die Wippe=tahterevalli; der Picknicktisch=piknik masası; die Leine=tasma; spazieren gehen=yürüyüşe çıkmak; weglaufen=kaçmak; das Halsband=boyun tasması; bellen=havlamak; streicheln=okşamak; füttern=beslemek
p: Ist dieser Platz noch frei? = Burası boş mu?
p: Schönes Wetter heute, nicht wahr? = Bugün hava güzel, değil mi?
p: Darf ich Ihren Hund streicheln? = Köpeğinizi sevebilir miyim?
p: Den Rasen bitte nicht betreten! = Lütfen çimlere basmayın!
# A1 | rentner | Auf der Parkbank | Bankta sohbet
i: Yaşlı bir beyin yanına otur, havadan sudan konuş.
> Schönes Wetter heute, nicht wahr? = Bugün hava güzel, değil mi?
? Ja, die Sonne scheint. Ist dieser Platz noch frei? | Ja, die Sonne scheint. Ist diese Platz noch frei? | Ja, der Sonne scheint. Ist dieser Platz noch frei? ~ die Sonne, der Platz → dieser.
> Natürlich, setzen Sie sich! Kommen Sie oft hierher? = Tabii, oturun! Buraya sık gelir misiniz?
? Ja, ich gehe gern im Park spazieren. | Ja, ich gehe gern in den Park spaziere. | Ja, ich spazieren gehe gern im Park. ~ spazieren gehen: gehe … spazieren.
> Ich auch. Ich füttere immer die Enten. = Ben de. Hep ördekleri beslerim.
? Wie viele Enten gibt es hier? | Wie viel Ente gibt es hier? | Wie viele Enten geben es hier? ~ Sayılabilir çoğul: wie viele; es gibt.
# A2 | hund | Der Hund ist weg! | Köpek kaçtı!
i: Bir kadın köpeğini arıyor. Yardım et.
> Entschuldigung! Haben Sie einen kleinen, braunen Hund gesehen? = Affedersiniz! Küçük, kahverengi bir köpek gördünüz mü?
? Vielleicht. Trägt er ein rotes Halsband? | Vielleicht. Trägt er einen rotes Halsband? | Vielleicht. Tragt er ein rotes Halsband? ~ das Halsband → ein rotes; er trägt.
> Ja, genau! Er heißt Bruno. Er ist mir weggelaufen. = Evet, tam o! Adı Bruno. Elimden kaçtı.
? Ich glaube, er ist zum Spielplatz gelaufen. | Ich glaube, er hat zum Spielplatz gelaufen. | Ich glaube, er ist zur Spielplatz gelaufen. ~ laufen → ist gelaufen; der Platz → zum.
> Oh, danke! Könnten Sie mir beim Suchen helfen? = Ah, teşekkürler! Aramama yardım eder misiniz?
? Natürlich helfe ich Ihnen. Rufen wir ihn zusammen! | Natürlich helfe ich Sie. Rufen wir ihn zusammen! | Natürlich helfe ich Ihnen. Rufen wir ihm zusammen! ~ helfen + Dativ (Ihnen), rufen + Akkusativ (ihn).
> Da ist er ja! Bruno, komm her! Wie kann ich Ihnen danken? = İşte orada! Bruno, gel buraya! Size nasıl teşekkür edebilirim?
? Gern geschehen! Darf ich ihn streicheln? | Gern geschehen! Darf ich ihm streicheln? | Gern passiert! Darf ich ihn streicheln? ~ Rica ederim: Gern geschehen; streicheln + Akkusativ.
`;
/* Hikâyede hangi bölüm hangi konuşmaya götürür: [bölüm sırası, yer, konuşma sırası] */
const STORY_ORT = [[1, 'cafe', 0], [2, 'park', 0], [4, 'wohnung', 0], [5, 'fabrik', 0], [7, 'krankenhaus', 0], [9, 'hotel', 0], [10, 'wohnung', 1], [12, 'schule', 0], [13, 'fabrik', 1], [15, 'park', 1], [16, 'rathaus', 1], [18, 'fabrik', 2], [19, 'cafe', 3], [20, 'krankenhaus', 1], [21, 'hotel', 1], [22, 'schule', 2]];
const ORTE = {}; { let c = null, s = null; const cut = (t, d) => { const i = t.indexOf(d); return i < 0 ? [t.trim(), ''] : [t.slice(0, i).trim(), t.slice(i + d.length).trim()]; };
  for (const raw of (ORTE_TXT + (typeof ORTE2_TXT === 'string' ? ORTE2_TXT : '') + (typeof ORTE3_TXT === 'string' ? ORTE3_TXT : '') + ORTE4_TXT).split('\n')) { const l = raw.trim(); if (!l) continue; if (l[0] === '@') { const [k, de, tr] = l.slice(1).split('|').map(x => x.trim()); c = ORTE[k] = ORTE[k] || { k, de, tr, w: [], p: [], sc: [] }; s = null; } else if (l[0] === '#') { const [lv, who, de, tr] = l.slice(1).split('|').map(x => x.trim()); s = { lv, who, de, tr, i: c.sc.length, lines: [] }; c.sc.push(s); } else if (l[0] === '>') { const [de, tr] = cut(l.slice(1), ' = '); s.lines.push({ de, tr }); } else if (l[0] === '?') { const [o, why] = cut(l.slice(1), ' ~ '), n = s.lines[s.lines.length - 1]; n.o = o.split(' | ').map(x => x.trim()); n.why = why; } else if (l[0] === 'w') { const [h, t] = cut(l, ':'); c.w.push([h.split(' ')[1], t]); } else if (l[0] === 'p') { const [de, tr] = cut(l.slice(2), ' = '); c.p.push([de, tr]); } else if (l[0] === 'i') s.intro = l.slice(2).trim(); } }
if (typeof module !== 'undefined') module.exports = { ORTE };
