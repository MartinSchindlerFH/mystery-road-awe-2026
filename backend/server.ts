import express, { Application } from "express";
import cors from "cors";
import { registerDataApi } from "./data";

const app: Application = express();

app.use(cors({ origin: true }));

registerDataApi(app);

app.listen(3000);

console.log(`Server started on port 3000!`);
