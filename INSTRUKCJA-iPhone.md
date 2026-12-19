# Forma na iPhonie: widget i natywna aplikacja

## 1. Widget (działa od razu, także z wersją z Safari)

1. Zainstaluj z App Store darmową aplikację **Scriptable**.
2. Otwórz w Scriptable nowy skrypt (+), nazwij go **Forma** i wklej całą zawartość pliku `widget/Forma-widget.js`.
3. W Formie: **Ustawienia › Widget › Zapisz dane widgetu** i zapisz plik w **iCloud Drive › Scriptable** (zgódź się na zastąpienie).
4. Na ekranie początkowym przytrzymaj puste miejsce › **Edytuj › Dodaj widżet › Scriptable**. Wybierz rozmiar (mały, średni lub duży).
5. Przytrzymaj widget › **Edytuj widżet** › Script: **Forma**. Działa też na ekranie blokady.

Widget pokazuje serię tygodni z wykonanym celem, pasek tego tygodnia, ostatni trening i ostatnie rekordy.
W wersji z Safari dane odświeżają się po ponownym zapisaniu ich w Ustawieniach (np. raz po treningu).

## 2. Natywna aplikacja (bez Safari)

iPhone nie pozwala instalować aplikacji spoza App Store bez podpisu Apple. Bez Maca da się to zrobić tak:

**Budowa (na Macu GitHuba, za darmo):**
1. Wyślij te zmiany do repozytorium `krazek` na GitHubie.
2. GitHub › repozytorium › **Actions › iOS – Forma.ipa › Run workflow**. Po ok. 10 minutach pobierz **Forma-ipa** (plik `Forma.ipa`).

**Instalacja z Windowsa (Sideloadly):**
1. Zainstaluj **iTunes** (wersja ze strony Apple, nie ze Sklepu Microsoft) i **Sideloadly** (sideloadly.io).
2. Podłącz iPhone kablem, przeciągnij `Forma.ipa` do Sideloadly, wpisz swoje Apple ID i kliknij **Start**.
3. Na iPhonie: **Ustawienia › Ogólne › VPN i urządzenia** › zaufaj swojemu Apple ID. Włącz też **Ustawienia › Prywatność i ochrona › Tryb dewelopera**.

**Ograniczenie darmowego Apple ID:** aplikacja działa 7 dni, potem trzeba ją ponownie podpisać w Sideloadly (dane zostają). Sideloadly może to robić sam, gdy komputer i telefon są w tej samej sieci Wi‑Fi. Z płatnym kontem Apple Developer (99 USD rocznie) można instalować przez TestFlight na 90 dni.

**Przeniesienie treningów:** natywna aplikacja ma własną bazę. W wersji z Safari zrób **Zapisz kopię**, a w natywnej **Wczytaj kopię**.

**Widget z natywną aplikacją:** dane zapisują się same po każdej zmianie do **Pliki › Na iPhonie › Forma › forma-widget.json**. W Scriptable: **Ustawienia › File Bookmarks › Pick Folder**, wybierz folder **Forma** i nazwij zakładkę **Forma**. W ustawieniach widgetu wpisz parametr `app`, żeby stuknięcie otwierało natywną Formę.
