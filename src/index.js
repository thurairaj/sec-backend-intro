import express from "express";
const PORT = 3000;
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/html", (req, res) => {
  res.send(
    "<html><body><h1>Home</h1><p> Try other endpoints</p><input type='text'/></body></html>",
  );
});

app.get("/contact", (req, res) => {
  const name = req.query.name;
  if (name === "thurai")
    res.json({
      email: "thurairaj92@gmail.com",
      message: " Reach me anytime!",
      phone: "0128856142",
    });
  else {
    res.json({
      email: "office@gmail.com",
      message: " Reach us anytime!",
    });
  }
});

app.listen(PORT, () => {
  console.log("Server running on port: " + PORT);
});
