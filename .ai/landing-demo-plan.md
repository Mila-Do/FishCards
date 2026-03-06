# Plan: Interaktywne Demo na Stronie Głównej

## Cel

Pokazanie odwiedzającemu **istoty aplikacji** — flow "wklej tekst → AI generuje fiszki → przeglądaj i akceptuj" — bez rejestracji i bez prawdziwych wywołań API.

---

## Gdzie żyje

- Osobna strona `/demo` (link już istnieje w landing page jako "Zobacz demo")
- Używa `Layout.astro` z `showAuth={false}` (uproszczony nagłówek)

---

## Stany komponentu

1. **Idle** — pole tekstowe z preloadowanym przykładowym tekstem + przycisk "Generuj z AI"
2. **Loading** — spinner / skeleton przez ~2 sekundy (`setTimeout`)
3. **Wyniki** — lista 4 hardkodowanych propozycji fiszek (interaktywne)
4. **Podsumowanie** — po kliknięciu "Zapisz fiszki" — komunikat sukcesu z CTA do rejestracji

---

## User flow (krok po kroku)

```
[strona /demo]
     │
     ▼
Użytkownik widzi pole z przykładowym tekstem
     │
     ▼
Klika "Generuj z AI"
     │
     ▼
Spinner / skeleton (~2s setTimeout)
     │
     ▼
Pojawiają się 4 propozycje fiszek (animacja wejścia)
     │
     ▼
Użytkownik klika Akceptuj / Odrzuć / Edytuj na kartach
     │
     ▼
Klika "Zapisz X fiszek"
     │
     ▼
Komunikat sukcesu + przycisk "Zarejestruj się i zacznij uczyć →"
```

---

## Przykładowy tekst (preloaded)

Fragment o fotosynteze (~400 znaków) — wystarczająco edukacyjny, żeby fiszki miały sens.

```
Fotosynteza to proces biochemiczny zachodzący w chloroplastach roślin,
w którym energia świetlna jest przekształcana w energię chemiczną.
Chlorofil pochłania światło głównie w zakresie czerwonym i niebieskim.
Produktami fotosyntezy są glukoza (C6H12O6) oraz tlen (O2).
Proces przebiega w dwóch etapach: reakcjach świetlnych (faza jasna)
oraz cyklu Calvina (faza ciemna).
```

---

## Hardkodowane propozycje fiszek (mock data)

| # | Przód | Tył |
|---|-------|-----|
| 1 | Co to jest fotosynteza? | Proces biochemiczny w chloroplastach, w którym energia świetlna jest przekształcana w energię chemiczną |
| 2 | Jakie są produkty fotosyntezy? | Glukoza (C6H12O6) i tlen (O2) |
| 3 | Gdzie zachodzi fotosynteza? | W chloroplastach roślin, gdzie znajduje się chlorofil |
| 4 | Jakie dwa etapy ma fotosynteza? | Faza jasna (reakcje świetlne) i faza ciemna (cykl Calvina) |

---

## Komponenty

| Plik | Opis |
|------|------|
| `src/pages/demo.astro` | Strona demo, Layout bez auth |
| `src/components/demo/MockGeneratorDemo.tsx` | Główny komponent React (client:load) |

### MockGeneratorDemo — wewnętrzna struktura

- `useState` dla stanu (idle / loading / results / saved)
- Reużywa istniejącego `ProposalCard.tsx` z `src/components/generator/`
- Reużywa `Button`, `Textarea`, `Card` z `src/components/ui/`
- Baner informacyjny "To jest demo — dane nie są zapisywane"

---

## Co NIE wchodzi w zakres

- Prawdziwe wywołania API / LLM
- Persystencja danych
- Edycja tekstu przez użytkownika (tekst jest preloaded, tylko do odczytu lub opcjonalnie edytowalny)
- Animacje flip kart (to opcja 2)

---

## Decyzje

- **Pole tekstowe** — read-only (preloaded tekst, brak edycji przez użytkownika)
- **Licznik** — tak, pokazujemy "X/4 zaakceptowanych" na żywo
- **Przycisk "Zapisz fiszki"** — aktywny zawsze (niezależnie od liczby akceptacji)
- **Baner demo** — subtelny pasek na górze strony
