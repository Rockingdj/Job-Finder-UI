import React, { useState } from 'react';
import JobCard from './JobCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSort, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/JobList.css';

const JobList = ({ jobs, onJobClick, favorites, onToggleFavorite }) => {
  const [sortBy, setSortBy] = useState('posted');
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;

  const sortJobs = (jobsToSort) => {
    const sortedJobs = [...jobsToSort];
    
    switch (sortBy) {
      case 'salary':
        return sortedJobs.sort((a, b) => {
          const aSalary = parseInt(a.salary.split('$')[1].split('k')[0]);
          const bSalary = parseInt(b.salary.split('$')[1].split('k')[0]);
          return bSalary - aSalary;
        });
      case 'posted':
        return sortedJobs.sort((a, b) => {
          const aDays = parseInt(a.posted.split(' ')[0]);
          const bDays = parseInt(b.posted.split(' ')[0]);
          return aDays - bDays;
        });
      case 'company':
        return sortedJobs.sort((a, b) => a.company.localeCompare(b.company));
      case 'title':
        return sortedJobs.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return sortedJobs;
    }
  };

  const sortedJobs = sortJobs(jobs);
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = sortedJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(sortedJobs.length / jobsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="job-list-container">
      <div className="list-header">
        <div className="results-info">
          <h2>Found {jobs.length} jobs</h2>
          <p>Showing {indexOfFirstJob + 1}-{Math.min(indexOfLastJob, jobs.length)} of {jobs.length} results</p>
        </div>
        
        <div className="sort-controls">
          <FontAwesomeIcon icon={faSort} className="sort-icon" />
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="posted">Most Recent</option>
            <option value="salary">Highest Salary</option>
            <option value="company">Company Name</option>
            <option value="title">Job Title</option>
          </select>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentPage}-${sortBy}`}
          className="job-list"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {currentJobs.map(job => (
            <JobCard
              key={job.id}
              job={job}
              onClick={onJobClick}
              isFavorite={favorites.includes(job.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <FontAwesomeIcon icon={faChevronLeft} />
            Previous
          </button>

          <div className="page-numbers">
            {Array.from({ length: totalPages }, (_, index) => {
              const pageNumber = index + 1;
              const isActive = pageNumber === currentPage;
              const isNearActive = Math.abs(pageNumber - currentPage) <= 1;
              
              if (pageNumber === 1 || pageNumber === totalPages || isNearActive) {
                return (
                  <button
                    key={pageNumber}
                    className={`page-btn ${isActive ? 'active' : ''}`}
                    onClick={() => handlePageChange(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                );
              } else if (pageNumber === currentPage - 2 || pageNumber === currentPage + 2) {
                return <span key={pageNumber} className="page-dots">...</span>;
              }
              return null;
            })}
          </div>

          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </div>
      )}
    </div>
  );
};

export default JobList;
