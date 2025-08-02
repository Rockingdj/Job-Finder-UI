import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTimes, 
  faBuilding, 
  faMapMarkerAlt, 
  faMoneyBill, 
  faBriefcase,
  faClock,
  faLaptop,
  faStar,
  faHeart,
  faPaperPlane,
  faShare,
  faBookmark
} from '@fortawesome/free-solid-svg-icons';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/JobDetail.css';

const JobDetail = ({ job, onClose, isFavorite, onToggleFavorite, onApply }) => {
  const [isApplying, setIsApplying] = useState(false);

  const handleApply = () => {
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      if (onApply) onApply();
    }, 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `Check out this job opportunity at ${job.company}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      // Optionally, you could trigger a toast here as well
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="job-detail-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="job-detail-modal"
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 50 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="detail-header">
            <div className="company-section">
              <div className="company-logo">
                <img 
                  src={job.logo} 
                  alt={`${job.company} logo`}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="company-info">
                <h2 className="job-title">{job.title}</h2>
                <p className="company-name">
                  <FontAwesomeIcon icon={faBuilding} />
                  {job.company}
                </p>
                <p className="job-location">
                  <FontAwesomeIcon icon={faMapMarkerAlt} />
                  {job.location}
                  {job.remote && (
                    <span className="remote-indicator">
                      <FontAwesomeIcon icon={faLaptop} />
                      Remote Available
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="action-buttons">
              <button
                className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
                onClick={() => onToggleFavorite(job.id)}
                title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <FontAwesomeIcon icon={isFavorite ? faHeart : faStar} />
              </button>
              <button className="share-btn" onClick={handleShare} title="Share job">
                <FontAwesomeIcon icon={faShare} />
              </button>
              <button className="close-btn" onClick={onClose} title="Close">
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
          </div>

          <div className="detail-content">
            <div className="job-highlights">
              <div className="highlight-item">
                <FontAwesomeIcon icon={faMoneyBill} />
                <div>
                  <span className="label">Salary</span>
                  <span className="value">{job.salary}</span>
                </div>
              </div>
              <div className="highlight-item">
                <FontAwesomeIcon icon={faBriefcase} />
                <div>
                  <span className="label">Experience</span>
                  <span className="value">{job.experience}</span>
                </div>
              </div>
              <div className="highlight-item">
                <FontAwesomeIcon icon={faClock} />
                <div>
                  <span className="label">Posted</span>
                  <span className="value">{job.posted}</span>
                </div>
              </div>
              <div className="highlight-item">
                <FontAwesomeIcon icon={faBuilding} />
                <div>
                  <span className="label">Type</span>
                  <span className="value">{job.type}</span>
                </div>
              </div>
            </div>

            <div className="job-description">
              <h3>Job Description</h3>
              <p>{job.description}</p>
            </div>

            <div className="job-skills">
              <h3>Required Skills</h3>
              <div className="skills-grid">
                {job.skills.map((skill, index) => (
                  <span key={index} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="job-benefits">
              <h3>Benefits & Perks</h3>
              <div className="benefits-grid">
                {job.benefits.map((benefit, index) => (
                  <span key={index} className="benefit-item">
                    <FontAwesomeIcon icon={faStar} />
                    {benefit}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="detail-footer">
            <button
              className={`apply-btn ${isApplying ? 'applying' : ''}`}
              onClick={handleApply}
              disabled={isApplying}
            >
              {isApplying ? (
                <>
                  <div className="spinner"></div>
                  Applying...
                </>
              ) : (
                <>
                  <FontAwesomeIcon icon={faPaperPlane} />
                  Apply Now
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default JobDetail;
