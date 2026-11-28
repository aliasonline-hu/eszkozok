# Ingyenes magyar biztonsági eszközök

Két kis eszköz az [ALIAS Tudástárából](https://aliasonline.hu/tudastar/), nyílt forráskóddal. Mindkettő csak a böngészőben fut: nincs szerver, nincs mérés, a beírt szöveg vagy a kapott jelszó nem megy el sehova. Ezt bárki ellenőrizheti a kódban, és a mellékelt oldalak tartalombiztonsági szabálya (`connect-src 'none'`) a szkriptek hálózati kéréseit is tiltja.

| Eszköz | Élő változat | Kód |
|---|---|---|
| Gyanús üzenet ellenőrző | [aliasonline.hu/tudastar/gyanus-uzenet-ellenorzo.html](https://aliasonline.hu/tudastar/gyanus-uzenet-ellenorzo.html) | [`gyanus-uzenet-ellenorzo/`](gyanus-uzenet-ellenorzo/) |
| Jelszógenerátor | [aliasonline.hu/tudastar/jelszo-generator.html](https://aliasonline.hu/tudastar/jelszo-generator.html) | [`jelszo-generator/`](jelszo-generator/) |

## Gyanús üzenet ellenőrző

Bemásolt SMS-ben, e-mailben vagy csevegőüzenetben keresi a gyakori magyar csalóüzenetek jeleit:

- linkek: rövidített cím, szokatlan végződés, IP-cím, és ismert cégnév nem a hivatalos domainen (például `posta` a `posta.hu` helyett);
- szöveg: sürgetés, kis összegű díj vagy tartozás, kártyaadat, jelszó vagy kód kérése, visszatérítés és nyeremény, „Szia anya, új számom”, befektetési ígéret, távoli elérésű alkalmazás telepítése.

Minden jelhez egy mondatban leírja, miért gyanús, és belinkeli a hozzá tartozó útmutatót. Ha nem talál jelet, az nem bizonyítja, hogy az üzenet valódi: a linkek mögé nem néz be, és a csalók szövegei változnak.

A szabályok a `gyanus-uzenet-ellenorzo/eszkoz.js` elején vannak (`OFF`: hivatalos domainek, `S`: szövegminták). Ha hiányzik egy bank, futárcég vagy gyakori csalószöveg, nyisson egy issue-t vagy pull requestet.

## Jelszógenerátor

A `crypto.getRandomValues` függvénnyel sorsol, torzítás nélkül (elutasításos mintavétel), minden bejelölt karakterfajtából legalább egy karakterrel. A kijelzett bitszám a jelszó entrópiája.

## Kipróbálás helyben

Töltse le a tárolót, és nyissa meg böngészőben a mappák `index.html` fájlját. Internet nem kell hozzá.

## Ha már baj van

Ha kártyaadatot, netbanki belépést vagy kódot adott meg, azonnal hívja a bankját, utána a rendőrséget. A teendők sorrendben: [Átvertek a neten vagy telefonon: mit tegyek most?](https://aliasonline.hu/tudastar/atvertek-mit-tegyek.html)

További magyar források: [aliasonline-hu/magyar-adatvedelem](https://github.com/aliasonline-hu/magyar-adatvedelem)

## Licenc

MIT. Hibajelzés: issue, vagy help@aliasonline.hu.
