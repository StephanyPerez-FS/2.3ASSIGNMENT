const express = require("express");
const app = express();
const port = 3000;
const exec = require("child_process").exec;
app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.get("/history", (req, res) => {
  // Read file name from the URL query string.
  const file = req.query.file;
  // Prepare command to run
  const command = `git log --oneline ${file}`;
  // Execute the external program and send the response back
  exec(command, (err, output) => {
    // Respond with HTTP 500 if there was an error
    if (err) {
      res.status(500).send(err);
      return;
    }
    // If the program ran successfully, send the output in
    // the HTTP response
    res.send(output);
  });
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
