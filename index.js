"use strict";

const express = require("express");
const app = express();

let categories = ['funnyJoke', 'lameJoke'];

let funnyJoke = [
  {
    'joke': 'Dlaczego komputer poszedł do lekarza?',
    'response': 'Bo złapał wirusa!'
  },
  {
    'joke': 'Dlaczego komputer nie może być głodny?',
    'response': 'Bo ma pełen dysk!'
  },
  {
    'joke': 'Co mówi jeden bit do drugiego?',
    'response': '„Trzymaj się, zaraz się przestawiamy!”'
  },
  {
    'joke': 'Dlaczego szkielet nie poszedł na randkę?',
    'response': '„Bo dał ciała!”'
  }
];
let lameJoke = [
  {
    'joke': 'Dlaczego programiści preferują noc?',
    'response': 'Bo w nocy jest mniej bugów do łapania!'
  },
  {
    'joke': 'Jak nazywa się bardzo szybki programista?',
    'response': 'Błyskawiczny kompilator!'
  }
]


// define endpoint for exercise 1 here
app.get("/jokebook/categories", (req, res) => {
  res.json({
    categories,
  });
});

app.get("/jokebook/joke/:category", (req, res) => {
  const category = req.params.category;
  
  if (!categories.includes(category)) {
    return res.json({ error: `no jokes for category ${category}` });
  }

  const jokes = category === 'funnyJoke' ? funnyJoke : lameJoke;
  const random = jokes[Math.floor(Math.random() * jokes.length)];
  
  res.json(random);
});

app.get("/jokebook/alljokes/:category", (req, res) => {
  const category = req.params.category;

  if (!categories.includes(category)) {
    return res.json({ error: `no jokes for category ${category}` });
  }

  const jokes = category === 'funnyJoke' ? funnyJoke : lameJoke;

  res.json(jokes);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
