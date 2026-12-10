import { sendHttpRequest } from "../utils/httpClient";

class ExotelClient {
    async alert(payload){
        const response = await sendHttpRequest("http://localhost:3000/v1/calls", { method:"POST", body: payload});
        return response;
    }
}

export default new ExotelClient();