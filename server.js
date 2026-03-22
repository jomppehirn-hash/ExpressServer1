//Express.js palvelin //
const path = require('path')//Tämä rivi tuo Node.js:n path-moduulin käyttöön. Path-moduuli tarjoaa hyödyllisiä työkaluja tiedostopolkujen käsittelyyn, kuten polkujen yhdistämiseen, erottamiseen ja normalisointiin. Tässä tapauksessa käytämme path-moduulia määrittämään polun staattisiin tiedostoihin, jotka sijaitsevat ./public-kansiossa.//

const express = require('express') //Tämä rivi tuo Express-kirjaston käyttöön. Express on suosittu Node.js-kirjasto, joka helpottaa web-palvelimien luomista ja hallintaa. Tämän rivin jälkeen voimme käyttää Expressin tarjoamia ominaisuuksia ja metodeja palvelimen määrittämiseen ja reittien käsittelyyn.//

const herkut = require('./Herkut.json') //Tämä rivi tuo herkut.json-tiedoston käyttöön. Tämä tiedosto sisältää dataa, joka on todennäköisesti herkkujen lista. Tiedoston tuominen tällä tavalla tarkoittaa, että voimme käyttää "herkut" -muuttujaa viitataksemme tähän dataan palvelimen reiteissä ja muissa toiminnoissa.//

const app = express() //Tämä rivi luo uuden Express-sovelluksen ja tallentaa sen muuttujaan nimeltä "app". Tämä "app" -muuttuja toimii pääkäyttöliittymänä, jonka kautta määritellään reitit, middlewaret ja muut palvelimen toiminnot.//

app.get('/api/herkut', (req, res) => { //Tämä rivi määrittää GET-reitin "/api/herkut". Kun palvelin vastaanottaa GET-pyynnön tähän reittiin, se suorittaa callback-funktion, joka ottaa vastaan kaksi parametria: "req" (pyyntö) ja "res" (vastaus). Tässä tapauksessa callback-funktio lähettää JSON-muodossa vastauksena "herkut" -datan, joka on tuotu Herkut.json-tiedostosta. Tämä tarkoittaa, että kun käyttäjä tekee GET-pyynnön "/api/herkut" -reitille, hän saa vastauksena herkkujen listan JSON-muodossa.//
    res.json(herkut) //Tämä rivi lähettää vastauksena JSON-muodossa "herkut" -datan, joka on tuotu Herkut.json-tiedostosta. Tämä tarkoittaa, että kun käyttäjä tekee GET-pyynnön "/api/herkut" -reitille, hän saa vastauksena herkkujen listan JSON-muodossa.//
})

const polku = path.join(__dirname, './public') //Tämä rivi määrittää polun staattisiin tiedostoihin. Se käyttää Node.js:n path-moduulia yhdistämään nykyisen hakemiston (__dirname) ja './public' -kansion. Tämä tarkoittaa, että kaikki staattiset tiedostot, kuten HTML, CSS ja JavaScript, sijaitsevat ./public-kansiossa.//

app.use(express.static(polku)) //Tämä kertoo Expressille, että kaikki staattiset tiedostot (kuten HTML, CSS, JavaScript) sijaitsevat ./public-kansiossa.//

app.listen(3000, () => { //Tämä käsky käynnistää palvelimen ja saa sen kuuntelemaan porttia 3000. Kun palvelin on onnistuneesti käynnissä, se suorittaa callback-funktion, joka tulostaa konsoliin viestin "Server is up on port 3000". Tämä tarkoittaa, että palvelin on valmis vastaanottamaan pyyntöjä.//
    console.log('Server is up on port 3000')
})