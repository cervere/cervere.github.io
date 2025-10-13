/**
 * Personal links and contact information utility
 * Centralized location for all personal links and contact details
 */

export const personalLinks = {
  email: "bhargav.rrv@gmail.com",
  github: "https://github.com/cervere", // Update with your actual GitHub URL
  googleScholar: "https://scholar.google.com/citations?user=kx6ZFoEAAAAJ&hl=en&oi=ao", // Update with your actual Google Scholar URL
  linkedin: "https://linkedin.com/in/btnallapu", // Add if you have LinkedIn
  location: "Amsterdam, The Netherlands",
  name: "Bhargav T. Nallapu",
  title: "Researcher & ML Engineer",
  description: "PhD in Computer Science • Postdoctoral Researcher"
} as const;

/**
 * Generate mailto link for email
 */
export const getEmailLink = (subject?: string, body?: string): string => {
  const params = new URLSearchParams();
  if (subject) params.append('subject', subject);
  if (body) params.append('body', body);
  
  const queryString = params.toString();
  return `mailto:${personalLinks.email}${queryString ? `?${queryString}` : ''}`;
};

/**
 * Get all available social links
 */
export const getSocialLinks = () => ({
  email: personalLinks.email,
  github: personalLinks.github,
  googleScholar: personalLinks.googleScholar,
  linkedin: personalLinks.linkedin,
});

/**
 * Get contact information
 */
export const getContactInfo = () => ({
  email: personalLinks.email,
  location: personalLinks.location,
  name: personalLinks.name,
});
