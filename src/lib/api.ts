import axios from "axios";
import Cookies from "js-cookie"

const token = Cookies.get('authtoken');
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const apiClient = axios.create({
    baseURL: API_URL,
    headers:{
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        
    },
    
})

// Auth

export const registerUser = async (formData: { name: string; email: string; password: string }) => {
  const { data } = await apiClient.post("/auth/register", formData);
  return data;
};

export const loginUser = async (formData: { email: string; password: string }) => {
  const { data } = await apiClient.post("/auth/login", formData);
  return data;
};

export const getCurrentUser = async () => {
  const { data } = await apiClient.get("/auth/me");
  return data;
};

// Course

export const getCourses = async () => {
  const { data } = await apiClient.get("/courses");
  return data;
};

export const getCourseById = async (id: string) => {
  const { data } = await apiClient.get(`/courses/${id}`);
  return data;
};

export const createCourse = async (formData: { title: string; description: string }) => {
  const { data } = await apiClient.post("/courses", formData);
  return data;
};

export const updateCourse = async (id: string, formData: { title?: string; description?: string }) => {
  const { data } = await apiClient.put(`/admin/courses/${id}`, formData);
  return data;
};

export const deleteCourse = async (id: string) => {
  const { data } = await apiClient.delete(`admin/courses/${id}`);
  return data;
};

// Vids

export const getVideosByCourse = async (courseId: string) => {
  const { data } = await apiClient.get(`/videos/course/${courseId}`);
  return data;
};

export const createVideo = async (formData: { courseId: string, title: string; url: string;duration: string }) => {
  const { data } = await apiClient.post("/videos", formData);
  return data;
};

export const updateVideo = async (id: string, formData: { title?: string; url?: string }) => {
  const { data } = await apiClient.put(`/videos/${id}`, formData);
  return data;
};

export const deleteVideo = async (id: string) => {
  const { data } = await apiClient.delete(`/admin/videos/${id}`);
  return data;
};

// Progress

export const getProgress = async (courseId: string) => {
  const { data } = await apiClient.get(`/progress/${courseId}`);
  return data.progress; // return only progress
};

export const updateProgress = async (formData: {
  courseId: string;
  videoId: string;
  watchedDuration: number;
  videoDuration: number;
}) => {
  const { data } = await apiClient.post("/progress", formData);
  return data.progress; // return only updated progress object
};


// Admin

export const getAllUsers = async () => {
  const { data } = await apiClient.get("/admin/users");
  return data;
};

export const updateUserRole = async (id: string, role: string) => {
  const { data } = await apiClient.put(`/admin/users/${id}`, { role });
  return data;
};

export const deleteUser = async (id: string) => {
  const { data } = await apiClient.delete(`/admin/users/${id}`);
  return data;
};

export const deleteUserById = async (id: string) => {
  const { data } = await apiClient.delete(`/admin/users/${id}`);
  return data; 
};

export const getUserById = async (id: string) => {
  const { data } = await apiClient.get(`/admin/users/${id}`);
  return data.user; 
};