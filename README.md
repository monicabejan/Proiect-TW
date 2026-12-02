# Site de Jocuri — Catalog Interactiv

O aplicație web interactivă dezvoltată pentru explorarea, căutarea și filtrarea unui catalog de jocuri video, construită folosind tehnologii web standard (Vanilla JavaScript, HTML5, CSS3) și gestionare asincronă a datelor în format JSON.

## Funcționalități principale

- **Catalog dinamic și încărcare asincronă:** Preluarea și afișarea datelor despre jocuri din fișiere JSON externe folosind API-ul `fetch`.
- **Rutare prin parametri URL:** Navigare și filtrare dinamică a paginilor/detaliilor jocurilor prin manipularea `URLSearchParams` (fără reîncărcarea completă a paginii).
- **Căutare în timp real cu sugestii automate:** Bară de căutare interactivă (*autocomplete*) care filtrează instantaneu titlurile pe măsură ce utilizatorul tastează.
- **Sistem de recenzii și rating:** Posibilitatea de a acorda note și de a adăuga recenzii interactive pentru fiecare joc, cu actualizarea dinamică a interfeței (DOM).
- **Validare avansată a formularelor:** Verificarea datelor introduse de utilizator în formularele de recenzii/contact folosind expresii regulate (**RegEx**).

## Tehnologii utilizate

- **HTML5:** Structură semantică și formulare interactive.
- **CSS3:** Layout responsive (Flexbox / Grid), stilizare modernă și tranziții vizuale.
- **JavaScript (ES6+):** Manipulare DOM, programare asincronă (`async/await`, `fetch`), `URLSearchParams`, expresii regulate (RegEx) și stocare locală (`localStorage`).
- **JSON:** Structurarea și stocarea bazei de date a catalogului de jocuri.

## Cum se rulează proiectul local

Deoarece aplicația folosește cereri asincrone (`fetch`) pentru a încărca fișierele JSON, este necesară rularea printr-un server local (deschiderea directă a fișierului `index.html` poate fi blocată de politica CORS a browserului):

1. Clonează acest repository:
   ```bash
   git clone https://github.com/monicabejan/Proiect-TW.git

2.  Deschide folderul proiectului în Visual Studio Code.
3.  Pornește aplicația folosind extensia Live Server (click dreapta pe main.html -> Open with Live Server). Aplicația se va deschide automat în browser.

## Capturi de ecran

<img width="1820" height="1080" alt="image" src="https://github.com/user-attachments/assets/4ae812b0-8e1c-4788-9eaa-7ff72284ca53" />
<img width="1820" height="1080" alt="image" src="https://github.com/user-attachments/assets/b9996156-0a2f-4da4-a058-be1d5477f08b" />

