import * as http from "http";
import {getFilterEpisodes, getListEpisodes} from "./controllers/podcasts-controller.ts"
import { Routes } from "./routes/routes.ts";


const server = http.createServer( async (request:http.IncomingMessage, response:http.ServerResponse)=>{
    
    const [baseUrl, queryString] = request.url?.split("?") ?? ["",""];

    console.log(baseUrl);
    console.log(queryString);
    
    if(request.method === "GET" && baseUrl === Routes.LIST){
        await getListEpisodes(request, response);
    }
    
    if(request.method === "GET" && baseUrl === Routes.EPISODE){
        await getFilterEpisodes(request, response);
    }

    else{
        response.writeHead(404,"Not found", {'content-type': 'text/plain'});
        response.end("Not found");
    }
});

const port = process.env.PORT

server.listen(port,()=>{
    console.log(`Server is running !\nPORT: ${port}`);
});

