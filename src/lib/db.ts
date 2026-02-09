export type ProjectType = 'Website' | 'App' | 'Graphic';
export type LeadStatus = 'New' | 'Contacted' | 'Closed';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  projectType: ProjectType;
  liveUrl?: string;
  techStack: string;
  serviceCategory: string;
  isVisible: boolean;
  images: string[];
  createdAt: number;
}

export interface ServiceCategory {
  id: string;
  name: string;
}

export interface Service {
  id: string;
  title: string;
  categories: ServiceCategory[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio?: string;
  photoUrl: string;
  socials: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
  isVisible: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  content: string;
  isApproved: boolean;
  createdAt: number;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  message: string;
  status: LeadStatus;
  createdAt: number;
}

class MockDB {
  private projects: Project[] = [];
  private services: Service[] = [
    { id: '1', title: 'Website Development', categories: [{ id: '1a', name: 'Next.js' }, { id: '1b', name: 'React' }] },
    { id: '2', title: 'App Development', categories: [{ id: '2a', name: 'iOS' }, { id: '2b', name: 'Android' }] },
    { id: '3', title: 'Graphic Design', categories: [{ id: '3a', name: 'Branding' }, { id: '3b', name: 'UI/UX' }] },
    { id: '4', title: 'SEO', categories: [{ id: '4a', name: 'Audit' }, { id: '4b', name: 'Backlinks' }] },
    { id: '5', title: 'Maintenance/AMC', categories: [{ id: '5a', name: 'AMC' }] },
  ];
  private team: TeamMember[] = [];
  private testimonials: Testimonial[] = [];
  private leads: Lead[] = [];

  constructor() {
    if (typeof window !== 'undefined') {
      const savedProjects = localStorage.getItem('cnc_projects');
      if (savedProjects) {
        this.projects = JSON.parse(savedProjects);
      } else {
        // Seed initial projects so the portfolio isn't empty on first visit
        this.projects = [
          {
            id: 'seed-1',
            title: 'Modern E-commerce Platform',
            shortDescription: 'A comprehensive online shopping experience with real-time inventory and global payment integration.',
            projectType: 'Website',
            techStack: 'Next.js, Tailwind, Stripe',
            serviceCategory: 'E-commerce',
            isVisible: true,
            images: ['https://images.unsplash.com/photo-1760199789464-7d3989e22758'],
            createdAt: Date.now() - 1000000
          },
          {
            id: 'seed-2',
            title: 'Fitness Tracking Ecosystem',
            shortDescription: 'A mobile-first application designed for health enthusiasts to track workouts and nutrition across devices.',
            projectType: 'App',
            techStack: 'React Native, Firebase',
            serviceCategory: 'Health & Fitness',
            isVisible: true,
            images: ['https://images.unsplash.com/photo-1601972602237-8c79241e468b'],
            createdAt: Date.now() - 2000000
          },
          {
            id: 'seed-3',
            title: 'Corporate Brand Identity',
            shortDescription: 'A complete visual language overhaul for a leading technology consulting firm in Europe.',
            projectType: 'Graphic',
            techStack: 'Figma, Adobe Creative Suite',
            serviceCategory: 'Branding',
            isVisible: true,
            images: ['https://images.unsplash.com/photo-1571101628768-6bae026844b6'],
            createdAt: Date.now() - 3000000
          }
        ];
        this.save();
      }

      const savedTeam = localStorage.getItem('cnc_team');
      if (savedTeam) this.team = JSON.parse(savedTeam);

      const savedTestimonials = localStorage.getItem('cnc_testimonials');
      if (savedTestimonials) this.testimonials = JSON.parse(savedTestimonials);

      const savedLeads = localStorage.getItem('cnc_leads');
      if (savedLeads) this.leads = JSON.parse(savedLeads);

      const savedServices = localStorage.getItem('cnc_services');
      if (savedServices) this.services = JSON.parse(savedServices);
    }
  }

  private save() {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cnc_projects', JSON.stringify(this.projects));
      localStorage.setItem('cnc_team', JSON.stringify(this.team));
      localStorage.setItem('cnc_testimonials', JSON.stringify(this.testimonials));
      localStorage.setItem('cnc_leads', JSON.stringify(this.leads));
      localStorage.setItem('cnc_services', JSON.stringify(this.services));
    }
  }

  getProjects() { return this.projects.sort((a,b) => b.createdAt - a.createdAt); }
  addProject(p: Omit<Project, 'id' | 'createdAt'>) {
    const newProject = { ...p, id: Math.random().toString(36).substr(2, 9), createdAt: Date.now() };
    this.projects.push(newProject);
    this.save();
    return newProject;
  }
  updateProject(id: string, p: Partial<Project>) {
    this.projects = this.projects.map(item => item.id === id ? { ...item, ...p } : item);
    this.save();
  }
  deleteProject(id: string) {
    this.projects = this.projects.filter(p => p.id !== id);
    this.save();
  }

  getServices() { return this.services; }
  updateService(id: string, s: Partial<Service>) {
    this.services = this.services.map(item => item.id === id ? { ...item, ...s } : item);
    this.save();
  }

  getTeam() { return this.team; }
  addTeamMember(m: Omit<TeamMember, 'id'>) {
    const newMember = { ...m, id: Math.random().toString(36).substr(2, 9) };
    this.team.push(newMember);
    this.save();
    return newMember;
  }
  updateTeamMember(id: string, m: Partial<TeamMember>) {
    this.team = this.team.map(item => item.id === id ? { ...item, ...m } : item);
    this.save();
  }
  deleteTeamMember(id: string) {
    this.team = this.team.filter(t => t.id !== id);
    this.save();
  }

  getTestimonials() { return this.testimonials.sort((a,b) => b.createdAt - a.createdAt); }
  addTestimonial(t: Omit<Testimonial, 'id' | 'isApproved' | 'createdAt'>) {
    const newT = { ...t, id: Math.random().toString(36).substr(2, 9), isApproved: false, createdAt: Date.now() };
    this.testimonials.push(newT);
    this.save();
    return newT;
  }
  updateTestimonial(id: string, t: Partial<Testimonial>) {
    this.testimonials = this.testimonials.map(item => item.id === id ? { ...item, ...t } : item);
    this.save();
  }
  deleteTestimonial(id: string) {
    this.testimonials = this.testimonials.filter(t => t.id !== id);
    this.save();
  }

  getLeads() { return this.leads.sort((a,b) => b.createdAt - a.createdAt); }
  addLead(l: Omit<Lead, 'id' | 'status' | 'createdAt'>) {
    const newLead = { ...l, id: Math.random().toString(36).substr(2, 9), status: 'New' as LeadStatus, createdAt: Date.now() };
    this.leads.push(newLead);
    this.save();
    return newLead;
  }
  updateLeadStatus(id: string, status: LeadStatus) {
    this.leads = this.leads.map(item => item.id === id ? { ...item, status } : item);
    this.save();
  }
}

export const db = new MockDB();
