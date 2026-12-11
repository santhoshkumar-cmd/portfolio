Resume Asset Configuration — SANTHOSH KUMAR
===========================================

To enable the "Download Resume" button on the portfolio website:

1. Export your resume as a PDF file.
2. Name the file:
   SANTHOSH_KUMAR_Resume.pdf
3. Place the file inside this folder:
   public/assets/SANTHOSH_KUMAR_Resume.pdf

When served by Vite, the application resolves it from:
   /assets/SANTHOSH_KUMAR_Resume.pdf

If no PDF file is present at that path, the portfolio intentionally detects
the missing file and displays a helpful notice instead of downloading a broken
or placeholder file.
