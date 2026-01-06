//Express kitabxanası
const express = require("express");
const app = express();
const PORT = 3000;

const employees = [
  { id: 1, ad: "Aysha", yas: 20 },
  { id: 2, ad: "Nigar", yas: 21 },
  { id: 3, ad: "Suzanna", yas: 19 }
];

app.get("/employees", (req, res) => {
  res.json(employees);
});

app.listen(PORT, () => {
  console.log(`Server işləyir: http://localhost:${PORT}`);
});
