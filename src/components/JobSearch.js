import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faFilter, faTimes } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';
import '../styles/JobSearch.css';

const JobSearch = ({ onSearch, onClear }) => {
  const [filters, setFilters] = useState({
    title: '',
    location: '',
    experience: '',
    jobType: '',
    remote: '',
    salary: '',
    skills: ''
  });

  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSearch(filters);
  };

  const handleClear = () => {
    setFilters({
      title: '',
      location: '',
      experience: '',
      jobType: '',
      remote: '',
      salary: '',
      skills: ''
    });
    onClear();
  };

  return (
    <div className="search-container">
      <form className="search-bar" onSubmit={handleSubmit}>
        <div className="search-inputs">
          <div className="input-group">
            <FontAwesomeIcon icon={faSearch} className="search-icon" />
            <input
              type="text"
              name="title"
              placeholder="Job title or keywords"
              value={filters.title}
              onChange={handleChange}
              className="search-input"
            />
          </div>
          
          <div className="input-group">
            <FontAwesomeIcon icon={faSearch} className="search-icon" />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={filters.location}
              onChange={handleChange}
              className="search-input"
            />
          </div>

          <button type="submit" className="search-button">
            <FontAwesomeIcon icon={faSearch} />
            Search Jobs
          </button>
        </div>

        <div className="filter-toggle">
          <button
            type="button"
            className="filter-toggle-btn"
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
          >
            <FontAwesomeIcon icon={faFilter} />
            Advanced Filters
          </button>
        </div>

        {showAdvancedFilters && (
          <motion.div
            className="advanced-filters"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="filters-grid">
              <div className="filter-group">
                <label>Experience Level</label>
                <select name="experience" value={filters.experience} onChange={handleChange}>
                  <option value="">Any Experience</option>
                  <option value="1">1+ years</option>
                  <option value="2">2+ years</option>
                  <option value="3">3+ years</option>
                  <option value="5">5+ years</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Job Type</label>
                <select name="jobType" value={filters.jobType} onChange={handleChange}>
                  <option value="">All Types</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Remote Work</label>
                <select name="remote" value={filters.remote} onChange={handleChange}>
                  <option value="">Any</option>
                  <option value="true">Remote Only</option>
                  <option value="false">On-site Only</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Salary Range</label>
                <select name="salary" value={filters.salary} onChange={handleChange}>
                  <option value="">Any Salary</option>
                  <option value="50k">$50k+</option>
                  <option value="75k">$75k+</option>
                  <option value="100k">$100k+</option>
                  <option value="125k">$125k+</option>
                  <option value="150k">$150k+</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Skills</label>
                <input
                  type="text"
                  name="skills"
                  placeholder="e.g., React, TypeScript"
                  value={filters.skills}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="filter-actions">
              <button type="button" className="clear-btn" onClick={handleClear}>
                <FontAwesomeIcon icon={faTimes} />
                Clear All
              </button>
            </div>
          </motion.div>
        )}
      </form>
    </div>
  );
};

export default JobSearch;
