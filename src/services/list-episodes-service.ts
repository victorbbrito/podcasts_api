import { repositoryPodcast } from "../repositories/podcasts-repository.ts";

export const listEpisodes = async () => {
    const data = await repositoryPodcast();

    return data;
}
