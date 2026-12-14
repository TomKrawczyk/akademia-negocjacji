window.ACADEMY = {
  id: 'negocjacje',
  icon: '◆',
  kicker: 'Negocjacje',
  title: 'Akademia Negocjacji',
  subtitle: 'Od przygotowania po protokół ustaleń. Kurs o negocjacjach, w których nikt nie musi przegrać: BATNA, ZOPA, interesy zamiast stanowisk, kotwica, reguła malejących ustępstw oraz ośmiopunktowy test gotowości przed każdą trudną rozmową.',
  chips: ['BATNA i ZOPA', 'Interesy vs stanowiska', 'Kotwica i ustępstwa', 'Test gotowości'],
  stats: [{ b: '8', l: 'modułów' }, { b: '8', l: 'punktów testu' }, { b: '5', l: 'stylów negocjacji' }],
  intro: [
    { t: 'p', v: 'Negocjacje nie zaczynają się przy stole. Zaczynają się w momencie, w którym policzysz swoją alternatywę i zrozumiesz, czego druga strona naprawdę potrzebuje. Większość rozmów przegrywa się na przygotowaniu, a nie w trakcie.' },
    { t: 'p', v: 'Ten kurs jest napisany pod sprzedaż B2B i obsługę klienta, ale logika jest uniwersalna: od rozmowy o rabacie po negocjacje z własnym szefem o budżet.' }
  ],
  parts: [
    {
      name: 'Część I — Fundament',
      modules: [
        {
          n: '01',
          title: 'Negocjacje to nie bitwa',
          lede: 'Pięć stylów, koszt wygranej i pytanie, na które trzeba odpowiedzieć przed pierwszą propozycją.',
          blocks: [
            { t: 'p', v: 'Negocjacje to rozmowa, w której dwie strony mają częściowo sprzeczne interesy i częściowo wspólne. Jeśli interesy są w pełni sprzeczne, to nie negocjacje, a przetarg z jednym kryterium. Jeśli w pełni wspólne — nie ma czego negocjować. Cała umiejętność leży w tej części środkowej.' },
            { t: 'h', v: 'Pięć stylów (Thomas–Kilmann)' },
            { t: 'tbl', head: ['Styl', 'Kiedy działa', 'Kiedy szkodzi'], rows: [
              ['Rywalizacja', 'gdy wynik jest ważniejszy od relacji, sprawa jednorazowa', 'przy długiej współpracy, buduje opór'],
              ['Współpraca', 'gdy jest czas i wspólny interes w rozwiązaniu', 'gdy druga strona gra siłą i czasem'],
              ['Kompromis', 'gdy czas goni, a różnice są małe', 'gdy da się znaleźć rozwiązanie lepsze dla obu'],
              ['Unikanie', 'gdy sprawa jest błaha albo emocje są zbyt wysokie', 'gdy problem sam nie zniknie'],
              ['Ustępowanie', 'gdy relacja jest ważniejsza niż ta sprawa', 'gdy robisz to chronicznie']
            ] },
            { t: 'p', v: 'Nie ma stylu dobrego i złego. Jest styl niedopasowany do sytuacji. Handlowiec, który zawsze współpracuje, oddaje marżę. Handlowiec, który zawsze rywalizuje, traci klientów po pierwszej umowie.' },
            { t: 'h', v: 'Koszt wygranej' },
            { t: 'p', v: 'Wygrana przy stole bywa przegraną po podpisie: klient czuje się pokonany i szuka okazji, żeby to odbić (spóźnione płatności, reklamacje, brak poleceń, powrót do przetargu). Dlatego pytanie kontrolne brzmi nie „jak wygrać”, a <b>„czy druga strona będzie chciała ze mną pracować po tej rozmowie?”</b>.' },
            { t: 'quote', v: 'Najdroższa umowa to taka, którą podpisano z klientem przekonanym, że został oszukany.' }
          ],
          key: [
            'Negocjacje mają część sprzeczną i część wspólną — pracujesz na tej wspólnej.',
            'Styl dobierasz do sytuacji, nie do charakteru.',
            'Wygrana przy stole może być przegraną po podpisie.'
          ],
          quiz: {
            q: 'Klient strategiczny, umowa na trzy lata, rozmawiacie o warunkach. Który styl jest bazowy?',
            opts: ['Rywalizacja', 'Współpraca', 'Unikanie', 'Ustępowanie'],
            a: 1,
            why: 'Długa współpraca wymaga rozwiązania, które obie strony uznają za swoje. Rywalizacja da wynik na dziś i opór na trzy lata.'
          }
        },
        {
          n: '02',
          title: 'BATNA, ZOPA i cena oporu',
          lede: 'Trzy pojęcia, które zamieniają negocjacje z emocji w rachunek.',
          blocks: [
            { t: 'p', v: '<b>BATNA</b> (best alternative to a negotiated agreement) to twoja najlepsza alternatywa, jeśli nie dojdzie do umowy. Nie jest to „to, co chcę dostać”. To to, co realnie zrobisz, gdy wstaniesz od stołu. Im mocniejsza BATNA, tym spokojniejsza rozmowa — i tym mniej udawania, że jesteś twardy.' },
            { t: 'p', v: '<b>Cena oporu</b> to punkt, poniżej którego lepiej skorzystać z BATNA. Nie „cena minimalna, którą mogę zaakceptować”, a cena, przy której umowa przestaje mieć sens.' },
            { t: 'p', v: '<b>ZOPA</b> (zone of possible agreement) to przedział między ceną oporu twoją i drugiej strony. Jeśli przedziały się nie przecinają, umowy nie będzie — i żadna taktyka tego nie zmieni. Wtedy zmienia się zakres, nie cenę.' },
            { t: 'h', v: 'Przygotowanie liczbowe w pięciu linijkach' },
            { t: 'ul', v: [
              'moja cena docelowa (ambitna, ale uzasadniona)',
              'moja cena oporu (poniżej — odchodzę)',
              'szacowana cena oporu drugiej strony (co realnie mają na rynku)',
              'moja BATNA: co robię, jeśli nie podpiszemy — konkretnie, z terminem',
              'trzy rzeczy, które mogę dać tanio, a które są dla klienta cenne (termin, serwis, szkolenie, warunki płatności)'
            ] },
            { t: 'psy', v: '<b>Dlaczego to działa:</b> niepewność co do własnej alternatywy jest głównym źródłem ustępstw pod presją. Kiedy wiesz, co zrobisz bez tej umowy, przestajesz negocjować strachem.' },
            { t: 'warn', v: '<b>Nie blefuj z BATNA.</b> Jeśli powiesz „mam innego klienta na to okno”, a to nieprawda, klient to sprawdzi — i straci zaufanie do wszystkich twoich liczb.' }
          ],
          key: [
            'BATNA to realna alternatywa, nie życzenie.',
            'Cena oporu wyznacza granicę sensu umowy, nie granicę odwagi.',
            'Bez ZOPA nie ma umowy — zmieniaj zakres, nie tylko cenę.'
          ],
          quiz: {
            q: 'Twoja cena oporu to 60 tys., klient mówi, że ma ofertę na 52 tys. Co robisz?',
            opts: ['Schodzę do 52 tys.', 'Sprawdzam zakres oferty za 52 tys. — być może rozmawiacie o różnych produktach', 'Mówię, że to niemożliwe', 'Wychodzę z rozmowy'],
            a: 1,
            why: 'Różnica cen prawie zawsze oznacza różnicę zakresu. Porównanie zakresów może otworzyć ZOPA, której w samych liczbach nie ma.'
          }
        }
      ]
    },
    {
      name: 'Część II — Warsztat',
      modules: [
        {
          n: '03',
          title: 'Interesy, nie stanowiska',
          lede: 'Najważniejsza zmiana perspektywy w negocjacjach: pytać dlaczego, zamiast spierać się o co.',
          blocks: [
            { t: 'p', v: 'Stanowisko to to, co ktoś mówi, że chce: „chcę 10% rabatu”. Interes to powód: „muszę zmieścić się w budżecie zatwierdzonym przez zarząd”. Stanowiska są sprzeczne prawie zawsze. Interesy sprzeczne są rzadko — i tam jest miejsce na porozumienie.' },
            { t: 'h', v: 'Mapa interesów' },
            { t: 'tbl', head: ['Pytanie', 'Co ujawnia'], rows: [
              ['„Dlaczego to jest dla pana ważne?”', 'interes ukryty za stanowiskiem'],
              ['„Dlaczego właśnie teraz?”', 'presję czasu i kontekst decyzji'],
              ['„Co by się musiało stać, żeby to było akceptowalne?”', 'warunki, nie cenę'],
              ['„Czego nie chcecie stracić?”', 'obawę, którą trzeba zaadresować'],
              ['„Kto jeszcze patrzy na tę decyzję?”', 'interesy innych osób w firmie']
            ] },
            { t: 'p', v: 'Przykład: klient żąda rabatu 10%. Interesem nie jest rabat, tylko zmieszczenie się w budżecie 200 tysięcy. Rozwiązania: dłuższy termin płatności, mniejszy zakres w pierwszym etapie, rozbicie na dwie umowy w dwóch latach, leasing. Żadne z nich nie obniża ceny za stanowisko, a wszystkie rozwiązują problem.' },
            { t: 'scene', title: 'Scenka: rabat, którego nie trzeba dawać', lines: [
              { who: 'Klient', cls: 'k', text: 'Musimy zejść o 10%, inaczej nie przejdzie przez zarząd.' },
              { who: 'Handlowiec', cls: 'c', text: 'Rozumiem. A limit, który ma zarząd, to kwota na ten rok czy na cały projekt?' },
              { who: 'Klient', cls: 'k', text: 'Na ten rok. W przyszłym otwieramy drugi oddział.' },
              { who: 'Handlowiec', cls: 'c', text: 'Więc nie musicie obniżać ceny — wystarczy przesunąć 20% wartości na przyszły rok. Ten sam zakres, ten sam termin, budżet się zgadza.' }
            ], note: 'Rabat był stanowiskiem. Budżet roczny był interesem.' },
            { t: 'warn', v: '<b>Nigdy nie pytaj „dlaczego” w formie oskarżenia.</b> „Dlaczego chcecie rabat?” brzmi jak „czemu mnie oszukujecie”. Używaj: „co się musi stać, żeby to przeszło?”.' }
          ],
          key: [
            'Stanowisko to żądanie, interes to powód. Negocjujesz powody.',
            'Pięć pytań diagnostycznych otwiera mapę interesów.',
            'Większość żądań cenowych rozwiązuje się strukturą płatności, nie rabatem.'
          ],
          quiz: {
            q: 'Klient żąda 10% rabatu, bo ma limit budżetu na ten rok. Najlepsze rozwiązanie?',
            opts: ['Dać rabat', 'Przesunąć część wartości na kolejny rok lub rozbić na etapy', 'Odmówić', 'Zaproponować gorszy produkt'],
            a: 1,
            why: 'Problemem jest limit w roku, nie cena. Przesunięcie płatności lub etapowanie rozwiązuje interes bez oddawania marży.'
          }
        },
        {
          n: '04',
          title: 'Kotwica, zakres i ustępstwa',
          lede: 'Trzy narzędzia, które decydują o wyniku bardziej niż elokwencja.',
          blocks: [
            { t: 'p', v: '<b>Kotwica</b> to pierwsza liczba w rozmowie. Ma nieproporcjonalny wpływ na cały przedział, bo wszystko później jest do niej porównywane. Kto podaje pierwszą liczbę z uzasadnieniem, ten ustawia środek ciężkości rozmowy.' },
            { t: 'p', v: 'Kotwica musi być ambitna i <b>uzasadniona</b>. Ambitna bez uzasadnienia brzmi jak strata czasu. Uzasadniona, ale nieambitna, oddaje pole.' },
            { t: 'h', v: 'Zakres zamiast ceny' },
            { t: 'p', v: 'Kiedy rozmowa schodzi do jednej liczby, przegrywa ten, kto ma mniej elastyczny koszt. Dlatego wprowadzasz zakres: co dokładnie jest w cenie, co jest opcją, co jest poza umową. Wtedy klient negocjuje pakiet, nie stawkę.' },
            { t: 'h', v: 'Reguła malejących ustępstw' },
            { t: 'tbl', head: ['Ruch', 'Wielkość', 'Co komunikuje'], rows: [
              ['1', 'duży', '„jesteśmy elastyczni”'],
              ['2', 'połowa pierwszego', '„zbliżamy się do granicy”'],
              ['3', 'połowa drugiego', '„to naprawdę koniec”'],
              ['4', 'symboliczny lub brak', '„dalej nie ma ruchu”']
            ] },
            { t: 'p', v: 'Ustępstwa muszą maleć. Jeśli dwa kolejne są tej samej wielkości, klient wnioskuje, że trzeci też będzie taki — i będzie pytał dalej. Ustępstwo zawsze w zamian: <b>„jeśli wydłużymy płatność do 30 dni, to cena zostaje”</b>. Warunkowe, nie jednostronne.' },
            { t: 'warn', v: '<b>Nie ustępuj pod presją ciszy.</b> Cisza po twojej ofercie to nie odmowa. Jeśli sam ją wypełnisz rabatem, klient nauczy się, że wystarczy milczeć.' }
          ],
          key: [
            'Kotwica: pierwsza liczba z uzasadnieniem ustawia całą rozmowę.',
            'Negocjuj zakres, nie tylko cenę.',
            'Ustępstwa maleją i zawsze są warunkowe („jeśli… to…”).'
          ],
          quiz: {
            q: 'Dałeś 8% rabatu, klient prosi o kolejne 5%. Co robisz?',
            opts: ['Dajesz 5%', 'Dajesz mniej niż poprzednio i w zamian za coś (termin, zakres, płatność)', 'Odmawiasz bez wyjaśnienia', 'Dajesz 8%, żeby zamknąć temat'],
            a: 1,
            why: 'Ustępstwo musi maleć i być warunkowe. Równe lub większe ustępstwo sygnalizuje, że przestrzeń jest większa, niż mówisz.'
          }
        },
        {
          n: '05',
          title: 'Test gotowości negocjacyjnej',
          lede: 'Osiem punktów do sprawdzenia przed każdą trudną rozmową. Jeśli któryś jest pusty, rozmowa będzie improwizacją.',
          blocks: [
            { t: 'p', v: 'W materiale źródłowym ta pozycja występuje jako <b>Test Kiman</b>. Rozwijamy ją tutaj jako osiem punktów gotowości — pięć obszarów merytorycznych (kontekst, interesy, możliwości, alternatywy, nastawienie) i trzy pytania kontrolne. Jeśli w waszym zespole funkcjonuje inna wersja tego testu, ten moduł łatwo podmienić: struktura jest ta sama.' },
            { t: 'h', v: 'Pięć obszarów' },
            { t: 'ol', v: [
              '<b>Kontekst</b> — kto decyduje, kto doradza, jakie są terminy, co wydarzyło się przed tą rozmową.',
              '<b>Interesy</b> — czego naprawdę chce druga strona i czego boi się stracić.',
              '<b>Możliwości</b> — co mogę zaproponować poza ceną: zakres, terminy, płatności, serwis, szkolenie.',
              '<b>Alternatywy</b> — moja BATNA i szacowana BATNA drugiej strony.',
              '<b>Nastawienie</b> — czy jestem spokojny, czy negocjuję emocją; co mnie sprowokuje i jak zareaguję.'
            ] },
            { t: 'h', v: 'Trzy pytania kontrolne' },
            { t: 'ul', v: [
              'Czy umiem jednym zdaniem powiedzieć, czego chce druga strona — jej słowami?',
              'Czy wiem, co zrobię, jeśli nie dojdziemy do porozumienia — konkretnie, z datą?',
              'Czy mam przygotowane trzy warianty pakietu, a nie jeden?'
            ] },
            { t: 'quote', v: 'Jeśli nie potrafisz odpowiedzieć na te trzy pytania, nie jesteś gotowy. Nie dlatego, że brakuje ci argumentów — dlatego, że nie wiesz jeszcze, o czym rozmawiasz.' },
            { t: 'warn', v: '<b>Test nie jest do wypełnienia w głowie w windzie.</b> Zapisz odpowiedzi. Punkt „nastawienie” jest najczęściej pomijany i najczęściej kosztuje: jedna sprowokowana odpowiedź potrafi przewrócić trzy tygodnie przygotowań.' }
          ],
          key: [
            'Pięć obszarów: kontekst, interesy, możliwości, alternatywy, nastawienie.',
            'Trzy pytania kontrolne: cudze „czego chce”, własna BATNA, trzy warianty pakietu.',
            'Zapisuj odpowiedzi — test w głowie to nie test.'
          ],
          quiz: {
            q: 'Który element testu jest najczęściej pomijany i najdroższy?',
            opts: ['Kontekst', 'Interesy', 'Nastawienie — kontrola własnych emocji', 'Możliwości'],
            a: 2,
            why: 'Merytorykę zwykle przygotowujemy. Nastawienie, czyli wiedza o tym, co nas sprowokuje, wychodzi dopiero w rozmowie — i wtedy jest za późno.'
          }
        }
      ]
    },
    {
      name: 'Część III — Praktyka',
      modules: [
        {
          n: '06',
          title: 'Obiekcje cenowe i pułapki rabatowe',
          lede: 'Dlaczego rabat jest najdroższą odpowiedzią i co robić zamiast niego.',
          blocks: [
            { t: 'p', v: 'Rabat jest najprostszym ustępstwem i najdroższym. Obniża marżę, obniża cenę odniesienia na przyszłość (kolejne zamówienie będzie porównywane do tej liczby) i uczy klienta, że cena jest negocjowalna zawsze. Dlatego zanim go dasz, sprawdź, czy obiekcja naprawdę dotyczy ceny.' },
            { t: 'h', v: 'Pięć obiekcji ukrytych pod słowem „drogo”' },
            { t: 'tbl', head: ['Co słyszysz', 'Co to znaczy', 'Ruch'], rows: [
              ['„Za drogo”', 'brak widocznej różnicy', 'porównaj zakresy'],
              ['„Za drogo”', 'brak budżetu w tym roku', 'etapowanie, przesunięcie płatności'],
              ['„Za drogo”', 'boi się, że przepłaci', 'referencje, porównanie rynkowe'],
              ['„Za drogo”', 'chce sprawdzić, czy ustąpisz', 'spokojne „nie” z uzasadnieniem'],
              ['„Za drogo”', 'brak zaufania', 'dowód, wizyta, gwarancja']
            ] },
            { t: 'h', v: 'Trzy zdania, które warto mieć gotowe' },
            { t: 'ul', v: [
              '„W stosunku do czego jest drogo?” — ustawia porównanie na faktach.',
              '„Cena wynika z zakresu. Co możemy z niego zdjąć, żeby zmieścić się w budżecie?” — zamienia rabat na zakres.',
              '„Nie chcę obniżać ceny, bo to zawsze kończy się obniżeniem jakości. Wolę znaleźć inny sposób.” — uczciwe i skuteczne.'
            ] },
            { t: 'warn', v: '<b>Rabat bez zmiany zakresu to prezent, nie negocjacja.</b> Jeśli musisz dać, weź coś w zamian: termin płatności, publikację referencji, zamówienie kolejnego etapu, podpis w tym tygodniu.' },
            { t: 'p', v: 'W przetargach działa inna logika: jeśli kryterium jest tylko cena, twoja wartość jest niewidoczna. Ruch to zmiana kryteriów — zaproponowanie w specyfikacji parametrów, które są dla ciebie naturalne (serwis, czas reakcji, gwarancja). To robi się przed ogłoszeniem przetargu, nie po.' }
          ],
          key: [
            'Rabat obniża marżę dziś i cenę odniesienia na zawsze.',
            '„Drogo” ma pięć różnych znaczeń — sprawdź które.',
            'Każde ustępstwo cenowe ma być wymienione na coś konkretnego.'
          ],
          quiz: {
            q: 'Klient mówi „za drogo” i nie potrafi wskazać porównania. Co robisz?',
            opts: ['Dajesz rabat 5%', 'Pytasz „w stosunku do czego?” i sprawdzasz zakres porównania', 'Mówisz, że cena jest ostateczna', 'Proponujesz tańszy wariant bez pytania'],
            a: 1,
            why: 'Brak porównania oznacza, że obiekcja jest emocjonalna albo testem. Pytanie o punkt odniesienia przenosi rozmowę na fakty bez oddawania marży.'
          }
        },
        {
          n: '07',
          title: 'Trudne sytuacje: ultimatum, agresja, blef',
          lede: 'Cztery scenariusze, w których standardowe techniki przestają działać.',
          blocks: [
            { t: 'p', v: 'Trudne rozmowy różnią się od zwykłych jedną rzeczą: druga strona próbuje przenieść ciężar decyzji na ciebie. Twoim zadaniem jest go nie przyjąć — spokojnie i bez konfrontacji.' },
            { t: 'h', v: 'Ultimatum' },
            { t: 'p', v: '„Albo 20% rabatu, albo kończymy rozmowę.” Odpowiedź nie brzmi „nie” ani „tak”, a <b>„rozumiem, że to warunek”</b>. Nazwanie ultimatum odbiera mu siłę. Potem: „jeśli to warunek, muszę powiedzieć uczciwie, że przy tym zakresie to niemożliwe. Co jeszcze mogłoby zdecydować?”.' },
            { t: 'h', v: 'Agresja' },
            { t: 'p', v: 'Agresja w negocjacjach jest najczęściej objawem presji, nie siły. Reakcje, które działają: obniżenie tempa, krótkie zdania, nazwanie emocji bez oceny („widzę, że to dla pana ważne”), powrót do faktu. Reakcje, które szkodzą: podniesienie głosu, tłumaczenie się, natychmiastowe ustępstwo, ironia.' },
            { t: 'h', v: 'Blef' },
            { t: 'p', v: 'Blef to deklaracja, której nie da się sprawdzić: „mam ofertę o 15% niższą”. Nie demaskujesz go i nie oskarżasz. Mówisz: „jeśli taka oferta istnieje, to jest dobry punkt odniesienia — porównajmy zakresy”. Blef umiera sam, gdy trzeba go pokazać na papierze.' },
            { t: 'h', v: 'Milczenie i wyjście z rozmowy' },
            { t: 'ul', v: [
              'milczenie po twojej ofercie: nie wypełniaj go, to czas na decyzję drugiej strony',
              '„muszę to przemyśleć”: ustal termin powrotu, nie zostawiaj otwartego wątku',
              'przerwanie rozmowy: to zawsze twoje prawo; użyj go spokojnie, z jednym zdaniem uzasadnienia',
              'jeśli emocje są zbyt wysokie, przerwa jest narzędziem, nie porażką'
            ] },
            { t: 'quote', v: 'W trudnej rozmowie wygrywa nie ten, kto ma lepszy argument, a ten, kto wolniej oddycha.' }
          ],
          key: [
            'Ultimatum nazywaj, nie przyjmuj i nie odbijaj.',
            'Agresja to zwykle presja, nie siła — zwolnij tempo.',
            'Blefu nie demaskuj; poproś o porównanie na papierze.'
          ],
          quiz: {
            q: 'Klient krzyczy, że wasza firma jest niepoważna. Najlepsza pierwsza reakcja?',
            opts: ['Tłumaczysz, że to nieprawda', '„Widzę, że jest pan zdenerwowany. Co konkretnie się stało?”', 'Mówisz, że rozmowa jest zakończona', 'Proponujesz rabat'],
            a: 1,
            why: 'Nazwanie emocji bez oceny i pytanie o fakt obniża temperaturę i przenosi rozmowę na konkret. Zaprzeczanie eskaluje, rabat nagradza krzyk.'
          }
        },
        {
          n: '08',
          title: 'Zamknięcie i protokół ustaleń',
          lede: 'Ostatnie pięć minut decyduje, czy umowa przetrwa pierwszy miesiąc.',
          blocks: [
            { t: 'p', v: 'Negocjacje kończą się w momencie, w którym obie strony mają <b>to samo wyobrażenie</b> o ustaleniach. Najczęstszy błąd to uznanie, że skoro było „tak”, to wszystko jest jasne. Za tydzień okazuje się, że „termin” znaczył co innego, a „serwis” nie obejmował dojazdu.' },
            { t: 'h', v: 'Podsumowanie ustaleń na głos' },
            { t: 'ol', v: [
              '„Podsumuję, żeby upewnić się, że dobrze zrozumiałem” — i wymień punkty',
              'każdy punkt z liczbą, datą albo osobą odpowiedzialną',
              'osobno: co jest w cenie, co jest opcją, czego nie ma',
              'pytanie kontrolne: „czy coś pominąłem?”',
              'zapis i wysłanie w ciągu 24 godzin'
            ] },
            { t: 'h', v: 'Co musi znaleźć się w protokole' },
            { t: 'tbl', head: ['Element', 'Dlaczego'], rows: [
              ['zakres i wyłączenia', 'najczęstsze źródło sporów'],
              ['ceny, waluta, VAT', 'spory o interpretację netto/brutto'],
              ['harmonogram z datami', '„wkrótce” nie jest terminem'],
              ['warunki płatności i kary', 'wpływ na cash flow'],
              ['kto co robi po obu stronach', 'odpowiedzialność, nie dobra wola'],
              ['warunki zmiany umowy', 'jak rozmawiać, gdy coś się zmieni']
            ] },
            { t: 'warn', v: '<b>Nie kończ rozmowy bez protokołu, nawet nieformalnego.</b> Mail z pięcioma punktami i prośbą o potwierdzenie „ok” jest wart więcej niż ustne „dogadane”.' },
            { t: 'p', v: 'I ostatnia rzecz: zostaw relację w lepszym stanie, niż ją zastałeś. Nawet gdy negocjacje były twarde, zakończ zdaniem, które nie jest ani triumfem, ani uległością: „cieszę się, że doszliśmy do porozumienia, zaczynamy w poniedziałek”.' }
          ],
          key: [
            'Podsumowanie ustaleń na głos zamyka lukę interpretacyjną.',
            'Protokół: zakres, ceny, daty, płatności, odpowiedzialności, tryb zmian.',
            'Mail z potwierdzeniem jest mocniejszy niż ustne „dogadane”.'
          ],
          quiz: {
            q: 'Co jest najczęstszym źródłem sporu po podpisaniu umowy?',
            opts: ['Cena', 'Zakres i wyłączenia — czyli to, czego umowa nie obejmuje', 'Termin płatności', 'Nazwa produktu'],
            a: 1,
            why: 'Spory rzadko dotyczą tego, co zapisano. Dotyczą tego, czego nie dopisano: dojazdu, szkolenia, części eksploatacyjnych, zakresu serwisu.'
          }
        }
      ]
    }
  ]
};
