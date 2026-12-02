# Site de Jocuri — Catalog Interactiv

O aplicație web interactivă dezvoltată pentru explorarea, căutarea și filtrarea unui catalog de jocuri video, construită folosind tehnologii web standard (Vanilla JavaScript, HTML5, CSS3) și gestionare asincronă a datelor în format JSON[cite: 2].

## Funcționalități principale

- **Catalog dinamic și încărcare asincronă:** Preluarea și afișarea datelor despre jocuri din fișiere JSON externe folosind API-ul `fetch`[cite: 2].
- **Rutare prin parametri URL:** Navigare și filtrare dinamică a paginilor/detaliilor jocurilor prin manipularea `URLSearchParams` (fără reîncărcarea completă a paginii)[cite: 2].
- **Căutare în timp real cu sugestii automate:** Bară de căutare interactivă (*autocomplete*) care filtrează instantaneu titlurile pe măsură ce utilizatorul tastează[cite: 2].
- **Sistem de recenzii și rating:** Posibilitatea de a acorda note și de a adăuga recenzii interactive pentru fiecare joc, cu actualizarea dinamică a interfeței (DOM)[cite: 2].
- **Validare avansată a formularelor:** Verificarea datelor introduse de utilizator în formularele de recenzii/contact folosind expresii regulate (**RegEx**)[cite: 2].

## Tehnologii utilizate

- **HTML5:** Structură semantică și formulare interactive[cite: 2].
- **CSS3:** Layout responsive (Flexbox / Grid), stilizare modernă și tranziții vizuale[cite: 2].
- **JavaScript (ES6+):** Manipulare DOM, programare asincronă (`async/await`, `fetch`), `URLSearchParams`, expresii regulate (RegEx) și stocare locală (`localStorage`)[cite: 2].
- **JSON:** Structurarea și stocarea bazei de date a catalogului de jocuri[cite: 2].

## Cum se rulează proiectul local

Deoarece aplicația folosește cereri asincrone (`fetch`) pentru a încărca fișierele JSON, este necesară rularea printr-un server local (deschiderea directă a fișierului `index.html` poate fi blocată de politica CORS a browserului):

1. Clonează acest repository:
   ```bash
   git clone [https://github.com/](https://github.com/)[utilizator]/[nume-repo].git
