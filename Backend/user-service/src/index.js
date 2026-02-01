const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/users", require("./routes/userRoutes"));

app.listen(3001, () => {
  console.log("User Service running on port 3001");
});




// const express = require("express");
// const app = express();

// // Root API
// app.get("/", (req, res) => {
//   res.send("User Service Running");
// });

// // Start server
// app.listen(3001, () => {
//   console.log("User Service running on port 3001");
// });
