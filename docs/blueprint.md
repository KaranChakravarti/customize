# **App Name**: Create & Customize

## Core Features:

- Project Management: Enable admin to add, edit, and delete projects with details like title, description, project type, live URL, tech stack, service category, visibility toggle, and 1-5 images. Image paths are stored in the database.
- Services and Categories Management: Admin can manage services (Website Development, App Development, Graphic Design, SEO, Maintenance/AMC) and their multiple editable categories.
- Team Management: Enable admin to add, edit, and delete team members with profile photo, name, role, bio, and social links.  A toggle allows hiding or showing members.
- Testimonial Management: Allow users to submit testimonials.  Admin can approve, hide, or delete testimonials.  Testimonials are hidden by default until approved.
- Lead Management: Contact form submissions are saved in the database, with admin viewing and managing leads and their statuses (New, Contacted, Closed).
- Authentication: Implement admin login only, with username 'create' and password 'Customize'. Protect all /admin routes using middleware; no public signup.
- AI-Powered Content Suggestion: Tool that helps administrators generate project descriptions using AI. The LLM decides what project metadata to incorporate to make the description SEO-friendly.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) for a professional and trustworthy feel.
- Background color: Light blue (#E3F2FD), providing a clean and modern backdrop.
- Accent color: Yellow (#FFEB3B) to highlight key elements and calls to action.
- Headline font: 'Poppins', sans-serif, for a modern, geometric look. Body font: 'PT Sans', sans-serif, combining a modern look with a little warmth.
- Clean spacing, responsive design, and mobile-first approach for optimal viewing on all devices.
- Use modern, minimalistic icons to represent services and categories.
- Subtle animations and transitions for a smooth and engaging user experience.