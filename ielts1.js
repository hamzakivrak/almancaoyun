/* IELTS biçiminde iki özgün deneme (bu oyun için yazıldı, resmî sorular değildir).
   == bölüm | başlık | durum     F:/M:/N:/G: konuşma satırı   A metin paragrafı
   ! tür | yönerge ya da şıklar     ? soru | cevap(lar) ~ neden */
const IELTS_L = [String.raw`
== Part 1 | Joining an evening class | Bir kadın halk merkezini arayıp kursa yazılıyor.
M: Good morning, Riverside Community Centre. Daniel speaking. How can I help?
F: Oh, hello. I'd like some information about your evening classes, please. A friend told me about the pottery course.
M: I'm afraid pottery is full until the spring. But we still have places in photography and in furniture repair.
F: Furniture repair? That sounds useful. I've got two old chairs at home. Yes, let's go for that.
M: Lovely. Let me take your details. What's your name, please?
F: It's Helen Marlow. That's M, A, R, L, O, W.
M: Thank you. And a phone number?
F: Yes, it's 07700 900 418.
M: 418, got it. Now, the course runs on Tuesdays, from half past six. It used to be Thursdays, but the teacher changed it.
F: Tuesday is fine. How long does it last?
M: It's eight weeks altogether, starting on the fourteenth of October.
F: And how much does it cost?
M: The full price is ninety-five pounds, but if you live in the town you pay seventy-two pounds.
F: I do live in town, so seventy-two. Do I need to bring anything?
M: We provide all the tools. You only need to bring an apron, because it can get messy, and of course a small piece of furniture. Nothing bigger than a chair.
F: Right, an apron. And where exactly is the class? In the main building?
M: No, it's in the workshop behind the library. Don't go to reception, because it's closed in the evenings.
F: Behind the library. Is there any parking?
M: There is, but it's limited. Most people come by bus. The number nine stops right outside.
F: Good to know. Oh, one more thing. I have a bad back. Will I have to lift anything heavy?
M: Not at all, but I'll make a note so that the teacher knows. Her name is Mrs Carver. Finally, how did you hear about us? You said from a friend, didn't you?
F: That's right, though I also saw a poster at the dentist's.
M: I'll put down "friend", then. You can pay by card on the first evening. We'll send you a confirmation by email.
F: Wonderful. Thank you very much.
! gap | Write ONE WORD AND/OR A NUMBER for each answer.
? Course chosen: ___ repair | furniture ~ Seramik dolu, mobilya onarımını seçiyor.
? Surname: ___ | marlow ~ Harf harf söyleniyor: M-A-R-L-O-W.
? Phone: 07700 900 ___ | 418
? Day of the class: ___ | tuesday / tuesdays ~ Eskiden perşembeydi, değişti. İlk duyduğun tuzak olabilir.
? Length of the course: ___ weeks | 8 / eight
? Starts on: 14 ___ | october
? Price for residents: £ ___ | 72 / seventy-two ~ 95 tam fiyat, kasabada oturana 72.
? Students must bring: an ___ | apron ~ Aletler veriliyor, önlük getiriliyor.
? Place: the workshop behind the ___ | library
? Recommended transport: ___ number 9 | bus ~ Park yeri az, çoğu kişi otobüsle geliyor.
== Part 2 | Welcome to Harrow Marsh | Bir görevli doğa parkını ziyaretçilere tanıtıyor.
M: Good morning, everybody, and welcome to Harrow Marsh Nature Reserve. My name is Peter, and I'm one of the rangers here. Before you set off, I'd like to tell you a little about the place.
M: A lot of visitors think the marsh has always been wild. In fact, until about forty years ago this was farmland. The farmer couldn't make it pay, because the fields flooded every winter, so the county bought the land and simply let the water come back. Within ten years, over a hundred kinds of bird had returned.
M: We're open all year, but if you want my advice, don't come in July, when everyone else does. Spring is pretty, but the real show is in late autumn, when thousands of geese arrive from the north.
M: Now, one change this year. Dogs used to be allowed on a lead, but too many nests were disturbed, so from now on only assistance dogs may enter. I know some of you will be disappointed.
M: If you'd like to help us, we don't need money as much as time. We're looking for people who can count birds for one morning a month. You don't need to be an expert; we'll train you. And today only, the boat trip is cancelled, not because of the weather, which is perfect, but because the engine is being repaired. Tickets can be changed for another day.
M: Right, let's look at what you can find where. Just beside us is the Visitor Centre. Besides the exhibition, that's the only place where you can fill up your water bottle, so please do it now.
M: If you follow the path to Heron Hide, you'll be able to sit indoors and watch the birds without being seen. Please switch off your phones there.
M: The Old Barn is where families usually go. There are games and drawing tables for children, whatever the weather.
M: Mill Bridge is a favourite with photographers, because from the top you can see the whole marsh, right down to the sea.
M: And finally, the Long Field. It may look empty, but please stay on the path, since rare orchids grow there, and they are very easy to step on. Enjoy your visit!
! mc | Choose the correct answer.
? In the past, the land was | a farm. | a park. | a forest. ~ "until about forty years ago this was farmland"
? According to Peter, the best time to visit is | late autumn. | spring. | July. ~ Bahar güzel ama asıl gösteri sonbaharın sonunda.
? What has changed this year? | Most dogs are no longer allowed. | Dogs must be kept on a lead. | Dogs are allowed only in winter. ~ Artık yalnız yardımcı köpekler girebiliyor.
? The reserve mainly needs volunteers to | count birds. | give money. | train visitors. ~ Paradan çok zaman istiyor: kuş sayacak insanlar.
? The boat trip is cancelled because of | a technical problem. | the weather. | a lack of visitors. ~ Motor onarılıyor; hava kusursuz.
! match | A a view of the whole area ; B rare plants ; C drinking water ; D activities for children ; E a place to watch birds indoors ; F a shop
? Visitor Centre | C ~ "the only place where you can fill up your water bottle"
? Heron Hide | E ~ İçeride oturup görünmeden izlemek
? Old Barn | D ~ Çocuklar için oyun ve çizim masaları
? Mill Bridge | A ~ "you can see the whole marsh"
? Long Field | B ~ "rare orchids": nadir bitkiler
== Part 3 | Planning a research project | İki öğrenci danışmanlarıyla araştırma projesini konuşuyor.
N: Come in, Ben, come in, Priya. So, have you decided on a topic for your project?
M: Nearly, Dr Shaw. We wanted to look at noise in cities, but there's so much research on traffic already.
F: So we thought of noise inside buildings, in open-plan offices, actually.
N: I like that. It's narrower, and it's something you can really measure. Why offices and not schools?
F: Well, my aunt manages an insurance company, and she's offered to let us in. With a school we'd need permission from every parent.
N: That's a practical reason, and a good one. What about your method?
M: I wanted to send a questionnaire to everyone, but Priya wasn't sure.
F: It's just that people aren't very good at remembering how often they were disturbed. I'd rather have them keep a diary for a week.
N: I agree with Priya. A diary gives you far more reliable data. But keep it short, or people will give up after two days.
M: Fair enough. And we'll use sound meters as well, so we can compare what people say with what the machines tell us.
N: Excellent. That comparison could be the most interesting part of your work. Now, what worries you most?
M: Time, I suppose. We've only got ten weeks.
F: I'm not so worried about time. What bothers me is that there are only thirty people in the office. Is that enough?
N: For a student project, thirty is acceptable, as long as you don't claim too much in your conclusion.
F: That's a relief.
N: Let's divide the work, then. Who will write the literature review?
M: I'll do that. I've already read most of it.
N: Good. And designing the diary?
F: I can do that this week, and then Ben can check it.
N: No, show it to me first, please. I'd like to approve it before anybody fills it in. Actually, design it together. Two heads are better than one.
F: All right, we'll both do it. I'll install the sound meters, though. I've used them before.
M: And the statistics? I'm hopeless at statistics.
F: So am I, to be honest.
N: Then book a session at the maths support centre. They'll do the analysis with you, and their help is free. And the presentation in December?
M: Priya is a much better speaker than me.
F: No way, Ben! We're both going to stand up there.
N: Quite right. You'll be marked on it together.
! mc | Choose the correct answer.
? Why did the students reject their first idea? | It had already been studied a lot. | It was too expensive. | It was impossible to measure. ~ "there's so much research on traffic already"
? They chose an office rather than a school because | it is easier to get permission. | offices are noisier. | the tutor works there. ~ Okulda her velinin izni gerekirdi.
? What is the problem with a questionnaire, according to Priya? | People do not remember accurately. | People do not answer honestly. | It takes too long to write. ~ "people aren't very good at remembering"
? What does Dr Shaw find most promising? | comparing opinions with measurements | the size of the office | the length of the diary ~ Söylenen ile ölçüleni karşılaştırmak
? What is Priya worried about? | the small number of participants | the lack of time | the conclusion ~ Zaman Ben'in kaygısı; Priya'nınki 30 kişi.
! match | A Ben ; B Priya ; C both students ; D Dr Shaw ; E the maths support centre
? write the literature review | A ~ Ben: "I'll do that."
? design the diary | C ~ Önce Priya dedi, sonra birlikte yapmaya karar verdiler.
? install the sound meters | B ~ Priya daha önce kullanmış.
? help with the statistics | E ~ İkisi de istatistikte zayıf.
? give the presentation | C ~ "We're both going to stand up there."
== Part 4 | The second life of old mines | Bir öğretim görevlisi kapanan madenlerin yeniden kullanımını anlatıyor.
F: Good afternoon. In today's lecture I want to look at a question that many regions have to face: what can be done with a mine when the digging stops?
F: Let me begin with the problem. When a mine closes, people usually think first of the jobs that are lost. But there is a less visible danger as well. While a mine is working, pumps keep it dry. Once the pumps are switched off, the tunnels slowly fill with water, and this water can carry metals into nearby rivers.
F: So doing nothing is not an option. Fortunately, engineers have found some surprising uses for these empty spaces. The first, and perhaps the most important, is energy. The water in deep mines is warm, because the rock around it is warm. This heat can be brought to the surface and used to warm homes, and in summer the system can even work in reverse, for cooling.
F: A second idea is storage. Some underground rooms, particularly in salt mines, are extremely dry, and the temperature hardly changes from one season to the next. That makes them ideal for keeping documents. Several archives already store old films in former mines, because film is easily damaged by humidity.
F: Thirdly, there is farming. That may sound strange, as plants need light. But mushrooms don't, and they have been grown underground for many years. More recently, with the help of modern lamps, salad has been produced as well. The great advantage is that there are no insects, so farmers do not need to use chemicals.
F: Then there is tourism. Visitors enjoy going underground, and a mine can become a museum, a concert hall, or even a health centre, since some people believe that the clean air is good for asthma. I should add that the medical evidence for this is still limited.
F: Of course, there are difficulties. The biggest one is not technical, it is money, and above all the cost of safety. Every tunnel that is open to the public has to be checked regularly, and that never ends. For that reason, most experts now say that planning should start early, long before the mine closes, ideally when it opens.
F: To sum up, the most successful projects have one thing in common. They were not designed by engineers alone. The local community was involved from the very beginning. Next week, we'll look at one such case in detail.
! gap | Write ONE WORD ONLY for each answer.
? When a mine closes, its ___ are switched off. | pumps ~ "Once the pumps are switched off"
? The water can carry ___ into rivers. | metals / metal
? Warm water from mines can heat ___. | homes / houses
? Salt mines are good for storage because they are very ___. | dry
? Archives keep old ___ in former mines. | films / film
? ___ can be grown underground without light. | mushrooms
? Underground farms need no chemicals because there are no ___. | insects
? Some people think the air helps patients with ___. | asthma
? The greatest difficulty is the cost of ___. | safety
? Successful projects involved the local ___ from the start. | community
`, String.raw`
== Part 1 | Moving house | Bir adam nakliye şirketinden teklif alıyor.
F: Swift Removals, good afternoon. This is Karen.
M: Hi. I'm moving to a new flat next month and I'd like a price, please.
F: Of course. Can I have your name first?
M: It's Tom Bexley. B, E, X, L, E, Y.
F: Thank you, Mr Bexley. And when are you moving?
M: I was hoping for Saturday the twenty-first of June.
F: Let me see. Saturdays are fully booked, I'm afraid. I could do Friday the twentieth.
M: Friday the twentieth? Yes, I can take a day off.
F: Great. Where are you moving from?
M: From 16 Canal Street. It's on the third floor.
F: Is there a lift?
M: There is, but it's very small, so your men will have to use the stairs.
F: That's fine, I'll make a note. And the new address?
M: It's in Alderton, about forty miles away.
F: Forty miles. And how many rooms do you have now?
M: Two bedrooms and a living room. There isn't much furniture, but I do have a piano.
F: Ah, a piano. We need a special vehicle for that, and there's an extra charge of sixty pounds.
M: I see. What would the total be?
F: The basic price is three hundred and forty, plus sixty for the piano, so four hundred pounds altogether.
M: OK. Does that include insurance?
F: It does, up to ten thousand pounds. But we don't insure plants, so please take those in your own car.
M: No problem. What about boxes?
F: We can deliver them one week before. They're free if you return them afterwards.
M: Perfect. What time would you start?
F: At eight in the morning. It usually takes about five hours. By the way, could you arrange parking in front of the building? Our lorry is nine metres long.
M: I'll talk to the neighbours. Do I have to pay now?
F: We only ask for a deposit of fifty pounds. You can pay the rest in cash or by card on the day.
M: That's great. Thanks for your help.
! gap | Write ONE WORD AND/OR A NUMBER for each answer.
? Name: Tom ___ | bexley
? Date of move: Friday ___ June | 20 / 20th / twentieth ~ 21 cumartesi doluydu.
? Present address: 16 ___ Street | canal
? The lift is too small, so the men will use the ___. | stairs
? Distance: about ___ miles | 40 / forty
? Special item: a ___ | piano
? Total price: £ ___ | 400 ~ 340 + 60
? Not insured: ___ | plants
? Boxes are free if the customer ___ them. | returns / return
? Deposit: £ ___ | 50 / fifty
== Part 2 | The new city library | Kütüphane müdürü açılıştan önce bilgi veriyor.
F: Hello, and thank you for listening to City Radio. I'm Ruth Adeyemi, and I'm the director of the new Central Library, which opens its doors next Monday.
F: First of all, why did we need a new building? The old one was beautiful, and no, it wasn't falling down. The truth is that we had simply run out of space. Half of our books were in a warehouse outside the city, and readers had to wait two days for them.
F: The new library was paid for mostly by the city, as you might expect, but what people may not know is that nearly a third of the money came from local businesses. We're extremely grateful to them.
F: Membership is still free for everyone who lives or works here. What's new is that you no longer need a card. You can use an app on your phone, or, if you prefer, your fingerprint. Don't worry, nobody is forced to do that.
F: Many of you have asked about opening hours. On weekdays we'll be open from nine to nine, as before. The good news is that, for the first time, we'll also be open on Sundays, from noon until six.
F: And for the opening week, we've planned something special every day. There'll be concerts and workshops, but the event I'm most looking forward to is the night walk on Friday, when you can explore the building with only a torch in your hand. You do have to book for that one.
F: Let me take you through the floors. On the ground floor you'll find the café. We've put it right by the entrance so that it can stay open after the library closes.
F: The first floor belongs to our youngest readers. It's loud, it's colourful, and grown-ups are only allowed in with a child.
F: On the second floor we have the newspapers and magazines, in over thirty languages.
F: The third floor is the quiet floor. You'll find study rooms there, and phones must be silent. Students, this one is for you.
F: And right at the top, on the fourth floor, is my favourite place. It's the roof garden, where you can read outdoors with a view over the harbour. See you on Monday!
! mc | Choose the correct answer.
? Why was a new library needed? | There was not enough room. | The old one was dangerous. | The old one was too far away. ~ "we had simply run out of space"
? What is surprising about the money for the building? | A large part came from companies. | It all came from the city. | Readers had to pay a fee. ~ Yaklaşık üçte biri yerel işletmelerden
? What is new about membership? | People do not need a card. | People have to pay. | People must give a fingerprint. ~ Kart gerekmiyor; parmak izi zorunlu değil.
? What is different about the opening hours? | The library opens on Sundays. | It closes earlier on weekdays. | It is open all night. ~ "for the first time … on Sundays"
? For which event do people need to book? | the night walk | the concert | the workshops ~ "You do have to book for that one."
! match | A newspapers ; B a place to read outside ; C study rooms ; D children's books ; E a café ; F computers
? Ground floor | E
? First floor | D ~ "our youngest readers"
? Second floor | A
? Third floor | C ~ Sessiz kat
? Fourth floor | B ~ Çatı bahçesi
== Part 3 | Food waste on campus | İki öğrenci ödev sonuçlarını hocalarıyla tartışıyor.
N: Right, Maya and Oliver, tell me about your study of food waste in the university canteen.
F: Well, we weighed everything that was thrown away over two weeks.
M: And the total was shocking. Nearly ninety kilos a day.
N: Was that more than you had expected?
M: About the same, to be honest. What surprised me was who was wasting it. We thought it would be the students, but it was mainly the kitchen.
F: Yes, they cook too much because they're afraid of running out.
N: Interesting. And what did students leave on their plates?
F: I had guessed vegetables, but it was mostly bread. It's free, so people take it without thinking.
M: And then they don't eat it.
N: So price affects behaviour. That's a point worth developing. Did you talk to the staff?
M: We tried. The manager was very helpful, but the cooks were too busy to fill in our form.
F: I think that was our fault. We gave them the form at lunchtime.
M: True. Next time we should go in the afternoon.
N: A useful lesson. What about your recommendations? You had quite a list.
F: The first was smaller plates. Studies from other universities show that it works, and it costs almost nothing.
M: I'm completely convinced by that one, too.
N: Good. And charging for bread?
F: I'm in favour, but Oliver isn't.
M: I just feel it's unfair to poorer students. Bread fills you up.
N: Then mention both sides. What about the idea of giving leftovers to a charity?
M: We'd both love to do it, but there are strict rules about cooked food. We have to find out more before we suggest it.
N: Yes, do check the law first. And composting?
F: The university already does that, we discovered. So we'll take it out.
M: And the last one was putting up posters about waste.
F: Honestly, I don't think anybody reads posters.
M: Nor do I. People stop seeing them after a day.
N: Then you know what to do with that one. I look forward to the final version.
! mc | Choose the correct answer.
? What surprised Oliver? | who produced most of the waste | how much was wasted | how long the study took ~ Miktar beklediği gibiydi; şaşırtan, mutfağın israfıydı.
? Why does the kitchen cook too much? | It is afraid of not having enough. | The students ask for it. | It wants to save time. ~ "afraid of running out"
? Students wasted a lot of bread because | it costs nothing. | it tastes bad. | the pieces are too big. ~ "It's free, so people take it without thinking."
? Why did the cooks not complete the form? | They were given it at a busy time. | They did not understand it. | The manager did not allow it. ~ Form öğle saatinde verilmiş.
? What does the tutor want them to develop? | the link between price and behaviour | the interview with the manager | the list of foods ~ "price affects behaviour. That's a point worth developing."
! match | A both students support it ; B the students disagree about it ; C more information is needed ; D it is already being done ; E both students think it is useless
? smaller plates | A
? charging for bread | B ~ Maya istiyor, Oliver haksız buluyor.
? giving food to a charity | C ~ Önce yasayı öğrenecekler.
? composting | D ~ Üniversite zaten yapıyor.
? posters | E ~ "Nor do I": ikisi de inanmıyor.
== Part 4 | How animals sleep | Hayvanlarda uyku üzerine bir ders.
M: Today I'd like to talk about something all of you probably need more of: sleep. Not your sleep, however, but the sleep of animals.
M: Every animal that has been carefully studied sleeps in some way, and that is puzzling, because sleeping is dangerous. A sleeping animal cannot look for food, and it cannot see its enemies. So sleep must bring important benefits.
M: How much an animal sleeps depends partly on its diet. Large plant-eaters, such as elephants, have to eat for most of the day, because grass contains little energy. In the wild, they may sleep for only two hours. A lion, on the other hand, can rest for most of the day after one good meal.
M: Safety is another factor. Animals that sleep in a protected place, for example bats in caves, tend to sleep for much longer. Horses, which live in the open, can sleep lightly while standing. However, they need to lie down for deep sleep, and usually one member of the group stays awake to keep watch.
M: Now, what about animals that can't stop moving? Dolphins must come to the surface to breathe, so they have developed a remarkable solution. Only one half of the brain sleeps at a time, and they keep one eye open. Some birds do something similar on long journeys, sleeping for just a few seconds while they fly.
M: How do researchers find all this out? In the past, they could only watch animals, and that can be misleading. An animal that lies still isn't necessarily asleep. Nowadays, small recorders are attached to the animal's head, and these measure the activity of the brain. As a result, we've had to correct many of our old figures. Sloths, for instance, were thought to sleep for sixteen hours, but that was in zoos. In the forest, they slept for fewer than ten.
M: And finally, why does it matter to us? One reason is medical. If we understood how some animals manage with so little sleep without becoming ill, we might be able to help people who work at night. But please don't see this as an excuse. For humans, there is still no replacement for a good night's rest.
! gap | Write ONE WORD ONLY for each answer.
? Sleeping animals cannot notice their ___. | enemies
? The amount of sleep depends partly on an animal's ___. | diet
? Elephants eat for a long time because grass gives little ___. | energy
? Bats sleep longer because they live in ___. | caves
? Horses can sleep while ___. | standing
? Dolphins sleep with only half of the ___. | brain
? Some ___ sleep for seconds while travelling. | birds
? Simply watching animals can be ___. | misleading
? Figures for sloths were wrong because they came from ___. | zoos
? The research might help people who work at ___. | night
`];
const IELTS_R = [String.raw`
== Passage 1 | Reading the rings | Ağaç halkaları
A Cut down a tree in a country with cold winters, and you will see a pattern of circles in the wood. In spring, when water is plentiful, a tree grows quickly and produces pale, soft wood. Towards the end of summer growth slows down, and the new wood is darker and harder. Together, one pale band and one dark band make up a single year. Counting the rings near the ground therefore tells us roughly how old the tree was when it was felled.
B The width of each ring contains further information. A wide ring usually points to a year with good conditions, whereas a narrow one suggests that the tree was under stress, perhaps because of drought or cold. Since all the trees of one region experience the same weather, they show a similar series of wide and narrow rings. It was this simple observation that turned a curiosity into a science, known today as dendrochronology.
C The founder of the field was not a botanist at all. Andrew Ellicott Douglass was an American astronomer who, in the early twentieth century, was interested in the activity of the sun. He hoped that trees might have recorded changes in the climate caused by the sun. He never managed to prove that connection to everyone's satisfaction, but while collecting samples he noticed that the same patterns appeared in trees from places many kilometres apart.
D Douglass realised that the patterns could be joined together like pieces of a chain. If the inner rings of a living tree match the outer rings of an old beam, the two samples must overlap in time. By adding older and older wood, researchers can build a calendar that reaches far beyond the life of any single tree. In the south-west of the United States, this method allowed archaeologists to give exact dates to buildings whose age had previously been a matter of guesswork.
E The technique does have its limits. In many tropical forests, where temperatures hardly change during the year, trees may not form clear annual rings. Some species are unreliable even in cooler regions, because in a difficult year they may produce no ring at all, or two in a single season. For this reason, experts never rely on one tree. They compare many samples and look for agreement among them. Nor is it necessary to kill a tree in order to study it: a thin tool can remove a sample no thicker than a pencil, and a healthy tree soon recovers.
F Today tree rings serve purposes that Douglass could hardly have imagined. Art historians use them to check the age of paintings on wooden panels, and have shown that some works were painted on wood from trees that were still growing when the supposed artist died. Climate scientists compare rings with modern weather records, and then use the older rings to estimate temperatures from centuries before the thermometer was invented. Even the police have made use of the method. In a famous American case of the 1930s, a wood expert showed that part of a ladder used in a crime had come from the floor of the suspect's own house.
G In each of these cases the principle is the same. A tree cannot move, so it has no choice but to record whatever happens around it. All that is needed is someone who is able to read the record.
! tfng | Do the following statements agree with the information in the passage?
? The dark part of a ring is formed at the beginning of the year. | F ~ A: koyu odun yaz sonuna doğru oluşur.
? Trees in the same area tend to have similar ring patterns. | T ~ B: aynı hava, benzer dizi.
? Douglass was trained as a botanist. | F ~ C: "was not a botanist at all", gökbilimci.
? Douglass convinced all other scientists of his theory about the sun. | F ~ C: "never managed to prove that connection to everyone's satisfaction"
? Douglass received a prize for his work. | NG ~ Ödülden hiç söz edilmiyor.
? A tree has to be cut down before it can be examined. | F ~ E: kalem kalınlığında örnek yeterli, ağaç iyileşir.
! gap | Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.
? A narrow ring may be a sign of ___ or low temperatures. | drought ~ B: "because of drought or cold"
? Patterns from different samples are connected like parts of a ___. | chain ~ D
? In ___ forests, rings are often unclear. | tropical ~ E
? Some trees form ___ rings in the same season. | two ~ E: "or two in a single season"
? Experts on art can discover the age of ___ made on wood. | paintings ~ F
? Older rings help scientists to estimate past ___. | temperatures ~ F
? In one police case, the evidence was a piece of a ___. | ladder ~ F
== Passage 2 | Gardens in the sky | Çatı bahçeleri
A From the street, the centre of most large cities looks grey. Seen from above, however, a growing number of them are turning green. Grass, herbs and even small trees are being planted on top of offices, schools and car parks. The idea is hardly new: in northern Europe, houses were covered with earth and grass for centuries, because the materials were cheap and kept the warmth in. What is new is the scale, and the reasons behind it.
B One of these reasons is heat. Dark roofs absorb sunlight during the day and give it off at night, which is why city centres are often several degrees warmer than the surrounding countryside. Plants behave quite differently. They provide shade, and as water evaporates from their leaves the air is cooled. On a hot afternoon, the surface of a planted roof can be dozens of degrees cooler than that of a traditional one next door.
C Engineers, though, tend to be more excited about rain. In a city, water cannot sink into the ground, so a heavy storm sends huge quantities into the drains within minutes. When the drains cannot cope, streets and cellars are flooded. A layer of soil on a roof acts like a sponge. It holds back part of the water and releases the rest slowly, giving the system time to recover.
D The owners of buildings, who have to pay for all this, naturally ask what they will gain. A planted roof costs considerably more to install than an ordinary one. On the other hand, the soil protects the material underneath from sun and frost, so that it may last up to twice as long. Energy bills fall as well, since less cooling is required in summer. Over thirty or forty years, the figures often work out in the owner's favour, but few owners are used to thinking so far ahead.
E That explains why progress has been fastest where authorities have stepped in. Some cities offer money towards the cost, while others reduce the fee that owners pay for rainwater. A few have gone further still and made green roofs a condition for permission to build. In Switzerland, the city of Basel combined both approaches, first supporting volunteers financially and later writing the rule into its building law.
F Not every green roof, however, deserves the name. To keep weight and costs down, many companies roll out a thin carpet of a single tough plant. It survives without care, but it offers little to insects and birds. Researchers have found that roofs with soil of varying depth, some dead wood and a mixture of local plants attract many more species, including rare beetles and ground-nesting birds. The difference in price is small; the difference in value is not.
G It would be a mistake to expect too much. A roof garden cannot replace a park, where children play and neighbours meet, and no amount of grass will make up for a badly insulated building. But roofs make up a large share of the surface of a city, and for most of the day nobody uses them. Seen in that light, the question is no longer why we should plant them, but why we have left them empty for so long.
! head | i Help from the law and the public purse ; ii Keeping the temperature down ; iii An old idea returns ; iv Why some roofs are better for nature than others ; v A danger to older buildings ; vi The long-term costs and savings ; vii Slowing the water down ; viii Useful, but no miracle
? Paragraph A | iii ~ "The idea is hardly new"
? Paragraph B | ii ~ Isı ve soğutma
? Paragraph C | vii ~ Suyu sünger gibi tutup yavaş bırakmak
? Paragraph D | vi ~ Pahalı kurulum, uzun vadede kazanç
? Paragraph E | i ~ Yönetimlerin parası ve kuralları
? Paragraph F | iv ~ Karışık bitkili çatılar daha çok tür çeker
? Paragraph G | viii ~ "It would be a mistake to expect too much."
! mc | Choose the correct answer.
? In the past, people in northern Europe put grass on their houses because it was | inexpensive and warm. | attractive. | required by law. | good for animals. ~ A: ucuz ve sıcak tutuyor.
? According to the writer, most owners | do not plan for several decades. | dislike plants. | pay too much for energy. | receive money from the state. ~ D: "few owners are used to thinking so far ahead"
? What is the disadvantage of using only one type of plant? | It is of little use to wildlife. | It needs a lot of care. | It is very heavy. | It dies quickly. ~ F: böceklere ve kuşlara pek yararı yok; bakım istemez.
! gap | Complete the summary. Choose ONE WORD ONLY from the passage for each answer.
? During a storm, the soil works like a ___. | sponge ~ C
? The soil shields the roof from sun and ___. | frost ~ D
? Some cities lower the ___ charged for rainwater. | fee ~ E
== Passage 3 | The myth of doing two things at once | Aynı anda iki iş yapmak
A Ask a group of managers about their strengths, and sooner or later one of them will mention the ability to multitask. The word itself comes from computing, where it describes a machine running several programs at once. It is a flattering comparison. Unfortunately, it is also a misleading one, and in my view the sooner we drop it the better.
B The first problem is that the brain, unlike a modern computer, does not really carry out two demanding tasks at the same time. What it does is switch between them, often so quickly that we fail to notice. Each switch has a price. In laboratory tests, people who alternate between two simple jobs take longer and make more errors than people who finish one before starting the other. The loss on each occasion may be only a fraction of a second, but it mounts up over a working day.
C Defenders of multitasking will object that they walk and talk every day without falling over. Of course they do. Walking is so well practised that it requires almost no attention, which leaves the mind free for conversation. But put the same person on an icy path, and the talking stops. The lesson is not that two activities can never be combined, but that only one of them may be demanding.
D More worrying than the lost time is the effect on our judgement of ourselves. In a study at the University of Utah, people who reported multitasking most often performed worse, on average, on a test of multitasking than those who did so rarely, and yet most participants rated their own ability as above average. This pattern should make us think. We do not multitask because we are good at it; we do it because we are easily distracted, or easily bored, and then we call our weakness a skill.
E It would be unfair, however, to blame individuals alone. Anyone who has worked in an open-plan office knows that interruptions are rarely a matter of choice. Messages arrive from five different channels, and an employee who does not reply within minutes may be considered lazy. Firms spend fortunes on hiring talented people, and then arrange the day in such a way that those people can never concentrate. I find this hard to understand, and harder still to forgive.
F What could be done? Some companies have introduced hours without meetings or messages. The early reports are encouraging, although most of them come from the companies themselves and should be read with a certain caution. Schools could do more as well. We teach children to read and to calculate, but we hardly ever teach them how to pay attention, as if it were a matter of character rather than something that can be practised.
G I do not expect the word to disappear. It is too useful on a job application. But the next time somebody tells you proudly that they can answer emails while listening to you, you might politely ask them to repeat your last sentence. Their silence will be a better argument than any experiment.
! yn | Do the following statements agree with the views of the writer?
? It is a good idea to compare the human brain with a computer. | N ~ A: "misleading", bırakılsın istiyor.
? People are usually aware that they are switching between tasks. | N ~ B: "we fail to notice"
? It is possible to combine an easy activity with a difficult one. | Y ~ C: yalnız biri zorlayıcı olabilir.
? Women are better at multitasking than men. | NG ~ Cinsiyetten hiç söz edilmiyor.
? Employers are partly responsible for the problem. | Y ~ E: yalnız bireyleri suçlamak haksızlık olur.
? Reports from companies about quiet hours are completely reliable. | N ~ F: "should be read with a certain caution"
! mc | Choose the correct answer.
? In paragraph C, the writer mentions an icy path in order to show that | a familiar activity can suddenly need attention. | walking is dangerous. | people should not talk in winter. | multitasking is a skill. ~ Buzda yürümek dikkat ister, konuşma durur.
? What did the study in Utah find? | Frequent multitaskers did worse than others. | Most people did badly in the test. | Bored people were better at it. | People judged their own ability correctly. ~ D
? What does the writer say about schools? | They should teach pupils how to concentrate. | They teach too much reading. | They give pupils too many tests. | They judge the character of pupils. ~ F
? The writer's tone in the last paragraph is | humorous. | angry. | sad. | uncertain. ~ Son cümlesini tekrar ettirme şakası
! match | A are often interrupted against their will. ; B take longer to complete the work. ; C are easily bored or distracted. ; D hire more staff. ; E learn faster than others.
? People who alternate between two jobs | B ~ B paragrafı
? People who multitask a lot probably | C ~ D paragrafı
? People who work in open-plan offices | A ~ E paragrafı
! gap | Complete the sentence. Choose ONE WORD ONLY from the passage.
? The term "multitasking" was first used in the field of ___. | computing ~ A
`, String.raw`
== Passage 1 | White gold | Tuzun tarihi
A Today salt is so cheap that restaurants give it away. For most of human history, however, it was among the most valuable goods that a region could possess. The explanation lies less in its taste than in its ability to keep food from going bad. Before the invention of the refrigerator, meat and fish could be stored through the winter, or carried on a long journey, only if they were dried, smoked or salted.
B People obtained salt in two main ways. Near warm coasts, sea water was led into shallow pools and left there until the sun had done its work. Inland, salt had to be dug out of the earth or boiled out of natural springs. One of the oldest known salt mines lies above the Austrian village of Hallstatt, where people were working underground some three thousand years ago. The salt that made their work so hard has also been kind to archaeologists: it has preserved leather bags, wooden tools and pieces of clothing that would have rotted anywhere else.
C Where there is something valuable, there is trade. Roads grew up along which salt was carried, and some towns on these routes became rich by charging merchants who passed through. Place names still remind us of this past. The Austrian city of Salzburg, for example, means "salt castle", and the English ending "-wich", as in Nantwich, is often found in places where salt was produced.
D Rulers soon noticed that salt was an ideal thing to tax, since rich and poor alike needed it. In France, the salt tax known as the gabelle was hated for centuries. Its level varied from one region to another, which encouraged smuggling on a large scale. Anger at the tax was one of many complaints that led up to the French Revolution. In the twentieth century, salt again became a political symbol when Mahatma Gandhi walked nearly four hundred kilometres to the sea in 1930 to protest against the British salt laws in India.
E Some popular stories about salt should be treated with care. It is often said that Roman soldiers were paid in salt, and that this is the origin of the word "salary". The word is indeed related to the Latin word for salt, but there is no firm evidence that soldiers actually received it instead of money. Historians are still discussing what the connection was.
F In the nineteenth century everything changed. Geologists learned where to look for deep deposits, drilling became easier, and railways cut the cost of transport. At the same time, canned food and, later, artificial cooling made salting less necessary. Within a few generations, a treasure had turned into an everyday product.
G Yet the modern world uses more salt than ever before. Only a small part of it reaches our plates. Far more goes to the chemical industry, where it is needed to make plastics, paper and glass, and huge amounts are spread on icy roads each winter. Doctors, meanwhile, warn that most of us eat too much of it. The substance that once meant survival is now discussed mainly as a risk to our health.
! tfng | Do the following statements agree with the information in the passage?
? Salt was valuable mainly because people liked its flavour. | F ~ A: "less in its taste than in its ability to keep food from going bad"
? Objects found in the Hallstatt mine have survived because of the salt. | T ~ B: "it has preserved leather bags …"
? The miners at Hallstatt were well paid. | NG ~ Ücretten söz yok.
? The French salt tax was the same everywhere in the country. | F ~ D: "varied from one region to another"
? It has been proved that Roman soldiers were paid in salt. | F ~ E: "no firm evidence"
? Most of the salt used today is not eaten. | T ~ G: "Only a small part of it reaches our plates."
! gap | Complete the notes. Choose ONE WORD ONLY from the passage for each answer.
? Near the coast, water was dried by the ___. | sun ~ B
? Some towns made money by charging ___. | merchants ~ C
? The name Salzburg means "salt ___". | castle ~ C
? Different tax levels led to a lot of ___. | smuggling ~ D
? In 1930, Gandhi walked to the ___ as a protest. | sea ~ D
? The development of ___ made transport cheaper. | railways ~ F
? In winter, salt is used on ___. | roads ~ G
== Passage 2 | Four days instead of five | Dört günlük hafta
A The five-day working week feels as natural as the seasons, but it is barely a century old. Before that, six days were normal in most industrial countries, and when a few factory owners began to give their workers Saturday off, others predicted disaster. The disaster did not come. Those who now propose a four-day week like to remind us of this piece of history.
B What exactly do they propose? The expression covers two very different things. In some firms, employees do the same number of hours as before, but squeeze them into four long days. In others, and this is the version that attracts attention, the hours really are cut, while the pay stays the same. The idea is that people can produce as much in thirty-two hours as they used to in forty. Discussions often go wrong because one side is talking about the first model and the other about the second.
C How could less time lead to the same result? Those who have tried it mention no secret technique. They hold fewer meetings, and the ones they do hold are shorter. They switch off messages for part of the day. They ask which tasks are really necessary, and are often surprised by the answer. In other words, the free day is not a present; it is paid for by giving up habits that wasted time.
D Trials in several countries have produced encouraging results. Workers reported less stress and better sleep, and many companies decided to continue after the test was over. Critics point out, however, that the firms had volunteered. A company that believes in the idea, and is well organised to begin with, is likely to succeed. Whether the same would happen in a firm that was forced to take part is another question.
E Much depends on the kind of work. A designer may have her best idea in the shower, but a nurse cannot look after twice as many patients on Thursday because she is off on Friday. In hospitals, shops and schools, fewer hours per person mean that more people have to be hired, and that costs money. If only office workers benefit, the gap between comfortable and uncomfortable jobs could become wider.
F There may be advantages beyond the workplace. With one day less of commuting, traffic and energy use fall. Parents find it easier to share the care of their children. Volunteers have more time for clubs and neighbours. On the other hand, some people use the extra day to earn money elsewhere, or to take a flight, and then the environment gains little.
G The fairest conclusion, perhaps, is that the four-day week is neither a dream nor a danger, but a tool. In the right place it can force an organisation to ask useful questions about how it spends its time. Firms that are not ready to ask those questions will not be saved by a free Friday.
! head | i Not suitable for every job ; ii Two meanings of one phrase ; iii Effects on society and nature ; iv A lesson from the past ; v Good results, but a question remains ; vi Why workers refuse to change ; vii Working differently, not just less ; viii A means, not an answer in itself
? Paragraph A | iv ~ Cumartesi tatili tarihi
? Paragraph B | ii ~ "covers two very different things"
? Paragraph C | vii ~ Daha az toplantı, gereksiz işleri bırakmak
? Paragraph D | v ~ Sonuçlar iyi ama firmalar gönüllüydü
? Paragraph E | i ~ Hemşire örneği
? Paragraph F | iii ~ Trafik, aile, gönüllülük, çevre
? Paragraph G | viii ~ "but a tool"
! mc | Choose the correct answer.
? Why do discussions about the four-day week often fail? | People mean different things by it. | People do not trust the figures. | Employers refuse to take part. | Nobody knows its history. ~ B
? According to critics, the trials | included only firms that wanted to take part. | were too short. | hid their bad results. | took place in one country. ~ D: firmalar gönüllü olmuştu.
? The writer uses the example of a nurse to show that | some work cannot be done faster. | nurses are badly paid. | hospitals are badly organised. | designers work harder. ~ E
! gap | Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.
? Successful firms reduced the number of ___. | meetings ~ C
? Workers in the trials said they had less ___. | stress ~ D
? One environmental advantage is that there is less ___. | commuting / traffic ~ F: "one day less of commuting, traffic … fall"
== Passage 3 | Lost in machine translation? | Makine çevirisi
A A tourist in Tokyo points her phone at a menu, and the characters turn into English before her eyes. Twenty years ago this would have been science fiction. Now it is free, and nobody in the restaurant looks up. It is tempting to conclude that learning languages has become a hobby, like baking one's own bread: admirable, but hardly necessary. I believe that this conclusion is wrong, though not for the reasons language teachers usually give.
B Teachers like to collect amusing mistakes made by translation software. They are fighting yesterday's battle. Modern systems still make errors, but they make fewer each year, and for many everyday purposes the result is perfectly good. Anyone who defends language learning on the grounds that machines are bad at it is standing on ice in spring.
C The better argument begins with a simple question: what do we want from a language? If the answer is information, then the machine will do. A farmer who needs to understand the instructions for a pump does not want an adventure; he wants the pump to work. I have no quarrel with that, and it would be snobbish to have one. For millions of people, such tools have opened doors that used to be closed.
D But people do not only exchange information. They joke, hesitate, flatter and console. In such moments, it matters that the words are our own. When my neighbour, who had been in the country for only a few months, tried to tell me in broken sentences how sorry he was about the death of my father, no app could have improved on it. His effort was the message.
E There is also the matter of what learning does to the learner. To study another language is to discover that one's own way of dividing up the world is not the only one. Some researchers have claimed that speaking two languages also keeps the brain young. The evidence for that is mixed, and I would not rest my case on it. What seems to me beyond doubt is that struggling for words makes us more patient with others who are struggling.
F None of this means that schools can carry on as before. If a machine can complete an exercise in a second, the exercise was probably not worth much. Lessons should spend less time on translating sentences and more on conversation, on listening, and on judging whether a translation can be trusted. Used in this way, the software is not an enemy of the classroom but one of its more interesting tools.
G I suspect that in the future fewer people will learn languages because they have to, and that those who do so will do it out of curiosity or love. That may be bad news for some publishers. For languages themselves, it is not such a bad fate.
! yn | Do the following statements agree with the views of the writer?
? It is no longer useful to learn foreign languages. | N ~ A: "this conclusion is wrong"
? Language teachers use a weak argument against machines. | Y ~ B: "fighting yesterday's battle"
? It is wrong for a farmer to use a translation tool. | N ~ C: "I have no quarrel with that"
? Translation apps should be more expensive. | NG ~ Fiyat önerisi yok.
? It is certain that two languages keep the brain young. | N ~ E: "The evidence for that is mixed"
? Learning a language can make people more understanding. | Y ~ E: "more patient with others"
! mc | Choose the correct answer.
? "Standing on ice in spring" in paragraph B means that the argument | will soon no longer hold. | is very old. | is cold and unfriendly. | is difficult to understand. ~ İlkbaharda buz erir: dayanak yakında çöker.
? The writer tells the story of the neighbour to show that | making an effort can matter more than perfect language. | apps are often wrong. | his neighbour was a good student. | people should learn faster. ~ D: "His effort was the message."
? What does the writer recommend for schools? | more practice in speaking and listening | a ban on translation software | more written translation | fewer language lessons ~ F
? How does the writer see the future of language learning? | Fewer people will learn, but for better reasons. | Everybody will learn at least one language. | Languages will disappear. | Publishers will earn more. ~ G
! match | A a tourist ; B a farmer ; C a neighbour ; D a publisher
? needs practical information | B ~ C paragrafı: pompanın talimatı
? may not be pleased about future changes | D ~ G: "bad news for some publishers"
? expressed feelings in simple words | C ~ D paragrafı
! gap | Complete the sentence. Choose ONE WORD ONLY from the passage.
? The writer compares language learning as a hobby with baking ___. | bread ~ A
`];
