export interface VideoInterface {
    _id: string;
    title: string;
    url: string;
    duration: number;
}

export interface CourseInterface {
    _id: string;
    title: string;
    description: string;
    videos: VideoInterface[];
}