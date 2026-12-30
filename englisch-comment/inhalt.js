/* Inhalte der Comment-Arena. Alle Beispieltexte sind selbst geschrieben.
   Aufbau nach den Hinweisen des Landesbildungsservers Baden-Württemberg zu „comment on“:
   eigene Meinung (thesis), Argumente mit Belegen und Beispielen, Schluss mit eigener Meinung;
   neuer Absatz für jeden Gedanken, topic sentences, linking words, formeller Stil ohne Kurzformen. */
window.COMMENT = {

/* ==================== 1 Bauplan ==================== */
BAUPLAN: ['Einleitung: das Thema kurz vorstellen', 'These: deine Meinung in einem klaren Satz', 'Hauptteil: erstes Argument mit Begründung und Beispiel', 'Hauptteil: zweites Argument mit Begründung und Beispiel', 'Hauptteil: dein stärkstes Argument', 'Schluss: deine Meinung mit anderen Worten bekräftigen'],
MINI: [
 ['A little homework every day is useful.', [
  'Many teenagers complain about homework. In my view, however, a little homework every day is useful.',
  'Firstly, you remember new words and rules better if you practise them at home.',
  'Furthermore, you learn to plan your time, which is important for your future job.',
  'Finally, homework shows you what you have not understood yet, so you can ask your teacher the next day.',
  'All in all, I believe that homework makes sense as long as it does not take hours.']],
 ['Every child should grow up with a pet.', [
  'More and more families have a dog. Personally, I think that every child should grow up with a pet.',
  'To start with, pets teach children to be responsible because animals need food and care every day.',
  'In addition, a dog can be a real friend when you feel lonely.',
  'Most importantly, children with a dog move more, for example when they go for long walks.',
  'To sum up, the advantages are clear: a pet is good for both body and mind.']],
 ['E-scooters are a problem.', [
  'E-scooters can be found in almost every big city. In my opinion, they cause more problems than they solve.',
  'First of all, many riders use them on the pavement, which is dangerous for older people.',
  'Secondly, lots of scooters lie around everywhere and block the way.',
  'Finally, most people use them instead of walking, so they are not good for the environment at all.',
  'For these reasons, I think that cities should have much stricter rules for e-scooters.']],
 ['School should start at nine.', [
  "At most German schools lessons begin before eight o'clock. In my view, school should start at nine.",
  'Firstly, teenagers need more sleep than adults, and tired students cannot concentrate.',
  'Secondly, many students who live in the country have to get up at half past five to catch their bus.',
  'It is true that lessons would then end later, but most students would accept that.',
  'In conclusion, a later start would make students healthier and lessons better.']]
],
TEILE: [
 ['Nowadays almost every teenager has a smartphone.', 0], ['The question is whether school uniforms are a good idea.', 0], ['In the following text I am going to explain why I agree with this statement.', 0], ['More and more students spend a year abroad.', 0], ['“Money makes people happy.” Is this statement really true?', 0], ['Have you ever thought about living without a phone for a week?', 0],
 ['Another important point is that uniforms can save money.', 1], ['A good example of this is my cousin, who found new friends abroad.', 1], ['Furthermore, it takes a lot of time to get to school.', 1], ['This is because young people need more sleep than adults.', 1], ['Secondly, living with a host family teaches you to be independent.', 1], ['As a result, many students feel stressed.', 1], ['Some people might say that this is too expensive, but there are scholarships.', 1],
 ['To sum up, the advantages are greater than the disadvantages.', 2], ['All in all, I am convinced that every student should try it.', 2], ['For all these reasons, I strongly agree with the statement.', 2], ['In conclusion, both sides have good points, but I prefer life in the country.', 2], ['That is why I hope that more schools will change their rules.', 2]
],
TOPIC: [
 ['First of all, a year abroad improves your language skills.', 'You speak English from morning till night, even at breakfast.'],
 ['Secondly, you become more independent.', 'There is nobody who reminds you to wash your clothes.'],
 ['Furthermore, you make friends from all over the world.', 'My sister still chats with a girl from Brazil.'],
 ['However, a year abroad is not cheap.', 'Flights and school fees can cost thousands of euros.'],
 ['Another problem is homesickness.', 'At Christmas many students miss their families.'],
 ['On top of that, you learn about another culture.', 'In Japan, for example, students clean their classrooms themselves.']
],
MC_PLAN: [
 { q: 'Was ist bei einem <b>Comment</b> am wichtigsten?', c: ['Deine eigene Meinung, gestützt durch Argumente und Beispiele', 'Eine genaue Zusammenfassung des Textes', 'Eine spannende Geschichte mit Dialogen', 'Möglichst viele schwierige Wörter'], e: 'Erst deine Meinung (thesis), dann Argumente, Fakten und Beispiele, die sie stützen.' },
 { q: 'Wo steht deine <b>Meinung</b>?', c: ['Klar in der Einleitung und noch einmal im Schluss', 'Nur im letzten Satz, damit es spannend bleibt', 'Gar nicht, ein Comment ist neutral', 'In jedem Satz'], e: 'Der Leser soll nach der Einleitung wissen, was du denkst. Im Schluss sagst du es noch einmal mit anderen Worten.' },
 { q: 'Was gehört <b>nicht</b> in den Schluss?', c: ['Ein ganz neues Argument', 'Eine kurze Zusammenfassung', 'Deine Meinung in anderen Worten', 'Ein Wunsch oder Ausblick'], e: 'Neue Argumente gehören in den Hauptteil. Der Schluss rundet nur ab.' },
 { q: 'Wann beginnst du einen neuen <b>Absatz</b>?', c: ['Bei jedem neuen Argument', 'Nach jedem Satz', 'Nur genau in der Mitte des Textes', 'Nie, ein Comment ist ein einziger Block'], e: 'Ein Gedanke, ein Absatz. So sieht der Lehrer sofort, wie viele Argumente du hast.' },
 { q: 'Welcher Satz ist die <b>klarste These</b>?', c: ['In my view, every school should introduce school uniforms.', 'School uniforms are a topic that many people talk about.', 'There are schools with uniforms and schools without uniforms.', 'I do not really know, but maybe uniforms are okay.'], e: 'Eine These sagt eindeutig, wofür oder wogegen du bist.' },
 { q: 'Womit beginnst du einen Absatz im Hauptteil am besten?', c: ['Mit einem Satz, der das Argument nennt (topic sentence)', 'Mit einem Beispiel ohne Erklärung', 'Mit „And then“', 'Mit einer Entschuldigung'], e: 'Erst das Argument, dann die Begründung, dann das Beispiel.' },
 { q: 'In welcher <b>Zeitform</b> stehen deine Argumente normalerweise?', c: ['simple present', 'simple past', 'past perfect', 'going-to-future'], e: 'Allgemeine Aussagen stehen im simple present: Pets <b>teach</b> children … Nur Beispiele von früher stehen im simple past.' },
 { q: 'Welches Argument kommt am besten ans <b>Ende</b> des Hauptteils?', c: ['Das stärkste, weil es am besten im Kopf bleibt', 'Das schwächste', 'Das längste', 'Egal, die Reihenfolge spielt keine Rolle'], e: 'Zum Beispiel mit: Most importantly, …' },
 { q: 'Die Aufgabe lautet: <i>“Comment on the statement.”</i> Was sollst du tun?', c: ['Sagen, was du davon hältst, und es begründen', 'Beide Seiten genau gleich lang behandeln', 'Den Text zusammenfassen', 'Einen Brief schreiben'], e: 'Bei „discuss“ kommen beide Seiten ausführlich vor. Bei „comment on“ steht deine Meinung im Mittelpunkt. Ein Gegenargument, das du entkräftest, macht den Text trotzdem stärker. Schau im Heft nach, wie ihr es im Unterricht gemacht habt.' },
 { q: 'Wie viele Argumente sollte dein Hauptteil haben?', c: ['Etwa drei, jeweils mit Begründung oder Beispiel', 'Eins reicht völlig', 'Mindestens zehn', 'Keine, nur Beispiele'], e: 'Lieber drei gut erklärte Argumente als acht, die nur aufgezählt sind.' },
 { q: 'Thema: <i>“Every student should go abroad.”</i> Welcher <b>Einstieg</b> passt am besten?', c: ['Every year thousands of German students spend a few months in another country.', "Hi, my name is Tim and I'm 14.", 'Abroad is good.', 'First of all, it is expensive.'], e: 'Der erste Satz führt zum Thema hin. „First of all“ gehört erst zum ersten Argument.' },
 { q: 'Welcher Satz ist ein guter <b>letzter Satz</b>?', c: ['All in all, I am convinced that a year abroad is worth the effort.', 'Another argument is that flights are expensive.', "That's it. Bye!", 'I have no more ideas.'], e: 'Der letzte Satz bringt deine Meinung noch einmal auf den Punkt.' }
],

/* ==================== 2 Überleitungen ==================== */
FUNK: ['aufzählen, hinzufügen', 'gegenüberstellen', 'Beispiel geben', 'Grund, Folge', 'Meinung', 'Schluss'],
LINKS: [
 ['Firstly, …', 0], ['Secondly, …', 0], ['Furthermore, …', 0], ['In addition, …', 0], ['To start with, …', 0], ['Moreover, …', 0], ['What is more, …', 0], ['Another point is that …', 0],
 ['On the other hand, …', 1], ['However, …', 1], ['Although …', 1], ['In contrast, …', 1], ['Nevertheless, …', 1],
 ['For example, …', 2], ['For instance, …', 2], ['… such as …', 2], ['A good example is …', 2],
 ['… because …', 3], ['That is why …', 3], ['As a result, …', 3], ['Therefore, …', 3],
 ['In my view, …', 4], ['Personally, I believe …', 4], ['In my opinion, …', 4], ['I am convinced that …', 4], ['From my point of view, …', 4],
 ['To sum up, …', 5], ['All in all, …', 5], ['In conclusion, …', 5]
],
CLOZE_LINK: [
 ['[To start with], living in a city has many advantages. There are shops, cinemas and sports clubs, [for example]. [On the other hand], flats are very expensive. [In addition], there is a lot of noise. [All in all], I would still prefer the city [because] I love being close to my friends.', ['although', 'such as']],
 ['Many students want to spend a year abroad. [Firstly], they can improve their English. [Secondly], they learn to live without their parents. [However], a year abroad costs a lot of money. [That is why] some families cannot pay for it. [In my view], there should be more scholarships [so that] everybody has a chance.', ['such as', 'although']],
 ['[Although] social media can be fun, it also causes problems. Some teenagers spend hours online every day. [As a result], they sleep badly. [Furthermore], hurtful comments can make people very unhappy. [Personally], I use my phone a lot, too, [but] I switch it off at night. [To sum up], social media is fine if you have clear rules.', ['because', 'such as']],
 ['Some people say that sport is a waste of time. I [take a different view]. [First of all], sport is good for your health. [What is more], you meet new people in a team. [It is true that] you sometimes get injured, [but] this does not happen very often. [For these reasons], everybody should do some sport.', ['such as', 'because of']],
 ['[On the one hand], life in a remote village is quiet and safe. [On the other hand], there are very few buses and shops. [Unfortunately], many young people leave the village as soon as they can. [In my view], villages need better facilities, [such as] youth clubs and sports grounds.', ['Luckily', 'although']],
 ['“Money is more important than friends.” I strongly [disagree with] this statement. [Firstly], money cannot help you when you are sad. [Secondly], good friends stand up for you. [Some people argue that] rich people have more friends, [but] these are often not real friends. [In conclusion], I would never choose money.', ['because of', 'such as']]
],
/* [Deutsch, gezeigte Lösung, erlaubte Antworten] */
TYP_LINK: [
 ['außerdem, des Weiteren', 'furthermore', ['moreover', 'in addition', 'besides', 'what is more', 'also', 'on top of that', 'additionally']],
 ['einerseits', 'on the one hand', ['on one hand']],
 ['andererseits', 'on the other hand', ['on the other']],
 ['meiner Meinung nach', 'in my opinion', ['in my view', 'from my point of view', 'to my mind']],
 ['erstens', 'firstly', ['first', 'first of all', 'to start with', 'to begin with']],
 ['leider', 'unfortunately', ['sadly', 'i am afraid', "i'm afraid"]],
 ['zum Beispiel', 'for example', ['for instance', 'e g']],
 ['zusammenfassend, alles in allem', 'to sum up', ['in conclusion', 'all in all', 'to conclude', 'in summary', 'summing up', 'overall']],
 ['deshalb, aus diesem Grund', 'that is why', ['therefore', "that's why", 'for this reason', 'for that reason', 'as a result', 'because of this', 'because of that', 'so']],
 ['obwohl', 'although', ['though', 'even though']],
 ['jedoch, allerdings', 'however', ['though', 'nevertheless', 'but']],
 ['ich persönlich (am Satzanfang)', 'personally', ['personally i']],
 ['zusätzlich zu …', 'in addition to', ['besides', 'apart from', 'as well as']],
 ['Ich bin überzeugt, dass …', 'I am convinced that', ["i'm convinced that", 'i am convinced', "i'm convinced", 'i am sure that', "i'm sure that"]],
 ['Das liegt daran, dass …', 'this is because', ['that is because', "that's because", 'the reason is that', 'the reason for this is that']]
],
MC_LINK: [
 { q: 'I like living in the city. <b>___</b>, it can be very loud.', c: ['However', 'Furthermore', 'For example', 'Therefore'], e: 'Zwischen den Sätzen steht ein Gegensatz.' },
 { q: 'The bus only goes twice a day. <b>___</b> many teenagers need a moped.', c: ['That is why', 'Although', 'On the one hand,', 'In contrast,'], e: 'Der zweite Satz ist die Folge aus dem ersten.' },
 { q: 'There are many things you can do there, <b>___</b> surfing and diving.', c: ['such as', 'as a result', 'because', 'although'], e: 'such as leitet Beispiele mitten im Satz ein.' },
 { q: '<b>___</b> it was raining, they had a barbecue.', c: ['Although', 'Because', 'Therefore', 'However'], e: 'although = obwohl. Nach However käme ein Komma und ein ganzer Hauptsatz.' },
 { q: 'She speaks three languages. <b>___</b>, she plays the piano.', c: ['In addition', 'However', 'As a result', 'Although'], e: 'Es kommt etwas hinzu.' },
 { q: 'He was homesick <b>___</b> he missed his family.', c: ['because', 'although', 'so that', 'but'], e: 'Hier folgt der Grund.' },
 { q: 'We stayed at home <b>___</b> the rain.', c: ['because of', 'because', 'although', 'so that'], e: 'because of + Nomen (wegen des Regens), because + ganzer Satz (weil es regnete).' },
 { q: 'Uniforms are cheap. <b>___</b>, nobody is bullied because of their clothes.', c: ['Furthermore', 'However', 'Although', 'On the other hand'], e: 'Noch ein Vorteil, also hinzufügen.' },
 { q: '<b>___</b>, friends are more important than money.', c: ['In my view', 'In my meaning', 'After my opinion', 'From my view of point'], e: 'meaning heißt „Bedeutung“. Richtig: in my view, in my opinion, from my point of view.' },
 { q: 'Some people love the outback. Others, <b>___</b>, would never live there.', c: ['however', 'because', 'such as', 'furthermore'], e: 'however kann auch mitten im Satz stehen, dann zwischen zwei Kommas.' },
 { q: '<b>___</b>, the advantages are greater than the disadvantages. So my answer is yes.', c: ['All in all', 'For example', 'Such as', 'Although'], e: 'Das ist ein Schlusssatz.' },
 { q: 'On the one hand, the flight is cheap. <b>___</b>, it is bad for the environment.', c: ['On the other hand', 'On the other side', 'In addition to', 'Such as'], e: 'hand, nicht side!' },
 { q: 'He trained every day. <b>___</b>, he won the medal.', c: ['As a result', 'However', 'Although', 'For example'], e: 'Das Training war der Grund, der Sieg die Folge.' },
 { q: '<b>___</b> English, she also speaks Turkish.', c: ['In addition to', 'Furthermore', 'Although', 'On the other hand'], e: 'in addition to + Nomen. Furthermore braucht ein Komma und einen ganzen Satz.' }
],
TF_LINK: [
 ['Nach „However“ am Satzanfang steht ein Komma.', true, 'However, … Das gilt auch für Furthermore, In my view, Firstly, To sum up …'],
 ['Vor „because“ steht wie im Deutschen immer ein Komma.', false, 'I like it because it is quiet. Ohne Komma.'],
 ['Es heißt: I think, that …', false, 'Vor that steht hier kein Komma: I think that … Oder ganz ohne that: I think uniforms are great.'],
 ['„On the one side … on the other side“ heißt „einerseits … andererseits“.', false, 'Es heißt: on the one hand … on the other hand.'],
 ['„Furthermore“ und „moreover“ bedeuten das Gleiche.', true, 'Beide heißen „außerdem, darüber hinaus“. Wechsle ruhig ab.'],
 ['„In the end“ und „In conclusion“ kannst du im Schluss immer austauschen.', false, 'in the end = schließlich, am Ende einer Geschichte. Für dein Fazit nimm in conclusion, to sum up oder all in all.']
],

/* ==================== 3 Argumente ==================== */
ARG: [
 ['Firstly, a year abroad improves your English enormously.', 'This is because you have to speak the language all day long.', 'My cousin, for example, spent six months in Perth and now even dreams in English.', 'As a result, her marks are much better than before.'],
 ['Another advantage of living in a city is public transport.', 'There are buses and trains every few minutes, so you do not need your parents.', 'For instance, my friend in Stuttgart goes to training by underground every evening.', 'This makes teenagers more independent.'],
 ['One disadvantage of online friends is that you never really know who they are.', 'People can use false names and photos.', 'For example, a boy in my class found out that his online friend was not 14 but 30.', 'That is why you should be careful on the internet.'],
 ['Secondly, school uniforms can stop bullying.', 'If everybody wears the same clothes, nobody can laugh at cheap trousers.', "At my cousin's school in Australia, for example, brands are simply not a topic.", 'This means that students can concentrate on more important things.'],
 ['Most importantly, people should speak up when they hear a racist comment.', 'If nobody says anything, the person thinks that everybody agrees.', 'At our last match, for instance, one parent told a fan to stop, and he did.', 'So one person can really make a difference.'],
 ['In addition, too many tourists can damage nature.', 'When thousands of people walk on a reef, the coral dies.', 'A famous beach in Thailand, for example, had to close for years.', 'Therefore, some places need clear limits.']
],
ROLLE: ['Behauptung', 'Begründung', 'Beispiel', 'Folge'],
PROCON: [
 ['Every student should spend a few months abroad.', [['You become fluent in a foreign language.', 0], ['You learn to solve problems without your parents.', 0], ['You get to know another culture.', 0], ['It looks good when you apply for a job.', 0], ['It is too expensive for many families.', 1], ['You might miss important lessons at home.', 1], ['Some students get very homesick.', 1], ['You cannot play in your sports team for months.', 1]]],
 ['Living in a city is better than living in the country.', [['There are more shops, cinemas and clubs.', 0], ['Buses and trains run until late at night.', 0], ['You can walk to school and to your friends.', 0], ['You meet people from all over the world.', 0], ['Flats are small and very expensive.', 1], ['There is more noise and traffic.', 1], ['In a village children can play outside in nature.', 1], ['Neighbours in a village know and help each other.', 1]]],
 ['All schools should have school uniforms.', [['Nobody is bullied because of cheap clothes.', 0], ['It saves time in the morning.', 0], ['Students feel that they belong together.', 0], ['Parents do not have to buy expensive brands.', 0], ['You cannot show who you are.', 1], ['Parents have to buy extra clothes.', 1], ['Students can still be bullied for other reasons.', 1], ['Many uniforms are not very comfortable.', 1]]],
 ['Online friends are as good as real friends.', [['You can find people who love the same hobbies.', 0], ['Shy people find it easier to write than to talk.', 0], ['You can stay in touch with friends who moved away.', 0], ['There is always someone you can write to.', 0], ['They cannot hug you when you are sad.', 1], ['You never know if they are honest.', 1], ['They cannot help you after an accident.', 1], ['You do not see their body language.', 1]]]
],
MC_BSP: [
 { a: 'Pets teach children to be responsible.', c: ['My brother has to feed our cat every morning before school.', 'Cats are popular pets in Germany.', 'My brother loves cats.', 'A dog can cost a lot of money.'] },
 { a: 'Overcrowded beaches are a problem.', c: ['Last summer we could not find a free place for our towels at ten in the morning.', 'The sea is blue.', 'I love swimming.', 'There is sand on most beaches.'] },
 { a: 'Online comments can be hurtful.', c: ['A girl in my class cried for days because people wrote mean things about her photo.', 'Many people use the internet.', 'Comments can be long or short.', 'I read comments every day.'] },
 { a: 'A year abroad makes you self-confident.', c: ['My sister used to be shy, but after a year in Canada she gave a speech in front of 200 people.', 'Canada is a very big country.', 'My sister went to Canada by plane.', 'You can see bears in Canada.'] },
 { a: 'Life in the country is good for your health.', c: ['My grandparents are over 80 and still go for a walk in the forest every day.', 'My grandparents have two children.', 'There are a lot of tractors.', 'The next cinema is far away.'] },
 { a: 'Sport brings people together.', c: ['In our football team there are players from nine different countries.', 'Football is played with a ball.', 'Some players earn millions.', 'I watch football on TV.'] },
 { a: 'Trust is important between parents and children.', c: ['Since my parents stopped checking my phone, I have told them much more.', 'Phones are expensive.', 'My parents are both 45.', 'I got a new phone last week.'] }
],
MC_STARK: [
 { a: 'School should start at nine.', c: ['Teenagers need more sleep than adults, and tired students cannot concentrate.', 'I hate getting up early.', 'School is boring anyway.', 'My friend thinks so, too.'] },
 { a: 'Everybody should learn first aid.', c: ['In an emergency the first few minutes can save a life, long before the ambulance arrives.', 'A first-aid course is cool.', 'You get a nice certificate.', 'My uncle did it once.'] },
 { a: 'Phones should be switched off during lessons.', c: ['Every message interrupts you, and it takes time until you can concentrate again.', 'Phones are stupid.', 'Teachers always say that.', 'My phone is old.'] },
 { a: 'Towns need more bike lanes.', c: ['If cycling is safer, more people leave their cars at home and there is less traffic.', 'Bikes have two wheels.', 'I like my bike.', 'Cars are ugly.'] },
 { a: 'Students should be allowed to work during the holidays.', c: ['They earn their own money and find out which jobs suit them.', 'Holidays are long.', 'My brother works, too.', 'Working is better than school.'] }
],

/* ==================== 4 Konter ==================== */
MC_KONTER: [
 { a: 'Some people say that a year abroad is too expensive.', c: ['However, there are organizations that help families with the costs.', 'And the flights are expensive, too.', 'This is why nobody should go.', 'My uncle has a lot of money.'] },
 { a: 'It is often said that school uniforms are ugly.', c: ['But students could help to design them themselves.', 'Yes, they are really ugly.', 'Uniforms are clothes.', 'Ugly is not a nice word.'] },
 { a: 'Some people argue that life in a village is boring.', c: ['However, there are clubs and festivals, and you always meet someone you know.', 'And there is no cinema.', 'Many villages are small.', 'That is true, so I agree with them.'] },
 { a: "Some parents think that they must control their children's phones.", c: ['But teenagers who feel controlled often start to hide things.', 'Phones are very useful.', 'Parents are older than their children.', 'They should control everything.'] },
 { a: 'Many people believe that one person cannot change anything.', c: ['Yet every big change started with someone who stood up first.', 'So it is better to do nothing.', 'There are eight billion people.', 'They are probably right.'] },
 { a: 'Some say that people you meet online are not real friends.', c: ['On the contrary, many people have found friends for life on the internet.', 'The internet is very fast.', 'So you should delete your account.', 'I do not have a computer.'] }
],
CLOZE_KONTER: [
 ['[It is true that] a year abroad costs a lot of money. [However], there are scholarships for families with little money. [Although] some students feel homesick at first, most of them want to stay longer in the end. I can understand people who are afraid of it, [but] I still think it is a great opportunity.', ['Because', 'Therefore']],
 ['[Some people argue that] uniforms are boring. They [have a point], but clothes are not the only way to show who you are. [Even though] uniforms cost money, they are [still] cheaper than expensive brands. [That is why] I would vote for uniforms.', ['such as', 'For example']],
 ['[Of course], social media has its good sides. [Nevertheless], we should not forget the risks. My parents [take a different view] and trust me completely. That is great, [but] I often switch off my phone at night [because] I sleep better.', ['Although', 'Firstly']]
],
PAAR_KONTER: [
 ['Pets cost a lot of money.', 'But you can get an animal from an animal shelter.'], ['Buses take too long.', 'However, you can read or sleep on the way.'], ['Reading is boring.', 'Perhaps you just have not found the right book yet.'], ['Team sport is dangerous.', 'Still, sitting on the sofa all day is worse for your health.'],
 ['Learning words takes too much time.', 'Ten minutes a day are enough if you do it regularly.'], ['A small town has no nightlife.', 'On the other hand, you can sleep with your windows open.'], ['Old buildings are expensive to repair.', 'But without them a town loses its history.'], ['Volunteers do not earn any money.', 'What they get is experience and recognition.']
],
MC_KONTER2: [
 { q: '<b>___</b> he was injured, he finished the race.', c: ['Although', 'Because', 'So', 'But'], e: 'obwohl = although' },
 { q: 'The tickets were expensive, <b>___</b> the stadium was full.', c: ['but', 'because', 'so that', 'such as'], e: 'Gegensatz, also but.' },
 { q: 'Welcher Satz bedeutet das Gleiche wie <i>“Although it was cold, we went swimming.”</i>?', c: ['It was cold, but we went swimming.', 'We went swimming because it was cold.', 'It was cold, so we did not go swimming.', 'We did not go swimming although it was cold.'], e: 'Mit although und but kannst du den gleichen Gedanken auf zwei Arten sagen. Aber nie beide in einem Satz!' },
 { q: 'Welcher Satz zeigt, dass du die andere Meinung <b>respektierst</b>?', c: ['I can see their point, but I do not agree.', 'That is complete nonsense.', 'Only stupid people think that.', 'Nobody cares about that.'], e: 'Wer fair bleibt, wirkt überzeugender.' },
 { q: 'Wie widersprichst du <b>höflich</b>?', c: ['I am afraid I cannot agree with this statement.', 'You are wrong, mate.', 'What a rubbish idea!', 'No way!'], e: '“I am afraid …” heißt hier „leider“.' },
 { q: 'Warum nennst du überhaupt ein Gegenargument?', c: ['Weil du es entkräften kannst und dein Text dadurch überzeugender wird', 'Weil du dich nicht entscheiden kannst', 'Damit der Text länger wird', 'Weil du deine Meinung ändern musst'], e: 'Du zeigst, dass du nachgedacht hast. Wichtig ist, dass du danach mit however oder but antwortest.' }
],
TYP_KONTER: [
 ['Es stimmt, dass …', 'it is true that', ["it's true that", 'it is true']],
 ['Manche Leute behaupten, dass …', 'some people argue that', ['some people say that', 'some people claim that', 'some argue that', 'some people think that', 'some people believe that', 'some say that']],
 ['Sie haben nicht ganz unrecht, aber …', 'they have a point but', ['they have a point', 'they do have a point but', 'they may have a point but']],
 ['trotzdem', 'nevertheless', ['still', 'anyway', 'even so', 'yet', 'in spite of that', 'despite that', 'nonetheless']],
 ['Ich bin anderer Meinung.', 'I take a different view', ['i disagree', 'i do not agree', "i don't agree", 'i have a different opinion', 'i am of a different opinion', 'i have a different view']],
 ['Ich stimme dieser Aussage nicht zu.', 'I disagree with this statement', ['i do not agree with this statement', "i don't agree with this statement", 'i disagree with the statement', 'i disagree with that statement', 'i do not agree with the statement']]
],

/* ==================== 5 Stil ==================== */
TON: [
 ['do not', 0], ['I would like to point out that …', 0], ['many people', 0], ['children', 0], ['very important', 0], ['It is a great opportunity.', 0], ['Unfortunately, …', 0], ['In my view, …', 0], ['cannot', 0], ['parents', 0],
 ["don't", 1], ['gonna', 1], ['loads of people', 1], ['kids', 1], ['super important', 1], ['No worries, mate.', 1], ["It's awesome!", 1], ['lol', 1], ['I reckon …', 1], ['stuff', 1]
],
LANG: [["don't", 'do not'], ["can't", 'cannot', ['can not']], ["it's", 'it is', ['it has']], ["they're", 'they are'], ["won't", 'will not'], ["isn't", 'is not'], ["shouldn't", 'should not'], ["I'm", 'I am'], ["there's", 'there is', ['there has']], ["you've", 'you have'], ["doesn't", 'does not'], ["wouldn't", 'would not'], ["I'd like", 'I would like'], ["aren't", 'are not']],
/* [Satz mit [Fehlerstelle], Verbesserung, Erklärung] */
HIT_TON: [
 ['Many [kids] are bullied on the internet.', 'children / teenagers', 'kids ist Umgangssprache.'],
 ['There are [loads of] reasons for this.', 'many', 'loads of ist Umgangssprache.'],
 ["This problem [isn't] new.", 'is not', 'Keine Kurzformen im Comment.'],
 ['It is a [super] important topic.', 'very / extremely', 'super als Verstärkung klingt nach Chat.'],
 ['Young people [wanna] be independent.', 'want to', 'wanna schreibt man nur im Chat.'],
 ['The result was [awesome].', 'excellent / impressive', 'awesome klingt nach Gespräch auf dem Schulhof.'],
 ['Some [guys] think that sport is boring.', 'people', 'guys ist Umgangssprache.'],
 ['You [gotta] respect other opinions.', 'have to / must', 'gotta schreibt man nur im Chat.'],
 ['The school should do [stuff] against bullying.', 'more / something', 'stuff ist zu ungenau und zu locker.'],
 ['[Yeah], I agree with this statement.', 'I fully agree with this statement.', 'Ein Comment ist kein Gespräch.'],
 ["Parents [can't] control everything.", 'cannot', 'Langform, und cannot wird zusammengeschrieben.'],
 ['In the end, everybody was [mega] happy.', 'very', 'mega klingt nach Chat, nicht nach Klassenarbeit.']
],
MC_TON: [
 { q: 'Welcher Satz passt am besten in einen Comment?', c: ['Fast food is harmful to your health.', 'Fast food is super bad for you.', 'Fast food is not cool for your body.', 'Fast food is mega unhealthy, lol.'], e: 'harmful ist genauer als bad.' },
 { q: 'Wie klingt „A year abroad is <b>good</b>“ überzeugender?', c: ['A year abroad is a valuable experience.', 'A year abroad is nice.', 'A year abroad is awesome.', 'A year abroad is really, really good.'], e: 'good und nice sagen wenig aus. Besser: valuable, useful, important.' },
 { q: 'Was klingt am formellsten?', c: ['There are many reasons for this.', 'There are loads of reasons for this.', 'There are tons of reasons for this.', 'There are, like, a hundred reasons for this.'], e: 'many reicht völlig.' },
 { q: '„I think“ steht schon dreimal in deinem Text. Welche <b>Alternative</b> passt?', c: ['I am convinced that …', 'I reckon …', 'I guess, like, …', 'My meaning is that …'], e: 'Auch gut: I believe that, in my view, in my opinion, personally.' },
 { q: 'Welcher Satz passt in einen Comment?', c: ['In my opinion, this rule does not make sense.', 'This rule is rubbish!!!', 'OMG, who made this rule?', 'This rule is soooo stupid.'], e: 'Sachlich bleiben, keine drei Ausrufezeichen.' },
 { q: 'Wie sprichst du die Leser an, ohne zu locker zu werden?', c: ['Everybody should think about this question.', 'Hey guys, think about it!', 'Listen up, people!', 'Come on, mate, think!'], e: 'Mit everybody, we oder one liegst du richtig.' },
 { q: 'Welche Aussage ist fair und <b>schwer zu widerlegen</b>?', c: ['Many teenagers spend too much time on their phones.', 'All teenagers are addicted to their phones.', 'Every teenager is always on the phone.', 'Teenagers never read.'], e: 'all, every, always, never kann man leicht widerlegen. Besser: many, some, often, in most cases.' },
 { q: '„Old people just don\'t get it.“ Wie sagst du es sachlich?', c: ['Some older people take a different view.', 'Old people are slow.', 'Grandpas never get it.', 'Old people get nothing.'], e: 'take a different view: anderer Ansicht sein.' }
],

/* ==================== 6 Fehlerfallen ==================== */
HIT: [
 ['In my [meaning], friends are very important.', 'In my opinion / In my view', 'meaning heißt „Bedeutung“.'],
 ['We should discuss [about] this problem.', 'discuss this problem', 'discuss steht ohne about.'],
 ['On the one [side], cities are exciting.', 'On the one hand', 'einerseits: on the one hand'],
 ['I [am] agree with this statement.', 'I agree', 'agree ist selbst das Verb.'],
 ['There [is] many reasons for this.', 'There are', 'Mehrzahl: there are many reasons'],
 ['[The most] people have a smartphone.', 'Most people', '„die meisten“ heißt most, ohne the.'],
 ['She gave me a lot of useful [informations].', 'information', 'information hat keinen Plural.'],
 ['People [is] often afraid of change.', 'People are', 'people ist Plural.'],
 ['He has lived here [since] five years.', 'for five years', 'Zeitraum: for five years. Zeitpunkt: since 2021.'],
 ['A year abroad is [more better] than a holiday.', 'better', 'better ist schon gesteigert.'],
 ['If you [would go] abroad, you will learn a lot.', 'If you go abroad', 'Im if-Satz steht hier das simple present.'],
 ['Every student [have] to wear a uniform.', 'Every student has', 'every + Einzahl: has'],
 ['I [think,] that this is wrong.', 'I think that', 'Kein Komma vor that.'],
 ['Life in the country is cheaper [then] in the city.', 'than', 'than beim Vergleich, then heißt „dann“.'],
 ['It depends [from] the situation.', 'on the situation', 'abhängen von: depend on'],
 ['Politics [are] an important topic at our school.', 'Politics is', 'politics ist Einzahl, trotz des s.'],
 ['My teacher gave me some good [advices].', 'advice', 'advice hat keinen Plural: some advice'],
 ['I want [that my parents trust me].', 'I want my parents to trust me.', 'want somebody to do something'],
 ['In Japan you can [learn to know] a different culture.', 'get to know', 'kennenlernen: get to know'],
 ['My English got better [because of] I spoke it every day.', 'because', 'because + Satz, because of + Nomen'],
 ['Many students are [interesting] in other countries.', 'interested', 'interested: interessiert. interesting: interessant'],
 ['It is only a [five-minutes] walk to school.', 'a five-minute walk', 'minute bleibt hier im Singular.'],
 ['Some students are [mobbed] at school.', 'bullied', 'mobben: (to) bully'],
 ['He [don\'t] know what to say.', 'does not know', 'he, she, it: das s muss mit.'],
 ['I always have my [handy] in my bag.', 'mobile phone', 'handy heißt „praktisch“.'],
 ['She is very good [in] English.', 'good at English', 'gut in: good at'],
 ['What [means this] for our future?', 'What does this mean', 'Frage mit do/does.'],
 ['More [childs] should join a sports club.', 'children', 'child, children'],
 ['Not every teenager [like] social media.', 'likes', 'every teenager = he/she, also mit s.'],
 ['It is an important question for [the society].', 'society', 'Allgemein ohne the: important for society'],
 ['A bike costs a lot [lesser] than a car.', 'less', 'little, less, least'],
 ['Pets are nice, but [there] food is expensive.', 'their', 'their: ihr. there: dort']
],
MC_FALLE: [
 { q: '„Ich bin derselben Meinung.“', c: ['I agree.', 'I am agree.', 'I have the same meaning.', 'I am the same opinion.'], e: 'agree ist ein Verb: I agree, he agrees.' },
 { q: '„Es gibt viele Gründe.“', c: ['There are many reasons.', 'It gives many reasons.', 'There is many reasons.', 'It are many reasons.'], e: 'es gibt: there is (Einzahl), there are (Mehrzahl)' },
 { q: '„Die meisten Jugendlichen haben ein Handy.“', c: ['Most teenagers have a mobile phone.', 'The most teenagers have a mobile phone.', 'Most teenagers have a handy.', 'The most of teenagers have a handy.'], e: 'most ohne the' },
 { q: '„Joanna mag Sport, und ich auch.“', c: ['Joanna likes sport, and so do I.', 'Joanna likes sport, and so like I.', 'Joanna likes sport, and so am I.', 'Joanna likes sport, and I so.'], e: 'so + Hilfsverb + Person. Bei simple present ohne Hilfsverb: do/does.' },
 { q: '„Er war schon in Australien, und sie auch.“', c: ['He has been to Australia, and so has she.', 'He has been to Australia, and so does she.', 'He has been to Australia, and so is she.', 'He has been to Australia, and she so.'], e: 'Das Hilfsverb wird wiederholt: has been → so has she' },
 { q: '„ein 60-jähriger Kellner“', c: ['a 60-year-old waiter', 'a 60-years-old waiter', 'a 60 years old waiter', 'a waiter with 60 years'], e: 'year bleibt im Singular und wird mit Bindestrichen verbunden.' },
 { q: 'Gruppenwörter wie team, family, class: Welcher Satz stimmt?', c: ['The team are proud of their victory.', 'The team am proud of their victory.', 'The team are proud of his victory.', 'The teams is proud of their victory.'], e: 'Meint man die einzelnen Menschen, stehen Verb und Pronomen oft im Plural. „The team is proud of its victory“ geht auch.' },
 { q: '„Meine Mutter möchte, dass ich mehr lerne.“', c: ['My mother wants me to study more.', 'My mother wants that I study more.', 'My mother will that I study more.', 'My mother wants I study more.'], e: 'want + Person + to + Verb' },
 { q: '„Ich mag Tee lieber als Kaffee.“', c: ['I prefer tea to coffee.', 'I prefer tea than coffee.', 'I prefer tea as coffee.', 'I like more tea than coffee.'], e: 'prefer A to B' },
 { q: '„Sport spielt in der Gesellschaft eine wichtige Rolle.“', c: ['Sport plays an important role in society.', 'Sport plays in society an important role.', 'Sport plays an important roll in the society.', 'Sport plays in the society an important role.'], e: 'Reihenfolge: Subjekt, Verb, Objekt, Ort. Und society ohne the.' },
 { q: '„Ich wohne hier seit zehn Jahren.“', c: ['I have lived here for ten years.', 'I live here since ten years.', 'I have lived here since ten years.', 'I am living here since ten years.'], e: 'present perfect + for (Zeitraum)' },
 { q: '„Man sollte anderen helfen.“', c: ['You should help others.', 'Man should help others.', 'It should help others.', 'Men should help others.'], e: 'man: you, people oder everybody' },
 { q: '„Das Auslandsjahr hat mir gefallen.“', c: ['I enjoyed my year abroad.', 'My year abroad has me liked.', 'I enjoyed my year in abroad.', 'I enjoyed my outland year.'], e: 'abroad steht ohne Präposition.' }
],
PRAEP: [
 ['an advantage <b>___</b> living in a city', ['of', 'from', 'by', 'to']], ['the reason <b>___</b> this problem', ['for', 'of', 'to', 'from']], ['I disagree <b>___</b> this statement.', ['with', 'to', 'from', 'by']], ['She is interested <b>___</b> politics.', ['in', 'on', 'for', 'at']],
 ['the difference <b>___</b> city and country life', ['between', 'of', 'from', 'to']], ['They spend a lot of money <b>___</b> clothes.', ['on', 'for', 'at', 'in']], ['You should stand up <b>___</b> your friends.', ['for', 'by', 'at', 'of']], ['Do not put the blame <b>___</b> others.', ['on', 'to', 'for', 'at']], ['He is good <b>___</b> writing.', ['at', 'in', 'on', 'by']], ['That is a good example <b>___</b> teamwork.', ['of', 'from', 'to', 'on']]
],

/* ==================== Spiegelsaal: Fehler aus eigenen Texten, an anderen Themen geübt ====================
   Alle Sätze sind selbst geschrieben. Der Satz ist zugleich die Kennung dafür, was schon sitzt: Wer ihn ändert, fängt bei diesem Satz neu an. */
/* [Gruppe, Satz mit [Lücke], deutscher Hinweis, typische Falle(n), weitere richtige Antworten] */
ZWILLING: [
 ['wichtig', 'Friends are more [important] than money.', 'wichtig', ['imported']],
 ['wichtig', 'An [important] advantage of a big city is public transport.', 'wichtig', ['imported']],
 ['wichtig', 'It is [important] to listen to other opinions.', 'wichtig', ['imported']],
 ['wichtig', 'The most [important] reason is your health.', 'wichtig', ['imported']],
 ['leben', 'A dog can change your whole [life].', 'Leben', ['live']],
 ['leben', 'Team sport prepares you for later [life].', 'Leben', ['live']],
 ['leben', '[Life] in a village is quieter than in a city.', 'das Leben', ['live'], ['living']],
 ['leben', 'Many people want to [live] near a big city.', 'wohnen, leben', ['life']],
 ['leben', 'My grandparents [live] on a farm.', 'leben, wohnen', ['life']],
 ['seite', 'Every plan has a good and a bad [side].', 'Seite', ['site']],
 ['seite', 'We should always look at both [sides] of a problem.', 'Seiten', ['sites', 'site', 'side']],
 ['seite', 'This [site] shows you the cheapest flights.', 'Internetseite', ['side'], ['website', 'web site', 'webpage', 'web page', 'page']],
 ['geraet', 'We have to switch off all our [devices] in class.', 'Geräte', ['devises', 'devise', 'device']],
 ['geraet', 'A tablet is a useful [device] for school.', 'Gerät', ['devise']],
 ['studie', 'A new [study] shows that many teenagers sleep too little.', 'Studie', ['studie']],
 ['studie', '[Studies] show that sport helps you to concentrate.', 'Studien', ['studien', 'studys', 'study']]
],
ZW_ERKL: {
 wichtig: '<b>important</b>: wichtig. <b>imported</b>: importiert.',
 leben: '<b>life</b>: das Leben (Nomen). <b>live</b>: leben, wohnen (Verb).',
 seite: '<b>side</b>: die Seite. <b>site</b>: Website oder Gelände.',
 geraet: '<b>device</b>: das Gerät, mit c. Das Verb devise heißt „sich ausdenken“.',
 studie: '<b>study</b>: die Studie, Mehrzahl <b>studies</b>.'
},
/* [Gruppe, Satz mit [Lücke], Hinweis, Falle(n), weitere richtige Antworten, Erklärung] */
WENDUNG: [
 ['detail', 'Please explain your idea [in detail].', 'genau, ausführlich', ['detailed', 'in detailed', 'in details', 'more detailed', 'detail'], ['in more detail', 'in great detail'], 'Nach dem Verb: <b>in detail</b>. Vor einem Nomen: a detailed plan.'],
 ['tell', 'My parents always [tell] me to go to bed early.', 'sagen', ['say', 'says', 'said'], ['told'], 'Mit Person heißt es <b>tell</b>: They tell me to go. Ohne Person: say.'],
 ['tell', 'The coach [told] us to run faster.', 'sagte', ['said', 'say', 'says'], ['tells'], 'Mit Person heißt es <b>tell, told</b>: He told us to run.'],
 ['reason', 'Another [reason] why I like dogs is that they are always happy to see you.', 'Grund', ['point', 'argument', 'thing'], [], 'Grund, warum: <b>reason why</b>. Nach point steht kein why.'],
 ['interested', 'Some students are not interested [in] sport.', 'an', ['on', 'at', 'by', 'for', 'of', 'about', 'an'], [], 'Es heißt immer <b>interested in</b> und uninterested in.'],
 ['do', 'A good dog [does] exactly what you want.', 'tut, macht', ['makes', 'make', 'do'], [], 'machen im Sinn von tun: <b>do</b>. make heißt „herstellen“: make a cake.'],
 ['ing', 'Some people start [playing] games when they are bored.', 'spielen', ['play', 'plays', 'played'], ['to play'], 'Nach start: <b>start playing</b> oder start to play.'],
 ['aufschreiben', 'Many people [write down] their goals and then forget them.', 'aufschreiben (zwei Wörter)', ['write on', 'write up', 'write', 'handwrite', 'handwriting'], ['note down'], 'aufschreiben: <b>write down</b>. handwriting heißt „Handschrift“.']
],
/* Auswahl: die erste Antwort ist richtig */
WENDUNG_MC: [
 { g: 'detail', q: '„Beschreib es genauer.“', c: ['Describe it in more detail.', 'Describe it more detailed.', 'Describe it in more detailed.', 'Describe it detailed more.'], e: 'Nach dem Verb: in detail, in more detail. detailed steht vor einem Nomen: a detailed text.' },
 { g: 'tell', q: '„Meine Mutter sagt, ich soll früher ins Bett gehen.“', c: ['My mother tells me to go to bed earlier.', 'My mother says me to go to bed earlier.', 'My mother says to me, go to bed earlier.', 'My mother tells me, that I go to bed earlier.'], e: 'tell + Person + to + Verb, ohne Komma.' },
 { g: 'reason', q: '„Ein weiterer Grund, warum Haustiere gut sind, ist …“', c: ['Another reason why pets are good is …', 'Another point why pets are good is …', 'Another reason because pets are good is …', 'One more point because pets are good is …'], e: 'Grund, warum: reason why' },
 { g: 'interested', q: '„Er interessiert sich nicht für den Unterricht.“', c: ['He is not interested in the lesson.', 'He is not interested by the lesson.', 'He is not interesting in the lesson.', 'He does not interest for the lesson.'], e: 'interested in. interesting heißt „interessant“.' },
 { g: 'seite', q: '„Social Media hat auch gute Seiten.“', c: ['Social media also has good sides.', 'Social media also has good sites.', 'Social media has not only bad sites.', 'Social media has also a good site.'], e: 'side: Seite. site: Website oder Gelände.' },
 { g: 'to', q: '„Bitte deinen Lehrer, es zu erklären.“', c: ['Ask your teacher to explain it.', 'Ask your teacher, to explain it.', 'Ask your teacher that he explains it.', 'Ask to your teacher to explain it.'], e: 'ask + Person + to + Verb, ohne Komma.' },
 { g: 'verb', q: '„auch wenn du zu Hause bist“', c: ['even if you are at home', 'even if you at home', 'even if you home are', 'also if you at home are'], e: 'Jeder Satz braucht ein Verb, direkt nach dem Subjekt: you are.' },
 { g: 'und', q: '„Sie steht auf, frühstückt und geht zur Schule.“', c: ['She gets up, has breakfast and goes to school.', 'She gets up, has breakfast, goes to school.', 'She get up, have breakfast and go to school.', 'She gets up has breakfast, goes to school.'], e: 'Vor dem letzten Teil einer Aufzählung steht and.' },
 { g: 'them', q: '„Die Bücher sind lang, aber ich mag sie.“', c: ['The books are long, but I like them.', 'The books are long, but I like it.', 'The books are long, but I like they.', 'The books is long, but I like them.'], e: 'books ist Mehrzahl, also them.' },
 { g: 'wichtig', q: '„Das ist der wichtigste Punkt.“', c: ['This is the most important point.', 'This is the most imported point.', 'This is the importantest point.', 'This is the more important point.'], e: 'important: wichtig. Lange Adjektive steigert man mit more und most.' },
 { g: 'studie', q: '„eine Studie aus den USA“', c: ['a study from the USA', 'a studie from the USA', 'a studying from the USA', 'a studies from the USA'], e: 'study, Mehrzahl studies' },
 { g: 'aufschreiben', q: '„Viele schreiben etwas auf und vergessen es dann.“', c: ['Many people write something down and then forget it.', 'Many people have a handwriting and then forget it.', 'Many people write something on and then forget it.', 'Many people do a handwriting and then forget it.'], e: 'aufschreiben: write down. handwriting heißt „Handschrift“.' },
 { g: 'leben', q: '„das Leben nach der Schule“', c: ['life after school', 'live after school', 'the live after school', 'lives after school'], e: 'life ist das Nomen. Allgemein gesagt steht es ohne the.' }
],
/* wie HIT: [Satz mit [Fehler], Verbesserung, Erklärung], dazu vorne die Gruppe */
SPIEGEL_HIT: [
 ['wichtig', 'The most [imported] thing in a team is trust.', 'the most important thing', 'imported heißt „importiert“.'],
 ['wichtig', 'It is more [imported] to be healthy than to be rich.', 'more important', 'imported heißt „importiert“.'],
 ['seite', 'Living in the country has many good [sites].', 'many good sides', 'site heißt „Website“ oder „Gelände“.'],
 ['leben', 'People in the country have a quiet [live].', 'a quiet life', 'live ist das Verb, life das Nomen.'],
 ['leben', 'After school, your real [live] begins.', 'your real life', 'live ist das Verb, life das Nomen.'],
 ['geraet', 'Please switch off your [devises] at night.', 'your devices', 'Das Gerät schreibt man mit c: device.'],
 ['reason', 'There is another [point] why I like school uniforms.', 'another reason why', 'Grund, warum: reason why'],
 ['interested', 'Some teenagers are not interested [by] politics.', 'interested in politics', 'Es heißt immer interested in.'],
 ['detail', 'You should explain your plan [detailed].', 'explain your plan in detail', 'Nach dem Verb: in detail'],
 ['tell', 'My father often [says] me to help in the garden.', 'My father often tells me to help', 'Mit Person heißt es tell.'],
 ['them', 'I love comics and read [it] every evening.', 'read them', 'comics ist Mehrzahl, also them.'],
 ['plural', '[Student] need more time for their hobbies.', 'Students need', 'Mehrere Schüler: students, mit s'],
 ['to', 'She asked [me, to] help her with her homework.', 'She asked me to help her', 'Vor to steht hier kein Komma.'],
 ['studie', 'A new [Studie] shows that pets make people happy.', 'A new study', 'Studie ist deutsch. Englisch: study'],
 ['do', 'A robot [makes] everything you say.', 'does everything you say', 'machen im Sinn von tun: do. make: herstellen'],
 ['ing', 'Many teenagers start [scroll] through their phones before breakfast.', 'start scrolling', 'Nach start: Verb mit -ing'],
 ['namen', 'My cousin watches [youtube] for hours.', 'YouTube', 'Namen schreibt man groß, auch die von Apps und Spielen.'],
 ['because', 'I like my [village, because] everybody knows me.', 'I like my village because …', 'Vor because steht hier kein Komma.']
],
/* Komma statt Satzende: [,] markiert die Stelle, an der ein neuer Satz beginnt. Zweites Feld: Zeichen, das dort hingehört */
KOMMA: [
 ['If you live in a village, you need a bike[,] the bus only comes twice a day.'],
 ['Pets are great friends[,] for example, my dog always waits for me at the door.'],
 ["In my view, school should start later[,] many students are still tired at eight o'clock."],
 ['Firstly, uniforms save money[,] you do not need expensive shoes, jackets or bags.'],
 ['When I was ten, I got my first phone[,] my parents checked it every evening.'],
 ['Of course, a year abroad is expensive[,] however, there are scholarships.'],
 ['My sister, who lives in Berlin, loves the city[,] she never wants to move back.'],
 ['Although it was raining, we went swimming[,] it was a great day.'],
 ['On the one hand, phones are useful[,] on the other hand, they can distract you.'],
 ['To sum up, sport is good for your body[,] it also helps you to make new friends.'],
 ['If you have a question, you can ask your teacher[,] you do not have to wait until the next day.'],
 ['As a result, many students sleep badly[,] they cannot concentrate in class.'],
 ['My parents trust me[,] that is why I show them my phone, my messages and my photos.'],
 ['Should schools have uniforms[,] some people say yes, but others say no.', '?'],
 ['Is it a good idea to live in the country[,] in my view, it is.', '?']
],
/* Welcher Satz sagt aus Versehen das Gegenteil? Die erste Antwort ist der verdrehte Satz */
GEGENTEIL: [
 { q: 'Du bist <b>für</b> Schuluniformen.', c: ['Schools without uniforms have fewer problems with bullying.', 'Uniforms can stop bullying because everybody wears the same.', 'With a uniform, nobody has to buy expensive brands.', 'There is no better way to feel like a team than a uniform.'] },
 { q: 'Du bist <b>gegen</b> Handys im Unterricht.', c: ['Students should not switch off their phones during lessons.', 'Phones should stay in the bag during lessons.', 'You cannot concentrate with a phone on your desk.', 'Schools should not allow phones in class.'] },
 { q: 'Du findest: Nur wer sich kümmern kann, soll ein <b>Haustier</b> haben.', c: ['People who can look after a pet should not have one.', 'People who cannot look after a pet should not have one.', 'If you do not have time for a pet, do not buy one.', 'Only people with enough time should get a pet.'] },
 { q: 'Du bist <b>für</b> ein Auslandsjahr.', c: ['There is no reason to spend a year abroad.', 'There is no better way to learn a language than a year abroad.', 'Nobody should miss this great opportunity.', 'You will not forget your host family.'] },
 { q: 'Du bist <b>gegen</b> Social Media für Kinder unter 16.', c: ['Children under 16 should not be kept away from social media.', 'Children under 16 should not use social media.', 'Social media is not safe for young children.', 'Parents should not allow social media before the age of 16.'] },
 { q: 'Du möchtest, dass die Schule <b>später</b> anfängt.', c: ["School should not start later than eight o'clock.", "School should not start before nine o'clock.", 'Nobody can learn well when they are tired.', "Eight o'clock is too early for most teenagers."] },
 { q: 'Du findest, Eltern sollen Handys <b>nicht</b> kontrollieren.', c: ["Parents who do not check their children's phones make a mistake.", 'Parents should trust their children.', 'Nobody likes it when other people read their messages.', 'Checking a phone is not a sign of trust.'] }
],
/* Bleibt das Beispiel beim Thema? Die erste Antwort passt genau zur Frage */
BEZUG: [
 { q: 'Should students use tablets in class?', c: ['With a tablet, you can look up a new word during the lesson.', 'At home, I watch films on my tablet every evening.', 'My sister got a new tablet for her birthday.', 'Tablets are smaller than laptops.'], e: 'Gefragt ist nach dem Unterricht, nicht nach zu Hause.' },
 { q: 'Should dogs be allowed in the office?', c: ['A dog can help people to relax on a stressful day at work.', 'My dog sleeps in my bed at night.', 'Dogs need a long walk every morning.', 'There are many different kinds of dogs.'], e: 'Gefragt ist nach dem Büro, nicht nach Hunden allgemein.' },
 { q: 'Should school start at nine?', c: ['Tired students cannot follow the first lesson.', 'My favourite lesson is sport.', 'Our school is near the station.', 'I often watch TV after school.'], e: 'Gefragt ist nach der Uhrzeit, nicht nach der Schule allgemein.' },
 { q: 'Should teenagers have a part-time job?', c: ['If you earn your own money, you learn to plan what you spend.', 'My mother works in an office.', 'Some jobs are very interesting.', 'I get pocket money every month.'], e: 'Gefragt ist nach Jobs für Jugendliche, nicht nach Jobs allgemein.' },
 { q: 'Should there be no homework at weekends?', c: ['Without homework, you have two whole days for your family and your hobbies.', 'On Mondays, we have maths in the first lesson.', 'My homework is always on my desk.', 'Our teachers are very nice.'], e: 'Gefragt ist nach dem Wochenende ohne Hausaufgaben.' }
],

/* ==================== Schreibwerkstatt ==================== */
THEMEN: [
 { id: 'abroad', t: 'Every student should spend a few months abroad.', d: 'Auslandsaufenthalt', pro: ['fluent English', 'more independent, more self-confident', 'new friends, another culture', 'good for your CV'], con: ['expensive', 'homesick', 'miss lessons at home', 'no time with friends and team'], w: ['abroad', 'exchange', 'opportunity', 'self-confident', 'be homesick', 'advantage'],
   m: [['Every year thousands of German students spend some time at a school abroad. <b>In my view</b>, every student should have this opportunity.', '<b>Firstly</b>, there is no better way to learn a language. If you live with a host family, you speak English from breakfast to bedtime. My cousin, <b>for example</b>, spent six months in Perth, and now she even dreams in English.', '<b>Secondly</b>, you become more independent. Nobody reminds you to get up or to do your homework, so you have to organize your day yourself. <b>As a result</b>, many students come home much more self-confident.', '<b>Of course</b>, some people argue that a stay abroad is too expensive and that students get homesick. They have a point, <b>but</b> there are scholarships, and most students feel at home after a few weeks.', '<b>To sum up</b>, a few months in another country can change your life. <b>That is why</b> schools should encourage all students to go.']] },
 { id: 'city', t: 'Living in a city is better than living in the country.', d: 'Stadt oder Land', pro: ['shops, cinemas, clubs', 'buses until late at night', 'short ways to school and friends', 'people from all over the world'], con: ['expensive flats', 'noise and traffic', 'no nature', 'nobody knows their neighbours'], w: ['urban', 'rural', 'overcrowded', 'facilities', 'lively', 'remote'],
   m: [['More and more people move to big cities because they hope for a better life there. <b>Personally</b>, I take a different view: I would rather live in the country.', '<b>To start with</b>, life in rural areas is healthier. The air is clean, and there is less noise and traffic. Children can play outside without their parents, which is hardly possible in an overcrowded city.', '<b>Furthermore</b>, people in a village know each other. When my grandmother broke her leg, <b>for instance</b>, three neighbours brought her food every day. <b>That is why</b> nobody has to be lonely there.', '<b>It is true that</b> cities have better facilities, such as cinemas and sports clubs, and that there are more buses. <b>However</b>, you can reach the next town by train, and you do not need a cinema every day.', '<b>All in all</b>, the advantages of country life are greater than the disadvantages. A lively city is great for a visit, but not for every day.']] },
 { id: 'speakup', t: 'When you hear a racist or hurtful comment, you should always say something.', d: 'Zivilcourage', pro: ['silence looks like “yes”', 'the victim feels less alone', 'one person can make a difference'], con: ['it can be dangerous', 'some people want an argument', 'sometimes it is better to get help'], w: ['racist', 'hurtful', 'stand up for', 'bully', 'society', 'upset'],
   m: [['Almost everybody has heard a racist or hurtful comment, at school, on the bus or at a football match. I strongly believe that we should not keep quiet in such a situation.', '<b>First of all</b>, silence helps the wrong person. If nobody says anything, the person who made the comment thinks that everybody agrees.', '<b>In addition</b>, the victim feels less alone. A girl in my class, <b>for example</b>, was bullied because of her appearance. When two friends stood up for her, she came back to our sports team.', 'Some people say that it can be dangerous to speak up. This is true if you are alone or if someone is aggressive. In that case you should get help from a teacher or another adult. <b>But</b> even then you are doing something.', '<b>In conclusion</b>, our society needs people who are brave enough to speak up. One honest sentence is often enough to make a difference.']] },
 { id: 'online', t: 'Online friends can be as good as real friends.', d: 'Freundschaft', pro: ['same hobbies', 'easier for shy people', 'always someone to talk to', 'contact with friends far away'], con: ['you never know if they are honest', 'they cannot help you in everyday life', 'no hugs, no body language'], w: ['honest', 'promise', 'treat', 'share', 'issue', 'have a point'],
   m: [['Many teenagers have hundreds of contacts online, and some say that these people are their best friends. <b>In my opinion</b>, online friends can be nice, but they are not as good as real friends.', '<b>Firstly</b>, you never know if an online friend is honest. People can use false names and photos, and they often show only their best side.', '<b>Secondly</b>, real friends can help you in everyday life. When I fell off my bike last year, <b>for example</b>, my friend Ben called my parents and waited with me. A friend on a screen cannot do that.', '<b>On the other hand</b>, the internet is a great opportunity for shy people. They can find others who share their interests, even if they live far away.', '<b>To sum up</b>, online friends are a good addition, but they cannot replace someone who sits next to you when you are sad.']] },
 { id: 'phones', t: "Parents should be allowed to check their children's phones.", d: 'Vertrauen oder Kontrolle', pro: ['the internet can be dangerous', 'parents are responsible', 'help against bullying'], con: ['messages are private', 'control destroys trust', 'teenagers start to hide things'], w: ['private', 'accept', 'sensitive', 'incident', 'on the one hand', 'disagree with'],
   m: [['Some parents read their children\'s messages because they are worried. I understand their fears, but <b>in my view</b> parents should not check the phones of teenagers.', '<b>To begin with</b>, messages are private. You would not read your daughter\'s diary, so why should you read her chats? Everybody needs some space of their own, especially at the age of 14.', '<b>Furthermore</b>, control can destroy trust. If teenagers feel that they are watched, they often start to hide things. A friend of mine, <b>for example</b>, has a second account that his parents know nothing about.', '<b>It is true that</b> the internet can be dangerous and that younger children need protection. <b>However</b>, clear rules and honest talks work better than secret control.', '<b>All in all</b>, trust is more important than control. Parents should talk to their children about the risks and be there when something goes wrong.']] },
 { id: 'uniform', t: 'All schools in Germany should have school uniforms.', d: 'Schuluniform', pro: ['less bullying', 'saves time and money', 'feeling of belonging together'], con: ['you cannot show who you are', 'extra costs', 'often uncomfortable'], w: ['advantage', 'disadvantage', 'comparison', 'bully', 'appearance', 'oppose'],
   m: [['In Australia and Great Britain almost all students wear a school uniform. I think that this would be a good idea for German schools, too.', '<b>Firstly</b>, uniforms can reduce bullying. If everybody wears the same clothes, nobody can laugh at someone\'s cheap trousers. This makes life easier for families who do not have much money.', '<b>Secondly</b>, a uniform saves time. In the morning you do not have to think about what to wear, so you can sleep ten minutes longer.', 'Some students argue that uniforms are boring and that they want to show who they are. I can see their point. <b>However</b>, you can also show your personality through your ideas, your hobbies or your haircut, <b>for example</b>.', '<b>For these reasons</b>, I would vote for school uniforms. If students were allowed to design them, even critics might change their minds.']] },
 { id: 'social', t: 'Social media should not be allowed for people under 16.', d: 'Altersgrenze wie in Australien', pro: ['more sleep, less stress', 'fewer hurtful comments', 'nobody feels left out if nobody has it'], con: ['many use the apps anyway', 'contact with friends far away', 'better to learn how to use it'], w: ['hurtful', 'society', 'accept', 'issue', 'take a different view', 'unfortunately'],
   f: 'Zum Hintergrund: In Australien dürfen unter 16-Jährige seit dem 10. Dezember 2025 auf vielen großen Plattformen kein eigenes Konto mehr haben. Rund 4,7 Millionen Konten wurden gesperrt. Untersuchungen der zuständigen Behörde zeigen aber, dass viele Jugendliche die Apps trotzdem weiter nutzen.',
   m: [['<b>So kann man dafür argumentieren:</b> In Australia people under 16 are no longer allowed to have accounts on many social media platforms. I think that other countries should do the same. <b>Firstly</b>, many young people spend hours on their phones and sleep badly. A clear rule would help because nobody would feel left out. <b>Secondly</b>, hurtful comments can make teenagers very unhappy. <b>It is true that</b> some will find a way around the law, <b>but</b> fewer accounts mean fewer problems. <b>In conclusion</b>, an age limit protects young people until they are old enough to deal with the risks.'], ['<b>Und so dagegen:</b> Since December 2025 Australians under 16 have not been allowed to have accounts on many social media platforms. <b>In my view</b>, such a law is the wrong solution. <b>To start with</b>, many teenagers still use the apps, so the law does not really work. <b>Furthermore</b>, young people can lose contact with friends who live far away, <b>for example</b> after a year abroad. Of course, hurtful comments are a real problem. <b>However</b>, schools and parents should teach children how to use social media in a responsible way. <b>All in all</b>, learning is better than forbidding.']] }
],
PHRASEN: [
 ['Einleitung', ['Nowadays many people …', 'More and more teenagers …', 'The question is whether …', 'In my view, …', 'I strongly agree / disagree with this statement.']],
 ['Argumente', ['First of all, … / To start with, …', 'Secondly, …', 'Furthermore, … / In addition, …', 'Most importantly, …', 'This is because …', 'As a result, … / That is why …']],
 ['Beispiele', ['For example, … / For instance, …', 'A good example is …', '… such as …']],
 ['Gegenseite', ['Some people argue that …', 'It is true that …, but …', 'They have a point, but …', 'However, …', 'Although …, …']],
 ['Schluss', ['To sum up, … / All in all, …', 'In conclusion, …', 'For these reasons, …', 'I am convinced that …']]
],
/* Was der Troll ruft: genau das Gegenteil eines guten Comments */
TROLL: ['Your comment is BOOORING!!!', 'Nobody reads this, lol.', "Arguments? I don't need arguments!", 'First!!!1!', 'Examples are for losers.', 'I never read. I only comment.', 'Because I say so!!!', 'Paragraphs? Never heard of them.', 'u cant even spell haha', 'My opinion is a FACT.', 'Whatever.', 'I am ALWAYS right!', 'too long, did not read', 'Everybody knows that!!']
};
