import express, { Application } from "express";
import cors from "cors";
import fs from "node:fs/promises";

const app: Application = express();

app.use(cors({ origin: true }));

app.get("/case", async (req, res, next) => {
    try {
        const contents = await fs.readFile("./public/data/case.json", "utf8");
        res.json(JSON.parse(contents));
    } catch (error) {
        next(error);
    }
});

app.get("/evidence", async (req, res, next) => {
    try {
        const contents = await fs.readFile("./public/data/evidence.json", "utf8");
        res.json(JSON.parse(contents));
    } catch (error) {
        next(error);
    }
});

app.get("/locations", async (req, res, next) => {
    try {
        const contents = await fs.readFile(
            "./public/data/locations.json",
            "utf8",
        );
        res.json(JSON.parse(contents));
    } catch (error) {
        next(error);
    }
});

app.get("/people", async (req, res, next) => {
    try {
        const contents = await fs.readFile("./public/data/people.json", "utf8");
        res.json(JSON.parse(contents));
    } catch (error) {
        next(error);
    }
});

// Provide "throwError" (truthy/falsly) to request an error or "delay" with a number x to request a delay in processing of x seconds
app.get("/timeline", async (req, res, next) => {
    const throwError = req.query.throwError;
    const delay = parseInt(req.query.delay as string);

    if (throwError) throw new Error("Requested Error");

    if (delay && delay > 0)
        await new Promise((resolve) => setTimeout(resolve, delay * 1000));

    try {
        const contents = await fs.readFile("./public/data/timeline.json", "utf8");
        res.json(JSON.parse(contents));
    } catch (error) {
        next(error);
    }
});

app.listen(3000);

console.log(`Server started on port 3000!`);
