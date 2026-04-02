const http = require("http");
const fs = require("fs");
const url = require("url");
const port = 3000;
const logger = require("./logger");

// logLevel, pathName, queryParams, statusCode

const app = http.createServer((req, res) => {
  const parsedData = url.parse(req.url, true);

  const logIns = new logger("INFO", parsedData.pathname, parsedData.query, 200);

  switch (parsedData.pathname) {
    case "/":
      res.end("Welcome to Formula 1");
      logIns.write();
      break;
    case "/drivers":
      res.end("There are 22 drivers in 2026");
      logIns.write();
      break;
    case "/teams":
      res.end("There are 11 teams in 2026");
      logIns.write();
      break;
    case "/driver-info":
      if (parsedData.query.driver === "Leclerc") {
        const data = {
          name: "Charles Leclerc",
          team: "Ferrari",
        };
        res.end(JSON.stringify(data));
      } else if (parsedData.query.driver === "Verstappen") {
        const data = {
          name: "Max Verstappen",
          team: "Red Bull",
        };
        res.end(JSON.stringify(data));
      } else {
        logIns.statusCode = 404;
        logIns.logLevel = "ERROR";
        logIns.write();
        res.end("Driver not found ! We're working on it");
      }
      logIns.write();
      break;

    default:
      logIns.statusCode = 404;
      logIns.logLevel = "ERROR";
      logIns.write();
      res.end("Path not found");
  }
});

app.listen(port, () => {
  console.log(`The server is running and listening on the port ${port}`);
});
