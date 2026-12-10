export const Severity = Object.freeze({
    CRITICAL: "CRITICAL",
    INFO: "INFO",
    WARNING: "WARNING",
})

export const Status = Object.freeze({
    PENDING: "PENDING",
    SKIPPED: "SKIPPED",
    TRIGGERED: "TRIGGERED",
    FAILED: "FAILED",
})

export class Incident {
    constructor({ serviceId, severity, title, description, dedupKey, timestamp  }){
        this.dedupKey =  dedupKey;
        this.severity = severity;
        this.serviceId = serviceId;
        this.title = title;
        this.description = description;
        this.timestamp = timestamp;
        this.status = Status.PENDING;
    }
}


// {
//   "serviceId": "svc-payments",
//   "severity": "CRITICAL",
//   "title": "Payment gateway timeout",
//   "description": "99 latency > 5s for 3 minutes",
//   "dedupKey": "payments-latency-001",
//   "timestamp": "2026-06-09T10:15:30Z"
// }