export interface IHome {
    heroTitle: string
    heroSubtitle: string,
    intro: string,
    heroImage: string,
    socials: ISocial[],
    resumeUrl: string,
}

export interface ISocial {
    name: string,
    url: string,
}