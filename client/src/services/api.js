import axios from 'axios';

// Settings APIs
export const getSettings = () => axios.get('/api/settings');
export const updateSettings = (data) => axios.put('/api/settings', data);

// Team Member APIs
export const getTeam = () => axios.get('/api/team');
export const getTeamMember = (id) => axios.get(`/api/team/${id}`);
export const createTeamMember = (data) => axios.post('/api/team', data);
export const updateTeamMember = (id, data) => axios.put(`/api/team/${id}`, data);
export const deleteTeamMember = (id) => axios.delete(`/api/team/${id}`);

// Skills APIs
export const getSkills = () => axios.get('/api/skills');
export const createSkill = (data) => axios.post('/api/skills', data);
export const updateSkill = (id, data) => axios.put(`/api/skills/${id}`, data);
export const deleteSkill = (id) => axios.delete(`/api/skills/${id}`);

// Projects APIs
// params can include search, category, status, page, limit
export const getProjects = (params) => axios.get('/api/projects', { params });
export const getProject = (id) => axios.get(`/api/projects/${id}`);
export const createProject = (data) => axios.post('/api/projects', data);
export const updateProject = (id, data) => axios.put(`/api/projects/${id}`, data);
export const deleteProject = (id) => axios.delete(`/api/projects/${id}`);

// Services APIs
export const getServices = () => axios.get('/api/services');
export const createService = (data) => axios.post('/api/services', data);
export const updateService = (id, data) => axios.put(`/api/services/${id}`, data);
export const deleteService = (id) => axios.delete(`/api/services/${id}`);

// Testimonial APIs
export const getTestimonials = () => axios.get('/api/testimonials');
export const createTestimonial = (data) => axios.post('/api/testimonials', data);
export const updateTestimonial = (id, data) => axios.put(`/api/testimonials/${id}`, data);
export const deleteTestimonial = (id) => axios.delete(`/api/testimonials/${id}`);

// Contact message APIs
export const submitContactMessage = (data) => axios.post('/api/contacts', data);
export const getContactMessages = () => axios.get('/api/contacts');
export const updateContactMessageStatus = (id, status) => axios.put(`/api/contacts/${id}`, { status });
export const deleteContactMessage = (id) => axios.delete(`/api/contacts/${id}`);

// Image Upload API
export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  const response = await axios.post('/api/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data; // { success: true, url: '/uploads/file.png' }
};
