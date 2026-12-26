# Onkey VS. Monkey

Et redigerbart browserprojekt med 16 år og fire genbrugelige spiltyper. År 2011 er en prolog. Monkey antages født i 2012. Introen findes på intro.html og vækstanimationen på growth.html.

## Prøv lokalt
Åbn index.html i en browser. For at teste som hjemmeside kan du køre `python3 -m http.server 8000` i denne mappe og åbne http://localhost:8000.

## Redigering
Tryk på **Rediger minispil** for at ændre titel, beskrivelse, type og mål. Ændringer gemmes i den aktuelle browsers localStorage, når browseren tillader det. De deles ikke automatisk med andre. Eksportér JSON og importér den i en anden browser for at overføre indholdet.

Projektets fælles standarddata ligger i games.js. For at udgive ændringer til alle, eksportér JSON fra editoren og erstat værdien af DEFAULT_GAMES i games.js med JSON-arrayet. Behold `const DEFAULT_GAMES = ` foran arrayet og afslut med semikolon. Spillere med lokale ændringer skal vælge Gendan standard for at se de nye standarddata. Spilmekanikken ligger i app.js og udseendet i style.css.

## Hosting og deling
Projektet kræver ingen installation eller build. Git er versionshistorik. GitHub, GitLab eller en anden Git-server kan opbevare projektet. Vercel kan hoste det og automatisk udgive ændringer fra en forbundet Git-gren. Vercel kan også udgive uden Git. Vælg projektmappen som rod og framework Other uden build-kommando.

Et år kan linkes med `?year=2020`. På en anden hjemmeside kan spillet indlejres med en iframe, når hosting og den anden sides sikkerhedsregler tillader det.

```html
<iframe src="https://DIT-DOMÆNE/?year=2020" title="Onkey VS. Monkey" width="100%" height="850" loading="lazy"></iframe>
```

For læsning af data fra en anden hjemmesides JavaScript kræves passende CORS-headere på det hostede endpoint. Denne prototype har ingen fælles database, login eller serverbaseret editor. Hvis redigering direkte på den offentlige adresse skal deles med alle, bør der tilføjes en beskyttet editor og database.

## Filer
- index.html: spil og editor
- games.js: standardindhold
- app.js: spilmekanik, redigering og lokal lagring
- style.css: layout
- intro.html: vækstanimation

## Fast adresse
Brug altid https://onkey-vs-monkey.vercel.app til spillet. Se AGENTS.md for instruktioner om fremtidige udgivelser. Vercel-projektet er oprettet uden en Git-forbindelse.

## Spillepladen
Forsiden viser board.png med klikbare år. board.js styrer brikken og valg af år, og board.css styrer udseendet. Vælg et år og start minispillet. Spil og lokal editor findes på game.html. Billedet kan udskiftes, hvis linealens placering i board.css og board.js justeres til det nye billede.

## Baby-Monkey
Minispil 1 åbner baby.html med tre udtryk. Billederne ligger i baby/, bevægelse og farver i baby.css, og knapperne styres af baby.js.

## Hvem kommer?
Minispil 1 åbner visitors.html. På 45 sekunder kommer Heidi, Mor og Onkey frem fra skiftende steder. Monkey reagerer med et udtryk. Vælg den rigtige person inden for tre sekunder. Heidi giver 3 point, Mor 5 og Onkey 8. Lyd kan slås fra. Billeder ligger i visitors/, og reglerne findes i visitors.js.
