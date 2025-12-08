import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useToast } from "@/components/ui/use-toast";

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    tour: '',
    rating: '5',
    comments: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // Animation refs
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const formRef = useRef(null);

  // Replace with your actual Apps Script Web App URL
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw-Uw6jaSvM3uNrDIMqlCfihdxjbeNjXNoYZNix-oKquH60Xnbm7S2ucpVPNdkDXf4HUA/exec';

  // GSAP animations on mount
  useEffect(() => {
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    
    timeline
      .from(titleRef.current, {
        y: -50,
        opacity: 0,
        duration: 0.8
      })
      .from(subtitleRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.6
      }, "-=0.4")
      .from(formRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8
      }, "-=0.3");
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Create form data
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('tour', formData.tour);
      formDataToSend.append('rating', formData.rating);
      formDataToSend.append('comments', formData.comments);

      // Send to Google Apps Script
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        body: formDataToSend
      });

      const result = await response.json();

      if (result.status === 'success') {
        // Success toast notification - SOLID background
        toast({
          title: "Feedback Submitted! ✅",
          description: "Thank you! Check your email for confirmation.",
          className: "bg-white border-green-500 border-2 shadow-lg",
        });

        // Reset form with animation
        gsap.to(formRef.current, {
          scale: 0.98,
          duration: 0.2,
          yoyo: true,
          repeat: 1,
          ease: "power2.inOut"
        });

        setFormData({
          name: '',
          email: '',
          tour: '',
          rating: '5',
          comments: ''
        });
      } else {
        // Error toast - SOLID background
        toast({
          title: "Submission Failed",
          description: "Please try again later.",
          variant: "destructive",
          className: "bg-white shadow-lg",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Unable to submit feedback. Please try again.",
        variant: "destructive",
        className: "bg-white shadow-lg",
      });
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formCard}>
        <h1 ref={titleRef} style={styles.title}>Share Your Experience</h1>
        <p ref={subtitleRef} style={styles.subtitle}>
          We'd love to hear about your Destiview travel experience!
        </p>

        <form ref={formRef} onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Your Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="Enter your name"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="your.email@example.com"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Tour/Destination *</label>
            <input
              type="text"
              name="tour"
              value={formData.tour}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="e.g., Bali, Singapore, Vietnam, etc."
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Rating *</label>
            <div style={styles.ratingContainer}>
              {[1, 2, 3, 4, 5].map((star) => (
                <label key={star} style={styles.starLabel}>
                  <input
                    type="radio"
                    name="rating"
                    value={star}
                    checked={formData.rating === String(star)}
                    onChange={handleChange}
                    required
                    style={styles.radioInput}
                  />
                  <span style={{
                    ...styles.star,
                    color: formData.rating >= star ? '#FFD700' : '#ddd'
                  }}>★</span>
                </label>
              ))}
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Your Comments *</label>
            <textarea
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              required
              rows="5"
              style={styles.textarea}
              placeholder="Tell us about your experience..."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              ...styles.submitButton,
              opacity: isSubmitting ? 0.7 : 1,
              cursor: isSubmitting ? 'not-allowed' : 'pointer'
            }}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '60px 20px',
    fontFamily: 'Poppins, sans-serif',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  formCard: {
    maxWidth: '650px',
    width: '100%',
    backgroundColor: 'white',
    padding: '50px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
  },
  title: {
    fontSize: '36px',
    fontWeight: '700',
    marginBottom: '10px',
    color: '#1a1a1a',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: '16px',
    color: '#666',
    marginBottom: '40px',
    textAlign: 'center',
    lineHeight: '1.5'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333'
  },
  input: {
    padding: '14px 16px',
    fontSize: '15px',
    border: '1.5px solid #e0e0e0',
    borderRadius: '8px',
    outline: 'none',
    transition: 'all 0.3s',
    fontFamily: 'Poppins, sans-serif'
  },
  textarea: {
    padding: '14px 16px',
    fontSize: '15px',
    border: '1.5px solid #e0e0e0',
    borderRadius: '8px',
    outline: 'none',
    fontFamily: 'Poppins, sans-serif',
    resize: 'vertical',
    lineHeight: '1.6'
  },
  ratingContainer: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    padding: '10px 0'
  },
  starLabel: {
    cursor: 'pointer',
    display: 'inline-block',
    transition: 'transform 0.2s'
  },
  radioInput: {
    display: 'none'
  },
  star: {
    fontSize: '36px',
    transition: 'all 0.2s',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
  },
  submitButton: {
    padding: '16px 32px',
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    backgroundColor: '#2d7a4f',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s',
    marginTop: '20px',
    boxShadow: '0 4px 12px rgba(45, 122, 79, 0.3)'
  }
};

export default FeedbackForm;
