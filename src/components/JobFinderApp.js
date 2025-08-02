import React, { useState, useEffect, useRef } from 'react';
import JobList from './JobList';
import JobDetail from './JobDetail';
import JobSearch from './JobSearch';
import jobsData from '../data/jobs';
import { AnimatePresence, motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faHeart, faBars, faTimes, faSignOutAlt, faUserCircle, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import '../styles/global.css';

const JobFinderApp = ({ user, onLogout, setToast }) => {
  const [selectedJob, setSelectedJob] = useState(null);
  const [filteredJobs, setFilteredJobs] = useState(jobsData);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef();

  // Close profile dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('jobFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('jobFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleJobClick = (job) => setSelectedJob(job);
  const handleClose = () => setSelectedJob(null);

  const handleToggleFavorite = (jobId) => {
    setFavorites(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const handleSearch = (filters) => {
    const { title, location, experience, jobType, remote, salary, skills } = filters;
    
    let filtered = jobsData.filter((job) => {
      const titleMatch = !title || job.title.toLowerCase().includes(title.toLowerCase());
      const locationMatch = !location || job.location.toLowerCase().includes(location.toLowerCase());
      const experienceMatch = !experience || job.experience.includes(experience);
      const jobTypeMatch = !jobType || job.type === jobType;
      const remoteMatch = !remote || (remote === 'true' ? job.remote : !job.remote);
      
      let salaryMatch = true;
      if (salary) {
        const minSalary = parseInt(salary.replace('k', ''));
        const jobMinSalary = parseInt(job.salary.split('$')[1].split('k')[0]);
        salaryMatch = jobMinSalary >= minSalary;
      }
      
      const skillsMatch = !skills || job.skills.some(skill => 
        skill.toLowerCase().includes(skills.toLowerCase())
      );

      return titleMatch && locationMatch && experienceMatch && jobTypeMatch && remoteMatch && salaryMatch && skillsMatch;
    });

    setFilteredJobs(filtered);
  };

  const handleClearSearch = () => {
    setFilteredJobs(jobsData);
  };

  const toggleFavorites = () => {
    setShowFavorites(!showFavorites);
  };

  const handleApplication = () => {
    setToast && setToast({ message: 'Application submitted successfully!', type: 'success' });
  };

  const currentJobs = showFavorites 
    ? jobsData.filter(job => favorites.includes(job.id))
    : filteredJobs;

  return (
    <motion.div
      className="app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <header className="app-header">
        <div className="header-content">
          <motion.h1
            className="app-title"
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <FontAwesomeIcon icon={faBriefcase} className="title-icon" />
            Job Finder Pro
            <span role="img" aria-label="rocket" className="emoji">🚀</span>
          </motion.h1>

          <div className="header-actions">
            <button
              className={`favorites-toggle ${showFavorites ? 'active' : ''}`}
              onClick={toggleFavorites}
            >
              <FontAwesomeIcon icon={faHeart} />
              {showFavorites ? 'All Jobs' : 'Favorites'}
              {favorites.length > 0 && (
                <span className="favorites-count">{favorites.length}</span>
              )}
            </button>
            {/* Profile Dropdown */}
            <div className="profile-dropdown-wrapper" ref={profileRef}>
              <button
                className="profile-btn"
                onClick={() => setProfileOpen((open) => !open)}
                aria-haspopup="true"
                aria-expanded={profileOpen}
              >
                <FontAwesomeIcon icon={faUserCircle} style={{ fontSize: '1.4rem', marginRight: '0.5rem' }} />
                <span className="profile-name">{user.name || user.email}</span>
                <FontAwesomeIcon icon={faChevronDown} style={{ marginLeft: '0.3rem', fontSize: '1rem' }} />
              </button>
              {profileOpen && (
                <div className="profile-dropdown">
                  <div className="profile-info">
                    <FontAwesomeIcon icon={faUserCircle} style={{ fontSize: '2rem', marginBottom: '0.3rem' }} />
                    <div className="profile-email">{user.email}</div>
                  </div>
                  <button className="profile-logout-btn" onClick={onLogout}>
                    <FontAwesomeIcon icon={faSignOutAlt} /> Logout
                  </button>
                </div>
              )}
            </div>
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} />
            </button>
          </div>
        </div>

        <motion.div
          className="mobile-menu"
          initial={{ height: 0, opacity: 0 }}
          animate={{ 
            height: isMobileMenuOpen ? 'auto' : 0, 
            opacity: isMobileMenuOpen ? 1 : 0 
          }}
          transition={{ duration: 0.3 }}
        >
          <button
            className={`mobile-favorites-toggle ${showFavorites ? 'active' : ''}`}
            onClick={toggleFavorites}
          >
            <FontAwesomeIcon icon={faHeart} />
            {showFavorites ? 'Show All Jobs' : 'Show Favorites'}
            {favorites.length > 0 && (
              <span className="favorites-count">{favorites.length}</span>
            )}
          </button>
          <button
            className="mobile-logout-btn"
            onClick={onLogout}
            title="Logout"
          >
            <FontAwesomeIcon icon={faSignOutAlt} /> Logout
          </button>
        </motion.div>
      </header>

      <motion.div
        className="main-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <JobSearch onSearch={handleSearch} onClear={handleClearSearch} />
        
        {showFavorites && favorites.length === 0 && (
          <motion.div
            className="empty-favorites"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <FontAwesomeIcon icon={faHeart} className="empty-icon" />
            <h3>No favorite jobs yet</h3>
            <p>Start browsing jobs and add your favorites!</p>
          </motion.div>
        )}

        <JobList 
          jobs={currentJobs} 
          onJobClick={handleJobClick}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />
      </motion.div>

      <AnimatePresence>
        {selectedJob && (
          <JobDetail 
            job={selectedJob} 
            onClose={handleClose}
            isFavorite={favorites.includes(selectedJob.id)}
            onToggleFavorite={handleToggleFavorite}
            onApply={handleApplication}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default JobFinderApp;