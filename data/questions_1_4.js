// Official DUO KNM 2025/2026 Question Bank — Part 1: Themes 1 to 4 (80 realistic exam questions)
window.KNM_QUESTIONS_1_4 = [
  // ===================== THEMA 1: WERK EN INKOMEN (20 vragen) =====================
  {
    id: "t1_01", theme: 1, visual: "werk_loonstrook", isNew2025: false,
    contextNl: "Karim krijgt zijn eerste loonstrook. Hij ziet dat het bedrag op zijn bankrekening lager is dan het brutoloon in zijn contract.",
    contextRu: "Карим получает свой первый расчётный лист. Он видит, что сумма на его банковском счёте меньше, чем brutoloon в контракте.",
    questionNl: "Waarom krijgt Karim minder geld op zijn rekening dan zijn brutoloon?",
    questionRu: "Почему Карим получает на счёт меньше денег, чем указано в brutoloon?",
    options: [
      { nl: "De werkgever heeft een fout gemaakt bij het overmaken.", ru: "Работодатель ошибся при переводе." },
      { nl: "De werkgever houdt eerst belasting en premies in; Karim ontvangt het nettoloon.", ru: "Работодатель сначала удерживает налоги и взносы; Карим получает nettoloon." },
      { nl: "Tijdens de eerste maand krijgt een werknemer altijd maar 70% van het loon.", ru: "В первый месяц работник всегда получает только 70% зарплаты." }
    ],
    correct: 1,
    explainNl: "De werkgever houdt loonheffing (belasting en sociale premies) in van het brutoloon. Het bedrag dat overblijft is het nettoloon.",
    explainRu: "Работодатель удерживает подоходный налог (loonheffing) и социальные/пенсионные взносы из brutoloon. Остаток — nettoloon — приходит на счёт.",
    vocab: [{ nl: "brutoloon", ru: "зарплата до налогов" }, { nl: "nettoloon", ru: "зарплата на руки" }, { nl: "loonheffing", ru: "налог с зарплаты" }]
  },
  {
    id: "t1_02", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Amira tekent een tijdelijk arbeidscontract van 6 maanden bij een winkel. De werkgever wil een proeftijd van één maand in het contract zetten.",
    contextRu: "Амира подписывает временный трудовой договор на 6 месяцев в магазине. Работодатель хочет включить испытательный срок 1 месяц.",
    questionNl: "Mag de werkgever een proeftijd opnemen in een contract van 6 maanden?",
    questionRu: "Имеет ли работодатель право ставить испытательный срок в контракте на 6 месяцев?",
    options: [
      { nl: "Nee, bij een contract van 6 maanden of korter is een proeftijd wettelijk verboden.", ru: "Нет, при контракте на 6 месяцев или короче испытательный срок запрещён законом." },
      { nl: "Ja, bij elk contract mag een proeftijd van maximaal twee maanden staan.", ru: "Да, в любом контракте разрешён испытательный срок до 2 месяцев." },
      { nl: "Alleen als Amira jonger is dan 21 jaar.", ru: "Только если Амире меньше 21 года." }
    ],
    correct: 0,
    explainNl: "Volgens de Nederlandse wet mag er géén proeftijd staan in een tijdelijk contract van 6 maanden of korter.",
    explainRu: "По закону Нидерландов в срочном контракте длительностью 6 месяцев и меньше испытательный срок (proeftijd) ЗАПРЕЩЁН. От >6 мес до 2 лет — макс. 1 мес; бессрочный — макс. 2 мес.",
    vocab: [{ nl: "de proeftijd", ru: "испытательный срок" }, { nl: "tijdelijk contract", ru: "временный контракт" }]
  },
  {
    id: "t1_03", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Piotr is 's ochtends erg ziek met hoge koorts en kan niet werken. Zijn manager vraagt via WhatsApp precies welke ziekte Piotr heeft.",
    contextRu: "Пётр утром сильно заболел с высокой температурой и не может работать. Менеджер спрашивает в WhatsApp, чем именно болеет Пётр.",
    questionNl: "Wat moet Piotr volgens de wet doen?",
    questionRu: "Что Пётр обязан сделать по закону?",
    options: [
      { nl: "Hij moet een briefje van de huisarts sturen met zijn diagnose.", ru: "Он должен отправить справку от семейного врача с диагнозом." },
      { nl: "Hij meldt zich direct ziek, maar hij hoeft niet te vertellen welke ziekte hij heeft.", ru: "Он сразу сообщает о болезни, но не обязан называть свой диагноз." },
      { nl: "Hij moet zelf een vervanger regelen voordat hij thuis mag blijven.", ru: "Он должен сам найти себе замену, прежде чем остаться дома." }
    ],
    correct: 1,
    explainNl: "U moet zich direct ziek melden bij uw werkgever, maar wegens privacy hoeft u niet te zeggen wat uw medische klachten zijn. Alleen de bedrijfsarts mag medische vragen stellen.",
    explainRu: "Вы обязаны сообщить о болезни в первый день, но по закону о приватности НЕ обязаны называть диагноз работодателю (это обсуждают только с bedrijfsarts). Справок от huisarts в Нидерландах не выдают.",
    vocab: [{ nl: "zich ziek melden", ru: "сообщить о больничном" }, { nl: "de bedrijfsarts", ru: "врач работодателя" }]
  },
  {
    id: "t1_04", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Nadia werkt al vier jaar in een hotel. Het hotel gaat failliet en Nadia wordt buiten haar schuld ontslagen.",
    contextRu: "Надя работает в отеле уже 4 года. Отель банкротится, и Надю увольняют не по её вине.",
    questionNl: "Waar moet Nadia een werkloosheidsuitkering (WW) aanvragen?",
    questionRu: "Куда Надя должна обратиться за пособием по безработице (WW)?",
    options: [
      { nl: "Bij de Belastingdienst.", ru: "В налоговую службу (Belastingdienst)." },
      { nl: "Bij het UWV.", ru: "В ведомство UWV." },
      { nl: "Bij de Sociale Verzekeringsbank (SVB).", ru: "В банк соцстрахования (SVB)." }
    ],
    correct: 1,
    explainNl: "Het UWV regelt de WW-uitkering als u buiten uw eigen schuld werkloos wordt en voldoende arbeidsverleden heeft.",
    explainRu: "Пособие по безработице WW оформляется через UWV (обычно онлайн с DigiD на werk.nl / uwv.nl).",
    vocab: [{ nl: "failliet gaan", ru: "обанкротиться" }, { nl: "ontslagen worden", ru: "быть уволенным" }, { nl: "WW-uitkering", ru: "пособие по безработице" }]
  },
  {
    id: "t1_05", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Hassan heeft nog nooit in Nederland gewerkt. Hij heeft geen inkomen en bijna geen spaargeld meer om boodschappen en huur te betalen.",
    contextRu: "Хассан ещё никогда не работал в Нидерландах. У него нет дохода и почти не осталось сбережений на еду и аренду.",
    questionNl: "Welke uitkering kan Hassan aanvragen en waar?",
    questionRu: "Какое пособие может запросить Хассан и где?",
    options: [
      { nl: "Een WW-uitkering bij het UWV.", ru: "Пособие WW в UWV." },
      { nl: "Een bijstandsuitkering bij de gemeente.", ru: "Социальное пособие bijstand в муниципалитете (gemeente)." },
      { nl: "Een AOW-uitkering bij de SVB.", ru: "Пенсию AOW в SVB." }
    ],
    correct: 1,
    explainNl: "Wie geen recht heeft op WW en te weinig inkomen en vermogen heeft om van te leven, kan een bijstandsuitkering aanvragen bij de gemeente.",
    explainRu: "Если нет права на WW (не работал раньше) и не хватает средств к существованию, обращаются за bijstandsuitkering в gemeente.",
    vocab: [{ nl: "de bijstandsuitkering", ru: "социальное пособие" }, { nl: "het vermogen", ru: "сбережения / активы" }]
  },
  {
    id: "t1_06", theme: 1, visual: "werk_loonstrook", isNew2025: false,
    contextNl: "Elena werkt voltijd (fulltime) in een schoonmaakbedrijf. Een kennis biedt haar extra werk aan op zaterdag, waarbij ze contant betaald krijgt zonder belasting te betalen.",
    contextRu: "Елена работает полный день в клининговой фирме. Знакомый предлагает ей подработку по субботам с оплатой наличными без уплаты налогов.",
    questionNl: "Wat is het grootste risico als Elena dit 'zwarte werk' aanneemt?",
    questionRu: "Каков главный риск, если Елена согласится на эту «чёрную» работу?",
    options: [
      { nl: "Het is illegaal: ze riskeert een boete en is niet verzekerd bij ziekte.", ru: "Это незаконно: ей грозит штраф, и она не застрахована при болезни." },
      { nl: "Ze verliest binnen één dag automatisch haar verblijfsvergunning in Nederland.", ru: "Она автоматически теряет свой ВНЖ в Нидерландах в течение одного дня." },
      { nl: "Er is geen risico zolang ze minder dan acht uur per week werkt.", ru: "Никакого риска нет, пока она работает меньше восьми часов в неделю." }
    ],
    correct: 0,
    explainNl: "Zwart werken is verboden. U betaalt geen belasting en premies, bouwt geen rechten op en kunt een hoge boete krijgen.",
    explainRu: "Zwart werken (работа без налогов) запрещено законом: грозит крупный штраф, нет защиты при травме, нет стажа для WW и пенсии.",
    vocab: [{ nl: "zwart werken", ru: "работать нелегально" }, { nl: "een boete", ru: "штраф" }]
  },
  {
    id: "t1_07", theme: 1, visual: "werk_loonstrook", isNew2025: false,
    contextNl: "Samir werkt al een jaar in een fabriek. In mei krijgt hij een extra bedrag op zijn rekening van ongeveer 8% van zijn jaarloon.",
    contextRu: "Самир работает на заводе уже год. В мае он получает на счёт дополнительную сумму около 8% от годовой зарплаты.",
    questionNl: "Hoe heet dit wettelijk verplichte extra bedrag?",
    questionRu: "Как называется эта обязательная по закону доплата?",
    options: [
      { nl: "De zorgtoeslag.", ru: "Субсидия zorgtoeslag." },
      { nl: "Het vakantiegeld.", ru: "Отпускные (vakantiegeld)." },
      { nl: "De kinderbijslag.", ru: "Детское пособие (kinderbijslag)." }
    ],
    correct: 1,
    explainNl: "Elke werknemer in Nederland heeft wettelijk recht op minimaal 8% vakantiegeld over het brutoloon, meestal uitbetaald in mei.",
    explainRu: "Каждый работник в Нидерландах по закону имеет право минимум на 8% отпускных (vakantiegeld) от годового брутто-дохода, обычно выплачиваются в мае.",
    vocab: [{ nl: "vakantiegeld", ru: "отпускные" }, { nl: "wettelijk verplicht", ru: "обязательный по закону" }]
  },
  {
    id: "t1_08", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Leyla wil graag in de zorg werken, maar haar diploma komt uit het buitenland. Ze wil weten welk niveau haar diploma in Nederland heeft.",
    contextRu: "Лейла хочет работать в медицине/уходе, но её диплом получен за границей. Она хочет узнать, какому уровню он соответствует в Нидерландах.",
    questionNl: "Wat moet Leyla laten doen?",
    questionRu: "Что должна сделать Лейла?",
    options: [
      { nl: "Een diplomawaardering aanvragen via IDW (SBB/Nuffic).", ru: "Заказать оценку диплома (diplomawaardering) через IDW." },
      { nl: "Een nieuw diploma kopen bij de gemeente.", ru: "Купить новый диплом в муниципалитете." },
      { nl: "Alleen haar diploma zelf vertalen met een vertaalapp.", ru: "Просто самой перевести диплом в переводчике." }
    ],
    correct: 0,
    explainNl: "Via Internationale Diplomawaardering (IDW) kunt u uw buitenlandse diploma officieel laten vergelijken met het Nederlandse onderwijssysteem.",
    explainRu: "Официальную оценку иностранного диплома (diplomawaardering) делают через IDW (для проходящих inburgering часто один раз бесплатно!).",
    vocab: [{ nl: "de diplomawaardering", ru: "оценка диплома" }]
  },
  {
    id: "t1_09", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Ahmed krijgt een WW-uitkering van het UWV. Hij wil twee weken op vakantie naar familie in het buitenland.",
    contextRu: "Ахмед получает пособие по безработице WW от UWV. Он хочет поехать в отпуск на две недели к семье за границу.",
    questionNl: "Wat moet Ahmed doen voordat hij vertrekt?",
    questionRu: "Что Ахмед обязан сделать перед отъездом?",
    options: [
      { nl: "Niets, want hij heeft geen werkgever meer.", ru: "Ничего, ведь у него больше нет работодателя." },
      { nl: "Hij moet zijn vakantie vooraf doorgeven aan het UWV.", ru: "Он должен заранее сообщить об отпуске в UWV." },
      { nl: "Hij moet zijn uitkering eerst helemaal stopzetten.", ru: "Он должен сначала полностью закрыть пособие." }
    ],
    correct: 1,
    explainNl: "Met een WW-uitkering heeft u recht op vakantiedagen (meestal 20 dagen per jaar), maar u bent verplicht uw vakantie vooraf te melden bij het UWV.",
    explainRu: "Получатель WW имеет право на отпуск (обычно 20 дней в год), но ОБЯЗАН заранее уведомить UWV, иначе грозит штраф и возврат денег.",
    vocab: [{ nl: "vooraf doorgeven", ru: "сообщить заранее" }]
  },
  {
    id: "t1_10", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Mariam werkt al 6 maanden bij een bedrijf. Haar werkgever betaalt haar plotseling al twee maanden geen salaris meer en reageert niet op haar vragen.",
    contextRu: "Мариам работает в компании 6 месяцев. Работодатель внезапно не платит ей зарплату уже два месяца и игнорирует её вопросы.",
    questionNl: "Waar kan Mariam hulp of juridisch advies krijgen?",
    questionRu: "Где Мариам может получить помощь или юридический совет?",
    options: [
      { nl: "Bij de vakbond of bij Het Juridisch Loket.", ru: "В профсоюзе или в Het Juridisch Loket." },
      { nl: "Bij de huisarts of de apotheek in haar wijk.", ru: "У семейного врача или в аптеке по месту жительства." },
      { nl: "Bij de Belastingdienst of het consultatiebureau.", ru: "В налоговой службе или в детской консультации." }
    ],
    correct: 0,
    explainNl: "Bij een arbeidsconflict over loon kunt u hulp vragen aan uw vakbond of gratis juridisch advies inwinnen bij Het Juridisch Loket.",
    explainRu: "При трудовых спорах (невыплата зарплаты, незаконное увольнение) помогают профсоюз (vakbond) и бесплатная консультация Het Juridisch Loket.",
    vocab: [{ nl: "de vakbond", ru: "профсоюз" }, { nl: "Het Juridisch Loket", ru: "бесплатная юр. консультация" }]
  },
  {
    id: "t1_11", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Yusuf wil zelf een kapperszaak beginnen als zelfstandige zonder personeel (zzp'er).",
    contextRu: "Юсуф хочет открыть собственную парикмахерскую как индивидуальный предприниматель (zzp'er).",
    questionNl: "Waar moet Yusuf zijn nieuwe bedrijf eerst officieel inschrijven?",
    questionRu: "Где Юсуф должен сначала официально зарегистрировать свой бизнес?",
    options: [
      { nl: "Bij het UWV (Werkbedrijf).", ru: "В ведомстве по труду (UWV)." },
      { nl: "Bij de Kamer van Koophandel (KvK).", ru: "В Торговой палате (KvK)." },
      { nl: "Bij de Immigratie- en Naturalisatiedienst.", ru: "В иммиграционной службе (IND)." }
    ],
    correct: 1,
    explainNl: "Elke ondernemer of zzp'er in Nederland moet zijn bedrijf inschrijven in het Handelsregister van de Kamer van Koophandel (KvK).",
    explainRu: "Каждый предприниматель (zzp'er) обязан зарегистрировать бизнес в Kamer van Koophandel (KvK). Данные в налоговую передаются автоматически.",
    vocab: [{ nl: "de zzp'er", ru: "самозанятый / ИП без персонала" }, { nl: "Kamer van Koophandel (KvK)", ru: "Торговая палата" }]
  },
  {
    id: "t1_12", theme: 1, visual: "werk_loonstrook", isNew2025: false,
    contextNl: "Fatima werkt in een grote supermarkt. Op haar contract staat dat de 'cao Supermarkten' geldt.",
    contextRu: "Фатима работает в крупном супермаркете. В её договоре указано, что действует «cao Supermarkten».",
    questionNl: "Wat is een cao?",
    questionRu: "Что такое CAO?",
    options: [
      { nl: "Een collectief contract met afspraken voor een hele beroepssector.", ru: "Коллективный договор с условиями труда для целой отрасли." },
      { nl: "Een verplicht jaarlijks examen voor elke nieuwe werknemer in Nederland.", ru: "Обязательный ежегодный экзамен для каждого нового работника." },
      { nl: "Een extra belasting die werknemers in winkels aan de gemeente betalen.", ru: "Дополнительный налог, который работники магазинов платят муниципалитету." }
    ],
    correct: 0,
    explainNl: "Een cao (collectieve arbeidsovereenkomst) wordt afgesproken tussen werkgeversorganisaties en vakbonden en regelt arbeidsvoorwaarden voor een hele bedrijfstak.",
    explainRu: "CAO — это коллективное отраслевое соглашение между работодателями и профсоюзами (зарплаты, надбавки, отпуска, переработки).",
    vocab: [{ nl: "de arbeidsvoorwaarden", ru: "условия труда" }]
  },
  {
    id: "t1_13", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Tarik heeft een sollicitatiegesprek bij een logistiek bedrijf. De interviewer vraagt of hij het goed vindt om een VOG aan te leveren.",
    contextRu: "Тарик проходит собеседование в логистической компании. Рекрутер спрашивает, готов ли он предоставить VOG.",
    questionNl: "Wat is een VOG (Verklaring Omtrent het Gedrag)?",
    questionRu: "Что такое VOG?",
    options: [
      { nl: "Een verklaring dat uw verleden geen bezwaar is voor deze baan.", ru: "Справка о том, что ваше прошлое не мешает работе на этой должности." },
      { nl: "Een medische verklaring van de huisarts dat u gezond genoeg bent.", ru: "Медицинская справка от семейного врача о состоянии здоровья." },
      { nl: "Een officieel diploma dat u het inburgeringsexamen hebt gehaald.", ru: "Официальный диплом о сдаче экзамена по интеграции inburgering." }
    ],
    correct: 0,
    explainNl: "Een VOG is een verklaring van Justis dat uw gedrag in het verleden geen bezwaar vormt voor het uitvoeren van een bepaalde functie (bijv. in onderwijs, zorg of transport).",
    explainRu: "VOG — справка об отсутствии препятствующих работе судимостей; её часто требуют в школах, медицине, транспорте и охране.",
    vocab: [{ nl: "VOG", ru: "справка о несудимости для работы" }]
  },
  {
    id: "t1_14", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Sofia werkt via een uitzendbureau in een magazijn. Ze raakt gewond tijdens haar werk en kan een paar weken niet werken.",
    contextRu: "София работает через кадровое агентство (uitzendbureau) на складе. Она получает травму на работе и несколько недель не может работать.",
    questionNl: "Wie betaalt haar loon of uitkering tijdens ziekte als ze via een uitzendbureau werkt?",
    questionRu: "Кто оплачивает её больничный при работе через uitzendbureau?",
    options: [
      { nl: "Niemand, uitzendkrachten krijgen nooit geld bij ziekte.", ru: "Никто, работники агентств никогда не получают выплат при болезни." },
      { nl: "Het uitzendbureau of het UWV, afhankelijk van haar contract.", ru: "Кадровое агентство или UWV — в зависимости от типа контракта." },
      { nl: "De gemeente betaalt het loon via de bijstandsuitkering.", ru: "Муниципалитет выплачивает зарплату через пособие bijstand." }
    ],
    correct: 1,
    explainNl: "Ook uitzendkrachten zijn verzekerd bij ziekte: het uitzendbureau betaalt door of het UWV betaalt een Ziektewet-uitkering.",
    explainRu: "Работники через uitzendbureau тоже защищены при болезни: платит либо агентство, либо UWV по Ziektewet.",
    vocab: [{ nl: "het uitzendbureau", ru: "кадровое агентство" }, { nl: "de Ziektewet", ru: "закон о выплатах по болезни" }]
  },
  {
    id: "t1_15", theme: 1, visual: "werk_contract", isNew2025: true,
    contextNl: "Hana heeft een baan gevonden bij een kantoor. Haar schoonvader vindt dat een getrouwde vrouw niet buitenshuis mag werken en wil dat ze ontslag neemt.",
    contextRu: "Хана нашла работу в офисе. Её свёкор считает, что замужняя женщина не должна работать вне дома, и требует, чтобы она уволилась.",
    questionNl: "Wat zegt de Nederlandse wet over deze situatie?",
    questionRu: "Что говорит нидерландский закон о такой ситуации?",
    options: [
      { nl: "Hana moet toestemming vragen aan haar schoonvader zolang ze daar woont.", ru: "Хана должна спросить разрешения у свёкра, пока живёт с его семьёй." },
      { nl: "Hana beslist helemaal zelf of zij werkt; dat hoort bij zelfbeschikking.", ru: "Хана сама решает, работать ли ей — это её право на самоопределение." },
      { nl: "Haar echtgenoot moet vooraf schriftelijk akkoord geven aan de werkgever.", ru: "Её муж обязан заранее дать письменное согласие работодателю." }
    ],
    correct: 1,
    explainNl: "In Nederland hebben mannen en vrouwen gelijke rechten en zelfbeschikkingsrecht. Niemand mag een vrouw verbieden om te werken of eigen geld te verdienen.",
    explainRu: "Новое требование KNM 2025/2026: право женщин на самоопределение (zelfbeschikkingsrecht) и экономическую самостоятельность. Никто не вправе запрещать женщине работать.",
    vocab: [{ nl: "zelfbeschikkingsrecht", ru: "право на самоопределение" }, { nl: "financieel zelfstandig", ru: "финансово независимый" }]
  },
  {
    id: "t1_16", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Darius werkt 40 uur per week in de bouw. Zijn werkgever betaalt hem minder dan het wettelijk minimumloon omdat Darius nieuw is in Nederland.",
    contextRu: "Дариус работает 40 часов в неделю на стройке. Работодатель платит ему меньше минимальной зарплаты, потому что Дариус недавно в Нидерландах.",
    questionNl: "Mag de werkgever minder dan het minimumloon betalen?",
    questionRu: "Имеет ли работодатель право платить меньше минимальной зарплаты?",
    options: [
      { nl: "Ja, tijdens de eerste zes maanden voor buitenlandse werknemers.", ru: "Да, в первые шесть месяцев работы для иностранных сотрудников." },
      { nl: "Nee, elke werknemer heeft recht op minstens het minimumloon.", ru: "Нет, каждый работник имеет право минимум на законный МРОТ." },
      { nl: "Ja, als Darius daar mondeling mee akkoord gaat bij zijn baas.", ru: "Да, если Дариус устно согласится на это со своим начальником." }
    ],
    correct: 1,
    explainNl: "Het wettelijk minimumloon geldt voor iedereen die legaal in Nederland werkt. Onderbetaling is verboden en kan gemeld worden bij de Nederlandse Arbeidsinspectie.",
    explainRu: "Законный минимум (wettelijk minimumloon) обязателен для всех без исключения. Нарушение можно сообщить в Arbeidsinspectie.",
    vocab: [{ nl: "wettelijk minimumloon", ru: "законная минимальная зарплата" }, { nl: "Arbeidsinspectie", ru: "инспекция труда" }]
  },
  {
    id: "t1_17", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Rashid solliciteert op een functie als administratief medewerker. Hij krijgt een afwijzing met de reden: 'Wij nemen liever geen mensen met uw achternaam aan.'",
    contextRu: "Рашид откликается на вакансию офисного сотрудника. Ему приходит отказ с причиной: «Мы предпочитаем не нанимать людей с вашей фамилией».",
    questionNl: "Wat is waar over deze afwijzing?",
    questionRu: "Что верно относительно такого отказа?",
    options: [
      { nl: "Dat is arbeidsmarktdiscriminatie en is verboden volgens artikel 1 van de Grondwet.", ru: "Это дискриминация на рынке труда, запрещённая статьёй 1 Конституции." },
      { nl: "Een particulier bedrijf mag altijd zelf kiezen zonder regels.", ru: "Частная компания всегда может выбирать кого угодно без ограничений." },
      { nl: "Dit is alleen verboden bij de overheid, niet bij winkels of bedrijven.", ru: "Это запрещено только в госорганах, но не в частных фирмах." }
    ],
    correct: 0,
    explainNl: "Discriminatie bij sollicitaties op basis van afkomst, naam, geloof, leeftijd of geslacht is streng verboden. U kunt dit melden bij het College voor de Rechten van de Mens of een antidiscriminatiebureau.",
    explainRu: "Дискриминация при найме по происхождению, фамилии, религии или полу запрещена для всех работодателей (и частных, и государственных). Жалоба подаётся в College voor de Rechten van de Mens или antidiscriminatiebureau.",
    vocab: [{ nl: "arbeidsmarktdiscriminatie", ru: "дискриминация при найме" }]
  },
  {
    id: "t1_18", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Eva is zwanger en werkt in loondienst bij een bakkerij. Ze vraagt zich af of ze betaald verlof krijgt rond de bevalling.",
    contextRu: "Ева беременна и работает по найму в пекарне. Она спрашивает, положен ли ей оплачиваемый отпуск по беременности и родам.",
    questionNl: "Waar heeft Eva wettelijk recht op?",
    questionRu: "На что Ева имеет право по закону?",
    options: [
      { nl: "Op minimaal 16 weken betaald zwangerschaps- en bevallingsverlof.", ru: "Минимум на 16 недель оплачиваемого декретного отпуска." },
      { nl: "Alleen op onbetaald verlof van vier weken.", ru: "Только на 4 недели неоплачиваемого отпуска." },
      { nl: "De werkgever mag haar ontslaan zodra zij zwanger is.", ru: "Работодатель может уволить её, как только она забеременела." }
    ],
    correct: 0,
    explainNl: "Zwangere werknemers hebben wettelijk recht op minimaal 16 weken betaald zwangerschaps- en bevallingsverlof en zijn beschermd tegen ontslag wegens zwangerschap.",
    explainRu: "Беременная работница имеет право минимум на 16 недель оплачиваемого отпуска (4–6 недель до родов и минимум 10 после) и защищена от увольнения.",
    vocab: [{ nl: "zwangerschapsverlof", ru: "отпуск по беременности" }, { nl: "bevallingsverlof", ru: "отпуск после родов" }]
  },
  {
    id: "t1_19", theme: 1, visual: "werk_contract", isNew2025: false,
    contextNl: "Omar neemt zelf ontslag omdat hij geen zin meer heeft in zijn baan, zonder dat hij al nieuw werk heeft.",
    contextRu: "Омар увольняется по собственному желанию, потому что ему надоела работа, не найдя предварительно новую.",
    questionNl: "Krijgt Omar een WW-uitkering van het UWV?",
    questionRu: "Получит ли Омар пособие по безработице WW от UWV?",
    options: [
      { nl: "Ja, iedereen die geen werk heeft krijgt automatisch WW.", ru: "Да, каждый безработный автоматически получает WW." },
      { nl: "Nee, want hij is door eigen schuld (verwijtbaar) werkloos geworden.", ru: "Нет, потому что он стал безработным по собственной инициативе/вине." },
      { nl: "Ja, maar pas na één week wachten.", ru: "Да, но только после одной недели ожидания." }
    ],
    correct: 1,
    explainNl: "Als u zelf ontslag neemt zonder dringende reden, bent u verwijtbaar werkloos en krijgt u géén WW-uitkering.",
    explainRu: "При увольнении по собственному желанию (zelf ontslag nemen) вы считаетесь безработным по своей вине и теряете право на пособие WW.",
    vocab: [{ nl: "zelf ontslag nemen", ru: "уволиться самому" }, { nl: "verwijtbaar werkloos", ru: "безработный по своей вине" }]
  },
  {
    id: "t1_20", theme: 1, visual: "werk_loonstrook", isNew2025: false,
    contextNl: "De heer De Vries wordt 67 jaar en stopt met werken. Hij heeft 40 jaar in Nederland gewoond en gewerkt.",
    contextRu: "Господину де Врису исполняется 67 лет, и он выходит на пенсию. Он 40 лет жил и работал в Нидерландах.",
    questionNl: "Welk basispensioen krijgt hij van de overheid (via de SVB)?",
    questionRu: "Какую базовую государственную пенсию он получает через SVB?",
    options: [
      { nl: "De AOW-uitkering.", ru: "Государственную пенсию AOW." },
      { nl: "De bijstandsuitkering.", ru: "Социальное пособие bijstand." },
      { nl: "De zorgtoeslag.", ru: "Субсидию zorgtoeslag." }
    ],
    correct: 0,
    explainNl: "Iedereen die in Nederland heeft gewoond of gewerkt bouwt AOW op (2% per jaar in de 50 jaar vóór de AOW-leeftijd). De SVB betaalt de AOW.",
    explainRu: "AOW (Algemene Ouderdomswet) — государственная базовая пенсия от SVB. За каждый год проживания/работы в Нидерландах начисляется 2% от полной AOW (50 лет = 100%).",
    vocab: [{ nl: "de AOW", ru: "государственная пенсия по старости" }]
  },

  // ===================== THEMA 2: OMGANGSVORMEN, WAARDEN EN NORMEN (20 vragen) =====================
  {
    id: "t2_01", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Bilal heeft om 10.00 uur een afspraak bij zijn nieuwe collega. Door een vertraagde trein komt hij 20 minuten later.",
    contextRu: "У Билала назначена встреча с новым коллегой в 10:00. Из-за задержки поезда он опоздает на 20 минут.",
    questionNl: "Wat is in Nederland gebruikelijk en beleefd om te doen?",
    questionRu: "Что принято и вежливо сделать в Нидерландах?",
    options: [
      { nl: "Gewoon komen wanneer de trein aankomt, want 20 minuten is niet erg.", ru: "Просто прийти, когда приедет поезд, ведь 20 минут — не страшно." },
      { nl: "Zo snel mogelijk bellen of een bericht sturen om te melden dat hij later is.", ru: "Как можно скорее позвонить или написать, чтобы предупредить об опоздании." },
      { nl: "Niet meer gaan en een andere dag langskomen zonder bericht.", ru: "Вообще не ехать и прийти в другой день без предупреждения." }
    ],
    correct: 1,
    explainNl: "Op tijd komen is erg belangrijk in Nederland. Als u toch te laat komt, laat u dat altijd zo vroeg mogelijk weten.",
    explainRu: "Пунктуальность в Нидерландах очень важна. Если вы опаздываете даже на 10–15 минут, обязательно предупредите заранее звонком или сообщением.",
    vocab: [{ nl: "op tijd komen", ru: "приходить вовремя" }, { nl: "vertraagd", ru: "задержанный (о транспорте)" }]
  },
  {
    id: "t2_02", theme: 2, visual: "normen_samen", isNew2025: true,
    contextNl: "Een vader wil dat zijn 19-jarige dochter trouwt met een neef uit het buitenland. De dochter wil dit niet en wil verder studeren.",
    contextRu: "Отец хочет, чтобы его 19-летняя дочь вышла замуж за двоюродного брата из-за границы. Дочь не хочет и хочет продолжить учёбу.",
    questionNl: "Wat geldt volgens de Nederlandse wet en waarden?",
    questionRu: "Что действует согласно нидерландскому закону и ценностям?",
    options: [
      { nl: "Ouders mogen beslissen over het huwelijk van hun kinderen tot 21 jaar.", ru: "Родители могут решать вопрос брака детей до 21 года." },
      { nl: "De dochter kiest helemaal zelf of en met wie zij trouwt; huwelijksdwang is strafbaar.", ru: "Дочь сама решает, выходить ли замуж и за кого; принудительный брак — преступление." },
      { nl: "De familie moet dit oplossen volgens de eigen traditie zonder de overheid.", ru: "Семья должна решить это по своим традициям без участия государства." }
    ],
    correct: 1,
    explainNl: "Iedereen vanaf 18 jaar bepaalt zelf of en met wie hij of zij trouwt. Huwelijksdwang en achterlating zijn strafbaar in Nederland.",
    explainRu: "Ключевой принцип KNM 2025/2026: принудительный брак (huwelijksdwang) уголовно наказуем. Каждый совершеннолетний сам выбирает партнёра, и закон выше традиций.",
    vocab: [{ nl: "huwelijksdwang", ru: "принудительный брак" }, { nl: "strafbaar", ru: "уголовно наказуемо" }]
  },
  {
    id: "t2_03", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Tijdens een vergadering op het werk zegt een Nederlandse collega tegen Anna: 'Ik vind jouw plan niet zo goed, het kost te veel tijd.'",
    contextRu: "На рабочем совещании голландский коллега говорит Анне: «Мне не очень нравится твой план, он занимает слишком много времени».",
    questionNl: "Hoe is deze opmerking in Nederland meestal bedoeld?",
    questionRu: "Как обычно следует понимать такое замечание в Нидерландах?",
    options: [
      { nl: "De collega mag Anna persoonlijk niet en wil dat zij ontslag neemt.", ru: "Коллега лично не любит Анну и хочет, чтобы она уволилась." },
      { nl: "Het is Nederlandse directheid: eerlijke feedback over het werk zelf.", ru: "Это нидерландская прямолинейность: честный отзыв именно о работе." },
      { nl: "Het betekent dat Anna niet meer mag meepraten tijdens vergaderingen.", ru: "Это значит, что Анне больше нельзя выступать на совещаниях." }
    ],
    correct: 1,
    explainNl: "Nederlanders zijn vaak direct op het werk. Kritiek gaat meestal over het plan of het werk en is bedoeld om samen een betere oplossing te vinden.",
    explainRu: "Голландская прямолинейность (directheid) на работе относится к задаче, а не к личности; ожидается открытая дискуссия и конструктивный ответ.",
    vocab: [{ nl: "de directheid", ru: "прямолинейность" }, { nl: "kritiek", ru: "критика" }]
  },
  {
    id: "t2_04", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Kees en zijn man Mark wonen naast Samir. Ze lopen hand in hand door de straat.",
    contextRu: "Кеес и его муж Марк живут по соседству с Самиром. Они идут по улице за руку.",
    questionNl: "Wat zegt de Nederlandse wet over relaties tussen mensen van hetzelfde geslacht?",
    questionRu: "Что говорит нидерландский закон об отношениях между людьми одного пола?",
    options: [
      { nl: "Ze mogen wel samenwonen, maar ze mogen niet officieel trouwen.", ru: "Они могут жить вместе, но не имеют права вступать в официальный брак." },
      { nl: "Ze hebben precies dezelfde rechten en mogen in Nederland trouwen.", ru: "У них точно такие же права, и они могут вступать в брак в Нидерландах." },
      { nl: "Ze mogen alleen trouwen na speciale toestemming van de gemeente.", ru: "Они могут вступить в брак только по особому разрешению муниципалитета." }
    ],
    correct: 1,
    explainNl: "Nederland stelde in 2001 als eerste land ter wereld het huwelijk open voor paren van hetzelfde geslacht. Discriminatie op basis van seksuele gerichtheid is verboden.",
    explainRu: "Нидерланды в 2001 году первыми в мире легализовали однополые браки. Дискриминация и оскорбления по ориентации строго запрещены.",
    vocab: [{ nl: "hetzelfde geslacht", ru: "один и тот же пол" }, { nl: "seksuele gerichtheid", ru: "сексуальная ориентация" }]
  },
  {
    id: "t2_05", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Noura is uitgenodigd voor het verjaardagsfeestje van haar Nederlandse buurvrouw om 15.00 uur. De uitnodiging zegt niets over avondeten.",
    contextRu: "Нура приглашена на день рождения к голландской соседке в 15:00. В приглашении ничего не сказано про ужин.",
    questionNl: "Wat gebeurt er meestal rond etenstijd (18.00 uur) bij een Nederlands verjaardagsbezoek?",
    questionRu: "Что обычно происходит около времени ужина (18:00) на голландском дне рождения?",
    options: [
      { nl: "Gasten vertrekken meestal vóór het eten, tenzij ze zijn uitgenodigd.", ru: "Гости обычно уходят до ужина, если их специально не пригласили остаться." },
      { nl: "De gastvrouw kookt altijd een uitgebreid diner voor alle bezoekers.", ru: "Хозяйка всегда готовит большой ужин для всех пришедших гостей." },
      { nl: "Elke gast neemt automatisch een warme maaltijd mee voor de hele groep.", ru: "Каждый гость автоматически приносит горячий ужин на всю компанию." }
    ],
    correct: 0,
    explainNl: "In Nederland blijven bezoekers alleen eten als dat vooraf is afgesproken of duidelijk wordt aangeboden. Voorafgaand krijg je koffie met taart en later een drankje met hapjes.",
    explainRu: "В Нидерландах на ужин остаются только по прямому приглашению (mee-eten). На дневном празднике обычно подают кофе с тортом и закуски, после чего гости уходят до 18:00.",
    vocab: [{ nl: "blijven eten", ru: "остаться на ужин" }, { nl: "de uitnodiging", ru: "приглашение" }]
  },
  {
    id: "t2_06", theme: 2, visual: "normen_samen", isNew2025: true,
    contextNl: "Een vrouw wil scheiden van haar man omdat zij zich niet gelukkig en niet veilig voelt in het huwelijk. Haar man zegt dat hij geen toestemming geeft.",
    contextRu: "Женщина хочет развестись с мужем, так как чувствует себя несчастной и в небезопасности. Муж говорит, что не даёт согласия.",
    questionNl: "Kan een vrouw in Nederland scheiden zonder toestemming van haar man?",
    questionRu: "Может ли женщина в Нидерландах развестись без согласия мужа?",
    options: [
      { nl: "Nee, beide partners moeten altijd akkoord gaan met een scheiding.", ru: "Нет, оба супруга всегда должны согласиться на развод." },
      { nl: "Ja, via een advocaat en de rechter kan één partner altijd een scheiding aanvragen.", ru: "Да, через адвоката и суд один из супругов всегда может оформить развод." },
      { nl: "Alleen als een religieuze leider toestemming geeft.", ru: "Только с разрешения религиозного лидера." }
    ],
    correct: 1,
    explainNl: "In Nederland kan zowel een man als een vrouw eenzijdig scheiden via de rechter, ook als de andere partner niet wil meewerken.",
    explainRu: "Новое требование KNM 2025/2026: развод возможен в одностороннем порядке через суд (с адвокатом) без согласия второго супруга.",
    vocab: [{ nl: "scheiden", ru: "разводиться" }, { nl: "de rechter", ru: "судья" }]
  },
  {
    id: "t2_07", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "De buurvrouw van Hassan is jarig. Als Hassan binnenkomt zitten haar man, zus en ouders in een kring in de woonkamer.",
    contextRu: "У соседки Хассана день рождения. Когда он заходит, её муж, сестра и родители сидят кругом в гостиной.",
    questionNl: "Wie feliciteert Hassan volgens Nederlands gebruik?",
    questionRu: "Кого принято поздравлять по нидерландскому обычаю?",
    options: [
      { nl: "Alleen de jarige zelf en verder niemand anders in de kamer.", ru: "Только саму именинницу и больше никого в комнате." },
      { nl: "De jarige, maar vaak ook haar partner en directe familie.", ru: "Именинницу, а также часто её партнёра и ближайших родных." },
      { nl: "Niemand, want in Nederland feliciteer je volwassenen niet.", ru: "Никого, ведь в Нидерландах взрослых с днём рождения не поздравляют." }
    ],
    correct: 1,
    explainNl: "In Nederland is het typisch om op een verjaardag niet alleen de jarige, maar ook de partner, ouders en soms de hele kring te feliciteren.",
    explainRu: "Классический культурный факт Нидерландов (kringverjaardag): поздравляют и именинника, и его близких («gefeliciteerd met...»).",
    vocab: [{ nl: "feliciteren", ru: "поздравлять" }, { nl: "de jarige", ru: "именинник" }]
  },
  {
    id: "t2_08", theme: 2, visual: "normen_samen", isNew2025: true,
    contextNl: "Rashida draagt geen hoofddoek meer omdat zij zelf heeft gekozen om haar geloof anders te beleven. Een buurman spreekt haar boos aan op straat en bedreigt haar.",
    contextRu: "Рашида перестала носить платок, так как сама решила иначе относиться к религии. Сосед злобно подходит к ней на улице и угрожает ей.",
    questionNl: "Wat is de positie van Rashida volgens de Nederlandse rechtsstaat?",
    questionRu: "Каково положение Рашиды в нидерландском правовом государстве?",
    options: [
      { nl: "Ze heeft vrijheid van godsdienst; bedreiging is strafbaar bij de politie.", ru: "У неё свобода веры; угрозы уголовно наказуемы, можно заявить в полицию." },
      { nl: "Ze moet in haar eigen wijk rekening houden met de eisen van de buurman.", ru: "В своём районе она должна учитывать требования недовольного соседа." },
      { nl: "De politie mag nooit ingrijpen bij ruzies over kleding of religie.", ru: "Полиция не имеет права вмешиваться в споры об одежде или религии." }
    ],
    correct: 0,
    explainNl: "Vrijheid van godsdienst betekent ook het recht om niet te geloven of van geloof of kledingstijl te veranderen. Niemand mag u onder druk zetten of bedreigen.",
    explainRu: "KNM 2025/2026: свобода вероисповедания включает право не верить, сменить религию и свободно выбирать одежду. Угрозы и давление — преступление.",
    vocab: [{ nl: "bedreigen", ru: "угрожать" }, { nl: "vrijheid van godsdienst", ru: "свобода вероисповедания" }]
  },
  {
    id: "t2_09", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Op het werk van Viktor vieren ze Sinterklaas. Viktor vraagt zich af wat voor feest dit is.",
    contextRu: "На работе Виктора отмечают Синтерклаас. Виктор спрашивает, что это за праздник.",
    questionNl: "Wanneer wordt pakjesavond (Sinterklaas) gevierd in Nederland?",
    questionRu: "Когда в Нидерландах празднуют вечер подарков Синтерклааса (pakjesavond)?",
    options: [
      { nl: "Op 5 december.", ru: "5 декабря." },
      { nl: "Op 25 december.", ru: "25 декабря." },
      { nl: "Op 27 april.", ru: "27 апреля." }
    ],
    correct: 0,
    explainNl: "Sinterklaas (pakjesavond) wordt op 5 december gevierd met cadeautjes, gedichten en pepernoten. 25/26 december is Kerstmis en 27 april is Koningsdag.",
    explainRu: "Синтерклаас (pakjesavond) отмечают 5 декабря (стихи, подарки, pepernoten). 25–26 декабря — Рождество (Kerstmis), 27 апреля — День короля (Koningsdag).",
    vocab: [{ nl: "pakjesavond", ru: "вечер подарков 5 декабря" }, { nl: "Koningsdag", ru: "День короля (27 апреля)" }]
  },
  {
    id: "t2_10", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Mina wil graag beter Nederlands oefenen en nieuwe mensen in haar buurt leren kennen. Ze heeft nog geen betaalde baan.",
    contextRu: "Мина хочет лучше практиковать нидерландский и познакомиться с людьми в районе. Оплачиваемой работы у неё пока нет.",
    questionNl: "Wat is in Nederland een heel gebruikelijke en gewaardeerde manier om mee te doen in de samenleving?",
    questionRu: "Какой способ участия в жизни общества очень популярен и ценится в Нидерландах?",
    options: [
      { nl: "Vrijwilligerswerk doen, bijvoorbeeld bij een buurthuis of club.", ru: "Заняться волонтёрством, например в общественном центре или клубе." },
      { nl: "Wachten tot de gemeente automatisch een vriendengroep aanwijst.", ru: "Ждать, пока муниципалитет автоматически подберёт круг друзей." },
      { nl: "Zwart werken bij kennissen om sneller Nederlands te oefenen.", ru: "Работать нелегально у знакомых, чтобы быстрее выучить язык." }
    ],
    correct: 0,
    explainNl: "Vrijwilligerswerk is erg populair in Nederland. Het helpt om de taal te oefenen, een netwerk op te bouwen en werkervaring op uw cv te zetten.",
    explainRu: "Волонтёрство (vrijwilligerswerk) — важная часть голландской культуры: практика языка, нетворкинг и плюс для резюме.",
    vocab: [{ nl: "vrijwilligerswerk", ru: "волонтёрская работа" }, { nl: "het buurthuis", ru: "районный центр" }]
  },
  {
    id: "t2_11", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Ibrahim krijgt een nieuwe baas op zijn werk. De baas is een vrouw van 30 jaar. Ibrahim is 48 jaar oud.",
    contextRu: "У Ибрагима новый начальник на работе — женщина 30 лет. Самому Ибрагиму 48 лет.",
    questionNl: "Hoe wordt de relatie tussen werknemer en leidinggevende in Nederland gezien?",
    questionRu: "Как в Нидерландах принято относиться к отношениям между сотрудником и руководителем?",
    options: [
      { nl: "Leeftijd en geslacht spelen geen rol; de leidinggevende heeft gezag.", ru: "Возраст и пол не важны; руководитель обладает полными полномочиями." },
      { nl: "Oudere mannen hoeven geen instructies van een jongere vrouw te volgen.", ru: "Мужчины старше не обязаны выполнять указания молодой женщины." },
      { nl: "Je moet altijd heel formeel blijven en nooit eigen ideeën inbrengen.", ru: "Нужно всегда общаться строго формально и не предлагать свои идеи." }
    ],
    correct: 0,
    explainNl: "In Nederland zijn mannen en vrouwen gelijk en is de werkcultuur weinig hiërarchisch: leeftijd of geslacht bepaalt niet wie de baas mag zijn.",
    explainRu: "В Нидерландах низкая иерархия и полное равноправие: пол и возраст руководителя не имеют значения, часто общаются на «ты» (jij) по имени.",
    vocab: [{ nl: "de leidinggevende", ru: "руководитель" }, { nl: "de hiërarchie", ru: "иерархия" }]
  },
  {
    id: "t2_12", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Sander en zijn collega's gaan na het werk samen iets drinken in een café. Iedereen bestelt twee drankjes.",
    contextRu: "Сандер с коллегами после работы идут выпить в кафе. Каждый заказывает по два напитка.",
    questionNl: "Hoe wordt de rekening in Nederland meestal betaald met collega's of vrienden?",
    questionRu: "Как обычно оплачивают счёт в компании друзей или коллег в Нидерландах?",
    options: [
      { nl: "De oudste persoon aan tafel betaalt altijd de hele rekening.", ru: "Самый старший человек за столом всегда оплачивает весь счёт." },
      { nl: "Meestal betaalt iedereen zijn eigen deel of splitst men de rekening.", ru: "Обычно каждый платит за себя или счёт делят между всеми." },
      { nl: "De mannen aan tafel betalen volgens gebruik altijd voor de vrouwen.", ru: "Мужчины за столом по традиции всегда платят за женщин." }
    ],
    correct: 1,
    explainNl: "In Nederland is het heel gewoon dat iedereen zijn eigen drankjes of een gelijk deel betaalt ('ieder voor zich' / 'going Dutch').",
    explainRu: "В Нидерландах норма — делить счёт поровну или платить за себя (часто один платит картой и присылает остальным ссылку Tikkie).",
    vocab: [{ nl: "de rekening delen", ru: "разделить счёт" }]
  },
  {
    id: "t2_13", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Lina loopt met haar hond in een park. De hond poept op het gras waar kinderen spelen.",
    contextRu: "Лина гуляет с собакой в парке. Собака оставляет экскременты на газоне, где играют дети.",
    questionNl: "Wat moet Lina doen?",
    questionRu: "Что должна сделать Лина?",
    options: [
      { nl: "Het laten liggen op het gras, want de regen spoelt het weg.", ru: "Оставить на траве, ведь дождь сам всё смоет." },
      { nl: "De hondenpoep direct opruimen met een zakje en weggooien.", ru: "Сразу убрать за собакой пакетом и выбросить в урну." },
      { nl: "Wachten tot de medewerkers van de gemeente het gras maaien.", ru: "Подождать, пока сотрудники муниципалитета покосят траву." }
    ],
    correct: 1,
    explainNl: "In bijna alle Nederlandse gemeenten geldt een opruimplicht voor hondenpoep (behalve op speciale uitlaatveldjes). Anders riskeert u een boete.",
    explainRu: "Почти во всех муниципалитетах действует обязанность убирать за собакой (opruimplicht); за нарушение выписывают штраф.",
    vocab: [{ nl: "de opruimplicht", ru: "обязанность убирать за собакой" }]
  },
  {
    id: "t2_14", theme: 2, visual: "normen_samen", isNew2025: true,
    contextNl: "Een man slaat zijn vrouw tijdens een ruzie thuis. De vrouw is bang om hulp te vragen omdat zij denkt dat familieproblemen privé moeten blijven.",
    contextRu: "Муж бьёт жену во время ссоры дома. Жена боится просить помощи, думая, что семейные проблемы должны оставаться внутри семьи.",
    questionNl: "Wat is waar over huiselijk geweld in Nederland?",
    questionRu: "Что верно относительно домашнего насилия в Нидерландах?",
    options: [
      { nl: "Het is altijd strafbaar; u kunt Veilig Thuis of 112 bellen.", ru: "Оно всегда наказуемо; можно позвонить в Veilig Thuis или 112." },
      { nl: "De politie mag een huis niet binnen bij ruzie tussen partners.", ru: "Полиция не имеет права входить в дом при ссоре между супругами." },
      { nl: "Huiselijk geweld is alleen strafbaar als het op straat gebeurt.", ru: "Насилие наказуемо, только если оно происходит в общественном месте." }
    ],
    correct: 0,
    explainNl: "Geweld binnen het gezin is een misdrijf. Veilig Thuis (0800-2000) biedt gratis advies en hulp; bij acuut gevaar belt u altijd 112.",
    explainRu: "Домашнее насилие — серьёзное преступление. При прямой угрозе звонят 112, для помощи и совета (можно анонимно) — Veilig Thuis (0800-2000).",
    vocab: [{ nl: "huiselijk geweld", ru: "домашнее насилие" }, { nl: "anoniem", ru: "анонимно" }]
  },
  {
    id: "t2_15", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Op 27 april ziet Farid overal mensen in oranje kleding, vlaggen en vrijmarkten op straat.",
    contextRu: "27 апреля Фарид видит повсюду людей в оранжевой одежде, флаги и уличные барахолки (vrijmarkten).",
    questionNl: "Welke nationale feestdag wordt op 27 april gevierd?",
    questionRu: "Какой национальный праздник отмечают 27 апреля?",
    options: [
      { nl: "Bevrijdingsdag.", ru: "День освобождения." },
      { nl: "Koningsdag.", ru: "День короля." },
      { nl: "Prinsjesdag.", ru: "День принцев." }
    ],
    correct: 1,
    explainNl: "Op 27 april (of 26 april als 27 april een zondag is) viert Nederland Koningsdag. De nationale kleur is oranje (van het koningshuis Oranje-Nassau).",
    explainRu: "27 апреля — Koningsdag, день рождения короля Виллема-Александра (цвет праздника — оранжевый, от династии Оранских).",
    vocab: [{ nl: "de vrijmarkt", ru: "уличная ярмарка в День короля" }]
  },
  {
    id: "t2_16", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Mei wil in een volle trein haar koffer op de stoel naast zich zetten terwijl andere reizigers moeten staan.",
    contextRu: "Мей хочет поставить чемодан на свободное кресло рядом в полном поезде, пока другие пассажиры стоят.",
    questionNl: "Wat wordt verwacht in het openbaar vervoer?",
    questionRu: "Как принято вести себя в общественном транспорте?",
    options: [
      { nl: "De stoel vrijmaken voor medereizigers en een koffer op schoot of in het bagagerek zetten.", ru: "Освободить место для пассажиров, а чемодан убрать на полку или к себе." },
      { nl: "De tas laten staan, want wie het eerst komt mag twee stoelen gebruiken.", ru: "Оставить сумку — кто первый сел, может занять два места." },
      { nl: "Alleen opstaan voor mensen met een eerste klas kaartje.", ru: "Уступать место только пассажирам первого класса." }
    ],
    correct: 0,
    explainNl: "Zitplaatsen zijn voor reizigers, niet voor tassen. Ook is het beleefd om op te staan voor ouderen, zwangere vrouwen of mensen die slecht ter been zijn.",
    explainRu: "Места предназначены для пассажиров, а не для сумок; также принято уступать места пожилым, беременным и людям с ограниченной подвижностью.",
    vocab: [{ nl: "het openbaar vervoer (OV)", ru: "общественный транспорт" }]
  },
  {
    id: "t2_17", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Jamal fietst naar zijn werk in het donker in november. Zijn voor- en achterlicht zijn kapot.",
    contextRu: "Джамал едет на работу на велосипеде в темноте в ноябре. Его передний и задний фонари сломаны.",
    questionNl: "Wat riskeert Jamal volgens de Nederlandse verkeersregels?",
    questionRu: "Чем рискует Джамал по правилам дорожного движения Нидерландов?",
    options: [
      { nl: "Niets, want op fietspaden brandt er meestal straatverlichting.", ru: "Ничем, ведь на велодорожках обычно горят уличные фонари." },
      { nl: "Een boete van de politie én gevaar, want fietslicht is verplicht.", ru: "Штрафом от полиции и опасностью, так как велофары обязательны." },
      { nl: "Alleen een mondelinge waarschuwing als hij een fietshelm draagt.", ru: "Только устным предупреждением, если на нём надет велошлем." }
    ],
    correct: 1,
    explainNl: "In het donker en bij slecht zicht moet elke fiets goed werkende witte/gele verlichting voor en rode verlichting achter hebben. Ook vasthouden van een telefoon op de fiets is verboden.",
    explainRu: "В темноте на велосипеде обязательны передний белый/жёлтый и задний красный фонари (штраф €75 + €9 адм. сбор). Также запрещено держать телефон в руке во время езды на велосипеде!",
    vocab: [{ nl: "de fietsverlichting", ru: "освещение велосипеда" }, { nl: "de verkeersregels", ru: "ПДД" }]
  },
  {
    id: "t2_18", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Een Nederlandse vriendin van Yasmin zegt: 'Kom je volgende week woensdagavond koffie drinken?'",
    contextRu: "Голландская подруга Ясмин спрашивает: «Придёшь на следующей неделе в среду вечером попить кофе?»",
    questionNl: "Waarom plant de vriendin dit een week vooruit?",
    questionRu: "Почему подруга планирует встречу за неделю вперёд?",
    options: [
      { nl: "Omdat zij Yasmin eigenlijk liever niet meer wil zien.", ru: "Потому что она на самом деле больше не хочет видеться с Ясмин." },
      { nl: "Veel Nederlanders gebruiken een agenda en plannen bezoek vooraf.", ru: "Многие голландцы ведут ежедневник и планируют визиты заранее." },
      { nl: "Omdat het in Nederland onbeleefd is om op woensdag koffie te drinken.", ru: "Потому что в Нидерландах не принято пить кофе по средам." }
    ],
    correct: 1,
    explainNl: "De agenda-cultuur is sterk in Nederland: afspraken met vrienden en familie worden vaak dagen of weken vooruit gepland.",
    explainRu: "«Культура ежедневника» (agendacultuur) — норма в Нидерландах: визиты почти всегда планируют заранее, а не приходят без звонка.",
    vocab: [{ nl: "de agenda", ru: "ежедневник / календарь" }, { nl: "onaangekondigd", ru: "без предупреждения" }]
  },
  {
    id: "t2_19", theme: 2, visual: "normen_samen", isNew2025: true,
    contextNl: "Op school zegt een leerling dat hij niet naar een vrouwelijke docent wil luisteren of met haar wil samenwerken vanwege zijn overtuiging.",
    contextRu: "В школе ученик говорит, что не хочет слушать женщину-учителя или работать с ней из-за своих убеждений.",
    questionNl: "Wat is het uitgangspunt in Nederlandse openbare instellingen en scholen?",
    questionRu: "Каков основной принцип в нидерландских школах и госучреждениях?",
    options: [
      { nl: "Mannen en vrouwen zijn gelijk; weigeren om met een vrouw te werken mag niet.", ru: "Мужчины и женщины равны; отказывать женщине в уважении или работе нельзя." },
      { nl: "De school moet altijd een mannelijke docent regelen voor deze leerling.", ru: "Школа обязана всегда предоставить мужчину-учителя для такого ученика." },
      { nl: "Alleen leerlingen ouder dan 18 jaar hoeven vrouwelijke docenten te respecteren.", ru: "Только ученики старше 18 лет обязаны уважать женщин-учителей." }
    ],
    correct: 0,
    explainNl: "Gelijkwaardigheid tussen mannen en vrouwen is een kernwaarde van de Nederlandse samenleving en Grondwet. Iedereen moet vrouwelijke docenten, artsen en ambtenaren gelijk respecteren.",
    explainRu: "KNM 2025/2026: равноправие полов — базовая конституционная норма. Отказываться от общения/подчинения женщине-врачу, учителю или чиновнику недопустимо.",
    vocab: [{ nl: "de kernwaarde", ru: "базовая ценность" }]
  },
  {
    id: "t2_20", theme: 2, visual: "normen_samen", isNew2025: false,
    contextNl: "Een nieuwe buurman verhuist naar een flat. Hij wil een groot verjaardagsfeest geven op vrijdagavond tot 01.00 uur.",
    contextRu: "Новый сосед переехал в многоквартирный дом. Он хочет устроить большой праздник в пятницу вечером до 01:00 ночи.",
    questionNl: "Wat is de beste manier om burenoverlast te voorkomen?",
    questionRu: "Как лучше всего избежать конфликта с соседями?",
    options: [
      { nl: "Niets zeggen, want op vrijdagavond mag muziek altijd heel hard staan.", ru: "Ничего не говорить, ведь в пятницу вечером громкая музыка разрешена." },
      { nl: "De buren vooraf waarschuwen en na 22.00 uur het volume zachter zetten.", ru: "Заранее предупредить соседей и после 22:00 сделать музыку тише." },
      { nl: "Eerst de politie bellen om een schriftelijke vergunning aan te vragen.", ru: "Сначала позвонить в полицию за письменным разрешением на праздник." }
    ],
    correct: 1,
    explainNl: "Het is netjes om buren vooraf een briefje te sturen als u een feestje geeft, maar ook dan geldt: houd rekening met de nachtrust vanaf 22.00 uur.",
    explainRu: "Принято заранее повесить записку или предупредить соседей, но и это не даёт права шуметь всю ночь — после 22:00 звук нужно приглушить.",
    vocab: [{ nl: "de nachtrust", ru: "ночной покой" }, { nl: "rekening houden met", ru: "учитывать (интересы других)" }]
  },

  // ===================== THEMA 3: WONEN (20 vragen) =====================
  {
    id: "t3_01", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Dina huurt een sociale huurwoning. De cv-ketel (verwarming) gaat kapot in de winter en het huis is ijskoud.",
    contextRu: "Дина снимает социальное жильё. Зимой ломается газовый котёл (cv-ketel), и в квартире ледяной холод.",
    questionNl: "Wie is verantwoordelijk voor de reparatie van de cv-ketel?",
    questionRu: "Кто отвечает за ремонт котла отопления (cv-ketel)?",
    options: [
      { nl: "Dina zelf, want zij gebruikt de verwarming.", ru: "Сама Дина, так как она пользуется отоплением." },
      { nl: "De verhuurder (woningcorporatie), want dit is groot onderhoud.", ru: "Арендодатель (жилищная корпорация), так как это крупный ремонт." },
      { nl: "De gemeente betaalt alle kapotte apparaten in huurhuizen.", ru: "Муниципалитет оплачивает все поломки в съёмном жилье." }
    ],
    correct: 1,
    explainNl: "Groot onderhoud (zoals dak, buitenkozijnen en cv-ketel) is voor de verhuurder. Klein dagelijks onderhoud (lampen, kraanleertje, binnen schilderen) is voor de huurder.",
    explainRu: "Крупный ремонт (крыша, котёл, наружные трубы и окна) оплачивает арендодатель (verhuurder). Мелкий ремонт (лампочки, прокладки, покраска внутри) — арендатор.",
    vocab: [{ nl: "de verhuurder", ru: "арендодатель" }, { nl: "groot onderhoud", ru: "капитальный/крупный ремонт" }]
  },
  {
    id: "t3_02", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "De bovenbuurman van Marco draait elke nacht om 02.00 uur keiharde muziek. Marco kan al weken niet slapen.",
    contextRu: "Сосед сверху у Марко каждую ночь в 02:00 включает очень громкую музыку. Марко не может спать уже несколько недель.",
    questionNl: "Wat moet Marco als EERSTE stap doen?",
    questionRu: "Что Марко должен сделать в ПЕРВУЮ очередь?",
    options: [
      { nl: "Direct alarmnummer 112 bellen zodat de politie direct komt.", ru: "Сразу позвонить на экстренный номер 112, чтобы приехала полиция." },
      { nl: "Op een rustig moment zelf met de buurman praten over het geluid.", ru: "В спокойный момент самому поговорить с соседом о шуме." },
      { nl: "Stoppen met het betalen van de huur tot de buurman verhuist.", ru: "Перестать платить за аренду, пока шумный сосед не съедет." }
    ],
    correct: 1,
    explainNl: "Bij burenoverlast praat u altijd eerst zelf rustig met de buren. Helpt dat niet? Dan schakelt u buurtbemiddeling, de woningcorporatie of de wijkagent (0900-8844) in.",
    explainRu: "Классический вопрос DUO: первый шаг при шуме — спокойно поговорить с соседом. Не помогло → buurtbemiddeling / woningcorporatie / полиция (0900-8844, НЕ 112).",
    vocab: [{ nl: "buurtbemiddeling", ru: "медиация между соседями" }, { nl: "de wijkagent", ru: "участковый полицейский" }]
  },
  {
    id: "t3_03", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Amina heeft een laag inkomen en huurt een zelfstandige sociale huurwoning. De huur is hoog vergeleken met haar inkomen.",
    contextRu: "У Амины низкий доход, и она снимает отдельную социальную квартиру. Аренда высока по отношению к её доходу.",
    questionNl: "Waar kan Amina financiële steun (huurtoeslag) aanvragen?",
    questionRu: "Где Амина может оформить жилищную субсидию (huurtoeslag)?",
    options: [
      { nl: "Bij de Belastingdienst.", ru: "В налоговой службе (Belastingdienst)." },
      { nl: "Bij zijn of haar bank.", ru: "В своём банке." },
      { nl: "Bij de woningcorporatie.", ru: "В жилищной корпорации." }
    ],
    correct: 0,
    explainNl: "Huurtoeslag vraagt u aan bij de Belastingdienst (Dienst Toeslagen) als u een zelfstandige woning huurt en uw inkomen en vermogen niet te hoog zijn. Sinds 2026 is de harde maximale huurgrens vervallen (boven de maximale rekenhuur krijgt u echter geen extra toeslag).",
    explainRu: "Huurtoeslag оформляется в Belastingdienst (Dienst Toeslagen) через DigiD для отдельного жилья при невысоком доходе и сбережениях. С 2026 года жёсткий потолок аренды отменён, но субсидия рассчитывается только до расчётного лимита (rekenhuur, €932,93 для 21+).",
    vocab: [{ nl: "de huurtoeslag", ru: "субсидия на аренду" }, { nl: "zelfstandige woning", ru: "отдельная квартира" }]
  },
  {
    id: "t3_04", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Rami koopt een nieuwe bank en wil zijn oude kapotte bank weggooien.",
    contextRu: "Рами покупает новый диван и хочет выбросить старый сломанный диван.",
    questionNl: "Wat moet Rami met de oude bank doen?",
    questionRu: "Что Рами должен сделать со старым диваном?",
    options: [
      { nl: "Naast de gewone vuilniscontainer op de stoep achterlaten.", ru: "Оставить рядом с обычным мусорным контейнером на тротуаре." },
      { nl: "Naar de milieustraat brengen of laten ophalen als grofvuil.", ru: "Отвезти на milieustraat или заказать вывоз grofvuil." },
      { nl: "In het park of langs de snelweg zetten voor de gemeente.", ru: "Выставить в парке или вдоль трассы, чтобы забрал муниципалитет." }
    ],
    correct: 1,
    explainNl: "Groot afval (grofvuil) mag u niet zomaar naast een container zetten; daar staat een hoge boete op. Breng het naar de milieustraat of maak een grofvuil-afspraak bij de gemeente.",
    explainRu: "Крупногабаритный мусор (grofvuil) нельзя бросать у контейнеров — это штраф. Его везут на milieustraat или заказывают вывоз через gemeente (а хорошую мебель отдают в kringloopwinkel).",
    vocab: [{ nl: "de milieustraat", ru: "пункт приёма вторсырья/мусора" }, { nl: "de kringloopwinkel", ru: "комиссионный магазин" }]
  },
  {
    id: "t3_05", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Het zoontje van Olga schopt per ongeluk een voetbal door het raam van de buren. De reparatie kost € 450.",
    contextRu: "Сын Ольги случайно разбивает футбольным мячом окно соседей. Ремонт стоит €450.",
    questionNl: "Welke verzekering vergoedt meestal deze schade aan anderen?",
    questionRu: "Какая страховка обычно покрывает такой ущерб, причинённый другим людям?",
    options: [
      { nl: "De basiszorgverzekering van haar eigen dochter.", ru: "Базовая медицинская страховка её дочери." },
      { nl: "De aansprakelijkheidsverzekering (AVP / WA).", ru: "Страховка гражданской ответственности (AVP / WA)." },
      { nl: "De opstalverzekering voor het dak van de woning.", ru: "Страховка конструкции здания (opstalverzekering)." }
    ],
    correct: 1,
    explainNl: "Een aansprakelijkheidsverzekering (AVP/WA) vergoedt schade die u, uw kinderen of huisdieren per ongeluk bij iemand anders veroorzaken. Niet verplicht, maar wel sterk aangeraden.",
    explainRu: "Aansprakelijkheidsverzekering (AVP/WA) покрывает случайный ущерб третьим лицам и их имуществу (очень важна в Нидерландах, хотя юридически не обязательна для пешеходов).",
    vocab: [{ nl: "de schade", ru: "ущерб" }, { nl: "aansprakelijkheidsverzekering", ru: "страховка ответственности (WA)" }]
  },
  {
    id: "t3_06", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Er breekt brand uit in de keuken van Tarek. Al zijn meubels, kleding en televisie gaan verloren in zijn huurappartement.",
    contextRu: "На кухне Тарека случается пожар. Вся его мебель, одежда и телевизор в съёмной квартире сгорели.",
    questionNl: "Welke verzekering vergoedt de spullen in huis (meubels, kleding, apparaten)?",
    questionRu: "Какая страховка возмещает ущерб личным вещам внутри квартиры?",
    options: [
      { nl: "De inboedelverzekering.", ru: "Страховка домашнего имущества (inboedelverzekering)." },
      { nl: "De opstalverzekering.", ru: "Страховка конструкции здания (opstalverzekering)." },
      { nl: "De reisverzekering.", ru: "Туристическая страховка." }
    ],
    correct: 0,
    explainNl: "De inboedelverzekering verzekert alle losse spullen in uw huis (meubels, kleding, elektronica). De opstalverzekering is voor het gebouw zelf (voor woningeigenaren/verhuurders).",
    explainRu: "Запомните разницу: inboedel = вещи внутри (для арендаторов и владельцев), opstal = стены и крыша самого здания (для владельцев).",
    vocab: [{ nl: "de inboedel", ru: "имущество внутри дома" }, { nl: "de opstal", ru: "само здание / конструкция" }]
  },
  {
    id: "t3_07", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Sonia verhuist op 1 oktober naar een appartement in een andere stad.",
    contextRu: "Соня переезжает 1 октября в квартиру в другом городе.",
    questionNl: "Wanneer moet Sonia haar nieuwe adres uiterlijk doorgeven aan de nieuwe gemeente?",
    questionRu: "В какой срок Соня обязана сообщить новый адрес в новый муниципалитет?",
    options: [
      { nl: "Binnen één jaar na de officiële verhuisdatum.", ru: "В течение одного года после официальной даты переезда." },
      { nl: "Vanaf 4 weken vóór tot 5 dagen ná de verhuizing.", ru: "За 4 недели до и не позднее 5 дней после переезда." },
      { nl: "Alleen als zij een eigen koopwoning heeft gekocht.", ru: "Только если она купила собственное жильё." }
    ],
    correct: 1,
    explainNl: "Een verhuizing moet u tussen 4 weken vóór en maximaal 5 dagen ná de verhuisdatum melden bij uw nieuwe gemeente (vaak online met DigiD).",
    explainRu: "О переезде нужно уведомить новый gemeente не ранее чем за 4 недели до и не позднее 5 дней после переезда (обычно онлайн с DigiD). Старый gemeente уведомится автоматически.",
    vocab: [{ nl: "verhuizen", ru: "переезжать" }, { nl: "doorgeven", ru: "сообщить / передать данные" }]
  },
  {
    id: "t3_08", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "De verhuurder van Kemal verhoogt de huur ineens met € 250 per maand, veel meer dan wettelijk mag. De verhuurder wil niet praten.",
    contextRu: "Арендодатель Кемаля внезапно повышает аренду на €250 в месяц — намного больше разрешённого законом. Обсуждать это он отказывается.",
    questionNl: "Welke onafhankelijke instantie kan de huurprijs toetsen en een uitspraak doen?",
    questionRu: "Какая независимая организация проверяет законность арендной платы и выносит решение?",
    options: [
      { nl: "De Huurcommissie.", ru: "Комиссия по аренде (Huurcommissie)." },
      { nl: "De Kamer van Koophandel.", ru: "Торговая палата (KvK)." },
      { nl: "De GGD.", ru: "Муниципальная служба здравоохранения GGD." }
    ],
    correct: 0,
    explainNl: "De Huurcommissie is een onafhankelijke organisatie die geschillen tussen huurders en verhuurders over huurprijs, servicekosten en onderhoud beoordeelt.",
    explainRu: "Huurcommissie — официальный независимый орган по спорам между арендатором и арендодателем (цена аренды, коммунальные servicekosten, плесень/ремонт).",
    vocab: [{ nl: "de Huurcommissie", ru: "комиссия по арендным спорам" }, { nl: "de huurverhoging", ru: "повышение аренды" }]
  },
  {
    id: "t3_09", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Leila woont in een huurwoning en wil haar huis goed ventileren om schimmel (vocht) in de badkamer te voorkomen.",
    contextRu: "Лейла живёт в съёмной квартире и хочет предотвратить появление плесени в ванной.",
    questionNl: "Wat is de beste manier om schimmel en vocht in een Nederlands huis te voorkomen?",
    questionRu: "Как лучше всего предотвращать сырость и плесень в доме в Нидерландах?",
    options: [
      { nl: "Alle ramen en ventilatieroosters altijd helemaal dichthouden.", ru: "Всегда держать все окна и вентиляционные клапаны закрытыми." },
      { nl: "Dagelijks ventileren en het huis voldoende verwarmen.", ru: "Ежедневно проветривать дом и достаточно его отапливать." },
      { nl: "De verwarming in de winter nooit hoger dan 10 graden zetten.", ru: "Зимой никогда не включать отопление выше 10 градусов." }
    ],
    correct: 1,
    explainNl: "In het vochtige Nederlandse klimaat voorkomt u schimmel door elke dag te ventileren én het huis niet te koud te laten worden.",
    explainRu: "Во влажном климате Нидерландов проветривание (ventilatieroosters открыты) + умеренный обогрев (не ниже ~15°C) защищают от плесени (schimmel).",
    vocab: [{ nl: "ventileren", ru: "проветривать" }, { nl: "de schimmel", ru: "плесень" }]
  },
  {
    id: "t3_10", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Mateo heeft in zijn keuken een groene container/bak met de letters 'GFT'.",
    contextRu: "У Матео есть зелёный мусорный бак с буквами «GFT».",
    questionNl: "Welk afval hoort in de GFT-bak?",
    questionRu: "Какой мусор нужно выбрасывать в бак GFT?",
    options: [
      { nl: "Lege glazen flessen, potten en oud metaal.", ru: "Пустые стеклянные бутылки, банки и старый металл." },
      { nl: "Groente-, fruit- en tuinafval en etensresten.", ru: "Овощные, фруктовые, садовые отходы и остатки еды." },
      { nl: "Lege batterijen, spaarlampen en verfblikken.", ru: "Старые батарейки, лампочки и банки из-под краски." }
    ],
    correct: 1,
    explainNl: "GFT staat voor Groente-, Fruit- en Tuinafval (organisch afval). Batterijen en verf zijn klein chemisch afval (KCA) en horen apart ingeleverd te worden.",
    explainRu: "GFT = Groente-, Fruit- en Tuinafval (органический мусор). Батарейки и краска — химические отходы (KCA), их сдают отдельно в магазинах или на milieustraat.",
    vocab: [{ nl: "GFT-afval", ru: "органические отходы" }, { nl: "klein chemisch afval", ru: "опасные бытовые отходы" }]
  },
  {
    id: "t3_11", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Nabil ruikt plotseling een sterke gaslucht in zijn woning.",
    contextRu: "Набиль внезапно чувствует сильный запах газа в своей квартире.",
    questionNl: "Wat moet Nabil direct doen?",
    questionRu: "Что Набиль должен сделать немедленно?",
    options: [
      { nl: "Eerst het licht aandoen om rustig te zoeken waar het lek zit.", ru: "Сначала включить свет, чтобы спокойно найти место утечки." },
      { nl: "Geen licht of vuur gebruiken, ramen openen, naar buiten en 0800-9009 bellen.", ru: "Не трогать свет и огонь, открыть окна, выйти наружу и позвонить 0800-9009." },
      { nl: "Wachten tot morgenochtend en dan een e-mail sturen naar de verhuurder.", ru: "Подождать до утра и написать письмо арендодателю по почте." }
    ],
    correct: 1,
    explainNl: "Bij een gaslek kan één vonk (zelfs een lichtschakelaar) een explosie veroorzaken. Open ramen, sluit indien veilig de hoofdkraan, ga naar buiten en bel het Nationaal Storingsnummer Gas en Stroom (0800-9009) of 112.",
    explainRu: "При запахе газа нельзя включать свет/огонь (искра вызывает взрыв). Выйти наружу и позвонить на горячую линию аварий газа/света 0800-9009 или 112.",
    vocab: [{ nl: "het gaslek", ru: "утечка газа" }, { nl: "de hoofdkraan", ru: "главный вентиль" }]
  },
  {
    id: "t3_12", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Hajar woont in een huurwoning met twee verdiepingen. Er hangt nergens een rookmelder.",
    contextRu: "Хаджар живёт в двухэтажном съёмном доме. В доме нет ни одного датчика дыма.",
    questionNl: "Wat zegt de Nederlandse wet over rookmelders in woningen?",
    questionRu: "Что говорит закон Нидерландов о датчиках дыма (rookmelders)?",
    options: [
      { nl: "Op elke woonverdieping is een werkende rookmelder wettelijk verplicht.", ru: "На каждом жилом этаже по закону обязан быть исправный датчик дыма." },
      { nl: "Rookmelders zijn alleen verplicht in scholen en ziekenhuizen.", ru: "Датчики дыма обязательны только в школах и больницах." },
      { nl: "Alleen koopwoningen hoeven een rookmelder te hebben.", ru: "Датчики обязательны только в собственном жилье." }
    ],
    correct: 0,
    explainNl: "Sinds 1 juli 2022 is een rookmelder verplicht op elke verdieping met een woonruimte in álle woningen in Nederland. De verhuurder moet deze plaatsen.",
    explainRu: "С 1 июля 2022 года датчик дыма (rookmelder) обязателен на каждом жилом этаже в каждом доме в Нидерландах; в съёмном жилье его устанавливает арендодатель.",
    vocab: [{ nl: "de rookmelder", ru: "датчик дыма" }]
  },
  {
    id: "t3_13", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Zainab wil haar sociale huurwoning tijdelijk doorverhuren (onderverhuren) aan een vriendin terwijl zij zelf drie maanden in het buitenland is, zonder het aan de woningcorporatie te vragen.",
    contextRu: "Зайнаб хочет тайно сдать свою социальную квартиру в субаренду подруге на 3 месяца, пока сама будет за границей.",
    questionNl: "Is onderverhuren zonder toestemming toegestaan?",
    questionRu: "Разрешена ли субаренда без согласия арендодателя?",
    options: [
      { nl: "Ja, zolang de huur elke maand maar op tijd betaald wordt.", ru: "Да, если аренда каждый месяц оплачивается вовремя." },
      { nl: "Nee, illegale onderhuur is verboden; ze kan de woning verliezen.", ru: "Нет, незаконная субаренда запрещена; она может потерять квартиру." },
      { nl: "Ja, zolang de onderhuur korter duurt dan zes maanden.", ru: "Да, если срок субаренды короче шести месяцев." }
    ],
    correct: 1,
    explainNl: "Onderverhuren zonder schriftelijke toestemming van de verhuurder is verboden (woonfraude). De verhuurder kan het contract laten ontbinden.",
    explainRu: "Субаренда (onderverhuur) без письменного разрешения арендодателя — нарушение (woonfraude), ведущее к выселению и штрафу.",
    vocab: [{ nl: "onderverhuren", ru: "сдавать в субаренду" }, { nl: "woonfraude", ru: "жилищное мошенничество" }]
  },
  {
    id: "t3_14", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Victor wil over drie jaar een sociale huurwoning vinden in Utrecht.",
    contextRu: "Виктор хочет через три года найти социальную квартиру в Утрехте.",
    questionNl: "Wat moet Victor nu alvast doen?",
    questionRu: "Что Виктор должен сделать уже сейчас?",
    options: [
      { nl: "Zich snel inschrijven bij de woningcorporatie voor wachttijd.", ru: "Как можно скорее встать в очередь в woningcorporatie." },
      { nl: "Wachten tot hij de sleutel wil hebben en dan direct bellen.", ru: "Подождать, когда понадобится жильё, и тогда позвонить." },
      { nl: "Een verzoek sturen aan de Belastingdienst voor een huurwoning.", ru: "Отправить запрос на социальную квартиру в налоговую службу." }
    ],
    correct: 0,
    explainNl: "In Nederland zijn lange wachtlijsten voor sociale huurwoningen. Hoe eerder u zich inschrijft (vanaf 18 jaar), hoe meer inschrijfduur u opbouwt.",
    explainRu: "Очереди на социальное жильё в Нидерландах составляют годы — регистрироваться (inschrijven als woningzoekende) нужно сразу с 18 лет.",
    vocab: [{ nl: "de wachtlijst", ru: "очередь ожидания" }, { nl: "de inschrijfduur", ru: "срок стояния в очереди" }]
  },
  {
    id: "t3_15", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Mevrouw Jansma koopt haar eerste huis in Nederland. Ze heeft niet genoeg spaargeld om € 350.000 in één keer te betalen.",
    contextRu: "Госпожа Янсма покупает свой первый дом в Нидерландах. У неё нет €350 000 наличными сразу.",
    questionNl: "Hoe financieren de meeste mensen in Nederland een koopwoning?",
    questionRu: "Как большинство людей в Нидерландах финансирует покупку жилья?",
    options: [
      { nl: "Met een hypotheek bij een bank, via de notaris.", ru: "С помощью ипотеки в банке, через нотариуса." },
      { nl: "Met maandelijkse huurtoeslag van de Belastingdienst.", ru: "С помощью ежемесячной huurtoeslag от налоговой." },
      { nl: "Met een langdurige uitkering van het UWV.", ru: "С помощью долгосрочного пособия от UWV." }
    ],
    correct: 0,
    explainNl: "Een hypotheek is een lening speciaal voor het kopen van een woning. De overdracht en hypotheekakte worden officieel getekend bij de notaris.",
    explainRu: "Покупка дома оформляется через ипотеку (hypotheek) и обязательно заверяется у нотариуса (notaris).",
    vocab: [{ nl: "de hypotheek", ru: "ипотека" }, { nl: "de notaris", ru: "нотариус" }]
  },
  {
    id: "t3_16", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "De familie Bakker ontvangt in februari een aanslag van de gemeente voor afvalstoffenheffing en rioolheffing.",
    contextRu: "Семья Баккер получает в феврале счёт от муниципалитета за afvalstoffenheffing и rioolheffing.",
    questionNl: "Wat zijn deze gemeentelijke belastingen?",
    questionRu: "Что это за муниципальные налоги?",
    options: [
      { nl: "Belastingen voor afval en riolering; kwijtschelding is soms mogelijk.", ru: "Налоги за вывоз мусора и канализацию; иногда возможно освобождение." },
      { nl: "Een boete omdat het gezin te veel drinkwater heeft verbruikt.", ru: "Штраф за то, что семья израсходовала слишком много воды." },
      { nl: "Vrijwillige donaties voor sportclubs en feesten in de gemeente.", ru: "Добровольные взносы на спортклубы и праздники в муниципалитете." }
    ],
    correct: 0,
    explainNl: "Alle huishoudens betalen gemeentelijke belastingen (afval, riool) en waterschapsbelasting. Mensen op bijstandsniveau kunnen bij de gemeente kwijtschelding aanvragen.",
    explainRu: "Каждый год домохозяйства платят муниципальные налоги (вывоз мусора, канализация) и налог waterschap. При минимальном доходе можно подать на kwijtschelding (списание налога).",
    vocab: [{ nl: "kwijtschelding", ru: "освобождение от уплаты налога" }, { nl: "afvalstoffenheffing", ru: "налог на вывоз мусора" }]
  },
  {
    id: "t3_17", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Anas krijgt de sleutels van zijn eerste huurhuis. Hij moet zelf contracten afsluiten voor energie en water.",
    contextRu: "Анас получает ключи от своего первого съёмного дома. Ему нужно самому подключить энергию и воду.",
    questionNl: "Waar moet Anas opletten bij het afsluiten van gas, elektriciteit en water?",
    questionRu: "Что нужно знать Анасу при подключении газа, электричества и воды?",
    options: [
      { nl: "Energieleverancier kiest hij zelf; het waterbedrijf ligt vast.", ru: "Поставщика энергии он выбирает сам; поставщик воды фиксирован." },
      { nl: "De gemeente levert gratis elektriciteit aan alle nieuwe huurders.", ru: "Муниципалитет бесплатно поставляет электричество всем арендаторам." },
      { nl: "Alleen eigenaren van een koopwoning betalen zelf voor water en gas.", ru: "Только владельцы своего жилья платят за воду и газ самостоятельно." }
    ],
    correct: 0,
    explainNl: "Op de vrije energiemarkt kiest u zelf een leverancier voor gas en elektriciteit (en noteert u de meterstanden bij intrek). Drinkwater komt altijd van het regionale waterbedrijf.",
    explainRu: "Поставщика электричества/газа выбирают сами (и фиксируют показания счётчиков — meterstanden при въезде). Поставщик воды (напр. Waternet, Vitens) в регионе один.",
    vocab: [{ nl: "de energieleverancier", ru: "поставщик энергии" }, { nl: "de meterstand", ru: "показание счётчика" }]
  },
  {
    id: "t3_18", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Nadia betaalt elke maand een voorschot aan haar energieleverancier. Aan het einde van het jaar krijgt ze de jaarafrekening.",
    contextRu: "Надя каждый месяц платит аванс (voorschot) поставщику энергии. В конце года приходит годовой перерасчёт (jaarafrekening).",
    questionNl: "Wat betekent het als Nadia minder energie heeft gebruikt dan geschat?",
    questionRu: "Что произойдёт, если Надя потребила меньше энергии, чем планировалось?",
    options: [
      { nl: "Zij krijgt het te veel betaalde bedrag terug van de leverancier.", ru: "Поставщик энергии вернёт ей переплаченную сумму." },
      { nl: "Zij raakt het extra betaalde geld aan het einde van het jaar kwijt.", ru: "Переплаченные деньги сгорают в конце расчётного года." },
      { nl: "Zij moet een boete betalen omdat ze minder energie verbruikte.", ru: "Она платит штраф за слишком низкое потребление энергии." }
    ],
    correct: 0,
    explainNl: "Op de jaarafrekening wordt uw werkelijke verbruik vergeleken met uw maandelijkse voorschotten: gebruikte u minder, dan krijgt u geld terug; gebruikte u meer, dan moet u bijbetalen.",
    explainRu: "В годовом расчёте (jaarafrekening) сверяют реальный расход с авансами: если потратили меньше — вам вернут разницу, если больше — придётся доплатить.",
    vocab: [{ nl: "het voorschot", ru: "ежемесячный авансовый платёж" }, { nl: "de jaarafrekening", ru: "годовой перерасчёт" }]
  },
  {
    id: "t3_19", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "Karel wil zijn huurcontract opzeggen omdat hij gaat samenwonen met zijn partner.",
    contextRu: "Карел хочет расторгнуть договор аренды, потому что переезжает жить к партнёру.",
    questionNl: "Hoeveel tijd van tevoren moet een huurder de huur meestal schriftelijk opzeggen?",
    questionRu: "За какой срок арендатор обычно обязан письменно предупредить о выезде?",
    options: [
      { nl: "Minimaal één kalendermaand van tevoren.", ru: "Минимум за один календарный месяц." },
      { nl: "Op dezelfde dag dat hij de sleutel inlevert.", ru: "В тот же день, когда он сдаёт ключи." },
      { nl: "Minimaal één volledig jaar van tevoren.", ru: "Минимум за один полный год заранее." }
    ],
    correct: 0,
    explainNl: "Als u per maand huur betaalt, is de opzegtermijn voor de huurder in Nederland normaal één maand. Zeg altijd schriftelijk (brief of e-mail/portaal) op.",
    explainRu: "При помесячной оплате арендатор обязан письменно уведомить за 1 месяц (opzegtermijn).",
    vocab: [{ nl: "de opzegtermijn", ru: "срок предупреждения о расторжении" }]
  },
  {
    id: "t3_20", theme: 3, visual: "wonen_huis", isNew2025: false,
    contextNl: "In een straat staat een ondergrondse container met de tekst 'PMD'.",
    contextRu: "На улице стоит подземный контейнер с надписью «PMD».",
    questionNl: "Welk afval mag in de PMD-container?",
    questionRu: "Какой мусор бросают в контейнер PMD?",
    options: [
      { nl: "Plastic verpakkingen, blikjes en drinkpakken.", ru: "Пластиковые упаковки, банки и пакеты от напитков." },
      { nl: "Oud papier, kranten, boeken en kartonnen dozen.", ru: "Старую бумагу, газеты, книги и картонные коробки." },
      { nl: "Kapotte pannen, kleine meubels en elektronica.", ru: "Сломанные сковородки, мелкую мебель и электронику." }
    ],
    correct: 0,
    explainNl: "PMD staat voor Plastic verpakkingen, Metalen verpakkingen (zoals frisdrankblikjes) en Drinkpakken (zoals melk- en sappakken).",
    explainRu: "PMD = Plastic (пластик), Metaal (жестяные банки), Drinkpakken (тетрапаки от молока/сока).",
    vocab: [{ nl: "PMD", ru: "пластик, металл и пакеты от напитков" }]
  },

  // ===================== THEMA 4: GEZONDHEID EN GEZONDHEIDSZORG (20 vragen) =====================
  {
    id: "t4_01", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Farah heeft al een week last van pijn in haar knie. Ze wil graag door een specialist in het ziekenhuis worden onderzocht.",
    contextRu: "У Фары уже неделю болит колено. Она хочет, чтобы её осмотрел специалист в больнице.",
    questionNl: "Wat moet Farah eerst doen?",
    questionRu: "Что Фара должна сделать сначала?",
    options: [
      { nl: "Zelf direct een afspraak maken bij de specialist in het ziekenhuis.", ru: "Самой напрямую записаться к специалисту в больницу." },
      { nl: "Eerst naar de huisarts gaan voor onderzoek of een verwijsbrief.", ru: "Сначала пойти к семейному врачу за осмотром или направлением." },
      { nl: "Direct naar de spoedeisende hulp (SEH) van het ziekenhuis rijden.", ru: "Сразу поехать в отделение скорой помощи (SEH) больницы." }
    ],
    correct: 1,
    explainNl: "In Nederland is de huisarts de poortwachter van de zorg. Voor niet-spoedeisende zorg in het ziekenhuis heeft u altijd eerst een verwijsbrief van de huisarts nodig.",
    explainRu: "Золотое правило нидерландской медицины: сначала всегда к huisarts! Без направления (verwijsbrief) к специалисту в больницу не примут (или страховка не оплатит).",
    vocab: [{ nl: "de huisarts", ru: "семейный врач" }, { nl: "de verwijsbrief", ru: "направление к специалисту" }]
  },
  {
    id: "t4_02", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Het is zaterdagavond om 22.30 uur. Het driejarige kind van Samir heeft ineens 40 graden koorts, huilt ontroostbaar en drinkt niet meer. Het is geen direct levensgevaar, maar het kan niet wachten tot maandag.",
    contextRu: "Суббота, 22:30 вечера. У 3-летнего ребёнка Самира внезапно 40°C, он безутешно плачет и не пьёт. Прямой угрозы жизни нет, но ждать до понедельника нельзя.",
    questionNl: "Wie moet Samir bellen?",
    questionRu: "Куда Самир должен позвонить?",
    options: [
      { nl: "De huisartsenpost (HAP) in zijn regio.", ru: "В дежурный пункт семейных врачей (huisartsenpost / HAP)." },
      { nl: "Het consultatiebureau.", ru: "В детскую консультацию (consultatiebureau)." },
      { nl: "De apotheek van zijn woonplaats.", ru: "В местную аптеку." }
    ],
    correct: 0,
    explainNl: "Voor dringende medische hulp 's avonds, 's nachts of in het weekend die niet kan wachten tot de eigen huisarts open is, belt u eerst de huisartsenpost (HAP).",
    explainRu: "Вечером, ночью и в выходные при срочных, но не смертельных случаях сначала ЗВОНЯТ в huisartsenpost (HAP). При угрозе жизни — 112.",
    vocab: [{ nl: "de huisartsenpost (HAP)", ru: "дежурный пункт врачей (вечер/ночь/выходные)" }]
  },
  {
    id: "t4_03", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "De vader van Nadia krijgt plotseling hevige pijn op de borst, transpireert sterk en zakt in elkaar op de grond.",
    contextRu: "У отца Нади внезапно возникает сильная боль в груди, обильный пот, и он падает без сознания.",
    questionNl: "Welk telefoonnummer moet Nadia direct bellen?",
    questionRu: "По какому номеру Надя должна немедленно позвонить?",
    options: [
      { nl: "0900-8844 (geen spoed, wel politie).", ru: "0900-8844 (не экстренная полиция)." },
      { nl: "112 (het landelijke alarmnummer).", ru: "112 (экстренный номер спасения)." },
      { nl: "Het nummer van haar zorgverzekeraar.", ru: "Номер своей страховой компании." }
    ],
    correct: 1,
    explainNl: "Bij een mogelijk levensbedreigende situatie (zoals hartklachten, bewusteloosheid, ernstig ongeluk of brand) belt u altijd direct 112.",
    explainRu: "При угрозе жизни (потеря сознания, боль в груди, сильное кровотечение, пожар, преступление прямо сейчас) — всегда немедленно 112!",
    vocab: [{ nl: "levensbedreigend", ru: "угрожающий жизни" }, { nl: "de ambulance", ru: "скорая помощь" }]
  },
  {
    id: "t4_04", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Marek gaat drie keer per jaar naar zijn huisarts vanwege rugpijn. Hij is bang dat hij zijn hele eigen risico (€ 385) moet betalen voor deze bezoeken.",
    contextRu: "Марек три раза в год ходит к семейному врачу из-за боли в спине. Он боится, что за эти визиты с него спишут весь eigen risico (€385).",
    questionNl: "Betaalt Marek eigen risico voor een consult bij de huisarts?",
    questionRu: "Платит ли Марек eigen risico за приём у семейного врача?",
    options: [
      { nl: "Ja, elk bezoek kost € 50 van het verplichte eigen risico.", ru: "Да, каждый визит списывает €50 из обязательного eigen risico." },
      { nl: "Nee, de huisarts valt altijd buiten het eigen risico.", ru: "Нет, визит к семейному врачу не входит в eigen risico." },
      { nl: "Alleen het eerste consult per kalenderjaar is gratis.", ru: "Бесплатен только самый первый приём в календарном году." }
    ],
    correct: 1,
    explainNl: "Huisartsenzorg, verloskundige zorg en zorg voor kinderen onder 18 jaar vallen NIET onder het eigen risico. Bloedonderzoek, medicijnen en ziekenhuisbezoek wél.",
    explainRu: "Важнейший факт для экзамена: визит к huisarts, ведение беременности/родов у акушерки и вся базовая медицина для детей до 18 лет НЕ списываются из eigen risico! А вот анализы крови, лекарства по рецепту и больница — списываются.",
    vocab: [{ nl: "het eigen risico", ru: "собственный риск (франшиза)" }]
  },
  {
    id: "t4_05", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Selma is 26 jaar en heeft alleen een basisverzekering. Ze gaat voor een controle en het vullen van een gaatje naar de tandarts.",
    contextRu: "Сельме 26 лет, у неё только базовая медстраховка. Она идёт к стоматологу на осмотр и лечение кариеса.",
    questionNl: "Wie betaalt deze tandartsrekening?",
    questionRu: "Кто оплачивает этот счёт у стоматолога?",
    options: [
      { nl: "De basisverzekering betaalt alle tandartskosten voor volwassenen.", ru: "Базовая страховка покрывает всех стоматологов для взрослых." },
      { nl: "Selma betaalt zelf; tandarts 18+ zit niet in de basisverzekering.", ru: "Сельма платит сама: стоматолог 18+ не входит в базовую страховку." },
      { nl: "De gemeente betaalt de rekening via de bijzondere bijstand.", ru: "Счёт автоматически оплачивает муниципалитет." }
    ],
    correct: 1,
    explainNl: "Voor kinderen tot 18 jaar wordt de tandarts wél vergoed uit de basisverzekering. Volwassenen (18+) moeten zelf betalen of een aanvullende tandartsverzekering afsluiten.",
    explainRu: "Для детей до 18 лет стоматолог бесплатен по basisverzekering; для взрослых (18+) — только за свой счёт или через aanvullende verzekering.",
    vocab: [{ nl: "de tandarts", ru: "стоматолог" }, { nl: "aanvullende verzekering", ru: "дополнительная страховка" }]
  },
  {
    id: "t4_06", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Ali heeft een dochter van 10 jaar. Hij vraagt zich af of hij voor haar een aparte betaalde zorgverzekering moet afsluiten.",
    contextRu: "У Али дочь 10 лет. Он спрашивает, нужно ли ему покупать отдельную платную медстраховку для дочери.",
    questionNl: "Hoe zijn kinderen onder de 18 jaar in Nederland verzekerd voor zorg?",
    questionRu: "Как застрахованы дети младше 18 лет в Нидерландах?",
    options: [
      { nl: "Ze zijn gratis meeverzekerd bij een ouder zonder eigen risico.", ru: "Они бесплатно вписаны к родителю и не платят eigen risico." },
      { nl: "Ouders betalen vanaf de geboorte de volle maandpremie per kind.", ru: "Родители с рождения платят полный ежемесячный взнос за ребёнка." },
      { nl: "Kinderen hebben pas vanaf hun 12e een zorgverzekering nodig.", ru: "Детям медстраховка нужна только начиная с 12 лет." }
    ],
    correct: 0,
    explainNl: "U moet uw kind binnen 4 maanden na de geboorte (of aankomst in NL) aanmelden bij uw zorgverzekeraar. Tot 18 jaar is de basisverzekering gratis zonder eigen risico.",
    explainRu: "Дети до 18 лет застрахованы бесплатно в полисе одного из родителей (нужно лишь вписать их) и не имеют eigen risico.",
    vocab: [{ nl: "meeverzekerd", ru: "вписан в страховку совместно" }]
  },
  {
    id: "t4_07", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Aisha is zwanger van haar eerste kind. Ze is gezond en heeft geen medische complicaties.",
    contextRu: "Аиша беременна первым ребёнком. Она здорова, осложнений нет.",
    questionNl: "Wie begeleidt in Nederland normaal gesproken een gezonde zwangerschap?",
    questionRu: "Кто в Нидерландах обычно ведёт здоровую беременность?",
    options: [
      { nl: "De verloskundige.", ru: "Акушерка (verloskundige)." },
      { nl: "Een chirurg in het ziekenhuis.", ru: "Хирург в больнице." },
      { nl: "De apotheker in de wijk.", ru: "Аптекарь в районе." }
    ],
    correct: 0,
    explainNl: "Een normale zwangerschap wordt in Nederland begeleid door een verloskundige. Alleen bij medische risico's of complicaties verwijst zij naar de gynaecoloog in het ziekenhuis.",
    explainRu: "Обычную беременность в Нидерландах ведёт verloskundige (акушерка), а к гинекологу в больницу направляют только при медицинских показаниях.",
    vocab: [{ nl: "de verloskundige", ru: "акушерка" }, { nl: "de zwangerschap", ru: "беременность" }]
  },
  {
    id: "t4_08", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "De baby van David en Sara is 2 maanden oud. Ze krijgen een uitnodiging om de baby te laten wegen, meten en vaccineren.",
    contextRu: "Малышу Давида и Сары 2 месяца. Им приходит приглашение взвесить, измерить и привить ребёнка.",
    questionNl: "Welke instelling begeleidt baby's en peuters van 0 tot 4 jaar?",
    questionRu: "Какое учреждение наблюдает малышей от 0 до 4 лет?",
    options: [
      { nl: "Het consultatiebureau.", ru: "Детская консультация (consultatiebureau)." },
      { nl: "Het UWV Werkbedrijf.", ru: "Ведомство по труду UWV." },
      { nl: "De openbare basisschool.", ru: "Начальная школа (basisschool)." }
    ],
    correct: 0,
    explainNl: "Het consultatiebureau controleert gratis de groei en ontwikkeling van kinderen van 0 tot 4 jaar en geeft de gratis (vrijwillige) vaccinaties uit het Rijksvaccinatieprogramma.",
    explainRu: "Consultatiebureau бесплатно следит за развитием детей 0–4 лет и делает прививки (вакцинация в Нидерландах бесплатная и добровольная).",
    vocab: [{ nl: "het consultatiebureau", ru: "детская консультация (0–4 года)" }, { nl: "vaccineren", ru: "делать прививки" }]
  },
  {
    id: "t4_09", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Mehmet heeft lichte hoofdpijn en wil gewoon paracetamol kopen. Zijn vrouw heeft daarentegen antibiotica nodig waarvoor de huisarts een recept heeft geschreven.",
    contextRu: "У Мехмета лёгкая головная боль, и он хочет купить парацетамол. А его жене нужны антибиотики по рецепту от врача.",
    questionNl: "Waar halen zij deze middelen?",
    questionRu: "Где они покупают эти лекарства?",
    options: [
      { nl: "Paracetamol bij de drogist; antibiotica alleen bij de apotheek.", ru: "Парацетамол в drogist; антибиотики только в apotheek." },
      { nl: "Antibiotica zonder recept bij de drogist of de supermarkt.", ru: "Антибиотики без рецепта в drogist или супермаркете." },
      { nl: "Paracetamol alleen op recept in de apotheek van het ziekenhuis.", ru: "Парацетамол только по рецепту в больничной аптеке." }
    ],
    correct: 0,
    explainNl: "Vrij verkrijgbare middelen (zoals paracetamol, pleisters, vitamines) koopt u bij de drogist. Receptplichtige medicijnen (zoals antibiotica) krijgt u alleen bij de apotheek.",
    explainRu: "В Нидерландах антибиотики строго по рецепту в apotheek (врачи назначают их осторожно). Парацетамол и безрецептурные средства продаются в drogist (Kruidvat, Etos) и супермаркетах.",
    vocab: [{ nl: "op recept", ru: "по рецепту" }, { nl: "de drogist", ru: "магазин безрецептурных средств" }]
  },
  {
    id: "t4_10", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "De 20-jarige zoon van meneer Yilmaz is naar de huisarts geweest. Meneer Yilmaz belt de huisarts om te vragen wat zijn zoon precies heeft.",
    contextRu: "20-летний сын господина Йылмаза сходил к семейному врачу. Отец звонит врачу узнать, что именно с его сыном.",
    questionNl: "Mag de huisarts deze medische informatie aan de vader geven?",
    questionRu: "Имеет ли врач право рассказать отцу эту медицинскую информацию?",
    options: [
      { nl: "Ja, ouders mogen altijd het medisch dossier van hun kind inzien.", ru: "Да, родители всегда могут узнать диагноз своего ребёнка." },
      { nl: "Nee, door het beroepsgeheim mag dat niet zonder toestemming.", ru: "Нет, врачебная тайна запрещает это без согласия сына." },
      { nl: "Ja, maar alleen als de vader de maandpremie zelf betaalt.", ru: "Да, но только если отец сам оплачивает его страховку." }
    ],
    correct: 1,
    explainNl: "Artsen hebben medisch beroepsgeheim. Vanaf 16 jaar beslist een jongere zelf over zijn medische behandeling en dossier, en mag een arts niets aan ouders delen zonder toestemming.",
    explainRu: "Врачебная тайна (beroepsgeheim) строга: уже с 16 лет пациент сам распоряжается своей медкартой, и врач не вправе ничего сообщать родителям или супругу без согласия.",
    vocab: [{ nl: "het beroepsgeheim", ru: "врачебная тайна" }, { nl: "het medisch dossier", ru: "медицинская карта" }]
  },
  {
    id: "t4_11", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Hanna heeft psychische klachten: ze slaapt al maanden slecht, voelt zich somber en heeft veel stress.",
    contextRu: "У Ханны психологические трудности: она месяцами плохо спит, чувствует подавленность и сильный стресс.",
    questionNl: "Waar kan Hanna in Nederland het beste als eerste hulp zoeken?",
    questionRu: "Куда Ханне лучше всего обратиться за помощью в первую очередь?",
    options: [
      { nl: "Bij haar huisarts (of de praktijkondersteuner GGZ bij de huisarts).", ru: "К семейному врачу (или к психологу при его практике — POH-GGZ)." },
      { nl: "Psychische klachten worden in Nederland niet behandeld.", ru: "Психологические проблемы в Нидерландах не лечат." },
      { nl: "Direct bij de rechtbank.", ru: "Напрямую в суд." }
    ],
    correct: 0,
    explainNl: "Ook bij psychische problemen (stress, depressie, trauma) gaat u eerst naar de huisarts. Vaak werkt daar een POH-GGZ en zo nodig krijgt u een verwijzing naar een psycholoog (GGZ).",
    explainRu: "С депрессией, тревогой и стрессом также идут сначала к huisarts — при практике есть специалист POH-GGZ (бесплатно, без eigen risico!), а при необходимости дадут направление в GGZ.",
    vocab: [{ nl: "psychische klachten", ru: "психологические жалобы" }, { nl: "GGZ", ru: "служба психического здоровья" }]
  },
  {
    id: "t4_12", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "De 82-jarige oma van Noor woont zelfstandig thuis, maar kan zelf haar huis niet meer schoonmaken en heeft een traplift nodig.",
    contextRu: "82-летняя бабушка Нур живёт одна дома, но уже не может сама убираться и нуждается в подъёмнике на лестнице.",
    questionNl: "Waar kan de familie ondersteuning aanvragen (via de Wmo)?",
    questionRu: "Куда семья может обратиться за поддержкой по закону Wmo?",
    options: [
      { nl: "Bij de gemeente (het Wmo-loket).", ru: "В муниципалитет (отдел Wmo)." },
      { nl: "Bij de woningbouw in een andere provincie.", ru: "В жилищную службу другой провинции." },
      { nl: "Bij DUO.", ru: "В DUO." }
    ],
    correct: 0,
    explainNl: "Via de Wet maatschappelijke ondersteuning (Wmo) helpt de gemeente ouderen en mensen met een beperking met huishoudelijke hulp, aanpassingen in huis of vervoer.",
    explainRu: "По закону Wmo муниципалитет (gemeente) помогает пожилым и людям с ограничениями: помощь по дому, адаптация жилья, соцтакси.",
    vocab: [{ nl: "de Wmo", ru: "закон о социальной поддержке (муниципалитет)" }]
  },
  {
    id: "t4_13", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Yassin wil van zorgverzekeraar veranderen omdat hij een goedkopere basisverzekering heeft gezien.",
    contextRu: "Яссин хочет сменить медицинскую страховую компанию, так как нашёл более выгодную базовую страховку.",
    questionNl: "Wanneer kun je in Nederland overstappen naar een andere zorgverzekeraar?",
    questionRu: "Когда в Нидерландах можно перейти в другую медстраховую компанию?",
    options: [
      { nl: "Op elke willekeurige dag van het kalenderjaar.", ru: "В любой день календарного года без ограничений." },
      { nl: "Eén keer per jaar aan het einde van het jaar.", ru: "Один раз в год в конце календарного года." },
      { nl: "Nooit, u blijft verplicht bij uw eerste verzekeraar.", ru: "Никогда, вы привязаны к первой страховой навсегда." }
    ],
    correct: 1,
    explainNl: "Overstappen van zorgverzekering kan eens per jaar tijdens het overstapseizoen (november–december, opzeggen vóór 1 januari). Voor de basisverzekering geldt acceptatieplicht.",
    explainRu: "Сменить медстраховку можно раз в год в ноябре–декабре (до 31 декабря). В базовой страховке страховая ОБЯЗАНА принять любого (acceptatieplicht) независимо от болезней.",
    vocab: [{ nl: "overstappen", ru: "перейти к другому поставщику" }, { nl: "acceptatieplicht", ru: "обязанность принять клиента" }]
  },
  {
    id: "t4_14", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "In Nederland geldt sinds 2020 de nieuwe Donorwet (Actieve Donorregistratie).",
    contextRu: "В Нидерландах с 2020 года действует новый закон о донорстве органов (Donorwet).",
    questionNl: "Wat gebeurt er als iemand van 18 jaar of ouder géén keuze invult in het Donorregister?",
    questionRu: "Что происходит, если житель 18+ лет НЕ указал свой выбор в Реестре доноров (Donorregister)?",
    options: [
      { nl: "Hij staat geregistreerd met 'geen bezwaar tegen orgaandonatie'.", ru: "Он регистрируется со статусом «нет возражений против донорства»." },
      { nl: "Hij krijgt automatisch een boete van € 500 van de overheid.", ru: "Ему автоматически приходит штраф €500 от государства." },
      { nl: "Hij verliest direct het recht op zijn basiszorgverzekering.", ru: "Он сразу теряет право на базовую медицинскую страховку." }
    ],
    correct: 0,
    explainNl: "Volgens de Donorwet krijgt iedereen vanaf 18 jaar brieven om zelf een keuze vast te leggen (Ja, Nee, partner/familie beslist, of specifiek persoon). Vul je niets in, dan wordt 'geen bezwaar' geregistreerd.",
    explainRu: "Важный факт KNM: если после писем не внести выбор в Donorregister (через DigiD), автоматически ставится «geen bezwaar» (нет возражений). Выбор можно изменить в любой момент (в том числе поставить «Nee»).",
    vocab: [{ nl: "het Donorregister", ru: "реестр доноров органов" }, { nl: "geen bezwaar", ru: "нет возражений" }]
  },
  {
    id: "t4_15", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Laila heeft net een baby gekregen in het ziekenhuis en mag dezelfde dag al naar huis.",
    contextRu: "Лайла только что родила ребёнка в больнице, и её выписывают домой в тот же день.",
    questionNl: "Welke hulp komt de eerste dagen (meestal 8 dagen) bij haar thuis helpen met de baby en controles?",
    questionRu: "Какая помощь приходит к ней домой в первые ~8 дней после родов?",
    options: [
      { nl: "De kraamzorg.", ru: "Послеродовой уход (kraamzorg)." },
      { nl: "De huisartsenpost.", ru: "Дежурный пункт (HAP)." },
      { nl: "De schoolarts.", ru: "Школьный врач." }
    ],
    correct: 0,
    explainNl: "Kraamzorg is uniek voor Nederland: de eerste 8 dagen na de bevalling komt een kraamverzorgster thuis om moeder en baby te verzorgen en te controleren. U vraagt dit aan tijdens de zwangerschap.",
    explainRu: "Kraamzorg — уникальная нидерландская служба: после родов специалист 8 дней приходит домой, проверяет маму и малыша и учит уходу (оформлять нужно во время беременности!).",
    vocab: [{ nl: "de kraamzorg", ru: "послеродовой уход на дому" }, { nl: "de bevalling", ru: "роды" }]
  },
  {
    id: "t4_16", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "De buurman van Peter komt net in Nederland wonen met een verblijfsvergunning. Hij heeft al 6 maanden nog geen zorgverzekering afgesloten omdat hij zich gezond voelt.",
    contextRu: "Сосед Петера недавно переехал в Нидерланды с ВНЖ. Он уже 6 месяцев не оформляет медстраховку, потому что чувствует себя здоровым.",
    questionNl: "Wat zijn de gevolgen als je in Nederland woont maar geen basisverzekering afsluit?",
    questionRu: "Каковы последствия, если жить в Нидерландах без базовой медстраховки?",
    options: [
      { nl: "Geen gevolgen zolang je zelf gezond blijft en geen arts bezoekt.", ru: "Никаких последствий, пока ты здоров и не ходишь к врачу." },
      { nl: "De verzekering is verplicht; het CAK geeft een boete en verzekert je.", ru: "Страховка обязательна; CAK выпишет штраф и застрахует принудительно." },
      { nl: "Je hoeft pas een basisverzekering af te sluiten vanaf je 30e jaar.", ru: "Базовую страховку нужно оформлять только начиная с 30 лет." }
    ],
    correct: 1,
    explainNl: "Iedereen van 18 jaar en ouder die in Nederland woont of werkt moet binnen 4 maanden een basisverzekering afsluiten. Onverzekerd blijven leidt tot boetes via het CAK.",
    explainRu: "Базовая медстраховка обязательна по закону для всех жителей 18+ (оформить нужно в течение 4 месяцев после регистрации). За отсутствие страховки CAK назначает крупные штрафы.",
    vocab: [{ nl: "onverzekerd", ru: "незастрахованный" }, { nl: "het CAK", ru: "ведомство контроля медстрахования" }]
  },
  {
    id: "t4_17", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "De huisarts van Hassan geeft hem het advies om bij zijn verkoudheid veel water te drinken, rust te nemen en zo nodig paracetamol te nemen, zonder antibiotica.",
    contextRu: "Семейный врач советует Хассану при простуде пить много воды, отдыхать и при необходимости принять парацетамол — без антибиотиков.",
    questionNl: "Waarom schrijven Nederlandse huisartsen niet snel antibiotica voor?",
    questionRu: "Почему нидерландские врачи редко выписывают антибиотики?",
    options: [
      { nl: "Ze helpen niet tegen virussen en maken bacteriën resistent.", ru: "Они не действуют на вирусы и вызывают устойчивость бактерий." },
      { nl: "Omdat antibiotica in Nederland volledig bij wet verboden zijn.", ru: "Потому что антибиотики в Нидерландах полностью запрещены." },
      { nl: "Omdat Nederlandse apotheken geen antibiotica mogen verkopen.", ru: "Потому что нидерландским аптекам запрещено продавать антибиотики." }
    ],
    correct: 0,
    explainNl: "Nederlandse artsen zijn terughoudend met antibiotica om antibioticaresistentie te voorkomen; bij virale infecties geneest het lichaam meestal vanzelf.",
    explainRu: "В Нидерландах строгая политика против резистентности бактерий: антибиотики выписывают только при доказанной бактериальной инфекции, а не при простуде.",
    vocab: [{ nl: "terughoudend", ru: "сдержанный / осторожный" }, { nl: "resistent", ru: "устойчивый (к лекарству)" }]
  },
  {
    id: "t4_18", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Klara is ontevreden over hoe zij in het ziekenhuis is behandeld en heeft een ernstige klacht over een arts.",
    contextRu: "Клара недовольна лечением в больнице и хочет подать серьёзную жалобу на врача.",
    questionNl: "Wat is de juiste volgorde om een klacht in de zorg op te lossen?",
    questionRu: "Каков правильный порядок решения жалобы на врача или больницу?",
    options: [
      { nl: "Eerst praten met de arts; daarna eventueel de klachtenfunctionaris.", ru: "Сначала поговорить с врачом; затем — к менеджеру по жалобам." },
      { nl: "Direct alarmnummer 112 bellen om de politie te waarschuwen.", ru: "Сразу позвонить на номер 112, чтобы вызвать полицию." },
      { nl: "Direct uw inschrijving bij de gemeente en verzekeraar opzeggen.", ru: "Сразу аннулировать регистрацию в муниципалитете и страховой." }
    ],
    correct: 0,
    explainNl: "Elke zorginstelling heeft verplicht een onafhankelijke klachtenfunctionaris. Praat eerst met de zorgverlener, en schakel daarna zo nodig de klachtenfunctionaris in.",
    explainRu: "Сначала разговор с врачом, затем обращение к независимому klachtenfunctionaris клиники/больницы (есть по закону в каждом медучреждении).",
    vocab: [{ nl: "de klachtenfunctionaris", ru: "специалист по разбору жалоб" }]
  },
  {
    id: "t4_19", theme: 4, visual: "zorg_huisarts", isNew2025: true,
    contextNl: "Een patiënt wil zijn medisch dossier bekijken en online een afspraak maken bij de huisarts of het ziekenhuis.",
    contextRu: "Пациент хочет посмотреть свою электронную медкарту и записаться онлайн к врачу или в больницу.",
    questionNl: "Hoe log je veilig in op het patiëntenportaal van een Nederlands ziekenhuis?",
    questionRu: "Как безопасно войти в личный кабинет пациента в нидерландской больнице?",
    options: [
      { nl: "Met uw persoonlijke DigiD (app of sms-controle).", ru: "С помощью личного DigiD (приложение или SMS-код)." },
      { nl: "Met de inloggegevens van een vertrouwd familielid.", ru: "С помощью логина и пароля близкого родственника." },
      { nl: "Door uw BSN en geboortedatum te sturen via e-mail.", ru: "Отправив свой BSN и дату рождения по электронной почте." }
    ],
    correct: 0,
    explainNl: "Ziekenhuizen en veel huisartsen gebruiken beveiligde patiëntenportalen waar u veilig inlogt met uw eigen DigiD. Deel uw DigiD nooit met anderen.",
    explainRu: "KNM 2025/2026 (цифровизация): вход в портал пациента («MijnZiekenhuis») выполняется исключительно через личный DigiD с двухфакторной проверкой.",
    vocab: [{ nl: "het patiëntenportaal", ru: "личный кабинет пациента" }]
  },
  {
    id: "t4_20", theme: 4, visual: "zorg_huisarts", isNew2025: false,
    contextNl: "Meneer Van Dijk is 58 jaar. Hij krijgt een brief van de overheid met een uitnodiging voor een gratis bevolkingsonderzoek (darmkanker).",
    contextRu: "Господину ван Дейку 58 лет. Он получает письмо от государства с приглашением на бесплатный скрининг (bevolkingsonderzoek) на рак кишечника.",
    questionNl: "Is meedoen aan een bevolkingsonderzoek in Nederland verplicht?",
    questionRu: "Обязательно ли участвовать в государственном скрининге (bevolkingsonderzoek)?",
    options: [
      { nl: "Ja, wie niet meedoet krijgt een boete van de GGD.", ru: "Да, за отказ от участия GGD выписывает штраф." },
      { nl: "Nee, meedoen is vrijwillig en gratis voor deelnemers.", ru: "Нет, участие добровольное и полностью бесплатное." },
      { nl: "Alleen mensen met een aanvullende verzekering mogen meedoen.", ru: "Участвовать могут только владельцы допстраховки." }
    ],
    correct: 1,
    explainNl: "De Nederlandse overheid organiseert gratis, vrijwillige bevolkingsonderzoeken naar borstkanker, baarmoederhalskanker en darmkanker om ziektes vroegtijdig te ontdekken.",
    explainRu: "Государственные скрининги (bevolkingsonderzoek — рак груди, шейки матки, кишечника) бесплатны и добровольны; их цель — ранняя диагностика.",
    vocab: [{ nl: "het bevolkingsonderzoek", ru: "государственный медицинский скрининг" }, { nl: "vrijwillig", ru: "добровольно" }]
  }
];
