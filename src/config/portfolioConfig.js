/**
 * Application configuration for SANTHOSH KUMAR's portfolio.
 * Keeps asset paths and optional public endpoints cleanly separated from UI components.
 */
export const portfolioConfig = {
  resume: {
    filePath: '/assets/SANTHOSH_KUMAR_Resume.pdf',
    downloadFileName: 'SANTHOSH_KUMAR_Resume.pdf',
    expectedLocationLabel: 'public/assets/SANTHOSH_KUMAR_Resume.pdf',
  },
  contactForm: {
    // Public form endpoint such as Formspree (https://formspree.io/f/your_id)
    // or a custom backend POST endpoint. Must never contain private secrets.
    endpoint: (import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '').trim(),
  },
}
