# Logging tool (Node.js)

A small **Node.js HTTP server** that routes requests by URL path and query string, responds with plain text or JSON, and **appends structured log lines** to `logs.txt` for each handled request.

## What it does

- Parses each request URL with Node’s `url` module (`pathname` + `query`).
- Uses a `Logger` class (`logger.js`) to record **log level**, **timestamp**, **path**, **HTTP-style status code**, and **query parameters** to `./logs.txt`.
- Serves a few demo routes with a Formula 1 theme.

## Requirements

- [Node.js](https://nodejs.org/) (a current LTS version is recommended).

## Setup

```bash
npm install
```

## Run

```bash
npm start
```

The server listens on **port 3000**. You should see: `The server is running and listening on the port 3000`.

## Routes

| Path                             | Method | Description                           |
| -------------------------------- | ------ | ------------------------------------- |
| `/`                              | GET    | Welcome message                       |
| `/drivers`                       | GET    | Short text about drivers              |
| `/teams`                         | GET    | Short text about teams                |
| `/driver-info?driver=Leclerc`    | GET    | JSON for Charles Leclerc              |
| `/driver-info?driver=Verstappen` | GET    | JSON for Max Verstappen               |
| `/driver-info?driver=…` (other)  | GET    | 404-style response; logged as `ERROR` |
| Any other path                   | GET    | 404; logged as `ERROR`                |

Example:

```bash
curl http://localhost:3000/
curl http://localhost:3000/driver-info?driver=Leclerc
```

## Logging

- Each `Logger` write appends a line to **`logs.txt`** in the project root (created on first write).
- Format includes level (`INFO` or `ERROR`), ISO-style timestamp string, pathname, status code, and stringified query object.
- Successful responses use level `INFO` and status `200` unless the route overrides them (not-found paths use `ERROR` and `404`).

## Project layout

| File           | Role                                                                             |
| -------------- | -------------------------------------------------------------------------------- |
| `index.js`     | HTTP server, routing, and wiring `Logger` to each response                       |
| `logger.js`    | `Logger` class: private fields, setters for level/status, `write()` → `logs.txt` |
| `package.json` | Scripts and dependencies                                                         |

## Scripts

- **`npm start`** — runs `node index`
- **`npm test`** — placeholder (not implemented)

## License

ISC (see `package.json`).
