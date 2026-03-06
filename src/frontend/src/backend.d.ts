import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactMessage {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export interface Profile {
    bio: string;
    tagline: string;
    name: string;
    skills: Array<string>;
    services: Array<string>;
}
export interface Project {
    id: bigint;
    title: string;
    featured: boolean;
    tags: Array<string>;
    year: bigint;
    description: string;
    category: Category;
}
export type Time = bigint;
export enum Category {
    illustration = "illustration",
    social_media = "social_media",
    ui_ux = "ui_ux",
    print = "print",
    branding = "branding"
}
export interface backendInterface {
    addContactMessage(name: string, email: string, message: string): Promise<void>;
    createProject(title: string, category: Category, description: string, year: bigint, tags: Array<string>, featured: boolean): Promise<Project>;
    deleteProject(id: bigint): Promise<void>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getAllProjects(): Promise<Array<Project>>;
    getFeaturedProjects(): Promise<Array<Project>>;
    getProfile(): Promise<Profile>;
    getProject(id: bigint): Promise<Project>;
    getProjectsByCategory(): Promise<Array<Project>>;
    getProjectsByYear(): Promise<Array<Project>>;
    prepopulateProjects(): Promise<void>;
    updateProfile(name: string, tagline: string, bio: string, skills: Array<string>, services: Array<string>): Promise<void>;
    updateProject(id: bigint, title: string, category: Category, description: string, year: bigint, tags: Array<string>, featured: boolean): Promise<void>;
}
