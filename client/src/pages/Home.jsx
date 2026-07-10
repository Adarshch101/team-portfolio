import React, { useState, useEffect } from 'react';
import { getSettings, getTeam, getServices } from '../services/api';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Team from '../components/Team';
import Skills from '../components/Skills';
import Services from '../components/Services';
import Projects from '../components/Projects';
import TechStack from '../components/TechStack';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import LoadingScreen from '../components/LoadingScreen';

const Home = () => {
  const [settings, setSettings] = useState(null);
  const [teamMembers, setTeamMembers] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [settingsRes, teamRes, servicesRes] = await Promise.all([
          getSettings(),
          getTeam(),
          getServices(),
        ]);

        if (settingsRes.data.success) setSettings(settingsRes.data.data);
        if (teamRes.data.success) setTeamMembers(teamRes.data.data);
        if (servicesRes.data.success) setServices(servicesRes.data.data);
      } catch (error) {
        console.error('Failed to load home page content:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="bg-gray-50 dark:bg-dark-900 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-300">
      <Navbar settings={settings} />
      
      <main>
        <Hero settings={settings} />
        <About settings={settings} teamMembers={teamMembers} />
        <Team teamMembers={teamMembers} />
        <Skills />
        <Services services={services} />
        <Projects />
        <TechStack />
        <Testimonials />
        <Contact settings={settings} />
      </main>

      <Footer settings={settings} teamMembers={teamMembers} services={services} />
    </div>
  );
};

export default Home;
