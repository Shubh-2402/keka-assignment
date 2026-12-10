import exotelClient from "../clients/exotelClient";
import { Incident, Status } from "../models/incident";
import IncidentRepo from "../repositories/IncidentRepo";
import ServiceConfig from "../repositories/ServiceConfig";
import logger from "../utils/logger";

class IncidentService{
    async createIncident(incident){
        const existingIncident = IncidentRepo.findByKey(incident.dedupKey);

        if(existingIncident){
            const status = existingIncident.status;
            if(status === Status.PENDING){
                logger.info({dedupKey:incident.dedupKey}, "Already pending");
                throw Object.assign(new Error("Alert already in progress"), {statusCode: 409 });
            }

            return existingIncident;
        }

        const incidentRecord = new Incident(incident);
        incidentRecord.save(incident);

        try {
            if(incidentRecord.severity === Status.CRITICAL){
                const phoneNumber = ServiceConfig.getPhoneNumber(incidentRecord.serviceId);
                if(phoneNumber){
                    const response = exotelClient.alert({ to: phoneNumber, message: incidentRecord.title});
                    incidentRecord.status = Status.TRIGGERED;
                    logger.info({dedupKey:incident.dedupKey}, "STAUS TRIGGERED");
                    const notification = {
                        channel: "PHONE",
                        status: response.status,
                        providerCallerId: response.callSid,
                    } 

                    incidentRecord.notification = notification

                }else{
                    incidentRecord.status = Status.FAILED;
                    logger.info({dedupKey:incident.dedupKey}, "STAUS FAILED");
                }

            }else{
                incidentRecord.status = Status.SKIPPED;
                logger.info({dedupKey:incident.dedupKey}, "STAUS SKIPPED");
            }
        } catch (error) {
            logger.error({dedupKey:incident.dedupKey}, { error: error.message});
            incidentRecord.status = Status.FAILED;
            const notification = {
                        channel: "PHONE",
                        lastError: error.message,
                    } 
                    incidentRecord.notification = notification
        }

        return IncidentRepo.save(incidentRecord);
    }
}

export default new IncidentService();