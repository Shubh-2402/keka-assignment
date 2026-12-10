import axios from "axios";
import axiosRetry from "axios-retry";
import logger from "./logger.js";

const client = axios.create({
    timeout: 2000,
    headers: { "Content-Type": "application/json" },
});

axiosRetry(client, {
    retries: 2,
    retryDelay: axiosRetry.exponentialDelay, // Exponential backoff + jitter
    retryCondition: (error) => {
        // Retry only on network/timeout errors or 5xx (never 4xx)
        return axiosRetry.isNetworkOrIdempotentRequestError(error) || error.response?.status >= 500;
    },
    onRetry: (retryCount, error, requestConfig) => {
        logger.warn(
            { url: requestConfig.url, method: requestConfig.method, attempt: retryCount, error: error.message },
            "Outbound HTTP failed, retrying"
        );
    },
});

export async function sendHttpRequest(url, { method = "GET", body, headers = {}, timeoutMs } = {}) {
    const res = await client.request({
        url,
        method,
        data: body,
        headers,
        ...(timeoutMs ? { timeout: timeoutMs } : {}),
    });
    return res.data;
}
