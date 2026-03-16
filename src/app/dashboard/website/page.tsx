"use client";

import React, { useState } from 'react';
import { 
  Home, Palette, Folder, Settings, Shield, MessageSquare, Mail, 
  Hash, Bot, Search, FileText, Star, Box, Wrench, ArrowRight, 
  ChevronLeft, Globe, PenTool, Check, UploadCloud, AlertTriangle,
  ShoppingCart, LayoutDashboard, Briefcase, Building, Users, Layout,
  Store, GraduationCap, Rss, Code, Zap, Crown, Monitor, Laptop,
  CheckCircle2, ChevronRight, Download, Trash2, Rocket, Lock, FastForward,
  Camera
} from 'lucide-react';

// --- TYPES ---

interface ProjectData {
  websiteType: string;
  personality: string;
  ctaText: string;
  details: { name: string; businessName: string; phone: string; email: string; address: string; footer: string; };
  contentMethod: string;
  contentUrl: string;
  decisionRole: string;
  decisionName: string;
  decisionEmail: string;
  updatesChannel: string[];
  addons: string[];
}

// --- SHARED COMPONENTS ---

const SelectableCard = ({ selected, onClick, icon: Icon, title, description, badge }: any) => (
  <div
    onClick={onClick}
    className={`relative p-5 rounded-xl border-2 cursor-pointer transition-all duration-300 flex flex-col h-full
      ${selected 
        ? 'border-[#FF4D00] bg-[#1A1A1A] shadow-[0_0_20px_rgba(255,77,0,0.1)]' 
        : 'border-[#262626] bg-[#151515] hover:border-[#FF4D00]/50 hover:bg-[#1A1A1A]'}`}
  >
    {badge && (
      <span className={`absolute top-4 right-4 text-[10px] font-bold tracking-wider px-2 py-1 rounded-sm uppercase
        ${selected ? 'bg-[#FF4D00] text-white' : 'bg-[#262626] text-[#B3B3B3]'}`}>
        {badge}
      </span>
    )}
    {Icon && (
      <div className={`mb-4 p-2 rounded-lg inline-block w-fit ${selected ? 'bg-[#FF4D00]/20 text-[#FF4D00]' : 'bg-[#262626] text-[#B3B3B3]'}`}>
        <Icon size={24} />
      </div>
    )}
    <h3 className="text-[#FFFFFF] font-semibold mb-2">{title}</h3>
    <p className="text-[#B3B3B3] text-sm flex-grow">{description}</p>
    <div className={`absolute bottom-5 right-5 w-5 h-5 rounded border flex items-center justify-center transition-colors
      ${selected ? 'border-[#FF4D00] bg-[#FF4D00]' : 'border-[#262626] bg-transparent'}`}>
      {selected && <Check size={14} className="text-white" />}
    </div>
  </div>
);

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }: any) => {
  const variants: any = {
    primary: "bg-[#FF4D00] hover:bg-[#FF6A2A] text-white shadow-[0_4px_14px_rgba(255,77,0,0.3)]",
    secondary: "bg-transparent border border-[#262626] text-[#B3B3B3] hover:border-[#FF4D00] hover:text-white",
    outline: "bg-transparent border-2 border-[#FF4D00] text-[#FF4D00] hover:bg-[#FF4D00] hover:text-white"
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-50 ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

// --- WIZARD STEPS ---

const WizardStep = ({ step, data, updateData }: any) => {
  switch (step) {
    case 1:
      const types = [
        { id: 'ecommerce', icon: ShoppingCart, title: 'E-commerce', desc: 'Sell products online' },
        { id: 'saas', icon: LayoutDashboard, title: 'SaaS Dashboard', desc: 'Software web app' },
        { id: 'portfolio', icon: Briefcase, title: 'Portfolio', desc: 'Showcase your work' },
        { id: 'business', icon: Building, title: 'Business', desc: 'Corporate presence' },
        { id: 'custom', icon: Code, title: 'Custom Web App', desc: 'Bespoke functionality' },
      ];
      return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl font-bold mb-2">Select Your Website Type</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            {types.map(t => (
              <SelectableCard key={t.id} selected={data.websiteType === t.id} onClick={() => updateData({ websiteType: t.id })} icon={t.icon} title={t.title} description={t.desc} />
            ))}
          </div>
        </div>
      );

    case 2:
      const personalities = [
        { id: 'bold', title: 'Bold & Direct', gradient: 'from-red-600 to-orange-600' },
        { id: 'calm', title: 'Calm & Minimal', gradient: 'from-gray-200 to-gray-400' },
        { id: 'tech', title: 'Tech Modern', gradient: 'from-cyan-400 to-blue-600' },
        { id: 'luxury', title: 'Luxury', gradient: 'from-amber-200 to-yellow-600' },
      ];
      return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl font-bold mb-2">Select Brand Personality</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {personalities.map(p => (
              <div key={p.id} onClick={() => updateData({ personality: p.id })} className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all h-48 flex flex-col ${data.personality === p.id ? 'border-[#FF4D00]' : 'border-[#262626]'}`}>
                <div className={`h-3/4 w-full bg-gradient-to-br ${p.gradient} opacity-80 flex items-center justify-center`}><Layout size={32} /></div>
                <div className={`h-1/4 flex items-center justify-center text-sm font-semibold ${data.personality === p.id ? 'bg-[#FF4D00] text-white' : 'bg-[#151515] text-[#B3B3B3]'}`}>{p.title}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 3:
      return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl font-bold mb-8">Upload Assets</h2>
          <div className="bg-[#151515] border-2 border-dashed border-[#262626] rounded-xl p-12 flex flex-col items-center justify-center text-center">
            <UploadCloud size={48} className="text-[#B3B3B3] mb-4" />
            <h3 className="text-lg font-bold mb-2">Drag & Drop Files Here</h3>
            <Button variant="secondary" className="mt-4">Browse Files</Button>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl font-bold mb-8">Website Details</h2>
          <div className="bg-[#151515] border border-[#262626] rounded-xl p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <input className="w-full bg-[#0D0D0D] border border-[#262626] p-4 rounded-lg text-white outline-none focus:border-[#FF4D00]" placeholder="Website Name" value={data.details.name} onChange={(e) => updateData({details: {...data.details, name: e.target.value}})} />
            <input className="w-full bg-[#0D0D0D] border border-[#262626] p-4 rounded-lg text-white outline-none focus:border-[#FF4D00]" placeholder="Business Email" value={data.details.email} onChange={(e) => updateData({details: {...data.details, email: e.target.value}})} />
          </div>
        </div>
      );

    case 5:
      return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl font-bold mb-8">Content Source</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SelectableCard selected={data.contentMethod === 'ready'} onClick={() => updateData({ contentMethod: 'ready' })} icon={FileText} title="I have text ready" description="Use existing copy." />
            <SelectableCard selected={data.contentMethod === 'help'} onClick={() => updateData({ contentMethod: 'help' })} icon={PenTool} title="Need help writing" description="Copywriting service." badge="Recommended" />
            <SelectableCard selected={data.contentMethod === 'copy'} onClick={() => updateData({ contentMethod: 'copy' })} icon={Globe} title="Copy from old site" description="Migrate content." />
          </div>
        </div>
      );

    case 6:
      return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl font-bold mb-8">Decision Maker</h2>
          <div className="bg-[#151515] border border-[#262626] p-8 rounded-xl space-y-6">
            <input className="w-full bg-[#0D0D0D] border border-[#262626] p-4 rounded-lg text-white outline-none focus:border-[#FF4D00]" placeholder="Name" value={data.decisionName} onChange={(e) => updateData({ decisionName: e.target.value })} />
            <div className="flex gap-4">
              {['WhatsApp', 'Gmail', 'Slack'].map(ch => (
                <div key={ch} onClick={() => updateData({ updatesChannel: data.updatesChannel.includes(ch) ? data.updatesChannel.filter((c: string) => c !== ch) : [...data.updatesChannel, ch]})} className={`flex-1 p-4 border rounded-xl cursor-pointer text-center ${data.updatesChannel.includes(ch) ? 'border-[#FF4D00] bg-[#FF4D00]/10' : 'border-[#262626]'}`}>{ch}</div>
              ))}
            </div>
          </div>
        </div>
      );

    case 7:
      return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl font-bold mb-8">Add-ons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {['AI Agent', 'SEO Boost', 'Maintenance', 'Speed Pro'].map(addon => (
              <div key={addon} onClick={() => updateData({ addons: data.addons.includes(addon) ? data.addons.filter((a: string) => a !== addon) : [...data.addons, addon]})} className={`p-6 bg-[#151515] border rounded-xl flex justify-between cursor-pointer ${data.addons.includes(addon) ? 'border-[#FF4D00]' : 'border-[#262626]'}`}>
                <span>{addon}</span>
                {data.addons.includes(addon) && <Check className="text-[#FF4D00]" />}
              </div>
            ))}
          </div>
        </div>
      );
    default:
      return null;
  }
};

// --- APP COMPONENT ---

export default function App() {
  const [view, setView] = useState('landing');
  const [step, setStep] = useState(1);
  const [projectData, setProjectData] = useState<ProjectData>({
    websiteType: '', personality: '', ctaText: '',
    details: { name: '', businessName: '', phone: '', email: '', address: '', footer: '' },
    contentMethod: '', contentUrl: '', decisionRole: '', decisionName: '', decisionEmail: '',
    updatesChannel: [], addons: []
  });

  const updateData = (newData: any) => setProjectData(prev => ({ ...prev, ...newData }));

  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-[#0D0D0D] text-white flex flex-col items-center justify-center p-8 text-center">
        <h1 className="text-7xl font-extrabold mb-6">Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4D00] to-[#FF6A2A]">Digital Presence</span></h1>
        <p className="text-xl text-[#B3B3B3] max-w-2xl mb-10">Scalable websites and SaaS dashboards tailored for your business.</p>
        <Button onClick={() => setView('wizard')} className="text-lg px-10 py-4">Start Your Project <ArrowRight /></Button>
      </div>
    );
  }

  if (view === 'dashboard') {
    return (
      <div className="min-h-screen bg-[#0D0D0D] text-white flex">
        <aside className="w-64 border-r border-[#262626] bg-[#151515] p-6 hidden md:block">
          <div className="font-bold text-xl mb-10 flex items-center gap-2"><Rocket className="text-[#FF4D00]" /> LaunchPad</div>
          <div className="space-y-4">
            <div className="text-[#FF4D00] flex items-center gap-2"><LayoutDashboard size={18} /> Dashboard</div>
            <div className="text-[#B3B3B3] flex items-center gap-2"><Folder size={18} /> Projects</div>
          </div>
        </aside>
        <main className="flex-1 p-10">
          <h1 className="text-3xl font-bold mb-8">Project: {projectData.details.name || "Briefing"}</h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-[#151515] border border-[#262626] p-8 rounded-xl">
              <h3 className="font-bold mb-4">Mission Status</h3>
              <div className="h-2 bg-[#262626] rounded-full overflow-hidden mb-4"><div className="h-full bg-[#FF4D00] w-1/12"></div></div>
              <p className="text-sm text-[#B3B3B3]">Status: <span className="text-[#FF4D00]">Discovery Phase</span></p>
            </div>
            <div className="bg-[#151515] border border-[#262626] p-8 rounded-xl">
              <h3 className="font-bold mb-4">Summary</h3>
              <div className="text-sm space-y-2 text-[#B3B3B3]">
                <div className="flex justify-between"><span>Type:</span> <span className="text-white">{projectData.websiteType}</span></div>
                <div className="flex justify-between"><span>Add-ons:</span> <span className="text-white">{projectData.addons.length}</span></div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">
      <header className="border-b border-[#262626] bg-[#151515] p-6 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="font-bold text-xl flex items-center gap-2"><Globe className="text-[#FF4D00]" /> LaunchPad</div>
          <div className="text-xs font-bold text-[#B3B3B3]">STEP {step} OF 7</div>
        </div>
        <div className="w-full h-1 bg-[#262626] mt-4"><div className="h-full bg-[#FF4D00] transition-all" style={{width: `${(step/7)*100}%`}}></div></div>
      </header>
      <main className="max-w-5xl mx-auto py-20 px-8">
        <WizardStep step={step} data={projectData} updateData={updateData} />
        <div className="mt-20 pt-8 border-t border-[#262626] flex justify-between">
          <Button variant="secondary" onClick={() => step > 1 ? setStep(step - 1) : setView('landing')}><ChevronLeft /> Back</Button>
          <Button onClick={() => step < 7 ? setStep(step + 1) : setView('dashboard')}>{step === 7 ? 'Finish Project' : 'Continue'} <ArrowRight /></Button>
        </div>
      </main>
    </div>
  );
}