// File: src/components/JobCard.js
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBuilding, 
  faMoneyBill, 
  faMapMarkerAlt, 
  faClock, 
  faStar,
  faLaptop,
  faBriefcase
} from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';
import '../styles/JobCard.css';
import Tilt from 'react-parallax-tilt';

const JobCard = ({ job, onClick, isFavorite, onToggleFavorite }) => {
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(job.id);
  };

  return (
    <Tilt
      data-tilt
      className="job-card-tilt"
      glareEnable={true}
      glareMaxOpacity={0.15}
      scale={1.04}
      transitionSpeed={250}
    >
      <motion.div
        className={`job-card ${job.featured ? 'featured' : ''}`}
        onClick={() => onClick(job)}
        whileHover={{ y: -12, scale: 1.04, boxShadow: '0 24px 48px rgba(102,126,234,0.18)' }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 30, rotateY: 8 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{ duration: 0.4, type: 'spring', stiffness: 120 }}
      >
        {job.featured && (
          <div className="featured-badge">
            <FontAwesomeIcon icon={faStar} />
            Featured
          </div>
        )}

        <div className="job-header">
          <div className="company-logo">
            <img 
              src={job.logo} 
              alt={`${job.company} logo`}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
          
          <div className="job-title-section">
            <h3 className="job-title">{job.title}</h3>
            <p className="job-company">
              <FontAwesomeIcon icon={faBuilding} />
              {job.company}
            </p>
          </div>

          <button
            className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
            onClick={handleFavoriteClick}
          >
            <FontAwesomeIcon icon={faStar} />
          </button>
        </div>

        <div className="job-details">
          <div className="detail-row">
            <span className="detail-item">
              <FontAwesomeIcon icon={faMoneyBill} />
              {job.salary}
            </span>
            <span className="detail-item">
              <FontAwesomeIcon icon={faMapMarkerAlt} />
              {job.location}
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-item">
              <FontAwesomeIcon icon={faBriefcase} />
              {job.experience}
            </span>
            <span className="detail-item">
              <FontAwesomeIcon icon={faClock} />
              {job.posted}
            </span>
          </div>

          {job.remote && (
            <div className="remote-badge">
              <FontAwesomeIcon icon={faLaptop} />
              Remote Available
            </div>
          )}
        </div>

        <div className="job-skills">
          {job.skills.slice(0, 3).map((skill, index) => (
            <span key={index} className="skill-tag">
              {skill}
            </span>
          ))}
          {job.skills.length > 3 && (
            <span className="skill-tag more-skills">
              +{job.skills.length - 3} more
            </span>
          )}
        </div>

        <div className="job-benefits">
          <span className="benefits-preview">
            {job.benefits.slice(0, 2).join(' • ')}
            {job.benefits.length > 2 && ' • ...'}
          </span>
        </div>
      </motion.div>
    </Tilt>
  );
};

export default JobCard;
