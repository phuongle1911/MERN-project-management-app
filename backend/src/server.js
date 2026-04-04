const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const dotenv = require('dotenv');
const cors = require('cors')

dotenv.config();

// Allow requests only from this origins
let corsOption = { 
  credentials: true,
  origin: [
  "http://localhost:5173"
  ], optionsSuccessStatus: 200}
  app.use(cors(corsOption));

// Json and form data
app.use(express.json());
app.use(express.urlencoded({extended: true}));



server.listen(3000, () => {
  console.log(`Listening on port 3000`)
})



module.exports = {
  app
}