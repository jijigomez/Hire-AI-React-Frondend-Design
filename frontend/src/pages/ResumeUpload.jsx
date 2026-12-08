
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Upload,
  FileText,
  File,
  Trash2,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Sparkles
} from "lucide-react";

import "./ResumeUpload.css";

function ResumeUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [uploadedResume, setUploadedResume] = useState(null);

  // Validate selected resume
  const handleFileChange = (event) => {
    const file = event.target.files[0];

    setMessage("");
    setError("");
    setUploadedResume(null);

    if (!file) return;

    const extension = file.name.split(".").pop().toLowerCase();

    if (!["pdf", "docx"].includes(extension)) {
      setError("Please upload a PDF or DOCX file.");
      event.target.value = "";
      setSelectedFile(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      event.target.value = "";
      setSelectedFile(null);
      return;
    }

    if (file.size === 0) {
      setError("The selected file is empty.");
      event.target.value = "";
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
  };

  // Upload resume to Django backend
  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select your resume first.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");
    setUploadedResume(null);

    try {
      const formData = new FormData();

      formData.append("resume", selectedFile);

      const response = await fetch(
        "http://127.0.0.1:8000/api/resumes/upload/",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const errorMessage =
          data.error ||
          data.detail ||
          "Resume upload failed.";

        throw new Error(errorMessage);
      }

      setMessage(
        data.resume?.status === "Processed"
          ? "Resume uploaded and text extracted successfully!"
          : "Your resume was uploaded successfully!"
      );

      setUploadedResume(data.resume || null);
      setSelectedFile(null);

      const input = document.getElementById("resume-file");

      if (input) {
        input.value = "";
      }

    } catch (err) {
      setError(
        err.message ||
        "Unable to connect to the server. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // Remove selected file
  const removeFile = () => {
    setSelectedFile(null);
    setError("");
    setMessage("");

    const input = document.getElementById("resume-file");

    if (input) {
      input.value = "";
    }
  };

  return (
    <div className="resume-upload-page">

      {/* HEADER */}
      <header className="upload-header">

        <Link to="/candidate-dashboard" className="back-link">
          <ArrowLeft size={18} />
          Dashboard
        </Link>

        <span className="upload-brand">
          HireMind<span>AI</span>
        </span>

      </header>

      {/* MAIN */}
      <main className="upload-container">

        {/* PAGE HEADING */}
        <div className="upload-heading">

          <span className="section-tag">
            <Sparkles size={15} />
            CANDIDATE PROFILE
          </span>

          <h1>Upload Your Resume</h1>

          <p>
            Upload your latest resume and let HireMind AI
            help recruiters discover your skills and experience.
          </p>

        </div>

        {/* UPLOAD CARD */}
        <div className="upload-card">

          <div className="upload-drop-area">

            <div className="upload-icon">
              <Upload size={30} />
            </div>

            <h2>Choose your resume</h2>

            <p>
              PDF or DOCX format · Maximum file size 5 MB
            </p>

            <label
              htmlFor="resume-file"
              className="choose-file-btn"
            >
              Browse Files
            </label>

            <input
              id="resume-file"
              type="file"
              accept=".pdf,.docx"
              onChange={handleFileChange}
              hidden
              disabled={loading}
            />

          </div>

          {/* SELECTED FILE */}
          {selectedFile && (
            <div className="selected-file">

              <div className="file-info">

                <div className="file-icon">
                  <FileText size={24} />
                </div>

                <div>
                  <h3>{selectedFile.name}</h3>

                  <p>
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>

              </div>

              <button
                type="button"
                className="remove-file-btn"
                onClick={removeFile}
                disabled={loading}
                aria-label="Remove selected resume"
              >
                <Trash2 size={19} />
              </button>

            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div className="upload-message error-message">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {/* SUCCESS MESSAGE */}
          {message && (
            <div className="upload-message success-message">
              <CheckCircle2 size={18} />
              <span>{message}</span>
            </div>
          )}

          {/* UPLOAD BUTTON */}
          <button
            type="button"
            className="submit-resume-btn"
            onClick={handleUpload}
            disabled={!selectedFile || loading}
          >

            {loading ? (
              "Uploading..."
            ) : (
              <>
                Submit Resume
                <Upload size={18} />
              </>
            )}

          </button>

          {/* UPLOAD RESULT */}
          {uploadedResume && (
            <div className="upload-result">

              <h3>
                <CheckCircle2 size={18} />
                Upload Details
              </h3>

              <p>
                <strong>File:</strong>{" "}
                {uploadedResume.original_filename}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {uploadedResume.status}
              </p>

              <p>
                <strong>Resume ID:</strong>{" "}
                {uploadedResume.id}
              </p>

            </div>
          )}

          {/* NOTE */}
          <div className="upload-note">

            <File size={17} />

            <span>
              Your resume should contain your latest skills,
              education and work experience.
            </span>

          </div>

        </div>

        {/* RESUME BUILDER */}
        <div className="upload-alternative">

          <h3>Don't have a resume?</h3>

          <p>
            Create a professional resume using our Resume Builder.
          </p>

          <Link to="/resume-builder">
            Create Resume
            <ArrowLeft size={16} />
          </Link>

        </div>

      </main>

    </div>
  );
}

export default ResumeUpload;
