import {IncomingMessage, ServerResponse} from "http";
import { listEpisodes }from "../services/list-episodes-service.ts";
import { filterEpisodes } from "../services/filter-episodes-service.ts";

export const getListEpisodes = async (
    request: IncomingMessage,
    response: ServerResponse
) => {
    const content = await listEpisodes();

    response.writeHead(200,{'content-type': "application/json"});
    response.end(
        JSON.stringify(content)
    );
};


export const getFilterEpisodes = async (
    request: IncomingMessage,
    response: ServerResponse) => {
        const content = await filterEpisodes(request);

        response.writeHead(200, {'content-type': 'application/json'});
        response.end(JSON.stringify(content));
    }
