# Platformă Web de Vloguri

Aplicație web full-stack pentru încărcarea, vizionarea vlogurilor cu functii precum tag-uri, cautare, aprecieri etc. Proiectul este de tip full-stack cu un front-end scris in **React** si un back-end scris in **Express.js** legat la o baza de date **mongoDB**. De asemenea, proiectul permite incarcarea vlog-urilor in back-end in folderul ./backend/uploads folosind Multer.

Daca vreti sa rulati aplicatia, va trebui sa inlocuiti url-ul pentru mongo, portul si JWT secret

Script-ul makeAdmin.js schimba utilizatorii obisnuiti in utilizatori cu permisiuni admin, modificand in baza de date categoria user-ului

## Ce am invatat

Dezvoltare Full-Stack cu React și Express

Folosirea unei baze nonSQL (mongoDB) si legatura cu backend-ul prin node.js

Autentificare folosind JWT

## Dificultăți întâmpinate și cum le-am rezolvat

Conectarea frontend-ului cu backend-ul și baza de date: Inițial am întâmpinat probleme legate de configurarea CORS (între porturile 5173 și 6969)

Implementarea login-ului și a diferențierii de roluri (User vs. Admin):
Am implementat in React validarea unui token la incarcarea paginii care verifica rolul de admin prin baza de date (in acest caz mongoDB Atlas)

## Experienta per ansamblu

Consider ca participarea la aceasta proba a fost foarte folositoare, deoarece am reusit sa invat lucruri noi, relevante in web dev, care cel mai probabil o sa ma ajute si pe viitor


