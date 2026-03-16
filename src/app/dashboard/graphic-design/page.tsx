"use client";

import React, { useState } from 'react';
import { 
  Palette, Monitor, Smartphone, PenTool, Image as ImageIcon, Box, 
  FileText, Layout, CheckCircle, UploadCloud, ArrowRight, ArrowLeft, 
  Home, Folder, Settings, MessageSquare, Plus, X, Star, Zap, 
  Clock, User, Mail, Grid, Send, Check, PlayCircle, Layers, 
  Briefcase, Hash, ChevronRight, Download, Trash2, Camera
} from 'lucide-react';

// --- TYPES ---

interface ProjectData {
  designType: string;
  style: string;
  assets: any[];
  details: {
    brandName?: string;
    tagline?: string;
    audience?: string;
    colors?: string;
    size?: string;
    variations?: string | number;
  };
  contentSource: string;
  approval: {
    roles: string[];
    name: string;
    email: string;
    channels: string[];
  };
  addons: string[];
}

// --- SHARED UI COMPONENTS ---

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }: any) => {
  const baseStyle = "px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants: any = {
    primary: "bg-[#FF4D00] hover:bg-[#FF6A2A] text-[#FFFFFF] shadow-[0_4px_14px_0_rgba(255,77,0,0.3)] hover:shadow-[0_6px_20px_rgba(255,77,0,0.4)]",
    outline: "border border-[#262626] hover:border-[#FF4D00] text-[#FFFFFF] hover:text-[#FF4D00] bg-transparent",
    ghost: "text-[#B3B3B3] hover:text-[#FFFFFF] hover:bg-[#262626]",
    card: "bg-[#151515] hover:bg-[#262626] text-[#FFFFFF] border border-[#262626]"
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const CardBox = ({ children, selected, onClick, className = '' }: any) => (
  <div
    onClick={onClick}
    className={`bg-[#151515] border rounded-xl p-6 cursor-pointer transition-all duration-300 relative overflow-hidden group
    ${selected 
      ? 'border-[#FF4D00] shadow-[0_0_20px_rgba(255,77,0,0.15)] scale-[1.02]' 
      : 'border-[#262626] hover:border-[#FF4D00]/50 hover:scale-[1.01]'} 
    ${className}`}
  >
    {selected && <div className="absolute top-0 left-0 w-full h-1 bg-[#FF4D00]" />}
    {children}
  </div>
);

const Input = ({ label, ...props }: any) => (
  <div className="flex flex-col gap-2">
    {label && <label className="text-sm font-medium text-[#B3B3B3]">{label}</label>}
    <input 
      className="w-full bg-[#0D0D0D] border border-[#262626] rounded-lg px-4 py-3 text-[#FFFFFF] focus:outline-none focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00] transition-colors placeholder-[#B3B3B3]/50" 
      {...props} 
    />
  </div>
);

const Textarea = ({ label, ...props }: any) => (
  <div className="flex flex-col gap-2">
    {label && <label className="text-sm font-medium text-[#B3B3B3]">{label}</label>}
    <textarea 
      className="w-full bg-[#0D0D0D] border border-[#262626] rounded-lg px-4 py-3 text-[#FFFFFF] focus:outline-none focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00] transition-colors placeholder-[#B3B3B3]/50 min-h-[120px]" 
      {...props} 
    />
  </div>
);

const ActivityIcon = (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={props.size||24} height={props.size||24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
);

// --- VIEWS ---

const LandingPage = ({ onStart }: { onStart: () => void }) => {
  const services = [
    { title: "Logo Design", icon: PenTool },
    { title: "Social Media Creatives", icon: Smartphone },
    { title: "Poster Design", icon: ImageIcon },
    { title: "Banner Design", icon: Layout },
    { title: "Packaging Design", icon: Box },
    { title: "Business Card Design", icon: User },
    { title: "Brochure / Flyer", icon: FileText },
    { title: "YouTube Thumbnail", icon: PlayCircle },
    { title: "UI Design", icon: Monitor },
    { title: "Complete Brand Kit", icon: Briefcase },
  ];

  return (
    <div className="min-h-screen flex flex-col pt-24 pb-16 px-6 items-center text-center relative overflow-hidden bg-[#0D0D0D]">
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#FF4D00] rounded-full blur-[150px] opacity-20 pointer-events-none" />
      <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight z-10 text-[#FFFFFF] max-w-4xl leading-tight">
        Premium Graphic Design <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4D00] to-[#FF8C00]">That Converts</span>
      </h1>
      <p className="text-[#B3B3B3] text-lg md:text-xl max-w-2xl mb-12 z-10">
        Logos, Branding, Social Media, Print & More — Fully Customized. Elevate your brand with professional, high-converting creatives delivered on time.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 mb-24 z-10">
        <Button onClick={onStart} className="text-lg px-8 py-4 font-semibold">
          Start Design Project <ArrowRight size={20}/>
        </Button>
        <Button variant="outline" className="text-lg px-8 py-4 font-semibold">
          View Portfolio
        </Button>
      </div>
      <div className="w-full max-w-6xl z-10">
        <h3 className="text-2xl font-bold text-[#FFFFFF] mb-8 text-left border-b border-[#262626] pb-4">Our Services</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {services.map((s, i) => (
            <div key={i} className="bg-[#151515] border border-[#262626] rounded-xl p-6 flex flex-col items-center justify-center gap-4 hover:border-[#FF4D00]/50 hover:-translate-y-1 transition-all duration-300">
              <s.icon className="text-[#FF4D00]" size={32} />
              <span className="text-[#FFFFFF] font-medium text-sm text-center">{s.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Wizard = ({ onComplete, projectData, setProjectData, onCancel }: any) => {
  const [step, setStep] = useState(1);
  const totalSteps = 7;

  const updateData = (key: string, value: any) => setProjectData((prev: any) => ({ ...prev, [key]: value }));
  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const designTypes = [
    { id: 'logo', title: 'Logo Design', icon: PenTool, desc: 'Professional brand identity logo' },
    { id: 'brand', title: 'Brand Identity', icon: Briefcase, desc: 'Full cohesive brand system' },
    { id: 'social', title: 'Social Media Post', icon: Smartphone, desc: 'Engaging content for feeds' },
    { id: 'ads', title: 'Instagram Ads Creative', icon: PlayCircle, desc: 'High-converting ad visuals' },
    { id: 'poster', title: 'Poster / Banner', icon: ImageIcon, desc: 'Large format print or digital' },
    { id: 'packaging', title: 'Packaging Design', icon: Box, desc: 'Product boxes and labels' },
    { id: 'flyer', title: 'Brochure / Flyer', icon: FileText, desc: 'Informational marketing materials' },
    { id: 'card', title: 'Business Card', icon: User, desc: 'Networking essentials' },
    { id: 'ui', title: 'UI/UX Design', icon: Layout, desc: 'App and website interfaces' },
    { id: 'custom', title: 'Custom Design', icon: Layers, desc: 'Something completely unique' },
  ];

  const designStyles = [
    { id: 'minimal', title: 'Minimal', preview: 'bg-gradient-to-br from-neutral-800 to-neutral-900' },
    { id: 'modern', title: 'Modern', preview: 'bg-gradient-to-br from-blue-900 to-black' },
    { id: 'bold', title: 'Bold', preview: 'bg-gradient-to-br from-[#FF4D00] to-red-900' },
    { id: 'luxury', title: 'Luxury', preview: 'bg-gradient-to-br from-yellow-900 to-black' },
    { id: 'corporate', title: 'Corporate', preview: 'bg-gradient-to-br from-slate-800 to-slate-900' },
    { id: 'playful', title: 'Playful', preview: 'bg-gradient-to-br from-pink-600 to-purple-900' },
    { id: 'tech', title: 'Tech', preview: 'bg-gradient-to-br from-cyan-900 to-blue-900' },
    { id: 'vintage', title: 'Vintage', preview: 'bg-gradient-to-br from-amber-900 to-orange-950' },
    { id: 'elegant', title: 'Elegant', preview: 'bg-gradient-to-br from-stone-800 to-stone-900' },
    { id: 'creative', title: 'Creative', preview: 'bg-gradient-to-br from-fuchsia-900 to-rose-900' },
  ];

  const addonsList = [
    { id: 'fast', title: 'Fast Delivery (24h)', desc: 'Skip the line, get it tomorrow.' },
    { id: 'variations', title: 'Extra Variations', desc: '3 additional unique concepts.' },
    { id: 'source', title: 'Source Files', desc: 'Editable AI/PSD design files.' },
    { id: 'socialkit', title: 'Social Media Kit', desc: 'Optimized for all platforms.' },
    { id: 'brandguide', title: 'Brand Guidelines', desc: 'PDF rulebook for your brand.' },
    { id: 'revisions', title: 'Unlimited Revisions', desc: 'We tweak until it’s perfect.' },
    { id: 'print', title: 'Print Ready Files', desc: 'CMYK with bleeds and margins.' },
    { id: 'animation', title: 'Animation Version', desc: 'Subtle motion graphics added.' },
    { id: 'consistency', title: 'Strict Facial Consistency', desc: 'AI Add-on: Retain exact subject identity across variations.', icon: Camera },
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex flex-col items-center py-12 px-4 md:px-8 relative">
      <div className="w-full max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" onClick={onCancel} className="px-4 py-2 text-sm"><ArrowLeft size={16}/> Back to Home</Button>
          <div className="text-[#B3B3B3] text-sm font-medium">Step {step} of {totalSteps}</div>
        </div>

        <div className="w-full bg-[#262626] h-2 rounded-full mb-12 overflow-hidden">
          <div className="bg-[#FF4D00] h-full transition-all duration-500 ease-out" style={{ width: `${(step / totalSteps) * 100}%` }} />
        </div>

        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-bold text-[#FFFFFF] mb-2">What Design Do You Need?</h2>
            <p className="text-[#B3B3B3] mb-8">Select the primary category for your project.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {designTypes.map(t => (
                <CardBox key={t.id} selected={projectData.designType === t.id} onClick={() => updateData('designType', t.id)}>
                  <t.icon className={`mb-4 transition-colors ${projectData.designType === t.id ? 'text-[#FF4D00]' : 'text-[#B3B3B3] group-hover:text-[#FFFFFF]'}`} size={32} />
                  <h3 className="text-lg font-semibold text-[#FFFFFF]">{t.title}</h3>
                  <p className="text-xs text-[#B3B3B3] mt-2 leading-relaxed">{t.desc}</p>
                </CardBox>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-bold text-[#FFFFFF] mb-2">Choose Your Design Style</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {designStyles.map(s => (
                <CardBox key={s.id} selected={projectData.style === s.id} onClick={() => updateData('style', s.id)} className="p-3 text-center">
                  <div className={`w-full h-24 rounded-lg mb-4 ${s.preview} border border-[#262626] flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity`}>
                    <Star className="text-white/20" size={24} />
                  </div>
                  <h3 className="text-sm font-semibold text-[#FFFFFF]">{s.title}</h3>
                </CardBox>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-center">
             <h2 className="text-3xl font-bold text-[#FFFFFF] mb-2">Upload Your Brand Assets</h2>
             <div className="border-2 border-dashed border-[#262626] hover:border-[#FF4D00] bg-[#151515] rounded-xl p-12 mt-8 cursor-pointer group">
               <UploadCloud className="mx-auto text-[#B3B3B3] group-hover:text-[#FF4D00] mb-4" size={48} />
               <p className="text-[#FFFFFF] font-semibold">Drag & Drop files here</p>
               <p className="text-[#B3B3B3] text-sm">JPG, PNG, PDF (Max 50MB)</p>
             </div>
          </div>
        )}

        {step === 4 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             <h2 className="text-3xl font-bold text-[#FFFFFF] mb-8">Project Details</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#151515] p-8 rounded-xl border border-[#262626]">
                <Input label="Brand Name" placeholder="e.g. Acme Corp" value={projectData.details.brandName || ''} onChange={(e: any) => updateData('details', {...projectData.details, brandName: e.target.value})} />
                <Input label="Tagline" placeholder="e.g. Beyond boundaries" value={projectData.details.tagline || ''} onChange={(e: any) => updateData('details', {...projectData.details, tagline: e.target.value})} />
                <div className="md:col-span-2">
                  <Textarea label="Target Audience" placeholder="Describe your customers..." value={projectData.details.audience || ''} onChange={(e: any) => updateData('details', {...projectData.details, audience: e.target.value})} />
                </div>
             </div>
          </div>
        )}

        {step === 5 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <h2 className="text-3xl font-bold text-[#FFFFFF] mb-8">Content Source</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {['I have text ready', 'I need help writing', 'Copy from existing design'].map(src => (
                   <div key={src} onClick={() => updateData('contentSource', src)} className={`p-6 rounded-xl border cursor-pointer ${projectData.contentSource === src ? 'border-[#FF4D00] bg-[#FF4D00]/10' : 'border-[#262626] bg-[#151515]'}`}>
                      <span className="text-white font-medium">{src}</span>
                   </div>
                 ))}
               </div>
            </div>
        )}

        {step === 6 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <h2 className="text-3xl font-bold text-[#FFFFFF] mb-8">Approval & Updates</h2>
               <div className="bg-[#151515] p-8 rounded-xl border border-[#262626] space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="Your Name" placeholder="John Doe" />
                    <Input label="Email Address" placeholder="john@example.com" />
                 </div>
               </div>
            </div>
        )}

        {step === 7 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-bold text-[#FFFFFF] mb-8">Level Up Your Project</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addonsList.map(addon => {
                const isSelected = projectData.addons.includes(addon.id);
                return (
                  <div key={addon.id} onClick={() => {
                    const newAddons = isSelected ? projectData.addons.filter(a => a !== addon.id) : [...projectData.addons, addon.id];
                    updateData('addons', newAddons);
                  }} className={`flex items-center justify-between p-6 rounded-xl border cursor-pointer ${isSelected ? 'border-[#FF4D00]' : 'border-[#262626]'} bg-[#151515]`}>
                    <div>
                      <h4 className="font-semibold text-white">{addon.title}</h4>
                      <p className="text-sm text-[#B3B3B3]">{addon.desc}</p>
                    </div>
                    <div className={`w-12 h-6 rounded-full p-1 flex items-center transition-colors ${isSelected ? 'bg-[#FF4D00]' : 'bg-[#262626]'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full transform transition-transform ${isSelected ? 'translate-x-6' : 'translate-x-0'}`} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-12 pt-8 border-t border-[#262626]">
          <Button variant="ghost" onClick={prevStep} disabled={step === 1}><ArrowLeft size={18}/> Back</Button>
          {step < totalSteps ? (
            <Button onClick={nextStep} className="px-8">Continue <ArrowRight size={18}/></Button>
          ) : (
            <Button onClick={onComplete} className="px-8 bg-white text-[#FF4D00] hover:bg-gray-200">Submit Project <CheckCircle size={18}/></Button>
          )}
        </div>
      </div>
    </div>
  );
};

const Dashboard = ({ projectData, setView }: any) => {
  const [activeTab, setActiveTab] = useState('status');
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'projects', label: 'My Projects', icon: Folder },
    { id: 'status', label: 'Design Status', icon: ActivityIcon },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#0D0D0D] text-[#FFFFFF] overflow-hidden">
      <aside className="w-64 border-r border-[#262626] bg-[#151515] hidden md:flex flex-col">
        <div className="p-6 border-b border-[#262626] text-xl font-bold flex items-center gap-2">
          <div className="w-6 h-6 bg-[#FF4D00] rounded flex items-center justify-center"><PenTool size={14}/></div> Studio
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map(item => (
            <div key={item.id} onClick={() => setActiveTab(item.id)} className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer ${activeTab === item.id ? 'bg-[#FF4D00]/10 text-[#FF4D00]' : 'text-[#B3B3B3] hover:bg-[#262626]'}`}>
              <item.icon size={18} /> {item.label}
            </div>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto p-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <h1 className="text-3xl font-bold">Project Overview</h1>
            <Button variant="outline" onClick={() => setView('landing')}>New Project</Button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-[#151515] border border-[#262626] rounded-xl p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-[#FF4D00]"><FileText size={18}/> Summary</h3>
              <div className="flex justify-between border-b border-[#262626] pb-2 text-sm">
                <span className="text-[#B3B3B3]">Type</span>
                <span>{projectData.designType || 'Logo'}</span>
              </div>
              <div className="flex justify-between border-b border-[#262626] pb-2 text-sm">
                <span className="text-[#B3B3B3]">Style</span>
                <span>{projectData.style || 'Modern'}</span>
              </div>
            </div>
            <div className="lg:col-span-2 bg-[#151515] border border-[#262626] rounded-xl p-6">
               <h3 className="text-lg font-semibold mb-6 flex items-center gap-2"><ActivityIcon size={18} className="text-[#FF4D00]"/> Progress</h3>
               <div className="flex justify-between items-center relative">
                 <div className="absolute top-4 left-0 w-full h-1 bg-[#262626] -z-0" />
                 <div className="w-8 h-8 rounded-full bg-[#FF4D00] flex items-center justify-center z-10"><Check size={16}/></div>
                 <div className="w-8 h-8 rounded-full bg-[#FF4D00] flex items-center justify-center z-10 text-xs">2</div>
                 <div className="w-8 h-8 rounded-full bg-[#262626] flex items-center justify-center z-10 text-xs">3</div>
               </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// --- MAIN PAGE ---

export default function StudioPage() {
  const [view, setView] = useState('landing');
  const [projectData, setProjectData] = useState<ProjectData>({
    designType: '',
    style: '',
    assets: [],
    details: {},
    contentSource: '',
    approval: { roles: [], name: '', email: '', channels: [] },
    addons: []
  });

  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      {view === 'landing' && <LandingPage onStart={() => setView('wizard')} />}
      {view === 'wizard' && <Wizard projectData={projectData} setProjectData={setProjectData} onCancel={() => setView('landing')} onComplete={() => setView('dashboard')} />}
      {view === 'dashboard' && <Dashboard projectData={projectData} setView={setView} />}
    </div>
  );
}