const { time } = require("console");
const fs = require("fs");

class Logger {
  #logLevel;
  #pathName;
  #queryParams;
  #statusCode;

  constructor(logLevel, pathName, queryParams, statusCode) {
    this.#logLevel = logLevel;
    this.#pathName = pathName;
    this.#queryParams = JSON.stringify(queryParams);
    this.#statusCode = statusCode;
  }

  set statusCode(value) {
    this.#statusCode = value;
  }

  set logLevel(value) {
    this.#logLevel = value;
  }

  write = function () {
    let fullLog = "";
    let timestamp = new Date(Date.now()).toString();

    fullLog += `[${this.#logLevel}][${timestamp}] => PathName = ${this.#pathName} , statusCode = ${this.#statusCode} , 
    queryParameters = ${this.#queryParams} \n`;

    fs.appendFile("./logs.txt", fullLog, (err) => {
      if (err) {
        throw err;
      } else {
        console.log("Log is written to the logs.txt file");
      }
    });
  };
}

module.exports = Logger;
