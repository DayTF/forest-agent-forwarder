import type { SslMode } from "@forestadmin/datasource-sql";
import type { Schema } from "./typings";
import express, { Request, Response, NextFunction } from "express";
import "dotenv/config";
import { createAgent } from "@forestadmin/agent";
import { createSqlDataSource } from "@forestadmin/datasource-sql";
import httpProxy from "http-proxy";

// Create a proxy server
const proxy = httpProxy.createProxyServer({});

// This object allows to configure your Forest Admin panel
const agent = createAgent<Schema>({
  // Security tokens
  authSecret: process.env.FOREST_AUTH_SECRET!,
  envSecret: process.env.FOREST_ENV_SECRET!,
  forestServerUrl: process.env.FOREST_SERVER_URL!,
  loggerLevel: "Info",

  // Make sure to set NODE_ENV to 'production' when you deploy your project
  isProduction: process.env.NODE_ENV === "production",

  // Autocompletion of collection names and fields
  typingsPath: "./typings.ts",
  typingsMaxDepth: 5,

  appendSchemaPath: "./schema-v1.json",
});

// Connect your datasources
// All options are documented at https://docs.forestadmin.com/developer-guide-agents-nodejs/data-sources/connection
agent.addDataSource(
  createSqlDataSource({
    uri: process.env.DATABASE_URL,
    schema: process.env.DATABASE_SCHEMA,
    sslMode: process.env.DATABASE_SSL_MODE as SslMode,
  }),
  { exclude: ["ar_internal_metadata", "schema_migrations"] }
);

agent.addDataSource(
  createSqlDataSource({
    uri: process.env.DATABASE_URL_2,
    schema: process.env.DATABASE_SCHEMA,
    sslMode: process.env.DATABASE_SSL_MODE as SslMode,
  }),
  { exclude: ["ar_internal_metadata", "schema_migrations"] }
);

const app = express();
// This function must be called before other middlewares.
let registeredEndpoints = [];
// @ts-ignore
agent.onEachStart.push(
  (driver) =>
    (registeredEndpoints = driver.routes().router.stack.map(({ path }) => path))
);
const target = "http://localhost:3555";
app.use(async (req: Request, res: Response, next: NextFunction) => {
  if (!registeredEndpoints.includes(req.url.substring(7).split('?')[0])) {
    await new Promise<void>((resolve) => {
      proxy.web(req, res, { target }, (err) => {
        console.error("Proxy error:", err);
        resolve();
      });
    });
  }
  await next();
});
agent.mountOnExpress(app);

app.listen(process.env.APPLICATION_PORT);


agent.start().catch((error) => {
  console.error("\x1b[31merror:\x1b[0m Forest Admin agent failed to start\n");
  console.error("");
  console.error(error.stack);
  process.exit(1);
});
