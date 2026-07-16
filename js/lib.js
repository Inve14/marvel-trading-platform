const privateKey = "181a44a27a53620608dce2a892723c4d1b705a0c"
const publicKey = "4389d74c1ccd6c53b512be431fabf469"

const baseUrl = "https://gateway.marvel.com:443/v1/public/characters?apikey="

// CONTROLLI VALIDITA DATI INSERITI
function controlloNome() {
    // controllo lunghezza
    if (document.getElementById('nome').value.length < 4) {
        document.getElementById('lunghezza').classList.remove("d-none")
        document.getElementById('nome').classList.add('border-danger')
    } else {
        document.getElementById('lunghezza').classList.add("d-none")
    }

    // controllo espressione caratteri
    var valore = document.getElementById('nome').value
    var espressioneCorretta = /^[a-zA-Z]+$/

    if (!(espressioneCorretta.test(valore))) {
        //ramo errore caratteri
        document.getElementById('caratteri').classList.remove("d-none")
        document.getElementById('nome').classList.add('border-danger')
    } else {
        //ramo positivo
        document.getElementById('caratteri').classList.add("d-none")
        document.getElementById('nome').classList.remove('border-danger')
        document.getElementById('nome').classList.add('border-success')
    }

}

function controlloCognome() {
    // controllo lunghezza
    if (document.getElementById('cognome').value.length < 4) {
        document.getElementById('lunghezza1').classList.remove("d-none")
        document.getElementById('cognome').classList.add('border-danger')
    } else {
        document.getElementById('lunghezza1').classList.add("d-none")
    }

    // controllo espressione caratteri
    var valore = document.getElementById('cognome').value
    var espressioneCorretta = /^[a-zA-Z]+$/

    if (!(espressioneCorretta.test(valore))) {
        //ramo errore caratteri
        document.getElementById('caratteri1').classList.remove("d-none")
        document.getElementById('cognome').classList.add('border-danger')
    } else {
        //ramo positivo
        document.getElementById('caratteri1').classList.add("d-none")
        document.getElementById('cognome').classList.remove('border-danger')
        document.getElementById('cognome').classList.add('border-success')
    }

}

function controlloMail() {
    var valore = document.getElementById('mail').value
    var espressioneCorretta = /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/

    if (espressioneCorretta.test(valore)) {
        // ramo mail corretta
        document.getElementById('mail1testo').classList.add("d-none")
        document.getElementById('mail').classList.remove('border-danger')
        document.getElementById('mail').classList.add('border-success')

    } else {
        // ramo mail errata
        document.getElementById('mail1testo').classList.remove("d-none")
        document.getElementById('mail').classList.add('border-danger')
    }
}

function controlloConfermaMail() {
    var mail = document.getElementById('mail').value
    var confermaMail = document.getElementById('confermaMail').value

    if (confermaMail == mail) {
        // le due mail corrispondono
        document.getElementById('confermaMailTesto').classList.add("d-none")
        document.getElementById('confermaMail').classList.remove('border-danger')
        document.getElementById('confermaMail').classList.add('border-success')

    } else {
        // le mail non corrispondono
        document.getElementById('confermaMailTesto').classList.remove("d-none")
        document.getElementById('confermaMail').classList.add('border-danger')
    }
}

function controlloPassword() {
    var valore = document.getElementById('password').value
    var espressioneCorretta = /(?=.*?[0-9])(?=.*?[A-Z]).{8,}/                    // vera se la password contiene almeno un numero, almeno una lettera maiuscola e la lunghezza è almeno 8 caratteri

    if (espressioneCorretta.test(valore)) {
        // password corretta
        document.getElementById('password1testo').classList.add("d-none")
        document.getElementById('password').classList.remove('border-danger')
        document.getElementById('password').classList.add('border-success')

    } else {
        // password errata
        document.getElementById('password1testo').classList.remove("d-none")
        document.getElementById('password').classList.add('border-danger')
    }
}

function controlloConfermaPassword() {
    var password = document.getElementById('password').value
    var confermaPassword = document.getElementById('confermaPassword').value

    if (confermaPassword == password) {
        // le due password corrispondono
        document.getElementById('confermaPasswordTesto').classList.add("d-none")
        document.getElementById('confermaPassword').classList.remove('border-danger')
        document.getElementById('confermaPassword').classList.add('border-success')

    } else {
        // le password non corrispondono
        document.getElementById('confermaPasswordTesto').classList.remove("d-none")
        document.getElementById('confermaPassword').classList.add('border-danger')
    }
}

function controlloNickname() {
    var nickname = document.getElementById('nickname').value;

    // Controllo lunghezza
    if (nickname.length < 4) {
        document.getElementById('lunghezza2').classList.remove("d-none");
        document.getElementById('nickname').classList.add('border-danger')
    } else {
        document.getElementById('lunghezza2').classList.add("d-none");
    }

    // Controllo esistenza nickname
    if (isNicknameAlreadyUsed(nickname)) {
        document.getElementById('nickUtilizzato').classList.remove("d-none");
        document.getElementById('nickname').classList.add('border-danger')
    } else {
        document.getElementById('nickUtilizzato').classList.add("d-none");
    }

    // Applica il bordo success solo se entrambe le condizioni sono soddisfatte
    if (nickname.length >= 4 && !isNicknameAlreadyUsed(nickname)) {
        document.getElementById('nickname').classList.remove('border-danger')
        document.getElementById('nickname').classList.add('border-success');
    } else {
        document.getElementById('nickname').classList.remove('border-success');           // Rimuovi la classe success se non applicabile
    }
}

function isNicknameAlreadyUsed(nickname) {
    var utenti = JSON.parse(localStorage.getItem('utenti')) || []; // Ottieni l'array degli utenti

    for (var i = 0; i < utenti.length; i++) {
        if (utenti[i].nickname === nickname) {
            return true; // Il nickname è già in uso
        }
    }

    return false; // Il nickname non è in uso
}

function controlloValoriFinale() {
    // funzione ausiliaria per controllare se tutti i campi sono compilati
    if (document.getElementById('nome').value == "" || document.getElementById('cognome').value == "" || document.getElementById('mail').value == "" || document.getElementById('confermaMail').value == "" || document.getElementById('password').value == "" || document.getElementById('confermaPassword').value == "" || document.getElementById('nickname').value == "" || document.getElementById('supereroePreferito').value === "Seleziona il Supereroe") {
        // caso negativo, almeno un campo è vuoto
        return false
    }

    //caso negativo, ci sono dei campi con errori
    if (document.getElementById('password').classList.contains('border-danger') || document.getElementById('nome').classList.contains('border-danger') || document.getElementById('cognome').classList.contains('border-danger') || document.getElementById('mail').classList.contains('border-danger') || document.getElementById('confermaMail').classList.contains('border-danger') || document.getElementById('confermaPassword').classList.contains('border-danger') || document.getElementById('nickname').classList.contains('border-danger')) {
        return false
    }
    return true
}

function controllaEsistenzaUtente(newUtente, utenti) {

    // Scorro l'array per ricercare l'utente
    var risultato = utenti.find(utente => utente.mail == newUtente.mail)

    if (risultato != undefined) {
        return true
    } else {
        return false
    }


}

// REGISTRAZIONE
function registrazione() {
    if (controlloValoriFinale()) {

        var nome = document.getElementById('nome').value
        var cognome = document.getElementById('cognome').value
        var email = document.getElementById('mail').value
        var password = document.getElementById('password').value
        var nickname = document.getElementById('nickname').value


        var mappa = new Map()
        var crediti = 0

        var utente = {
            'nome': nome,
            'cognome': cognome,
            'mail': email,
            'password': password,
            'nickname': nickname,
            'figurinePossedute': mappa,
            'crediti': crediti,
            'carteCredito': []
        }

        var utenti = []

        var mappaScambi = new Map()
        if (window.localStorage.getItem('scambiProposti') == null) {
            window.localStorage.setItem('scambiProposti', JSON.stringify(mappaScambi))
        }



        if (window.localStorage.getItem('utenti') != null) {
            utenti = JSON.parse(
                window.localStorage.getItem('utenti')
            )
        }

        if (!controllaEsistenzaUtente(utente, utenti)) {
            utenti.push(utente)
            window.location.href = '../dashboard/homepage.html'
        } else {
            alert("Utente già esistente")
        }

        window.localStorage.setItem('utenti', JSON.stringify(utenti))
        window.localStorage.setItem('logged', utente.nickname);


    } else {
        document.getElementById('erroreRegistrazione').classList.remove("d-none");

    }
}

// Questa funzione (e variabile) serve per far decidere all'utente se vuole visualizzare la password o se vuole censurarla
var isClicked = false
function stileOcchi() {
    var password = document.getElementById('password')
    var passwordConferma = document.getElementById('confermaPassword')

    // modifico l'aspetto della password (censurata o non)
    if (isClicked) {
        // censura non attiva
        password.type = "password"
        passwordConferma.type = "password"
    } else {
        // censura attiva
        password.type = "text"
        passwordConferma.type = "text"
    }
    isClicked = !isClicked
    var occhio = document.getElementById('occhio')
    occhio.style.background = (isClicked == true) ? "rgba(151,181,252,255)" : "rgba(255, 255, 255, 1)"
}

// LOGIN
function login() {

    var campoMailNick = document.getElementById('mailORnickname').value
    var campoPassword = document.getElementById('password').value

    if (window.localStorage.getItem('utenti') != null) {
        var utenti = JSON.parse(
            window.localStorage.getItem('utenti')
        )
    }

    // cerco se l'utente esiste 
    if (utenti.find(utente => utente.mail == campoMailNick) != undefined || utenti.find(utente => utente.nickname == campoMailNick) != undefined && utenti.find(utente => utente.password == campoPassword) != undefined) {
        // ramo utente esistente
        var utente = utenti.find(utente =>
            utente.mail == campoMailNick || utente.nickname == campoMailNick
        )
        window.localStorage.setItem('logged', utente.nickname)
        window.location.href = '../dashboard/homepage.html'
    } else {
        // ramo utente non esistente
        document.getElementById('erroreLogin').classList.remove("d-none");
    }

}

function logged() {

    if (window.localStorage.getItem('logged') != null) {
        var logged = window.localStorage.getItem('logged')
        var benvenuto = document.getElementById('benvenuto')
        var crediti = document.getElementById('crediti')

        var utenti = JSON.parse(localStorage.getItem('utenti'))
        var utente = utenti.find(utente => utente.nickname === logged)
        var creditiPosseduti = utente.crediti

        benvenuto.classList.remove('d-none')
        benvenuto.innerHTML = "Benvenuto " + logged
        crediti.classList.remove('d-none')
        crediti.innerHTML = "Crediti " + creditiPosseduti

        return logged

    } else {
        return false
    }
}

// GESTIONE PROFILO
function modificaCampo(campo) {


    var functionName = "controllo" + campo.charAt(0).toUpperCase() + campo.slice(1); // Ciò che c'è oltre il + mi serve per trasformare la prima lettera del campo in maiuscola (ogni funzione di controllo è scritta per esempio così: controlloNickname)

    window[functionName](); // Apre la funzione di controllo corrispondente

    var erroreCampo = 'errore' + campo

    if (document.getElementById(campo).classList.contains('border-danger') || document.getElementById(campo).value == "") {
        // Qualche tipo di errore
        document.getElementById(erroreCampo).classList.remove("d-none")

    } else {
        // Modifica avvenuta con successo
        document.getElementById(erroreCampo).classList.add("d-none")
        var utenti = JSON.parse(
            window.localStorage.getItem('utenti')
        )
        var utente = utenti.find(utente => utente.nickname == window.localStorage.getItem('logged'))
        utente[campo] = document.getElementById(campo).value
        localStorage.setItem('utenti', JSON.stringify(utenti));
        window.localStorage.setItem('logged', utente.nickname);
        window.location.href = '../dashboard/homepage.html'
        alert("campo " + campo + " cambiato con successo")
    }


}

// ACQUISTO PACCHETTI
function datiPersonaggio() {
    var ts = new Date().getTime()
    var hash = md5(ts + privateKey + publicKey)
    var nRandom = generateRandomOffset(1, 1560)
    var url = baseUrl + publicKey + "&ts=" + ts + "&hash=" + hash + "&limit=1&offset=" + nRandom

    fetch(url)
        .then((response) => response.json())
        .then(personaggio => card(personaggio))
}

function card(personaggio) {
    // Funzione che duplica la card iniziale per generare un clone con i dati del personaggio
    var pathImmagine = personaggio.data.results[0].thumbnail.path

    console.log(window.location.pathname)
    if (window.location.pathname.endsWith('generazionepacchetti.html')) {
        // Mi assicuro che sono nella sezione acquisto pacchetti e non in quella della stampa dell'album
        if (verificaPresenzaImmagine(pathImmagine) || personaggio.data.results[0].description === "" || personaggio.data.results[0].thumbnail.extension === "gif" || personaggio.data.results[0].thumbnail.extension === "png") {
            datiPersonaggio()
            return;
        }
    }

    var id = personaggio.data.results[0].id

    var card = document.getElementById('card');

    var clone = card.cloneNode(true);

    clone.id = 'badge-' + id;

    clone.getElementsByClassName('card-title')[0].innerHTML = personaggio.data.results[0].name

    var description = personaggio.data.results[0].description;
    if (description.length <= 150) {
        clone.getElementsByClassName('card-text')[0].innerHTML = description;
    } else {
        clone.getElementsByClassName('card-text')[0].innerHTML = description.substring(0, 250) + "...";
    }

    clone.getElementsByClassName('img-fluid')[0].src = personaggio.data.results[0].thumbnail.path + ".jpg"

    card.after(clone)
    clone.classList.remove('d-none')

    // Recupero i dati dell'utente che ha effetuato l'acquisto e aggiungo la card tra quelle possedute
    if (window.location.pathname.endsWith('generazionepacchetti.html')) {
        // Mi assicuro di essere nella pagina di acquisto figurine e non in quella di stampa dell'album, altrimenti duplicherei ogni figurina posseduta nell'album dell'utente ogni qualvolta l'utente stesso richieda di visionare il proprio album
        var utenti = JSON.parse(localStorage.getItem('utenti'))
        var utenteLoggato = window.localStorage.getItem('logged')
        var utente = utenti.find(utente => utente.nickname === utenteLoggato)

        if (!utente.figurinePossedute[id]) {
            utente.figurinePossedute[id] = 1
        } else {
            utente.figurinePossedute[id]++
        }

        localStorage.setItem('utenti', JSON.stringify(utenti))
    }


}

// Genera le doppie degli altri utenti, tenendo in considerazione chi è il proprietario della carta
function cardDoppieUtenti(personaggio, proprietario) {
    // Funzione che duplica la card iniziale per generare un clone con i dati del personaggio
    var pathImmagine = personaggio.data.results[0].thumbnail.path


    if (window.location.pathname.endsWith('generazionepacchetti.html')) {
        // Mi assicuro che sono nella sezione acquisto pacchetti e non in quella della stampa dell'album
        if (verificaPresenzaImmagine(pathImmagine) || personaggio.data.results[0].description === "" || personaggio.data.results[0].extension === "gif" || personaggio.data.results[0].extension === "png") {
            datiPersonaggio()
            return;
        }
    }

    var id = personaggio.data.results[0].id

    var card = document.getElementById('card');

    var clone = card.cloneNode(true);

    clone.id = 'badge-' + id;

    clone.getElementsByClassName('card-title')[0].innerHTML = personaggio.data.results[0].name

    var description = personaggio.data.results[0].description;
    if (description.length <= 150) {
        clone.getElementsByClassName('card-text')[0].innerHTML = description;
    } else {
        clone.getElementsByClassName('card-text')[0].innerHTML = description.substring(0, 250) + "...";
    }

    clone.getElementsByClassName('img-fluid')[0].src = personaggio.data.results[0].thumbnail.path + ".jpg"

    // Registro il nickname del proprietario in modo tale da sapere l'utente con cui verrà fatto lo scambio    
    clone.getElementsByClassName('proprietario')[0].textContent = proprietario.nickname
    clone.getElementsByClassName('proprietario')[0].classList.add('d-none')

    card.after(clone)
    clone.classList.remove('d-none')

    // Recupero i dati dell'utente che ha effetuato l'acquisto e aggiungo la card tra quelle possedute
    if (window.location.pathname.endsWith('generazionepacchetti.html')) {
        // Mi assicuro di essere nella pagina di acquisto figurine e non in quella di stampa dell'album, altrimenti duplicherei ogni figurina posseduta nell'album dell'utente ogni qualvolta l'utente stesso richieda di visionare il proprio album
        if (!utente.figurinePossedute[id]) {
            utente.figurinePossedute[id] = 1
        } else {
            utente.figurinePossedute[id]++
        }

        localStorage.setItem('utenti', JSON.stringify(utenti))
    }


}

function verificaPresenzaImmagine(stringa) {
    // Funzione che verifica la presenza o meno dell'immagine nel personaggio, in modo tale da proporre card uniche con l'immagine
    var ultime10Lettere = stringa.slice(-19);

    if (ultime10Lettere === "image_not_available") {
        return true;
    } else {
        return false;
    }

}

function generateRandomOffset(min, max) {
    // Funziona che genera un numero casuale da 1 a 1560 (numero totale di personaggi)
    return Math.floor(Math.random() * (max - min + 1)) + 1;
}

function genera5Carte() {
    // Funzione che genera 5 carte casuali

    for (var i = 0; i < 5; i++) {
        datiPersonaggio()
    }

}

function prossimoPacchetto() {
    var queryString = window.location.search
    var params = new URLSearchParams(queryString)
    var npacchetti = params.get("npacchetti")
    var corrente = params.get("corrente")
    corrente++
    window.location.href = "generazionepacchetti.html?npacchetti=" + npacchetti + "&corrente=" + (corrente)
}

function generazionePacchetto() {
    var queryString = window.location.search
    var params = new URLSearchParams(queryString)
    var npacchetti = params.get("npacchetti")
    var corrente = params.get("corrente")

    var progressivoPacchetto = document.getElementById('progressivoPacchetto');
    progressivoPacchetto.innerHTML = `Pacchetto ${corrente} di ${npacchetti}`;

    genera5Carte()

    if (corrente == npacchetti) {
        // Ultimo pacchetto
        document.getElementById('collezionaCarte').classList.remove("d-none")
    } else {
        document.getElementById('prossimoPacchetto').classList.remove("d-none")
    }

}

// IL TUO ALBUM
function albumFigurine() {
    var ts = new Date().getTime()
    var hash = md5(ts + privateKey + publicKey)
    var utenti = JSON.parse(localStorage.getItem('utenti'))
    var utenteLoggato = window.localStorage.getItem('logged')
    var utente = utenti.find(utente => utente.nickname === utenteLoggato)

    if (utente.figurinePossedute) {
        for (var idCarta in utente.figurinePossedute) {
            var url = baseUrl + publicKey + "&ts=" + ts + "&hash=" + hash + "&id=" + idCarta
            fetch(url)
                .then((response) => response.json())
                .then(personaggio => card(personaggio))
        }
    }



}

// CANCELLAZIONE UTENTE
function rimuoviUtente() {
    var utenti = JSON.parse(localStorage.getItem('utenti'))
    var utenteLoggato = window.localStorage.getItem('logged')

    // Trova l'indice dell'utente all'interno dell'array
    var utenteIndex = utenti.findIndex(utente => utente.nickname === utenteLoggato);

    if (utenteIndex !== -1) {
        console.log("utenteIndex")
        // Rimuovi l'utente dall'array
        utenti.splice(utenteIndex, 1)
        // Aggiorna l'array nel Local Storage
        localStorage.setItem('utenti', JSON.stringify(utenti))
        alert("Profilo eliminato con successo")
    }
}

// CONTROLLO CARTA DI CREDITO
function controlloDatiCarta() {
    var nomeCognome = document.getElementById('nomeCognome').value
    var numeroCarta = document.getElementById('numeroCarta').value
    var CVV = document.getElementById('CVV').value


    var espressioneCorrettaNome = /^[A-Za-z]{3,}\s[A-Za-z]{3,}\s?$/
    var espressioneCorrettaNumero = /^\d{16}$/
    var espressioneCorrettaCVV = /^\d{3}$/

    if (espressioneCorrettaNome.test(nomeCognome) && espressioneCorrettaNumero.test(numeroCarta) && espressioneCorrettaCVV.test(CVV)) {
        var logged = window.localStorage.getItem('logged')
        var utenti = JSON.parse(localStorage.getItem('utenti'))
        var utente = utenti.find(utente => utente.nickname === logged)
        utente.carteCredito.push(numeroCarta)
        localStorage.setItem('utenti', JSON.stringify(utenti))
        window.location.href = "cartapagamento.html"
    } else {
        document.getElementById('errore').classList.remove('d-none')
    }

}

function carteRegistrate() {
    var utenti = JSON.parse(localStorage.getItem('utenti'))
    var logged = window.localStorage.getItem('logged')
    var utente = utenti.find(utente => utente.nickname === logged)

    if (!(utente.carteCredito.length === 0)) {
        document.getElementById('carteRegistrate').classList.remove("d-none");

        for (var i = 0; i < utente.carteCredito.length; i++) {
            var carta = document.getElementById('carta')
            var clone = carta.cloneNode(true)
            var cartaCompleta = utente.carteCredito[i];
            var ultimeQuattroCifre = cartaCompleta.slice(-4);
            var cartaFormattata = "**** **** **** " + ultimeQuattroCifre;

            clone.textContent = cartaFormattata; carta.after(clone)
            clone.classList.remove('d-none')

        }

    }
}

function acquistaCrediti(n) {
    var logged = window.localStorage.getItem('logged')
    var utenti = JSON.parse(localStorage.getItem('utenti'))
    var utente = utenti.find(utente => utente.nickname === logged)

    if (utente.carteCredito.length === 0) {
        document.getElementById('erroreCarta').classList.remove("d-none")
    } else {
        utente.crediti += n
        localStorage.setItem('utenti', JSON.stringify(utenti))
        window.location.href = 'acquistopacchetti.html'
    }
}

function controlloCreditiAcquisto(n) {
    var logged = window.localStorage.getItem('logged')
    var utenti = JSON.parse(localStorage.getItem('utenti'))
    var utente = utenti.find(utente => utente.nickname === logged)

    if (utente.crediti >= n) {
        utente.crediti -= n
        localStorage.setItem('utenti', JSON.stringify(utenti))
        window.location.href = 'generazionepacchetti.html?npacchetti=' + n + '&corrente=1'
    } else {
        document.getElementById('errore').classList.remove("d-none")
    }
}

// FIGURINE DOPPIE POSSEDUTE
function letuedoppie() {
    var ts = new Date().getTime()
    var hash = md5(ts + privateKey + publicKey)
    var utenti = JSON.parse(localStorage.getItem('utenti'))
    var utenteLoggato = window.localStorage.getItem('logged')
    var utente = utenti.find(utente => utente.nickname === utenteLoggato)

    if (utente.figurinePossedute) {
        for (var idCarta in utente.figurinePossedute) {
            if (utente.figurinePossedute[idCarta] > 1) {
                var url = baseUrl + publicKey + "&ts=" + ts + "&hash=" + hash + "&id=" + idCarta
                fetch(url)
                    .then((response) => response.json())
                    .then(personaggio => card(personaggio))
            }
        }
    }
}

function iTuoiScambiProposti() {
    var ts = new Date().getTime()
    var hash = md5(ts + privateKey + publicKey)
    var scambiProposti = JSON.parse(localStorage.getItem('scambiProposti'))
    var logged = window.localStorage.getItem('logged')


    for (let chiaveScambio in scambiProposti) {
        var valoreScambio = scambiProposti[chiaveScambio]
        var utenteChiave = chiaveScambio.split('-')[1]

        if (utenteChiave == logged) {
            var idValore = valoreScambio.split('-')[0]
            var url = baseUrl + publicKey + "&ts=" + ts + "&hash=" + hash + "&id=" + idValore
            fetch(url)
                .then((response) => response.json())
                .then(personaggio => card(personaggio))
        }
    }

}

// FIGURINE DOPPIE UTENTI
function doppieutenti() {
    var ts = new Date().getTime()
    var hash = md5(ts + privateKey + publicKey)
    var utenti = JSON.parse(localStorage.getItem('utenti'))
    var nickLoggato = window.localStorage.getItem('logged')
    var utenteLoggato = utenti.find(utente => utente.nickname === nickLoggato)
    var carteUtenteLoggato = utenteLoggato.figurinePossedute

    // Con l'aiuto di ChatGpt ho capito  che non veniva passato l'utente corrente ma inspiegabilmente l'utente loggato in quel momento, dunque ho sistemato risolvendo il problema delle chiusure in loop
    for (var i = 0; i < utenti.length; i++) {
        (function (utenteAttuale) {
            for (var idCarta in utenteAttuale.figurinePossedute) {
                if (utenteAttuale.figurinePossedute[idCarta] > 1 && (utenteAttuale.nickname !== nickLoggato) && (!carteUtenteLoggato[idCarta])) {
                    var url = baseUrl + publicKey + "&ts=" + ts + "&hash=" + hash + "&id=" + idCarta;
                    fetch(url)
                        .then((response) => response.json())
                        .then(personaggio => cardDoppieUtenti(personaggio, utenteAttuale));
                }
            }
        })(utenti[i]);
    }

}

function propostaScambio(cardElement) {
    // Recupera l'id della carta e porta alla pagina di selezione della figurina con cui effettuare lo scambio
    var idCarta = cardElement.getAttribute("id")
    idCarta = idCarta.substr(idCarta.length - 7)
    window.location.href = '../album/doppieutenti.html?idcarta=' + idCarta
}

function mostrafinestraDialogo(cardElement) {
    // Mostra le opzioni necessarie (Annulla e Conferma) per poter portare a termine la proposta di scambio
    var opzioniScelta = cardElement.querySelector("#opzioniScelta")
    opzioniScelta.classList.remove("d-none")
    var bottoneProponiScambio = cardElement.querySelector("#button")
    bottoneProponiScambio.classList.add("d-none")

}

function annullaPropostaScambio(cardElement) {
    // Una volta che l'utente decide di annullare lo scambio, magari scegliendo un'altra opzione, si torna alla finestra di dialogo precedente
    var opzioniScelta = cardElement.querySelector("#opzioniScelta")
    opzioniScelta.classList.add("d-none")
    var bottoneProponiScambio = cardElement.querySelector("#button")
    bottoneProponiScambio.classList.remove("d-none")
}

function confermaPropostaScambio(cardElement) {
    // L'utente conferma la proposta di scambio
    // L'idCarta1 rappresenta la carta dell'utente che propone dello scambio
    // L'idCarta2 rappresenta la carta (appartenente ad un altro utente) con il quale viene scelto di effettuare lo scambio

    var idCarta2 = cardElement.getAttribute("id")
    idCarta2 = idCarta2.substr(idCarta2.length - 7)

    var queryString = window.location.search
    var params = new URLSearchParams(queryString)
    var idCarta1 = params.get("idcarta")

    var scambiProposti = JSON.parse(localStorage.getItem('scambiProposti'))


    var logged = window.localStorage.getItem('logged')
    var chiaveScambio = idCarta1 + "-" + logged
    var valoreScambio = idCarta2 + "-" + cardElement.querySelector(".proprietario").textContent

    scambiProposti[chiaveScambio] = valoreScambio

    localStorage.setItem('scambiProposti', JSON.stringify(scambiProposti))

    window.location.href = '../trading/letuepropostescambio.html'


}

function visualizzaScambiUtenti() {
    var ts = new Date().getTime()
    var hash = md5(ts + privateKey + publicKey)
    var scambiProposti = JSON.parse(localStorage.getItem('scambiProposti'))
    var logged = window.localStorage.getItem('logged')

    function elaboraProposta(chiaveScambio, valoreScambio) {
        var utenteValore = valoreScambio.split('-')[1]
        var utenteChiave = chiaveScambio.split('-')[1]
        var idValore = valoreScambio.split('-')[0]
        var idChiave = chiaveScambio.split('-')[0]

        if (utenteValore == logged) {
            document.getElementById('proposteScambio').classList.remove("d-none")

            var url1 = baseUrl + publicKey + "&ts=" + ts + "&hash=" + hash + "&id=" + idChiave;

            fetch(url1)
                .then(function (response) {
                    return response.json();
                })
                .then(function (personaggio1) {
                    var stringa1 = utenteChiave + " propone di scambiare " + personaggio1.data.results[0].name;
                    var immagine1 = personaggio1.data.results[0].thumbnail.path + ".jpg";

                    var url2 = baseUrl + publicKey + "&ts=" + ts + "&hash=" + hash + "&id=" + idValore;
                    return fetch(url2)
                        .then(function (response) {
                            return response.json();
                        })
                        .then(function (personaggio2) {
                            var stringa2 = "In cambio della tua carta " + personaggio2.data.results[0].name;
                            var immagine2 = personaggio2.data.results[0].thumbnail.path + ".jpg";

                            var id = personaggio2.data.results[0].id
                            var card = document.getElementById('proposta');
                            var clone = card.cloneNode(true);
                            clone.id = idChiave + '-' + utenteChiave;

                            clone.querySelector('.stringa1').innerHTML = stringa1;
                            clone.querySelector('.img1').src = immagine1;
                            clone.querySelector('.stringa2').innerHTML = stringa2;
                            clone.querySelector('.img2').src = immagine2;

                            card.after(clone);
                            clone.classList.remove('d-none');
                        });
                });
        }
    }

    for (let chiaveScambio in scambiProposti) {
        var valoreScambio = scambiProposti[chiaveScambio];
        elaboraProposta(chiaveScambio, valoreScambio);
    }
}

function accettaScambio(cardElement) {
    var scambiProposti = JSON.parse(localStorage.getItem('scambiProposti'))
    var idTuaCarta = cardElement.id.split('-')[0]
    var utenteProposta = cardElement.querySelector(".stringa1").textContent.split(' ')[0]

    for (var chiave in scambiProposti) {
        var idValoreAttuale = scambiProposti[chiave].split('-')[0]
        var utenteAttuale = scambiProposti[chiave].split('-')[1]

        if (chiave.split('-')[0] == idTuaCarta && chiave.split('-')[1] == utenteProposta && scambiProposti[chiave].split('-')[0] == idValoreAttuale) {
            // Effettuo lo scambio effettivo eliminando un'occorrenza delle carte coinvolte nello scambio dei due utenti
            var logged = window.localStorage.getItem('logged')
            var utenti = JSON.parse(localStorage.getItem('utenti'))
            var utenteLoggato = utenti.find(utente => utente.nickname === logged)
            var carteUtenteLoggato = utenteLoggato.figurinePossedute


            for (var carta in carteUtenteLoggato) {
                if (carta == idValoreAttuale) {
                    carteUtenteLoggato[idValoreAttuale]--
                    if (carteUtenteLoggato[idTuaCarta] === undefined) {
                        carteUtenteLoggato[idTuaCarta] = 1
                    } else {
                        carteUtenteLoggato[idTuaCarta]++
                    }
                }
            }

            var utenteEsterno = utenti.find(utente => utente.nickname === utenteProposta)
            var carteUtenteEsterno = utenteEsterno.figurinePossedute

            for (var carta in carteUtenteEsterno) {
                if (carta == idTuaCarta) {
                    carteUtenteEsterno[idTuaCarta]--
                    console.log(carteUtenteLoggato[idTuaCarta])

                    if (carteUtenteEsterno[idValoreAttuale] === undefined) {
                        carteUtenteEsterno[idValoreAttuale] = 1
                    } else {
                        carteUtenteEsterno[idValoreAttuale]++
                    }
                }
            }
            delete scambiProposti[chiave]
            localStorage.setItem('utenti', JSON.stringify(utenti))
            localStorage.setItem('scambiProposti', JSON.stringify(scambiProposti))
        }

    }

    alert("Scambio avvenuto con successo")
    window.location.href = 'homepage.html'

}

function rifiutaScambio(cardElement) {
    var chiaveDaEliminare = cardElement.getAttribute("id")
    var scambiProposti = JSON.parse(localStorage.getItem('scambiProposti'))
    delete scambiProposti[chiaveDaEliminare]
    localStorage.setItem('scambiProposti', JSON.stringify(scambiProposti))
    window.location.href = 'homepage.html'
}

// VISUALIZZAZIONE ALBUM HOMEPAGE
function mostra8figurine() {

    var utenti = JSON.parse(localStorage.getItem('utenti'))
    var utenteLoggato = window.localStorage.getItem('logged')
    var utente = utenti.find(utente => utente.nickname === utenteLoggato)
    var idFigurineArray = Object.keys(utente.figurinePossedute)

    var randomCards = [];

    while (randomCards.length < 8) {

        if (idFigurineArray.length == 5) {
            randomCards = idFigurineArray
            break
        } else if (idFigurineArray.length === 0) {
            document.getElementById('prev').classList.add("d-none")
            document.getElementById('next').classList.add("d-none")
            document.getElementById('albumvuoto').classList.remove("d-none")
            break
        } else {
            var randomIndex = generateRandomOffset(0, idFigurineArray.length - 2);

            if (!randomCards.includes(idFigurineArray[randomIndex])) {
                randomCards.push(idFigurineArray[randomIndex]);
            }
        }
    }

    var ts = new Date().getTime()
    var hash = md5(ts + privateKey + publicKey)
    for (let idCard of randomCards) {
        var url = baseUrl + publicKey + "&ts=" + ts + "&hash=" + hash + "&id=" + idCard
        fetch(url)
            .then((response) => response.json())
            .then(personaggio => card(personaggio))
    }
}

// INFO FIGURINA
function paginaFigurina(figurina) {
    var id = figurina.getAttribute("id").split('-')[1]
    window.location.href = "infofigurina.html?id=" + id
}

function mostraFigurina() {
    var query = window.location.search
    var params = new URLSearchParams(query)
    var id = params.get("id")

    var ts = new Date().getTime()
    var hash = md5(ts + privateKey + publicKey)

    var url = baseUrl + publicKey + "&ts=" + ts + "&hash=" + hash + "&id=" + id
    fetch(url)
        .then((response) => response.json())
        .then(personaggio => dettagliCarta(personaggio))

}

function dettagliCarta(personaggio) {

    var card = document.getElementById('cardSingola');

    card.getElementsByClassName('titolo')[0].innerHTML = personaggio.data.results[0].name;
    card.getElementsByClassName('descrizione')[0].innerHTML = personaggio.data.results[0].description;

    var pathImmagine = personaggio.data.results[0].thumbnail.path
    card.getElementsByClassName('imgSingola')[0].src = pathImmagine + ".jpg";

    var utenti = JSON.parse(localStorage.getItem('utenti'))
    var utenteLoggato = window.localStorage.getItem('logged')
    var utente = utenti.find(utente => utente.nickname === utenteLoggato)

    for (var idCarta in utente.figurinePossedute) {
        if (idCarta == personaggio.data.results[0].id) {
            card.getElementsByClassName('quantità')[0].innerHTML = "Quantità posseduta: " + utente.figurinePossedute[idCarta];
        }
    }

    mostraLista(card.getElementsByClassName('comics')[0], personaggio.data.results[0].comics.items);
    mostraLista(card.getElementsByClassName('series')[0], personaggio.data.results[0].series.items);
    mostraLista(card.getElementsByClassName('events')[0], personaggio.data.results[0].events.items);

    card.classList.remove('d-none');

}

function mostraLista(container, items) {
    var lista = document.createElement('ul');

    items.forEach(item => {
        var listItem = document.createElement('li');
        listItem.textContent = item.name;
        lista.appendChild(listItem);
    });

    container.appendChild(lista);
    if (items.length == 0) {
        container.innerHTML = "dato non disponibile"
    }
}
