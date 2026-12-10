class IncidentRepo {
    constructor(){
        this.incidents = new Map();
    }
    save(incident){
        this.incidents.set(incident.dedupKey, incident);
        return incident;
    }
    findByKey(key){
        return this.incidents.get(key) || null;
    }
}

export default new IncidentRepo();