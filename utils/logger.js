import pino from "pino";

const logger = pino({
    level: process.env.LOG_LEVEL || "info",
    redact: {
        paths: ["phone", "phoneNumber", "password", "token", "cardToken", "*.phone", "*.password"],
        censor: "******",
    },
});

export default logger;
