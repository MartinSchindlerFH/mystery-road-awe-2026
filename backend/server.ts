import express, { Application } from "express";
import cors from "cors";
import { addStaticDataApi } from "./api/api";

const app: Application = express();

app.use(cors({ origin: true }));

addStaticDataApi(app);

app.listen(3000);

console.log(`Server started on port 3000!`);
