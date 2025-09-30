export interface IAbout {
    bio: string,
    highlights: string[],
    experience: IExperience[],
    education: IEducation[],
}

export interface IExperience {
    title: string,
    company: string,
    from: string,
    to: string,
    description: string
}

export interface IEducation {
    degree: string,
    institution: string,
    from: string,
    to: string
}