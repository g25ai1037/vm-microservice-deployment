const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({ message: "User Service is running" });
});

app.listen(3000, () => {
  console.log("User Service running on port 3000");
});
