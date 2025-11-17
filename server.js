const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, "public")));

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


const clientSchema = new mongoose.Schema({
  clientName: String,
  pan: String,
  gstin: String,
  email: String,
  mobile: String
});

const Client = mongoose.model("Client", clientSchema);


app.post("/save-client", async (req, res) => {
  try {
    await Client.create(req.body);
    res.sendFile(path.join(__dirname, "public", "success.html"));
  } catch (err) {
    res.sendFile(path.join(__dirname, "public", "error.html"));
  }
});

app.listen(process.env.PORT || 5000, () => {
  console.log("Server running...");
});
