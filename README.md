# Web & Cloud Applications Project (2022/2023)

> Progetto universitario sviluppato insieme a [Matteo Bertoletti](https://github.com/MatteoBertoletti). Repository originale: https://github.com/MatteoBertoletti/marvel-trading-platform

AFSE is an interactive web platform designed for users to collect, trade, and manage digital Marvel superhero stickers. This project was developed as part of the Web and Cloud Applications course at the University of Milan.

## 🌟 Main Features

*   **Registration & Login System**: Advanced data validation via Regex (for email, password, and nickname) and real-time checks using the `onkeyup` event.
*   **Digital Album Management**: Complete visualization of owned stickers with dynamic data integration (comics, events, series).
*   **Gamification (Packs & Credits)**: Purchase packs containing 5 random stickers for 1 credit. The unboxing experience is designed to be "satisfying" through sequential opening.
*   **Trading System**: Integrated marketplace to propose trades of "duplicate" stickers with other registered users.
*   **Profile Management**: Dedicated area for modifying personal data, managing payment methods, and account deletion.

## 🛠 Technical Architecture

### State Management (Local Storage)
In the absence of a server-side database, the project uses a complex structure in `localStorage` to ensure data persistence:

*   `utenti`: Array of objects containing credentials, sticker map (ID: occurrence), credits, and credit cards.
*   `logged`: Nickname of the user currently in the session.
*   `scambiProposti`: Map for bidirectional tracking of trade proposals.

### API Integration (Marvel)
The system retrieves information from a catalog of 1560 characters. Sticker generation involves:

*   Using the `fetch()` function for asynchronous calls.
*   A random selection algorithm based on the Marvel API's `limit` and `offset` parameters.
*   Dynamic filtering to discard characters lacking images or descriptions.

## 📁 Project Structure

```plaintext
root/
├── css/
│   └── style.css
├── js/
│   └── lib.js
├── img/
│   ├── favicon.png
│   ├── home.png
│   └── ... (other assets)
├── docs/
│   ├── TODO.txt
│   └── ...
├── pages/
│   ├── auth/
│   │   ├── login.html
│   │   └── registrazione.html
│   ├── dashboard/
│   │   └── homepage.html
│   ├── profile/
│   │   ├── editnickname.html
│   │   ├── editmail.html
│   │   ├── editpassword.html
│   │   └── cancellaprofilo.html
│   ├── store/
│   │   ├── acquistopacchetti.html
│   │   ├── cartapagamento.html
│   │   └── generazionepacchetti.html
│   ├── album/
│   │   ├── album.html
│   │   ├── infofigurina.html
│   │   └── doppieutenti.html
│   └── trading/
│       ├── scambiofigurine.html
│       └── letuepropostescambio.html
├── index.html
└── README.md
```

## 🚀 How to Test the Project

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/afse-project.git
    ```

2.  **Configure API**:
    Insert your Marvel keys (PublicKey/PrivateKey) inside `js/lib.js`.

3.  **Launch**:
    Open `index.html` in any modern browser.
