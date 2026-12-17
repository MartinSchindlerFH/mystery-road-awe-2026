import express from "express";
import {registerDataApi} from "./data.mjs";
import cors from "cors";

const app = express();

app.use(cors({ origin: true }));

registerDataApi(app);

app.listen(3000);

console.log(`Server started on port 3000!`);
