import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import {
  FaSlidersH, FaUsers, FaLaptopCode, FaBriefcase, FaBrain, FaStar, FaEnvelopeOpenText,
  FaPlus, FaTrash, FaEdit, FaCheck, FaTimes, FaUpload, FaMapMarkerAlt, FaFileContract, FaExternalLinkAlt, FaImage
} from 'react-icons/fa';
import {
  getSettings, updateSettings,
  getTeam, createTeamMember, updateTeamMember, deleteTeamMember,
  getSkills, createSkill, updateSkill, deleteSkill,
  getProjects, createProject, updateProject, deleteProject,
  getServices, createService, updateService, deleteService,
  getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial,
  getContactMessages, updateContactMessageStatus, deleteContactMessage,
  uploadImage
} from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingScreen from '../components/LoadingScreen';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('settings');
  const [loading, setLoading] = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);

  // Core Data States
  const [settings, setSettings] = useState({});
  const [team, setTeam] = useState([]);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [messages, setMessages] = useState([]);

  // Modal / Form States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'team', 'skill', 'project', 'service', 'testimonial'
  const [editItem, setEditItem] = useState(null); // null if adding new, object if editing

  // Form Field States
  const [teamForm, setTeamForm] = useState({ name: '', designation: '', bio: '', experience: '', location: '', skills: '', techStack: '', linkedin: '', github: '', email: '', resumeUrl: '', imageUrl: '' });
  const [skillForm, setSkillForm] = useState({ name: '', category: 'Frontend', percentage: 80, level: 'Advanced' });
  const [projectForm, setProjectForm] = useState({ title: '', description: '', category: 'Web Development', technologyStack: '', features: '', githubLink: '', liveDemo: '', clientName: '', duration: '', role: '', status: 'Completed', images: [] });
  const [serviceForm, setServiceForm] = useState({ title: '', description: '', icon: 'FaCode', category: 'Development', order: 0 });
  const [testimonialForm, setTestimonialForm] = useState({ name: '', company: '', review: '', rating: 5, clientPhoto: '' });

  // Load all dashboard statistics & data
  const loadDashboardData = async () => {
    try {
      const [settingsRes, teamRes, skillsRes, projectsRes, servicesRes, testimonialsRes, messagesRes] = await Promise.all([
        getSettings(),
        getTeam(),
        getSkills(),
        getProjects({ limit: 100 }), // fetch all for list
        getServices(),
        getTestimonials(),
        getContactMessages()
      ]);

      if (settingsRes.data.success) setSettings(settingsRes.data.data);
      if (teamRes.data.success) setTeam(teamRes.data.data);
      if (skillsRes.data.success) setSkills(skillsRes.data.data);
      if (projectsRes.data.success) setProjects(projectsRes.data.data);
      if (servicesRes.data.success) setServices(servicesRes.data.data);
      if (testimonialsRes.data.success) setTestimonials(testimonialsRes.data.data);
      if (messagesRes.data.success) setMessages(messagesRes.data.data);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      toast.error('Failed to refresh data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  // Update Settings
  const handleSettingsUpdate = async (e) => {
    e.preventDefault();
    setBtnLoading(true);
    try {
      const res = await updateSettings(settings);
      if (res.data.success) {
        toast.success('Settings updated successfully!');
      }
    } catch (error) {
      toast.error('Failed to update settings.');
    } finally {
      setBtnLoading(false);
    }
  };

  // Image Upload helper
  const handleFileUpload = async (e, targetForm, setFormState, isMultiple = false) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const res = await uploadImage(file);
      if (res.success) {
        toast.success('Image uploaded successfully!');
        if (isMultiple) {
          setFormState((prev) => ({
            ...prev,
            images: [...prev.images, res.url]
          }));
        } else {
          setFormState((prev) => ({
            ...prev,
            imageUrl: res.url,
            clientPhoto: res.url, // For testimonials
          }));
        }
      }
    } catch (error) {
      toast.error('Failed to upload image.');
    }
  };

  // Form CRUD Operations dispatcher
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setBtnLoading(true);

    try {
      let response;
      if (modalType === 'team') {
        const payload = {
          ...teamForm,
          skills: teamForm.skills.split(',').map(s => s.trim()).filter(Boolean),
          techStack: teamForm.techStack.split(',').map(t => t.trim()).filter(Boolean),
          socialLinks: { linkedin: teamForm.linkedin, github: teamForm.github, email: teamForm.email }
        };
        response = editItem 
          ? await updateTeamMember(editItem._id, payload)
          : await createTeamMember(payload);
      } else if (modalType === 'skill') {
        response = editItem
          ? await updateSkill(editItem._id, skillForm)
          : await createSkill(skillForm);
      } else if (modalType === 'project') {
        const payload = {
          ...projectForm,
          technologyStack: projectForm.technologyStack.split(',').map(t => t.trim()).filter(Boolean),
          features: projectForm.features.split('\n').map(f => f.trim()).filter(Boolean)
        };
        response = editItem
          ? await updateProject(editItem._id, payload)
          : await createProject(payload);
      } else if (modalType === 'service') {
        response = editItem
          ? await updateService(editItem._id, serviceForm)
          : await createService(serviceForm);
      } else if (modalType === 'testimonial') {
        response = editItem
          ? await updateTestimonial(editItem._id, testimonialForm)
          : await createTestimonial(testimonialForm);
      }

      if (response && response.data.success) {
        toast.success(`${modalType.toUpperCase()} item saved!`);
        setIsModalOpen(false);
        setEditItem(null);
        loadDashboardData();
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Action failed.');
    } finally {
      setBtnLoading(false);
    }
  };

  // Deletion dispatcher
  const handleDeleteItem = async (type, id) => {
    if (!window.confirm(`Are you sure you want to delete this ${type}?`)) return;

    try {
      let res;
      if (type === 'team') res = await deleteTeamMember(id);
      else if (type === 'skill') res = await deleteSkill(id);
      else if (type === 'project') res = await deleteProject(id);
      else if (type === 'service') res = await deleteService(id);
      else if (type === 'testimonial') res = await deleteTestimonial(id);
      else if (type === 'message') res = await deleteContactMessage(id);

      if (res && res.data.success) {
        toast.success(`${type.toUpperCase()} deleted successfully!`);
        loadDashboardData();
      }
    } catch (error) {
      toast.error('Failed to delete item.');
    }
  };

  // Toggle Message Status
  const handleToggleMessage = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'unread' ? 'read' : 'replied';
    try {
      const res = await updateContactMessageStatus(id, nextStatus);
      if (res.data.success) {
        toast.success('Message status updated.');
        loadDashboardData();
      }
    } catch (error) {
      toast.error('Failed to toggle status.');
    }
  };

  // Open Edit Modals
  const openEditModal = (type, item) => {
    setModalType(type);
    setEditItem(item);
    if (type === 'team') {
      setTeamForm({
        name: item.name,
        designation: item.designation,
        bio: item.bio,
        experience: item.experience,
        location: item.location,
        skills: item.skills.join(', '),
        techStack: item.techStack.join(', '),
        linkedin: item.socialLinks?.linkedin || '',
        github: item.socialLinks?.github || '',
        email: item.socialLinks?.email || '',
        resumeUrl: item.resumeUrl || '',
        imageUrl: item.imageUrl || ''
      });
    } else if (type === 'skill') {
      setSkillForm({
        name: item.name,
        category: item.category,
        percentage: item.percentage,
        level: item.level
      });
    } else if (type === 'project') {
      setProjectForm({
        title: item.title,
        description: item.description,
        category: item.category,
        technologyStack: item.technologyStack.join(', '),
        features: item.features.join('\n'),
        githubLink: item.githubLink || '',
        liveDemo: item.liveDemo || '',
        clientName: item.clientName || '',
        duration: item.duration || '',
        role: item.role || '',
        status: item.status || 'Completed',
        images: item.images || []
      });
    } else if (type === 'service') {
      setServiceForm({
        title: item.title,
        description: item.description,
        icon: item.icon,
        category: item.category,
        order: item.order || 0
      });
    } else if (type === 'testimonial') {
      setTestimonialForm({
        name: item.name,
        company: item.company,
        review: item.review,
        rating: item.rating,
        clientPhoto: item.clientPhoto || ''
      });
    }
    setIsModalOpen(true);
  };

  // Open Add Modals
  const openAddModal = (type) => {
    setModalType(type);
    setEditItem(null);
    if (type === 'team') {
      setTeamForm({ name: '', designation: '', bio: '', experience: '', location: '', skills: '', techStack: '', linkedin: '', github: '', email: '', resumeUrl: '', imageUrl: '' });
    } else if (type === 'skill') {
      setSkillForm({ name: '', category: 'Frontend', percentage: 80, level: 'Advanced' });
    } else if (type === 'project') {
      setProjectForm({ title: '', description: '', category: 'Web Development', technologyStack: '', features: '', githubLink: '', liveDemo: '', clientName: '', duration: '', role: '', status: 'Completed', images: [] });
    } else if (type === 'service') {
      setServiceForm({ title: '', description: '', icon: 'FaCode', category: 'Development', order: 0 });
    } else if (type === 'testimonial') {
      setTestimonialForm({ name: '', company: '', review: '', rating: 5, clientPhoto: '' });
    }
    setIsModalOpen(true);
  };

  if (loading) {
    return <LoadingScreen />;
  }

  // Admin tabs sidebar list
  const tabs = [
    { id: 'settings', label: 'Settings', icon: FaSlidersH },
    { id: 'team', label: 'Team', icon: FaUsers },
    { id: 'skills', label: 'Skills', icon: FaLaptopCode },
    { id: 'projects', label: 'Projects', icon: FaBriefcase },
    { id: 'services', label: 'Services', icon: FaBrain },
    { id: 'testimonials', label: 'Testimonials', icon: FaStar },
    { id: 'messages', label: 'Inbox', icon: FaEnvelopeOpenText, count: messages.filter(m => m.status === 'unread').length },
  ];

  return (
    <div className="bg-gray-50 dark:bg-dark-900 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-300 flex flex-col justify-between">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-28 w-full flex-1">
        <h1 className="text-3xl font-extrabold tracking-tight mb-8">Admin Dashboard</h1>

        {/* Dashboard Grid Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <div className="glass-card p-6 rounded-2xl border border-white/20 dark:border-white/5">
            <h5 className="text-xs uppercase text-gray-400 font-bold mb-1">Total Projects</h5>
            <p className="text-3xl font-black text-brand-605 dark:text-brand-400">{projects.length}</p>
          </div>
          <div className="glass-card p-6 rounded-2xl border border-white/20 dark:border-white/5">
            <h5 className="text-xs uppercase text-gray-400 font-bold mb-1">Active Skills</h5>
            <p className="text-3xl font-black text-brand-605 dark:text-brand-400">{skills.length}</p>
          </div>
          <div className="glass-card p-6 rounded-2xl border border-white/20 dark:border-white/5">
            <h5 className="text-xs uppercase text-gray-400 font-bold mb-1">Offered Services</h5>
            <p className="text-3xl font-black text-brand-650 dark:text-brand-400">{services.length}</p>
          </div>
          <div className="glass-card p-6 rounded-2xl border border-white/20 dark:border-white/5">
            <h5 className="text-xs uppercase text-gray-400 font-bold mb-1">Unread Inquiries</h5>
            <p className="text-3xl font-black text-brand-605 dark:text-brand-400">
              {messages.filter(m => m.status === 'unread').length}
            </p>
          </div>
        </div>

        {/* Tab Selection Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Tabs Menu (3 cols) */}
          <div className="lg:col-span-3 space-y-2">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full px-5 py-4 rounded-xl flex items-center justify-between font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-brand-600 text-white shadow-lg shadow-brand-650/15'
                      : 'bg-white dark:bg-dark-805 hover:bg-gray-100 dark:hover:bg-dark-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-dark-750'
                  }`}
                >
                  <span className="flex items-center space-x-3">
                    <TabIcon className="w-4.5 h-4.5" />
                    <span>{tab.label}</span>
                  </span>
                  {tab.count > 0 && (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Panel View (9 cols) */}
          <div className="lg:col-span-9">
            {activeTab === 'settings' && (
              <form onSubmit={handleSettingsUpdate} className="glass-card p-8 rounded-3xl border border-white/20 dark:border-white/5 shadow-md space-y-6">
                <h3 className="text-xl font-bold">General Team Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-500">Team Name</label>
                    <input
                      type="text"
                      value={settings.teamName || ''}
                      onChange={(e) => setSettings({ ...settings, teamName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-dark-800 text-gray-900 dark:text-white border border-gray-200 dark:border-dark-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-500">Team Tagline</label>
                    <input
                      type="text"
                      value={settings.teamTagline || ''}
                      onChange={(e) => setSettings({ ...settings, teamTagline: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-dark-800 text-gray-900 dark:text-white border border-gray-200 dark:border-dark-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-550">Hero Introduction</label>
                  <textarea
                    rows="3"
                    value={settings.heroIntroduction || ''}
                    onChange={(e) => setSettings({ ...settings, heroIntroduction: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-dark-800 text-gray-900 dark:text-white border border-gray-200 dark:border-dark-700 focus:outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-500">Contact Email</label>
                    <input
                      type="email"
                      value={settings.contactEmail || ''}
                      onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-dark-800 text-gray-900 dark:text-white border border-gray-200 dark:border-dark-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-500">Contact Phone</label>
                    <input
                      type="text"
                      value={settings.contactPhone || ''}
                      onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-dark-800 text-gray-900 dark:text-white border border-gray-200 dark:border-dark-700 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-500">Contact Location</label>
                    <input
                      type="text"
                      value={settings.contactLocation || ''}
                      onChange={(e) => setSettings({ ...settings, contactLocation: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-dark-800 text-gray-900 dark:text-white border border-gray-200 dark:border-dark-700 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={btnLoading}
                  className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-bold disabled:opacity-50 transition-colors shadow-md shadow-brand-600/10"
                >
                  {btnLoading ? 'Saving...' : 'Update Settings'}
                </button>
              </form>
            )}

            {/* Team Management */}
            {activeTab === 'team' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">Team Members</h3>
                  <button
                    onClick={() => openAddModal('team')}
                    className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl flex items-center space-x-1.5 shadow-md"
                  >
                    <FaPlus />
                    <span>Add Member</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {team.map((member) => (
                    <div key={member._id} className="glass-card p-5 rounded-2xl border border-white/20 dark:border-white/5 flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <img src={member.imageUrl} alt={member.name} className="w-12 h-12 rounded-xl object-cover" />
                        <div>
                          <h4 className="font-bold">{member.name}</h4>
                          <p className="text-xs text-brand-600 dark:text-brand-400 font-semibold">{member.designation}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => openEditModal('team', member)}
                          className="p-2.5 rounded-xl bg-gray-100 hover:bg-brand-50 hover:text-brand-600 dark:bg-dark-800 dark:hover:bg-dark-750 transition-colors text-gray-600 dark:text-gray-400"
                        >
                          <FaEdit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem('team', member._id)}
                          className="p-2.5 rounded-xl bg-gray-100 hover:bg-red-50 hover:text-red-500 dark:bg-dark-800 dark:hover:bg-dark-750 transition-colors text-gray-600 dark:text-gray-400"
                        >
                          <FaTrash className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills Panel */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">Skills</h3>
                  <button
                    onClick={() => openAddModal('skill')}
                    className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl flex items-center space-x-1.5 shadow-md"
                  >
                    <FaPlus />
                    <span>Add Skill</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {skills.map((skill) => (
                    <div key={skill._id} className="glass-card p-4 rounded-xl border border-white/20 dark:border-white/5 flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-sm">{skill.name}</h4>
                        <p className="text-[10px] text-gray-400 uppercase font-semibold">{skill.category} — {skill.percentage}%</p>
                      </div>
                      <div className="flex space-x-1.5">
                        <button
                          onClick={() => openEditModal('skill', skill)}
                          className="p-2 rounded-lg bg-gray-100 hover:bg-brand-50 hover:text-brand-650 dark:bg-dark-800 transition-colors text-gray-605"
                        >
                          <FaEdit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem('skill', skill._id)}
                          className="p-2 rounded-lg bg-gray-100 hover:bg-red-50 hover:text-red-500 dark:bg-dark-800 transition-colors text-gray-605"
                        >
                          <FaTrash className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects Panel */}
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">Projects</h3>
                  <button
                    onClick={() => openAddModal('project')}
                    className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl flex items-center space-x-1.5 shadow-md"
                  >
                    <FaPlus />
                    <span>Add Project</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {projects.map((project) => (
                    <div key={project._id} className="glass-card p-4 rounded-xl border border-white/20 dark:border-white/5 flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-sm">{project.title}</h4>
                        <p className="text-[10px] text-gray-400 uppercase font-semibold">{project.category} — {project.status}</p>
                      </div>
                      <div className="flex space-x-1.5">
                        <button
                          onClick={() => openEditModal('project', project)}
                          className="p-2 rounded-lg bg-gray-100 hover:bg-brand-50 hover:text-brand-600 dark:bg-dark-800 transition-colors text-gray-600"
                        >
                          <FaEdit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem('project', project._id)}
                          className="p-2 rounded-lg bg-gray-105 hover:bg-red-50 hover:text-red-500 dark:bg-dark-800 transition-colors text-gray-600"
                        >
                          <FaTrash className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Services Panel */}
            {activeTab === 'services' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">Services</h3>
                  <button
                    onClick={() => openAddModal('service')}
                    className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl flex items-center space-x-1.5 shadow-md"
                  >
                    <FaPlus />
                    <span>Add Service</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {services.map((service) => (
                    <div key={service._id} className="glass-card p-4 rounded-xl border border-white/20 dark:border-white/5 flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-sm">{service.title}</h4>
                        <p className="text-[10px] text-gray-405 uppercase font-semibold">{service.category} — Icon: {service.icon}</p>
                      </div>
                      <div className="flex space-x-1.5">
                        <button
                          onClick={() => openEditModal('service', service)}
                          className="p-2 rounded-lg bg-gray-100 hover:bg-brand-50 hover:text-brand-600 dark:bg-dark-800 transition-colors text-gray-600"
                        >
                          <FaEdit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem('service', service._id)}
                          className="p-2 rounded-lg bg-gray-100 hover:bg-red-50 hover:text-red-500 dark:bg-dark-800 transition-colors text-gray-600"
                        >
                          <FaTrash className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Testimonials Panel */}
            {activeTab === 'testimonials' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">Testimonials</h3>
                  <button
                    onClick={() => openAddModal('testimonial')}
                    className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl flex items-center space-x-1.5 shadow-md"
                  >
                    <FaPlus />
                    <span>Add Review</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {testimonials.map((test) => (
                    <div key={test._id} className="glass-card p-4 rounded-xl border border-white/20 dark:border-white/5 flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-sm">{test.name}</h4>
                        <p className="text-[10px] text-gray-400 uppercase font-semibold">{test.company} — Rating: {test.rating} Stars</p>
                      </div>
                      <div className="flex space-x-1.5">
                        <button
                          onClick={() => openEditModal('testimonial', test)}
                          className="p-2 rounded-lg bg-gray-100 hover:bg-brand-50 hover:text-brand-655 dark:bg-dark-800 transition-colors text-gray-600"
                        >
                          <FaEdit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem('testimonial', test._id)}
                          className="p-2 rounded-lg bg-gray-100 hover:bg-red-50 hover:text-red-500 dark:bg-dark-800 transition-colors text-gray-600"
                        >
                          <FaTrash className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Messages Inbox */}
            {activeTab === 'messages' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold">Client Messages</h3>

                <div className="space-y-4">
                  {messages.length > 0 ? (
                    messages.map((msg) => (
                      <div
                        key={msg._id}
                        className={`glass-card p-6 rounded-2xl border transition-all duration-300 ${
                          msg.status === 'unread'
                            ? 'border-brand-500/30 bg-brand-50/5 dark:bg-brand-950/5'
                            : 'border-white/20 dark:border-white/5'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                          <div>
                            <h4 className="font-bold text-sm flex items-center space-x-2">
                              <span>{msg.name}</span>
                              {msg.status === 'unread' && (
                                <span className="bg-brand-600 text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">New</span>
                              )}
                            </h4>
                            <p className="text-xs text-gray-400">{msg.email} | {msg.phone || 'No phone'} | {msg.company || 'No company'}</p>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleToggleMessage(msg._id, msg.status)}
                              className="px-3 py-1.5 text-[10px] font-bold rounded-lg bg-gray-100 hover:bg-brand-100 dark:bg-dark-800 dark:hover:bg-dark-750 text-gray-600 dark:text-gray-300 transition-all flex items-center space-x-1"
                            >
                              <FaCheck className="w-2.5 h-2.5 text-emerald-500" />
                              <span>{msg.status === 'unread' ? 'Mark Read' : msg.status === 'read' ? 'Mark Replied' : 'Replied'}</span>
                            </button>
                            <button
                              onClick={() => handleDeleteItem('message', msg._id)}
                              className="p-2 rounded-lg bg-gray-100 hover:bg-red-50 hover:text-red-500 dark:bg-dark-800 transition-all text-gray-600"
                              title="Delete Message"
                            >
                              <FaTrash className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 bg-white/50 dark:bg-dark-900/50 p-4 rounded-xl leading-relaxed whitespace-pre-wrap">
                          {msg.message}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-gray-400">
                      No inbound contact inquiries yet.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* CRUD Edit/Add Modal dialog overlay */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card w-full max-w-xl rounded-3xl overflow-hidden border border-white/20 dark:border-white/5 shadow-2xl relative max-h-[90vh] flex flex-col p-6 md:p-8"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold capitalize">
                  {editItem ? `Edit ${modalType}` : `Add New ${modalType}`}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-800 text-gray-500"
                >
                  <FaTimes className="w-4 h-4" />
                </button>
              </div>

              {/* Form Content Wrapper */}
              <form onSubmit={handleFormSubmit} className="overflow-y-auto space-y-4 pr-1 flex-1">
                {/* 1. Team form fields */}
                {modalType === 'team' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Name *</label>
                      <input
                        type="text"
                        value={teamForm.name}
                        onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Designation *</label>
                      <input
                        type="text"
                        value={teamForm.designation}
                        onChange={(e) => setTeamForm({ ...teamForm, designation: e.target.value })}
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400 font-semibold">Experience *</label>
                        <input
                          type="text"
                          value={teamForm.experience}
                          onChange={(e) => setTeamForm({ ...teamForm, experience: e.target.value })}
                          placeholder="e.g. 5 Years"
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400 font-semibold">Location *</label>
                        <input
                          type="text"
                          value={teamForm.location}
                          onChange={(e) => setTeamForm({ ...teamForm, location: e.target.value })}
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Bio *</label>
                      <textarea
                        rows="3"
                        value={teamForm.bio}
                        onChange={(e) => setTeamForm({ ...teamForm, bio: e.target.value })}
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl resize-none"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Skills (comma separated) *</label>
                      <input
                        type="text"
                        value={teamForm.skills}
                        onChange={(e) => setTeamForm({ ...teamForm, skills: e.target.value })}
                        placeholder="React, Node, Express"
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Tech Stack (comma separated) *</label>
                      <input
                        type="text"
                        value={teamForm.techStack}
                        onChange={(e) => setTeamForm({ ...teamForm, techStack: e.target.value })}
                        placeholder="React, Node, MongoDB"
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400">LinkedIn URL</label>
                        <input
                          type="text"
                          value={teamForm.linkedin}
                          onChange={(e) => setTeamForm({ ...teamForm, linkedin: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400">GitHub URL</label>
                        <input
                          type="text"
                          value={teamForm.github}
                          onChange={(e) => setTeamForm({ ...teamForm, github: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400">Contact Email</label>
                        <input
                          type="email"
                          value={teamForm.email}
                          onChange={(e) => setTeamForm({ ...teamForm, email: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs text-gray-400 font-semibold flex items-center space-x-1.5">
                        <FaImage />
                        <span>Profile Image Upload</span>
                      </label>
                      <div className="flex items-center space-x-4">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, 'team', setTeamForm)}
                          className="hidden"
                          id="member-file"
                        />
                        <label
                          htmlFor="member-file"
                          className="px-4 py-2.5 rounded-xl border border-dashed border-gray-300 dark:border-dark-700 hover:border-brand-500 text-xs font-bold flex items-center space-x-1.5 cursor-pointer"
                        >
                          <FaUpload />
                          <span>Choose File</span>
                        </label>
                        {teamForm.imageUrl && (
                          <span className="text-xs text-emerald-600 flex items-center space-x-1">
                            <FaCheck />
                            <span className="max-w-[200px] truncate">{teamForm.imageUrl}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {/* 2. Skills form fields */}
                {modalType === 'skill' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Skill Name *</label>
                      <input
                        type="text"
                        value={skillForm.name}
                        onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Category *</label>
                      <select
                        value={skillForm.category}
                        onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                        className="w-full px-4 py-2.5 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl text-gray-800 dark:text-gray-250 focus:outline-none"
                      >
                        {['Frontend', 'Backend', 'Database', 'Version Control', 'Cloud', 'AI', 'Others'].map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400 font-semibold">Percentage (0-100) *</label>
                        <input
                          type="number"
                          value={skillForm.percentage}
                          onChange={(e) => setSkillForm({ ...skillForm, percentage: parseInt(e.target.value) })}
                          min="0"
                          max="100"
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400 font-semibold">Skill Level</label>
                        <input
                          type="text"
                          value={skillForm.level}
                          onChange={(e) => setSkillForm({ ...skillForm, level: e.target.value })}
                          placeholder="e.g. Expert, Intermediate"
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* 3. Projects form fields */}
                {modalType === 'project' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Project Title *</label>
                      <input
                        type="text"
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400 font-semibold">Category *</label>
                        <input
                          type="text"
                          value={projectForm.category}
                          onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                          placeholder="e.g. Web Development"
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400 font-semibold">Status *</label>
                        <select
                          value={projectForm.status}
                          onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value })}
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        >
                          <option value="Completed">Completed</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Planned">Planned</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Description *</label>
                      <textarea
                        rows="3"
                        value={projectForm.description}
                        onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl resize-none"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Technology Stack (comma separated) *</label>
                      <input
                        type="text"
                        value={projectForm.technologyStack}
                        onChange={(e) => setProjectForm({ ...projectForm, technologyStack: e.target.value })}
                        placeholder="React, Node, Express, MongoDB"
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400">Key Features (one per line)</label>
                      <textarea
                        rows="3"
                        value={projectForm.features}
                        onChange={(e) => setProjectForm({ ...projectForm, features: e.target.value })}
                        placeholder="Live chart analytics&#10;Stripe payments"
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl resize-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400">Client Name</label>
                        <input
                          type="text"
                          value={projectForm.clientName}
                          onChange={(e) => setProjectForm({ ...projectForm, clientName: e.target.value })}
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400">Duration</label>
                        <input
                          type="text"
                          value={projectForm.duration}
                          onChange={(e) => setProjectForm({ ...projectForm, duration: e.target.value })}
                          placeholder="e.g. 3 Months"
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400">GitHub Link</label>
                        <input
                          type="text"
                          value={projectForm.githubLink}
                          onChange={(e) => setProjectForm({ ...projectForm, githubLink: e.target.value })}
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400">Live Demo URL</label>
                        <input
                          type="text"
                          value={projectForm.liveDemo}
                          onChange={(e) => setProjectForm({ ...projectForm, liveDemo: e.target.value })}
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400">Developer Role</label>
                      <input
                        type="text"
                        value={projectForm.role}
                        onChange={(e) => setProjectForm({ ...projectForm, role: e.target.value })}
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs text-gray-400 font-semibold flex items-center space-x-1.5">
                        <FaImage />
                        <span>Project Images Upload</span>
                      </label>
                      <div className="flex items-center space-x-4">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, 'project', setProjectForm, true)}
                          className="hidden"
                          id="project-file"
                        />
                        <label
                          htmlFor="project-file"
                          className="px-4 py-2.5 rounded-xl border border-dashed border-gray-300 dark:border-dark-700 hover:border-brand-500 text-xs font-bold flex items-center space-x-1.5 cursor-pointer"
                        >
                          <FaUpload />
                          <span>Choose Image</span>
                        </label>
                      </div>
                      {/* Image Thumbnails preview */}
                      {projectForm.images && projectForm.images.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {projectForm.images.map((img, i) => (
                            <div key={i} className="relative w-16 h-12 rounded border border-gray-200 dark:border-dark-800 overflow-hidden">
                              <img src={img} alt="preview" className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={() => setProjectForm({ ...projectForm, images: projectForm.images.filter((_, idx) => idx !== i) })}
                                className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-0.5 text-[8px]"
                              >
                                <FaTimes />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}

                {/* 4. Services form fields */}
                {modalType === 'service' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Service Title *</label>
                      <input
                        type="text"
                        value={serviceForm.title}
                        onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Description *</label>
                      <textarea
                        rows="3"
                        value={serviceForm.description}
                        onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl resize-none"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400">Icon Name</label>
                        <input
                          type="text"
                          value={serviceForm.icon}
                          onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })}
                          placeholder="e.g. FaCode, FaServer"
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400">Category</label>
                        <input
                          type="text"
                          value={serviceForm.category}
                          onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* 5. Testimonial form fields */}
                {modalType === 'testimonial' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400 font-semibold">Client Name *</label>
                        <input
                          type="text"
                          value={testimonialForm.name}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400 font-semibold">Company Name *</label>
                        <input
                          type="text"
                          value={testimonialForm.company}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, company: e.target.value })}
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-semibold">Review content *</label>
                      <textarea
                        rows="3"
                        value={testimonialForm.review}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, review: e.target.value })}
                        className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl resize-none"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4 items-center">
                      <div className="space-y-1">
                        <label className="text-xs text-gray-400 font-semibold">Rating (1-5) *</label>
                        <input
                          type="number"
                          value={testimonialForm.rating}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: parseInt(e.target.value) })}
                          min="1"
                          max="5"
                          className="w-full px-4 py-2 text-sm bg-gray-55 dark:bg-dark-800 border dark:border-dark-700 rounded-xl"
                          required
                        />
                      </div>
                      <div className="space-y-1.5 pt-4">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, 'testimonial', setTestimonialForm)}
                          className="hidden"
                          id="testimonial-file"
                        />
                        <label
                          htmlFor="testimonial-file"
                          className="px-4 py-2 rounded-xl border border-dashed border-gray-300 dark:border-dark-700 hover:border-brand-500 text-xs font-bold flex items-center space-x-1.5 cursor-pointer w-fit"
                        >
                          <FaUpload />
                          <span>Client Photo</span>
                        </label>
                      </div>
                    </div>
                  </>
                )}

                {/* Footer Save Button */}
                <button
                  type="submit"
                  disabled={btnLoading}
                  className="w-full mt-4 py-4 bg-brand-605 hover:bg-brand-500 disabled:opacity-50 text-white rounded-xl font-bold text-sm shadow-md transition-colors"
                >
                  {btnLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
