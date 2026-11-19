import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import Toast from '../../../../components/common/Toast/Toast';
import PhoneInputWithCountry from '../../../../components/common/PhoneInputWithCountry/PhoneInputWithCountry';
import { CAREERS_API_ENDPOINT } from '../../../../config/apiConfig';
import './Application.css';

const Application = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    countryCode: '+91',
    location: '',
    position: '',
    experience: '',
    company: '',
    linkedin: '',
    motivation: '',
    consent: true,
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [coverLetterFile, setCoverLetterFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  const [positionDropdownOpen, setPositionDropdownOpen] = useState(false);
  const [experienceDropdownOpen, setExperienceDropdownOpen] = useState(false);

  const resumeInputRef = useRef(null);
  const coverLetterInputRef = useRef(null);
  const positionRef = useRef(null);
  const experienceRef = useRef(null);

  const positionOptions = [
    'R&D / Synthesis Scientist',
    'Analytical Development (ADL)',
    'Quality Assurance & Compliance',
    'Manufacturing Operations',
    'Business Development & Sales',
    'Supply Chain & Logistics',
    'General Career Application',
  ];

  const experienceOptions = [
    'Fresh Graduate (0-1 years)',
    '1-3 years',
    '3-5 years',
    '5-8 years',
    '8-12 years',
    '12+ years',
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (positionRef.current && !positionRef.current.contains(event.target)) {
        setPositionDropdownOpen(false);
      }
      if (experienceRef.current && !experienceRef.current.contains(event.target)) {
        setExperienceDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'fullName') {
      const cleanedValue = value.replace(/[^A-Za-z ]/g, '');
      setFormData((prev) => ({ ...prev, [name]: cleanedValue }));
    } else if (name === 'phone') {
      const cleanedValue = value.replace(/\D/g, '').slice(0, 15);
      setFormData((prev) => ({ ...prev, [name]: cleanedValue }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handlePhoneChange = (e) => {
    const val = e.target.value.replace(/[^\d\s\-()]/g, '');
    setFormData((prev) => ({ ...prev, phone: val }));
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleCountryCodeChange = (newCode) => {
    setFormData((prev) => ({ ...prev, countryCode: newCode }));
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleResumeChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
      if (file.size > MAX_FILE_SIZE) {
        setErrors((prev) => ({ ...prev, resume: 'File size must be strictly less than 2MB' }));
        e.target.value = null;
        setResumeFile(null);
        return;
      }
      setResumeFile(file);
      if (errors.resume) {
        setErrors((prev) => ({ ...prev, resume: '' }));
      }
    } else {
      setResumeFile(null);
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleCoverLetterChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
      if (file.size > MAX_FILE_SIZE) {
        setErrors((prev) => ({ ...prev, coverLetter: 'File size must be strictly less than 2MB' }));
        e.target.value = null;
        setCoverLetterFile(null);
        return;
      }
      setCoverLetterFile(file);
      if (errors.coverLetter) {
        setErrors((prev) => ({ ...prev, coverLetter: '' }));
      }
    } else {
      setCoverLetterFile(null);
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (!/^[A-Za-z\s]+$/.test(formData.fullName.trim())) {
      newErrors.fullName = 'Only letters and spaces allowed';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    const digits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (digits.length < 7 || digits.length > 15) {
      newErrors.phone = 'Phone number must be between 7 and 15 digits';
    }

    if (!formData.position) {
      newErrors.position = 'Please select a position applying for';
    }

    if (!resumeFile) {
      newErrors.resume = 'Resume (PDF / DOC / DOCX) is required';
    }

    if (
      formData.linkedin.trim() &&
      !/^(https?:\/\/)?([a-z0-9-]+\.)?linkedin\.com\/.+/i.test(formData.linkedin.trim())
    ) {
      newErrors.linkedin = 'Please enter a valid LinkedIn URL (e.g. linkedin.com/in/username)';
    }

    if (!formData.consent) {
      newErrors.consent = 'Please agree to the privacy policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      if (!formData.position) {
        setPositionDropdownOpen(true);
      }
      setToast({
        type: 'error',
        title: 'Application Incomplete',
        message: 'Please fill in all mandatory fields and attach your resume before submitting.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const requestData = new FormData();

      // Sanitized position: letters and spaces only
      const rawPosition = formData.position || '';
      const sanitizedPosition = rawPosition.trim().replace(/[^A-Za-z\s]/g, '').replace(/\s+/g, ' ').trim();

      // Sanitized experience: strip special characters
      const safeExperience = (formData.experience || '').replace(/[^A-Za-z0-9\s]/g, '').trim();

      const cleanPhone = formData.phone.replace(/[\s\-()]/g, '');
      const fullPhoneNumber = `${formData.countryCode || '+91'}${cleanPhone}`;

      requestData.append('fullName', formData.fullName.trim());
      requestData.append('firstName', formData.fullName.trim());
      requestData.append('email', formData.email.trim());
      requestData.append('phoneNumber', fullPhoneNumber);
      requestData.append('location', (formData.location || '').trim());
      requestData.append('applying', sanitizedPosition);
      requestData.append('experience', safeExperience);
      requestData.append('company', (formData.company || '').trim());
      requestData.append('linkedIn', (formData.linkedin || '').trim());
      requestData.append('whyJoin', (formData.motivation || '').trim().replace(/[\r\n]+/g, ' '));

      if (resumeFile) {
        requestData.append('resume', resumeFile);
      }
      if (coverLetterFile) {
        requestData.append('coverLetter', coverLetterFile);
      }

      const response = await fetch(CAREERS_API_ENDPOINT, {
        method: 'POST',
        body: requestData,
      });

      let resData = null;
      try {
        resData = await response.json();
      } catch (_) {}

      if (!response.ok || resData?.status === 'error') {
        let errMsg = 'Failed to submit the application. Please try again later.';
        if (resData?.errors?.length) {
          errMsg = resData.errors.join('\n');
        } else if (resData?.message) {
          errMsg = resData.message;
        } else if (resData?.error) {
          errMsg = resData.error;
        }
        throw new Error(errMsg);
      }

      setSubmitted(true);
      setToast({
        type: 'success',
        title: 'Application Submitted Successfully!',
        message: 'Thank you for applying. Our talent acquisition team will review your application shortly.',
      });
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        countryCode: '+91',
        location: '',
        position: '',
        experience: '',
        company: '',
        linkedin: '',
        motivation: '',
        consent: true,
      });
      setResumeFile(null);
      setCoverLetterFile(null);
      if (resumeInputRef.current) resumeInputRef.current.value = null;
      if (coverLetterInputRef.current) coverLetterInputRef.current.value = null;
      setErrors({});
    } catch (error) {
      console.error('Careers form submission error:', error);
      const errMsg = error.message || 'Failed to submit the application. Please try again later.';
      setSubmitError(errMsg);
      setToast({
        type: 'error',
        title: 'Submission Failed',
        message: errMsg,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="application-section" id="apply-now" aria-label="Submit Your Application">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <div className="application-container">
        {/* Section Heading */}
        <SecHeading
          title="Submit Your Application"
          align="center"
          descAlign="center"
          className="application-heading"
        />
        <p className="application-subtitle">
          Join a globally integrated pharmaceutical enterprise shaping the future of health
        </p>

        {/* Main Application Card */}
        <div className="application-card">
          {/* Header Banner */}
          <div className="application-card-header">
            <div className="application-header-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/>
                <path d="M9 22v-4h6v4"/>
                <path d="M8 6h.01"/>
                <path d="M16 6h.01"/>
                <path d="M12 6h.01"/>
                <path d="M12 10h.01"/>
                <path d="M12 14h.01"/>
                <path d="M16 10h.01"/>
                <path d="M16 14h.01"/>
                <path d="M8 10h.01"/>
                <path d="M8 14h.01"/>
              </svg>
            </div>
            <div className="application-header-text">
              <h3 className="application-header-title">
                Viyash Scientific Limited - Career Application
              </h3>
              <p className="application-header-sub">All fields marked * are mandatory</p>
            </div>
          </div>

          {/* Form Content */}
          {submitted ? (
            <div className="application-success-box">
              <div className="application-success-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <h4 className="application-success-title">Application Submitted Successfully!</h4>
              <p className="application-success-msg">
                Thank you, <strong>{formData.fullName || 'Candidate'}</strong>. Our talent acquisition team has received your application and will review it shortly.
              </p>
              <button
                type="button"
                className="application-reset-btn"
                onClick={() => {
                  setSubmitted(false);
                  setSubmitError('');
                  setErrors({});
                }}
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form className="application-form" onSubmit={handleSubmit} noValidate>
              <div className="application-form-grid">
                {/* Full Name */}
                <div className="application-field">
                  <label htmlFor="fullName" className="application-label">
                    Full Name <span className="req">*</span>
                  </label>
                  <div className="application-input-wrap">
                    <svg className="field-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className={`application-input ${errors.fullName ? 'has-error' : ''}`}
                    />
                  </div>
                  {errors.fullName && <span className="application-field-error">{errors.fullName}</span>}
                </div>

                {/* Email Address */}
                <div className="application-field">
                  <label htmlFor="email" className="application-label">
                    Email Address <span className="req">*</span>
                  </label>
                  <div className="application-input-wrap">
                    <svg className="field-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`application-input ${errors.email ? 'has-error' : ''}`}
                    />
                  </div>
                  {errors.email && <span className="application-field-error">{errors.email}</span>}
                </div>

                {/* Phone Number */}
                <div className="application-field">
                  <label htmlFor="phone" className="application-label">
                    Phone Number <span className="req">*</span>
                  </label>
                  <PhoneInputWithCountry
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    countryCode={formData.countryCode}
                    onCountryCodeChange={handleCountryCodeChange}
                    hasError={!!errors.phone}
                    placeholder="98765 43210"
                  />
                  {errors.phone && <span className="application-field-error">{errors.phone}</span>}
                </div>

                {/* Current Location */}
                <div className="application-field">
                  <label htmlFor="location" className="application-label">
                    Current Location
                  </label>
                  <div className="application-input-wrap">
                    <svg className="field-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      placeholder="City, State / Country"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="application-input"
                    />
                  </div>
                </div>

                {/* Position Applying For */}
                <div className="application-field">
                  <label className="application-label">
                    Position Applying For <span className="req">*</span>
                  </label>
                  <div className="application-input-wrap custom-select-wrap" ref={positionRef}>
                    <svg className="field-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                    </svg>
                    <button
                      type="button"
                      className={`application-input custom-dropdown-btn ${!formData.position ? 'is-placeholder' : ''} ${positionDropdownOpen ? 'open' : ''} ${errors.position ? 'has-error' : ''}`}
                      onClick={() => setPositionDropdownOpen((prev) => !prev)}
                      aria-expanded={positionDropdownOpen}
                    >
                      <span>{formData.position || 'Select position'}</span>
                    </button>
                    <svg className={`chevron-icon ${positionDropdownOpen ? 'open' : ''}`} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>

                    {positionDropdownOpen && (
                      <div className="custom-dropdown-popup" role="menu">
                        {positionOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            className={`custom-dropdown-option ${formData.position === opt ? 'selected' : ''}`}
                            onClick={() => {
                              setFormData((prev) => ({ ...prev, position: opt }));
                              if (errors.position) {
                                setErrors((prev) => ({ ...prev, position: '' }));
                              }
                              setPositionDropdownOpen(false);
                            }}
                            role="menuitem"
                          >
                            <span>{opt}</span>
                            {formData.position === opt && (
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {errors.position && <span className="application-field-error">{errors.position}</span>}
                </div>

                {/* Total Experience */}
                <div className="application-field">
                  <label className="application-label">
                    Total Experience
                  </label>
                  <div className="application-input-wrap custom-select-wrap" ref={experienceRef}>
                    <svg className="field-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    <button
                      type="button"
                      className={`application-input custom-dropdown-btn ${!formData.experience ? 'is-placeholder' : ''} ${experienceDropdownOpen ? 'open' : ''}`}
                      onClick={() => setExperienceDropdownOpen((prev) => !prev)}
                      aria-expanded={experienceDropdownOpen}
                    >
                      <span>{formData.experience || 'Select experience'}</span>
                    </button>
                    <svg className={`chevron-icon ${experienceDropdownOpen ? 'open' : ''}`} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>

                    {experienceDropdownOpen && (
                      <div className="custom-dropdown-popup" role="menu">
                        {experienceOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            className={`custom-dropdown-option ${formData.experience === opt ? 'selected' : ''}`}
                            onClick={() => {
                              setFormData((prev) => ({ ...prev, experience: opt }));
                              setExperienceDropdownOpen(false);
                            }}
                            role="menuitem"
                          >
                            <span>{opt}</span>
                            {formData.experience === opt && (
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Current Company */}
                <div className="application-field">
                  <label htmlFor="company" className="application-label">
                    Current Company
                  </label>
                  <div className="application-input-wrap">
                    <svg className="field-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 21h18"/>
                      <path d="M5 21V7l8-4v18"/>
                      <path d="M19 21V11l-6-3"/>
                      <path d="M9 9h.01"/>
                      <path d="M9 12h.01"/>
                      <path d="M9 15h.01"/>
                      <path d="M9 18h.01"/>
                    </svg>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      placeholder="Current or last employer"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="application-input"
                    />
                  </div>
                </div>

                {/* LinkedIn Profile */}
                <div className="application-field">
                  <label htmlFor="linkedin" className="application-label">
                    LinkedIn Profile
                  </label>
                  <div className="application-input-wrap">
                    <svg className="field-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                      <rect x="2" y="9" width="4" height="12"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                    <input
                      type="text"
                      id="linkedin"
                      name="linkedin"
                      placeholder="linkedin.com/in/yourprofile"
                      value={formData.linkedin}
                      onChange={handleInputChange}
                      className={`application-input ${errors.linkedin ? 'has-error' : ''}`}
                    />
                  </div>
                  {errors.linkedin && <span className="application-field-error">{errors.linkedin}</span>}
                </div>

                {/* Upload Resume Box */}
                <div className="application-field">
                  <label className="application-label">
                    Upload Resume <span className="req">*</span> <span className="sub-tag">(PDF / DOC / DOCX)</span>
                  </label>
                  <input
                    type="file"
                    ref={resumeInputRef}
                    onChange={handleResumeChange}
                    accept=".pdf,.doc,.docx"
                    style={{ display: 'none' }}
                  />
                  <div
                    className={`application-upload-box ${errors.resume ? 'has-error' : ''}`}
                    onClick={() => resumeInputRef.current && resumeInputRef.current.click()}
                  >
                    <div className="upload-icon-circle">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="17 8 12 3 7 8"/>
                        <line x1="12" y1="3" x2="12" y2="15"/>
                      </svg>
                    </div>
                    <p className="upload-text">
                      {resumeFile ? (
                        <span className="upload-file-name">{resumeFile.name}</span>
                      ) : (
                        <>
                          Drag & drop or <span className="browse-link">browse</span>
                        </>
                      )}
                    </p>
                  </div>
                  {errors.resume && <span className="application-field-error">{errors.resume}</span>}
                </div>

                {/* Cover Letter Box */}
                <div className="application-field">
                  <label className="application-label">
                    Cover Letter <span className="opt-tag">(Optional)</span>
                  </label>
                  <input
                    type="file"
                    ref={coverLetterInputRef}
                    onChange={handleCoverLetterChange}
                    accept=".pdf,.doc,.docx"
                    style={{ display: 'none' }}
                  />
                  <div
                    className="application-upload-box"
                    onClick={() => coverLetterInputRef.current && coverLetterInputRef.current.click()}
                  >
                    <div className="upload-icon-circle">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                        <line x1="16" y1="13" x2="8" y2="13"/>
                        <line x1="16" y1="17" x2="8" y2="17"/>
                        <polyline points="10 9 9 9 8 9"/>
                      </svg>
                    </div>
                    <p className="upload-text">
                      {coverLetterFile ? (
                        <span className="upload-file-name">{coverLetterFile.name}</span>
                      ) : (
                        <>
                          Drag & drop or <span className="browse-link">browse</span>
                        </>
                      )}
                    </p>
                  </div>
                  {errors.coverLetter && <span className="application-field-error">{errors.coverLetter}</span>}
                </div>

                {/* Motivation / Textarea (Full Width) */}
                <div className="application-field full-width">
                  <label htmlFor="motivation" className="application-label">
                    Why do you want to join Viyash?
                  </label>
                  <textarea
                    id="motivation"
                    name="motivation"
                    rows="3"
                    placeholder="Share what excites you about Viyash Scientific and this opportunity..."
                    value={formData.motivation}
                    onChange={handleInputChange}
                    className="application-textarea"
                  />
                </div>

                {/* Consent Box with Checkbox */}
                <div className="application-field application-consent-box full-width">
                  <label className="consent-checkbox-label">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleInputChange}
                      required
                      className="consent-checkbox"
                    />
                    <span className="consent-text">
                      I agree to the <Link to="/privacy" target="_blank" className="privacy-link">Privacy Policy</Link> and consent to Viyash Scientific Limited processing my personal data for recruitment purposes. Data will be stored for a maximum of 12 months per applicable regulations.
                    </span>
                  </label>
                  {errors.consent && <span className="application-field-error" style={{ marginTop: '8px' }}>{errors.consent}</span>}
                </div>

                {/* Error Banner */}
                {submitError && (
                  <div className="application-field full-width">
                    <div className="application-error-banner" role="alert">
                      <span>⚠️</span>
                      <span>{submitError}</span>
                    </div>
                  </div>
                )}

                {/* Submit Button (Full Width) */}
                <div className="application-field application-submit-wrap full-width">
                  <button type="submit" className="application-submit-btn" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span>Submitting Application...</span>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"/>
                          <polyline points="12 5 19 12 12 19"/>
                        </svg>
                      </>
                    )}
                  </button>
                </div>

                {/* Footer info text inside card under submit button */}
                <div className="application-field full-width">
                  <p className="application-footer-info">
                    Our talent team reviews every application. Expected response: 5–7 business days.
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Application;
