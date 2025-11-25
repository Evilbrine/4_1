"use strict";

const express = require("express");
const app = express();

// define endpoint for exercise 1 here
app.get("/math/circle/:r", (req, res) => {
  const r = parseFloat(req.params.r);

  if (isNaN(r) || r < 0) {
    return res.status(400).json({ error: "Invalid radius" });
  }

  const area = (Math.PI * r * r).toFixed(2);
  const circumference = (2 * Math.PI * r).toFixed(2);

  res.json({
    area,
    circumference,
  });
});

app.get("/math/rectangle/:width/:height", (req, res) => {
  const w = parseFloat(req.params.width);
  const h = parseFloat(req.params.height);

  if (isNaN(w) || w < 0) {
    return res.status(400).json({ error: "Invalid width" });
  }

  if (isNaN(h) || h < 0) {
    return res.status(400).json({ error: "Invalid height" });
  }

  const area = (w * h).toFixed(2);
  const perimeter = (2 * w + 2 * h).toFixed(2);

  res.json({
    area,
    perimeter,
  });
});

app.get('/math/power/:base/:exponent', (req, res) => {
  const base = parseFloat(req.params.base);
  const exponent = parseFloat(req.params.exponent);

  if (isNaN(base) || isNaN(exponent)) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const result = Math.pow(base, exponent);
  const response = { result };

  if (req.query.root === 'true') {
    const root = Math.sqrt(base);
    response.root = root;
  }
  res.json(response);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
