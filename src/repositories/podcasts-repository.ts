import fs from "fs";
import path from "path";
import type { Podcast }  from "../models/podcast-model.ts";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const pathData = join(__dirname, "../repositories/podcasts.json");

export const repositoryPodcast = async (podcastName?:string):Promise<Podcast[]> => {
    const data = fs.readFileSync(pathData, "utf-8");
    let jsonFile = JSON.parse(data);

    
    if(podcastName){
        console.log(`Name: ${podcastName}`);

        jsonFile = jsonFile.filter(
            (podcast: Podcast ) => podcast.podcastName.toLowerCase() === podcastName.toLowerCase()
        );
    }

    return jsonFile;
}