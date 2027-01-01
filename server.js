/* eslint-disable @typescript-eslint/no-require-imports -- cPanel's Passenger loads this file with require() */
// cPanel apps default to "development"; this file only ever serves the production build.
process.env.NODE_ENV = "production";

const { createServer } = require("http");
const next = require("next");

const port = process.env.PORT || 3000;
// cPanel may start the process from another directory, so pin the app root.
const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((req, res) => handle(req, res)).listen(port, () => {
      console.log(`> Ready on port ${port}`);
    });
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
