import "dotenv/config";
import express from "express";
import { createHandler } from "graphql-http/lib/use/express";
import { ruruHTML } from "ruru/server";
import { schema } from "./presentation/graphql/schema";
import { createContext } from "./presentation/graphql/context";

const app = express();
const PORT = process.env.PORT || 4000;

app.get("/", (_req, res) => {
  res.type("html");
  res.end(ruruHTML({ endpoint: "/graphql" }));
});

app.use("/graphql", createHandler({ schema, context: () => createContext() }));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`GraphQL IDE  at http://localhost:${PORT}`);
});
