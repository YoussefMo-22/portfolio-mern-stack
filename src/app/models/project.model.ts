export interface IProject {
    _id?: string,
    title: string,
    description: string,
    technologies: string[],
    repoUrl: string,
    liveUrl: string,
    image: string,
}