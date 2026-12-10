import express from "express";
import logger from "./utils/logger.js";

const PORT = process.env.PORT || 3000;
const app = express();
app.use(express.json());

app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));
app.post("/ping", (req, res) => {
    logger.info({ bodyKeys: Object.keys(req.body || {}) }, "POST /ping received");
    res.status(200).json({ received: req.body, ts: new Date().toISOString() });
});

app.listen(PORT, () => logger.info(`Server running on http://localhost:${PORT}`));
