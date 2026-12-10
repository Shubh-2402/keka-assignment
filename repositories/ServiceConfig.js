class ServiceConfig {
    constructor(){
        this.configs = new Map([
            ["svc-payments", "+919900112233"]
  ["svc-checkout", "+919900445566"],
  ["svc-search", "+919900778899"],
        ])
    }
    getPhoneNumber(serviceId){
        return this.configs.get(serviceId) || null;
    }
}

export default new ServiceConfig();