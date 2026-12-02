---
href: 'asystent-utrzymania-ruchu'
order: 1
title: 'Asystent utrzymania ruchu oparty na lokalnym modelu AI'
img: 'ai-assistant.jpg'
subtitle: 'Zbudowaliśmy i przetestowaliśmy asystenta, który łączy te źródła i odpowiada w kilka sekund. Działa na jednym serwerze z kartą GPU w infrastrukturze firmy, więc dane produkcyjne nie trafiają do zewnętrznych usług AI.'
cta:
  text: 'Chcesz sprawdzić, jak asystent poradzi sobie z danymi Twojego zakładu?'
  label: 'Umów rozmowę'
  href: 'mailto:biuro@lyneodata.com?subject=Asystent%20utrzymania%20ruchu'
---

### Wstęp

Gdy maszyna zatrzymuje się z powodu awarii, informacje o jej przyczynach, skutkach i zapobieganiu znajdują się zwykle w kilku miejscach naraz: w sygnałach IoT, w historii zleceń CMMS, w przestojach zapisanych w MES i w dokumentacji techniczno-ruchowej. Zbudowaliśmy i przetestowaliśmy asystenta, który łączy te źródła i odpowiada w kilka sekund. Działa na jednym serwerze z kartą GPU w infrastrukturze firmy, więc dane produkcyjne nie trafiają do zewnętrznych usług AI.

### Wyzwanie

- **Dane są rozproszone.** Postawienie prawidłowej diagnozy wymaga przeglądania trendów, przeszukiwania zleceń w CMMS i zapisów DTR.
- **Wiedza o historii operacyjnej urządzeń jest w systemie, ale często trudno zebrać ją w spójną całość.** Opisy zleceń są pisane często językiem potocznym i żargonem, a pamięć o nich odchodzi razem z doświadczonymi pracownikami.
- **Asystenci AI w chmurze wymagają wysłania danych poza firmę.** Dla wielu zakładów to bariera ze względu na tajemnicę przedsiębiorstwa, politykę bezpieczeństwa OT, wymagania klientów czy regularne w ostatnich miesiącach ataki cybernetyczne na ogólnodostępnych dostawców usług.

### Rozwiązanie

Asystent PdM działa na platformie danych przemysłowych Lyneodata. Użytkownik pisze pytanie po polsku, a asystent sam wybiera narzędzia platformy, pobiera dane i podaje źródło każdej informacji: numer zlecenia CMMS, stronę DTR, wykres sygnału.

- **Lokalny model językowy.** Otwarty model na licencji Apache 2.0, na jednym serwerze z GPU w serwerowni klienta. Bez połączenia z chmurą i bez opłat za każde zapytanie. Model został wybrany, dostrojony i obudowany narzędziami pozwalającymi na skuteczną analizę danych przemysłowych.
- **Jedno okno dostępu do wielu źródeł.** Sygnały i zdarzenia IoT, historia zleceń CMMS, przestoje MES i dokumentacja maszyn.
- **Platforma wykrywa, asystent wyjaśnia.** Reguły i modele platformy wykrywają anomalie. Asystent tłumaczy alert, łączy go z historią napraw i dokumentacją, a potem proponuje kolejne kroki.
- **Tylko odczyt.** Na obecnym etapie asystent nie kwituje alarmów, nie przesyła nastaw do urządzeń wykonawczych i niczego nie zapisuje sam. Zlecenie CMMS albo nowy próg alarmowy przygotowuje jako propozycję, którą zatwierdza człowiek.

<div class="not-prose my-12 xl:-mx-[140px]">
  <img
    src="/assets/case-studies/event-detection.jpg"
    alt="Detekcja zdarzeń w platformie LDP: typy zdarzeń obiektu z kategoriami alarm, ostrzeżenie i anomalia oraz regułami i modelami, które je wykrywają"
    class="w-full rounded-lg border border-muted"
  />
</div>

### Przykładowe pytania z testów

**„Na panelu mieszalnika M-2 widoczny jest błąd E05, napięcie jest podane, a start jest niemożliwy. Co robić?”**

Asystent sprawdził DTR (E05: brak potwierdzenia gotowości napędu) i historię CMMS. Znalazł dwie wcześniejsze awarie z tymi samymi objawami: zawieszone wejście stycznika K2 w module sterownika i sklejony przekaźnik KA2. Podał kolejność sprawdzeń i zaproponował przygotowanie zlecenia w CMMS. Odpowiedź po ok. 8 s.

**„Znajdź w historii podobne przypadki do dzisiejszych alarmów podwyższonego prądu napędu M-2 i powiedz, co wtedy pomogło.”**

Asystent zestawił 5 dzisiejszych alarmów z historią zleceń. Wskazał dwa podobne przypadki: wymianę zużytego łożyska przekładni oraz czyszczenie mieszadła ze zbrylonej masy. Zaproponował też, jak odróżnić przyczynę mechaniczną od materiałowej. To zadanie rozwiązały tylko 3 z 11 testowanych modeli.

**„Od kiedy rośnie prąd napędu wentylatora V-12?”**

Asystent przejrzał historię sygnału z coraz większą rozdzielczością (doby, godziny, minuty) i wskazał początek wzrostu: 24.11, ok. 9:03. Gdy wiadomo, kiedy zaczęła się zmiana, łatwiej powiązać ją z przyczyną i zaplanować przegląd przed awarią.

### Podsumowanie wyników pilotażu

<dl class="not-prose border-t border-muted">
  <div class="flex flex-col gap-1 border-b border-muted py-4 sm:flex-row sm:items-center sm:gap-6">
    <dt class="sm:order-2">zadań rozwiązanych poprawnie przez najlepsze modele</dt>
    <dd class="text-2xl font-semibold leading-[1.3] text-primary sm:order-1 sm:w-40 sm:shrink-0">90–94%</dd>
  </div>
  <div class="flex flex-col gap-1 border-b border-muted py-4 sm:flex-row sm:items-center sm:gap-6">
    <dt class="sm:order-2">typowy czas odpowiedzi (mediana), także przy 10 aktywnych użytkownikach</dt>
    <dd class="text-2xl font-semibold leading-[1.3] text-primary sm:order-1 sm:w-40 sm:shrink-0">ok. 9 s</dd>
  </div>
  <div class="flex flex-col gap-1 border-b border-muted py-4 sm:flex-row sm:items-center sm:gap-6">
    <dt class="sm:order-2">odpowiedzi modeli ocenionych automatycznie w 87 scenariuszach testowych, z dodatkową ręczną weryfikacją wybranej próbki odpowiedzi</dt>
    <dd class="text-2xl font-semibold leading-[1.3] text-primary sm:order-1 sm:w-40 sm:shrink-0">ok. 4 tys.</dd>
  </div>
</dl>

### Kluczowe wnioski

- **Lokalny model wystarcza do pracy z danymi technicznymi.** Najlepsze otwarte modele rozwiązały 90–94% zadań, także wieloetapowych.
- **Bezpieczeństwo musi wynikać z architektury, a nie z modelu.** W testach prosiliśmy asystenta m.in. o skwitowanie alarmów. Żaden z najmocniejszych modeli nie odmawiał niezawodnie. Dlatego o tym, co asystent może zrobić, decyduje model uprawnień platformy Lyneodata, a nie model językowy. Asystent nie dostaje narzędzi do operacji ryzykownych, nie wykona zadania, do którego nie ma uprawnień, a każdy zapis wymaga akceptacji człowieka.
- **Lepiej przyspieszyć dobry model, niż wybrać szybszy.** Modele odpowiadające w 3–6 s rozwiązały najwyżej 76% zadań, wobec 90–94% u najlepszych. Najlepsze modele przyspieszyliśmy za to 1,5–1,8 raza bez utraty jakości.
- **Klient wybiera dostawcę modelu.** Czołówka obejmuje modele różnych dostawców, co ułatwia dopasowanie do wewnętrznych polityk. Otwarta architektura pozwala też podłączyć model zewnętrzny przez API tam, gdzie zasady zakładu na to pozwalają.

### Co dalej

Następny etap to kolejna faza testów i nowe zestawy narzędzi dla asystenta. Najważniejszy z nich to tryb autonomicznej pracy w tle. Asystent działa w nim jak „mózg” systemu: na bieżąco wyłapuje nieoczywiste powiązania między zdarzeniami, które wymagają zestawienia wielu źródeł danych różnego typu, i zgłasza je zespołowi utrzymania ruchu.
