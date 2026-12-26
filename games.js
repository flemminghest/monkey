// Rediger disse data, eller brug editoren i spillet.
const DEFAULT_GAMES = [
 [2011,'Hvem kommer?','Vælg Heidi, Mor eller Onkey inden for tre sekunder.','tap',5],
 [2012,'De første glimt','Tryk på stjernen, hver gang den dukker op.','tap',4],
 [2013,'Farver i orden','Tryk på tallene fra lavest til højest.','order',4],
 [2014,'Vendekort','Find de ens kort to ad gangen.','memory',3],
 [2015,'Lynglimt','Fang de lilla prikker.','catch',6],
 [2016,'Stjernesti','Følg tallene i den rigtige rækkefølge.','order',5],
 [2017,'Stjernefangst','Fang stjernerne på himlen.','tap',7],
 [2018,'Huskekort','Vend kortene og find parrene.','memory',4],
 [2019,'Farvejagt','Fang de lilla prikker.','catch',8],
 [2020,'Talbroen','Byg broen ved at vælge tallene i orden.','order',6],
 [2021,'Stjerneflok','Tryk på stjernen for at samle den.','tap',8],
 [2022,'Kortmysteriet','Find alle de ens kort.','memory',5],
 [2023,'Lilla lyn','Fang de lilla prikker.','catch',10],
 [2024,'Talsporet','Vælg tallene fra 1 og opefter.','order',8],
 [2025,'Himmeljagt','Saml stjernerne ved at trykke på dem.','tap',10],
 [2026,'Finaleporten','Find alle kortpar for at åbne finalen.','memory',6]
].map(([year,title,desc,type,goal])=>({year,title,desc,type,goal}));
