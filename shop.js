/* =====================================================================
   TIZZONE · dati del negozio (blogger, prodotti, spedizioni)
   Questo è l'unico file da modificare per cambiare prezzi, sconti,
   spedizioni o aggiungere un blogger.
   ===================================================================== */

/* BLOGGER: un rigo per ogni blogger.
   Link da dare al blogger:  https://tizzone.it/?b=NOME  (funziona anche il vecchio tizzone.it/offerta.html?b=NOME)
   - nome:   come compare nella pagina
   - codice: lo stesso codice promozionale creato su Stripe
   - sconto: percentuale
   - omaggio: (facoltativo) prodotti regalati con questo codice.
       "regali" = cosa si regala, "con" = per quale acquisto (scritto per il cliente).
       Il regalo vale solo per le versioni dei prodotti che hanno  omaggio: true */
const BLOGGER = {
  sashaelena: { nome: "Sasha Elena", codice: "SASHAELENA", sconto: 10,
                omaggio: { regali: [ { nome: "Griglia 45×45", valore: 349 }, { nome: "Coperchio", valore: 199 } ],
                           con: "il braciere Ulivo" } }
};

/* SPEDIZIONE GRATIS: fino a questa data (compresa) la spedizione è gratis.
   Il prezzo della spedizione resta visibile barrato, con il risparmio.
   Metti null per togliere la promozione. */
const SPEDIZIONE_GRATIS_FINO_AL = "2026-12-31";

/* TEMPI DI CONSEGNA */
const CONSEGNA = {
  normale: "Spedizione entro 15 giorni dal pagamento",
  pronta:  "Pronta consegna: spediamo entro 5 giorni dal pagamento"
};

/* PRODOTTI
   - pronta: true se il pezzo è già pronto in magazzino (spedizione in 5 giorni)
   - foto: la prima foto è quella che compare nella lista prodotti
   - varianti: ogni misura/versione ha prezzo, spedizione (in euro) e link Stripe.
     spedizione: null = da confermare (si chiede il preventivo)
     stripe: ""  = per ora solo su preventivo (il pulsante "Acquista online" non compare) */
const PRODOTTI = [
  { id: "ulivo", gruppo: "barbecue", nome: "Ulivo", categoria: "Barbecue scultura · acciaio corten, taglio laser",
    foto: ["img/ulivo-giardino.jpg","img/ulivo-braciere-colline.jpg","img/ulivo-lago.jpg","img/ulivo-paella.jpg","img/ulivo-banco.jpg","img/ulivo-1.jpg","img/ulivo-2.jpg","img/ulivo-3.jpg","img/ulivo-4.jpg","img/ulivo-5.jpg","img/ulivo-6.jpg"],
    breve: "Braciere scultoreo con banco di servizio abbinato e ulivo a taglio laser.",
    desc: "Braciere scultoreo in acciaio corten con base a colonna e banco di servizio abbinato, decorato con un ulivo a taglio laser. Piano superiore con griglia removibile per la cottura, cassetto per la cenere e valvola per regolare l'aria. Banco con ripiani aperti per legna e utensili. Pezzo unico, saldato e rifinito a mano.",
    pronta: false,
    varianti: [
      { nome: "Set completo: braciere + banco", foto: 0, misure: "Braciere 100×100 cm, H 91/105 cm · Banco 100×50×65 cm", prezzo: 3250, spedizione: 120, stripe: "" },
      { nome: "Solo braciere", foto: 1, omaggio: true, misure: "100×100 cm, H 91/105 cm", prezzo: 2400, spedizione: 70, stripe: "" },
      { nome: "Solo banco", foto: 4, misure: "100×50×65 cm", prezzo: 850, spedizione: 50, stripe: "" }
    ] },
  { id: "cervo", gruppo: "barbecue", nome: "Tizzone Cervo", categoria: "Barbecue scultura · acciaio corten, taglio laser",
    foto: ["img/cervo-1.jpg","img/cervo-2.jpg","img/cervo-3.jpg","img/cervo-4.jpg","img/cervo-5.jpg"],
    breve: "Un cervo quasi a grandezza naturale in corten traforato, con corpo brace estraibile.",
    desc: "Il pezzo più scenografico della collezione: un cervo a grandezza quasi naturale in acciaio corten traforato, con corpo brace estraibile e griglia scola grassi in acciaio inox da 50×30 cm. Scultura da giardino di giorno, barbecue da vivere la sera.",
    pronta: false,
    varianti: [ { nome: "Tizzone Cervo", misure: "L 121 cm · H 147 cm", prezzo: 1480, spedizione: 50, stripe: "" } ] },
  { id: "griglia", gruppo: "accessori", nome: "Griglia", categoria: "Accessorio · acciaio al carbonio",
    foto: ["img/griglia.jpg"],
    breve: "Griglia pesante in acciaio al carbonio da 10 mm, 45×45 cm.",
    desc: "Griglia pesante in acciaio al carbonio da 10 mm: tiene il calore a lungo e lascia il segno sulla carne.",
    pronta: false,
    varianti: [ { nome: "Griglia 45×45", misure: "45×45 cm · spessore 10 mm", prezzo: 349, spedizione: 10, stripe: "" } ] },
  { id: "coperchio", gruppo: "accessori", nome: "Coperchio", categoria: "Accessorio · ferro verniciato",
    foto: ["img/coperchio.jpg"],
    breve: "Coperchio in ferro verniciato per coprire il piano del barbecue.",
    desc: "Coperchio in ferro verniciato per coprire il piano quando il barbecue non è in uso.",
    pronta: false,
    varianti: [ { nome: "Coperchio", misure: "spessore 1 mm", prezzo: 199, spedizione: 10, stripe: "" } ] },
  { id: "utensili", gruppo: "accessori", nome: "Utensili", categoria: "Accessorio · acciaio inox e legno",
    foto: ["img/utensili.jpg"],
    breve: "Set di spatole in acciaio inox con manico in legno.",
    desc: "Spatole in acciaio inox con manico in legno, per girare e servire direttamente sulla piastra.",
    pronta: false,
    varianti: [ { nome: "Set di spatole", misure: "", prezzo: 50, spedizione: 10, stripe: "" } ] },
  { id: "cubo", gruppo: "portalegna", nome: "Cubo", categoria: "Porta legna scultura · acciaio corten 3 mm",
    foto: ["img/cubo-1.jpg","img/cubo-2.jpg","img/cubo-3.jpg","img/cubo-4.jpg","img/cubo-5.jpg","img/cubo-6.jpg"],
    breve: "Porta legna a cassa in corten da 3 mm, in due misure.",
    desc: "Porta legna a cassa in acciaio corten da 3 mm, con una fessura verticale sul fronte che blocca i ceppi in posizione. Essenziale e robusto, prende la sua ruggine viva col tempo, dentro casa o fuori.",
    pronta: false,
    varianti: [
      { nome: "33×33×33 cm", misure: "33×33×33 cm", prezzo: 170, spedizione: 20, stripe: "" },
      { nome: "44×44×33 cm", misure: "44×44×33 cm", prezzo: 190, spedizione: 20, stripe: "" }
    ] },
  { id: "fiamma", gruppo: "portalegna", nome: "Fiamma", categoria: "Porta legna scultura · acciaio corten",
    foto: ["img/fiamma-1.jpg","img/fiamma-2.jpg","img/fiamma-3.jpg"],
    breve: "Porta legna aperto con fiancate traforate a motivo di fiamma e maniglia.",
    desc: "Porta legna a struttura aperta in acciaio corten, con due fiancate traforate a motivo di fiamma e maniglia integrata per il trasporto. Essenziale e scultoreo, lascia la legna in vista, dentro casa o fuori.",
    pronta: false,
    varianti: [
      { nome: "51×30×35 cm", misure: "51×30×35 cm", prezzo: 195, spedizione: 20, stripe: "" },
      { nome: "40×60×30 cm", misure: "40×60×30 cm", prezzo: 205, spedizione: 20, stripe: "" }
    ] },
  { id: "fioriera", gruppo: "fioriere", nome: "Fioriera", categoria: "Arredo scultura · acciaio corten",
    foto: ["img/fioriera-1.jpg","img/fioriera-2.jpg","img/fioriera-3.jpg","img/fioriera-4.jpg","img/fioriera-5.jpg"],
    breve: "Fioriera in corten saldata e rifinita a mano, in oltre 30 misure.",
    desc: "Fioriera in acciaio corten, saldata e rifinita a mano. La superficie si ossida naturalmente col tempo, per un arredo che invecchia bene sia in giardino che in terrazza. Disponibile in oltre 30 misure, e su misura a richiesta.",
    pronta: false,
    varianti: [
      ["40×40×60",259.99],["40×40×80",299.99],["40×40×100",349.99],["50×50×50",279.99],["50×50×80",349.99],["50×50×100",469.99],
      ["60×60×60",409.99],["70×70×70",489.99],["80×40×40",279.99],["80×40×80",499.99],["80×80×40",449.99],["80×80×60",579.99],
      ["80×80×80",669.99],["90×30×80",499.99],["90×50×60",499.99],["100×40×40",309.99],["100×40×80",539.99],["100×50×50",489.99],
      ["100×100×40",519.99],["100×100×60",679.99],["100×100×80",799.99],["100×100×100",899.99],["120×40×40",429.99],["120×40×80",619.99],
      ["120×50×50",519.99],["120×50×60",579.99],["120×120×40",639.99],["120×120×60",819.99],["120×120×80",939.99],["140×140×40",819.99],
      ["140×140×60",939.99],["140×140×80",999.99]
    ].map(([m,p]) => ({ nome: m + " cm", misure: m + " cm", prezzo: p, spedizione: 50, stripe: "" })) }
];

/* SEZIONI della pagina principale (il menu in alto porta qui) */
const GRUPPI = [
  { id: "barbecue",   nome: "Barbecue",    testo: "Da cottura diretta a colonna, per il balcone o per il giardino." },
  { id: "accessori",  nome: "Accessori",   testo: "Per completare il barbecue e cucinare meglio." },
  { id: "portalegna", nome: "Porta legna", testo: "Per tenere la legna in ordine, dentro e fuori casa." },
  { id: "fioriere",   nome: "Fioriere",    testo: "Arredo da esterno in acciaio corten, su misura." }
];

const WA = "393520599909";
const MAIL = "info@tizzone.it";

/* ---------------------------------------------------------------------
   Da qui in giù non serve modificare nulla.
   --------------------------------------------------------------------- */
const KEY = "tizzone_blogger";

function trovaBlogger(){
  const p = new URLSearchParams(location.search);
  const id = (p.get("b") || p.get("ref") || "").toLowerCase().trim();
  if (id && BLOGGER[id]) { salvaBlogger(id); return id; }
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (s && BLOGGER[s.id] && Date.now() - s.t < 60 * 864e5) return s.id;
  } catch (e) {}
  return null;
}
function salvaBlogger(id){ try { localStorage.setItem(KEY, JSON.stringify({ id, t: Date.now() })); } catch (e) {} }
function daCodice(c){
  c = (c || "").toUpperCase().trim();
  return Object.keys(BLOGGER).find(k => BLOGGER[k].codice.toUpperCase() === c) || null;
}
function euro(n){
  const [i, d] = (Math.round(n * 100) / 100).toFixed(2).split(".");
  return "€ " + i.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (d === "00" ? "" : "," + d);
}
function scontato(prezzo, bid){
  const b = bid && BLOGGER[bid];
  return b ? Math.round(prezzo * (100 - b.sconto)) / 100 : prezzo;
}
function messaggio(bid, prodotto, variante){
  const b = bid && BLOGGER[bid];
  let t = prodotto ? `Ciao! Vorrei un preventivo per "${prodotto}".` : "Ciao! Vorrei informazioni sui vostri prodotti.";
  if (b) t += ` Ho il codice sconto ${b.codice} (dal video di ${b.nome})${haOmaggio(bid, variante) ? " con " + testoOmaggio(bid) + " in omaggio" : ""}.`;
  return t;
}
function linkWA(bid, prodotto, variante){ return `https://wa.me/${WA}?text=${encodeURIComponent(messaggio(bid, prodotto, variante))}`; }
function linkMail(bid, prodotto, variante){
  return `mailto:${MAIL}?subject=${encodeURIComponent(prodotto ? "Preventivo " + prodotto : "Richiesta informazioni")}&body=${encodeURIComponent(messaggio(bid, prodotto, variante))}`;
}
function linkStripe(bid, stripe){
  if (!stripe) return "";
  const u = new URL(stripe);
  if (bid && BLOGGER[bid]) u.searchParams.set("prefilled_promo_code", BLOGGER[bid].codice);
  u.searchParams.set("client_reference_id", bid || "sito");
  return u.toString();
}
/* prezzo mostrato nella lista: quello della prima versione ("da" se è la più economica e ce ne sono altre) */
function prezzoVetrina(p){
  const v0 = p.varianti[0].prezzo, min = Math.min(...p.varianti.map(v => v.prezzo));
  return { prezzo: v0, da: p.varianti.length > 1 && v0 === min };
}

function spedizioneGratis(){
  if (!SPEDIZIONE_GRATIS_FINO_AL) return false;
  return new Date() <= new Date(SPEDIZIONE_GRATIS_FINO_AL + "T23:59:59+01:00");
}
function dataFinePromo(){
  const [y, m, d] = SPEDIZIONE_GRATIS_FINO_AL.split("-");
  return `${+d}/${+m}/${y}`;
}
function haOmaggio(bid, variante){
  const b = bid && BLOGGER[bid];
  return !!(b && b.omaggio && variante && variante.omaggio);
}
function valoreOmaggio(bid, variante){
  return haOmaggio(bid, variante) ? BLOGGER[bid].omaggio.regali.reduce((t, o) => t + o.valore, 0) : 0;
}
function testoOmaggio(bid){
  const b = bid && BLOGGER[bid];
  return b && b.omaggio ? b.omaggio.regali.map(o => o.nome).join(" + ") : "";
}
/* es. "Griglia 45×45 + Coperchio in omaggio con il braciere Ulivo" */
function frasOmaggio(bid){
  const b = bid && BLOGGER[bid];
  return b && b.omaggio ? `${testoOmaggio(bid)} in omaggio con ${b.omaggio.con}` : "";
}

/* Campo "Hai un codice sconto?" (o conferma del codice applicato) dentro #code-box.
   onChange(id) viene chiamato con l'id del blogger, o null quando il codice viene tolto. */
function renderCodeBox(onChange){
  const box = document.getElementById("code-box");
  const bid = trovaBlogger(), b = bid && BLOGGER[bid];
  if (b) {
    box.innerHTML = `<div class="code-ok"><span>✓ Codice <b>${b.codice}</b> applicato: −${b.sconto}% su tutto${b.omaggio ? ` · ${frasOmaggio(bid)}` : ""}</span><button type="button" id="code-remove">Rimuovi</button></div>`;
    document.getElementById("code-remove").addEventListener("click", () => {
      try { localStorage.removeItem(KEY); } catch (e) {}
      history.replaceState(null, "", location.pathname + location.search.replace(/([?&])(b|ref)=[^&]*&?/g, "$1").replace(/[?&]$/, ""));
      onChange(null);
    });
  } else {
    box.innerHTML = `
      <form class="code-form" id="code-form">
        <label for="code-input">Hai un codice sconto?</label>
        <div><input id="code-input" placeholder="Scrivi il codice" autocomplete="off"><button class="btn btn-ghost" type="submit">Applica</button></div>
        <small id="code-err" class="code-err" hidden>Codice non valido, controlla e riprova.</small>
      </form>`;
    document.getElementById("code-form").addEventListener("submit", e => {
      e.preventDefault();
      const id = daCodice(document.getElementById("code-input").value);
      if (id) { salvaBlogger(id); onChange(id); }
      else document.getElementById("code-err").hidden = false;
    });
  }
}
