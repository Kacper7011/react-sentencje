import { useEffect, useState } from 'react';
import Formularz from './Formularz.jsx';
import ListaSentencji from './ListaSentencji.jsx';
function App() {
 const [lista, setLista] = useState([]);
 const [status, setStatus] = useState('wczytywanie');
 useEffect(() => {
 async function wczytaj() {
 try {
 const odpowiedz = await fetch('/sentencje.json');
 const dane = await odpowiedz.json();
 setLista(dane);
 setStatus('gotowe');
 } catch (blad) {
 console.error(blad);
 setStatus('blad');
 }
 }
 wczytaj();
 }, []);
 function dodaj(tekst) {
 const nowa = { id: Date.now(), tekst: tekst };
 setLista([nowa, ...lista]);
 }
 return (
 <main>
 <h1>Sentencje</h1>
 <Formularz onDodaj={dodaj} />
 {status === 'wczytywanie' && <p>Wczytywanie…</p>}
 {status === 'blad' && <p className="blad">Nie udało się wczytać sentencji.</p>}
 {status === 'gotowe' && <ListaSentencji lista={lista} />}
 </main>
 );
 }
export default App;