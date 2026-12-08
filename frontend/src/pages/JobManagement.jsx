import "./JobManagement.css";
import { useState } from "react";
import {
  BriefcaseBusiness,
  Plus,
  Search,
  MapPin,
  Clock,
  Users,
  Edit,
  Trash2,
  X,
  Filter,
  Eye,
  CalendarDays
} from "lucide-react";

function JobManagement() {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "AI Engineer",
      department: "Engineering",
      location: "Kochi, Kerala",
      type: "Full Time",
      salary: "₹6 - 10 LPA",
      applicants: 48,
      status: "Active",
      date: "08 Dec 2026"
    },
    {
      id: 2,
      title: "Python Developer",
      department: "Development",
      location: "Remote",
      type: "Full Time",
      salary: "₹4 - 7 LPA",
      applicants: 32,
      status: "Active",
      date: "05 Dec 2026"
    },
    {
      id: 3,
      title: "Data Scientist",
      department: "Analytics",
      location: "Bangalore",
      type: "Hybrid",
      salary: "₹8 - 12 LPA",
      applicants: 26,
      status: "Closed",
      date: "01 Dec 2026"
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [formData, setFormData] = useState({
    title: "",
    department: "",
    location: "",
    type: "Full Time",
    salary: "",
    description: "",
    requirements: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingJob) {
      setJobs(jobs.map(job =>
        job.id === editingJob.id
          ? { ...job, ...formData }
          : job
      ));
    } else {
      const newJob = {
        ...formData,
        id: Date.now(),
        applicants: 0,
        status: "Active",
        date: new Date().toLocaleDateString("en-IN")
      };

      setJobs([newJob, ...jobs]);
    }

    closeForm();
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingJob(null);

    setFormData({
      title: "",
      department: "",
      location: "",
      type: "Full Time",
      salary: "",
      description: "",
      requirements: ""
    });
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setFormData({
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      salary: job.salary,
      description: job.description || "",
      requirements: job.requirements || ""
    });

    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      setJobs(jobs.filter(job => job.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setJobs(jobs.map(job =>
      job.id === id
        ? {
            ...job,
            status: job.status === "Active" ? "Closed" : "Active"
          }
        : job
    ));
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.department.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || job.status === filter;

    return matchesSearch && matchesFilter;
  });

  const totalApplicants = jobs.reduce(
    (total, job) => total + job.applicants,
    0
  );

  return (
    <main className="job-management">

      {/* SIDEBAR */}
      <aside className="job-sidebar">

        <div className="job-brand">
          HireMind <span>AI</span>
        </div>

        <p className="sidebar-label">RECRUITER MENU</p>

        <nav className="sidebar-nav">
          <a href="/recruiter-dashboard">
            <BriefcaseBusiness size={18} />
            Dashboard
          </a>

          <a href="/jobs" className="active">
            <BriefcaseBusiness size={18} />
            Job Management
          </a>

          <a href="/candidates">
            <Users size={18} />
            Candidates
          </a>

          <a href="/resume-analysis">
            <Eye size={18} />
            AI Resume Analysis
          </a>
        </nav>

        <div className="sidebar-bottom">
          <p>HireMind AI</p>
          <span>Intelligence behind every great hire.</span>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <section className="job-main">

        {/* TOP HEADER */}
        <header className="job-header">

          <div>
            <p className="job-welcome">RECRUITER WORKSPACE</p>
            <h1>Job Management</h1>
            <p className="job-subtitle">
              Create, manage and track your job openings.
            </p>
          </div>

          <button
            className="create-job-btn"
            onClick={() => setShowForm(true)}
          >
            <Plus size={19} />
            Create New Job
          </button>

        </header>

        {/* STATISTICS */}
        <div className="job-stats">

          <div className="job-stat-card">
            <div className="job-stat-icon">
              <BriefcaseBusiness size={22} />
            </div>
            <span>Total Jobs</span>
            <h2>{jobs.length}</h2>
          </div>

          <div className="job-stat-card">
            <div className="job-stat-icon">
              <Eye size={22} />
            </div>
            <span>Active Jobs</span>
            <h2>{jobs.filter(j => j.status === "Active").length}</h2>
          </div>

          <div className="job-stat-card">
            <div className="job-stat-icon">
              <Users size={22} />
            </div>
            <span>Total Applicants</span>
            <h2>{totalApplicants}</h2>
          </div>

          <div className="job-stat-card">
            <div className="job-stat-icon">
              <CalendarDays size={22} />
            </div>
            <span>Closed Jobs</span>
            <h2>{jobs.filter(j => j.status === "Closed").length}</h2>
          </div>

        </div>

        {/* JOB LIST */}
        <section className="job-list-section">

          <div className="job-list-heading">
            <div>
              <h2>All Job Openings</h2>
              <p>Manage your organization's opportunities.</p>
            </div>
          </div>

          {/* SEARCH AND FILTER */}
          <div className="job-toolbar">

            <div className="job-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search job title or department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="job-filter">
              <Filter size={17} />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All Jobs</option>
                <option value="Active">Active</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

          </div>

          {/* JOB CARDS */}
          <div className="job-list">

            {filteredJobs.length > 0 ? (
              filteredJobs.map(job => (

                <article className="job-card" key={job.id}>

                  <div className="job-card-top">

                    <div className="job-title-area">
                      <div className="job-card-icon">
                        <BriefcaseBusiness size={23} />
                      </div>

                      <div>
                        <h3>{job.title}</h3>
                        <p>{job.department}</p>
                      </div>
                    </div>

                    <span className={`job-status ${job.status.toLowerCase()}`}>
                      {job.status}
                    </span>

                  </div>

                  <div className="job-details">

                    <span>
                      <MapPin size={15} />
                      {job.location}
                    </span>

                    <span>
                      <Clock size={15} />
                      {job.type}
                    </span>

                    <span>
                      {job.salary}
                    </span>

                  </div>

                  <div className="job-card-footer">

                    <div className="applicant-info">
                      <Users size={17} />
                      <strong>{job.applicants}</strong>
                      <span>Applicants</span>
                    </div>

                    <div className="job-actions">

                      <button
                        title="Edit Job"
                        onClick={() => handleEdit(job)}
                      >
                        <Edit size={16} />
                      </button>

                      <button
                        title="Change Status"
                        onClick={() => toggleStatus(job.id)}
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        className="delete-action"
                        title="Delete Job"
                        onClick={() => handleDelete(job.id)}
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>

                  </div>

                </article>

              ))
            ) : (
              <div className="empty-jobs">
                <BriefcaseBusiness size={35} />
                <h3>No jobs found</h3>
                <p>Try another search or create a new job.</p>
              </div>
            )}

          </div>

        </section>

      </section>

      {/* CREATE / EDIT JOB MODAL */}
      {showForm && (

        <div className="job-modal-overlay">

          <div className="job-modal">

            <div className="modal-heading">

              <div>
                <h2>{editingJob ? "Edit Job" : "Create New Job"}</h2>
                <p>Enter the job information below.</p>
              </div>

              <button onClick={closeForm}>
                <X size={22} />
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <label>Job Title</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. AI Engineer"
                required
              />

              <label>Department</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="e.g. Engineering"
                required
              />

              <label>Location</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Kochi / Remote"
                required
              />

              <label>Job Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option>Full Time</option>
                <option>Part Time</option>
                <option>Internship</option>
                <option>Hybrid</option>
                <option>Remote</option>
                <option>Contract</option>
              </select>

              <label>Salary Range</label>
              <input
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="e.g. ₹5 - 8 LPA"
                required
              />

              <label>Job Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the role and responsibilities..."
                rows="4"
                required
              />

              <label>Requirements</label>
              <textarea
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                placeholder="Skills, qualifications and experience..."
                rows="4"
                required
              />

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button type="submit" className="save-job-btn">
                  {editingJob ? "Save Changes" : "Publish Job"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </main>
  );
}

export default JobManagement;
