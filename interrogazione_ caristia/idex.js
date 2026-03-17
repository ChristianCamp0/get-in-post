// devo importare la libreria
const express = require("express");
// devo inizializzare la libria
const app = express();
// scelgo la porta sulla quale mettere il server in ascolto
const port = 3333;

// tre metodi per fare la stessa cosa
// 1)http://localhost:3333/users?nome=christian&cognome=campo

app.get("/users", (req, res) => {
    const nome = req.query.nome;
    const cognome = req.query.cognome;

    console.log(`nome = ${nome} - cognome = ${cognome}`);
    res.status(200).send("Eccoci");
});

app.listen(port, () => {
    console.log(`Server in ascolto sulla porta ${port}`);
});

// 2)http://localhost:3333/users/christian/campo

app.get("/users/:nome/:cognome", (req, res) => {
    const nome = req.params.nome;
    const cognome = req.params.cognome;

    console.log(`nome =${nome} - cognome=${cognome}`);
    res.status(200).send("Benvenuto");
});

// 3)post

app.post("/users", (req, res) => {
    const nome = req.body.nome;
    const cognome = req.body.cognome;

    console.log(`nome =${nome} - cognome =${cognome}`);
    res.status(200).send("Salve")
})
