"use client";

import React, { useState } from "react";
import {
  Monitor,
  Smartphone,
  Megaphone,
  Palette,
  Bot,
  Server,
  AppWindow,
  LayoutTemplate,
  Code2,
  Share2,
  Search,
  PenTool,
  MessageSquare,
  Cog,
  FileText,
  LineChart,
  Blocks,
  Workflow,
  MessageCircle
} from "lucide-react";

// --- Types ---
type SubService = {
  title: string;
  description: string;
  icon: React.ElementType;
};

type ServiceCategory = {
  id: string;
  title: string;
  icon: React.ElementType;
  description: string;
  items: SubService[];
};

// --- Data ---
const servicesData: ServiceCategory[] = [
  {
    id: "web",
    title: "Website Development",
    icon: Monitor,
    description: "High-performance websites and custom storefronts designed to scale with your business.",
    items: [
      {
        title: "Node.js",
        description: "Fast and scalable server-side applications.",
        icon: Server,
      },
      {
        title: "React.js",
        description: "Interactive and dynamic front-end interfaces.",
        icon: AppWindow,
      },
      {
        title: "Next.js",
        description: "SaaS application and full-stack solutions.",
        icon: LayoutTemplate,
      },
    ],
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    icon: Smartphone,
    description: "We build high-quality mobile applications for Android and iOS that deliver smooth performance and exceptional user experience.",
    items: [
      { title: "Flutter Apps", description: "Cross-platform development.", icon: Code2 },
      { title: "React Native Apps", description: "Native-like apps with React.", icon: AppWindow },
      { title: "Android", description: "Kotlin/Java native apps.", icon: Smartphone },
      { title: "iOS", description: "Swift native applications.", icon: Smartphone },
    ],
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    icon: Megaphone,
    description: "Data-driven marketing strategies to increase traffic, leads, and conversions.",
    items: [
      { title: "SEO Optimization", description: "Rank higher on search engines.", icon: Search },
      { title: "Google Ads", description: "Targeted PPC campaigns.", icon: Megaphone },
      { title: "Social Media Marketing", description: "Engage your audience.", icon: Share2 },
      { title: "Content Marketing", description: "Valuable content creation.", icon: FileText },
    ],
  },
  {
    id: "graphics",
    title: "Graphic Designing",
    icon: Palette,
    description: "Creative and professional designs that build strong brand identity and visual impact.",
    items: [
      { title: "Website Design", description: "Beautiful web interfaces.", icon: Monitor },
      { title: "Brand Identity", description: "Logos and brand guidelines.", icon: Palette },
      { title: "UI/UX Design", description: "User-centric design flows.", icon: PenTool },
      { title: "Social Media Graphics", description: "Eye-catching post designs.", icon: Share2 },
    ],
  },
  {
    id: "ai",
    title: "AI & Automation",
    icon: Bot,
    description: "Smart AI solutions and automation systems that streamline workflows, improve efficiency, and enhance customer experience.",
    items: [
      { title: "AI Chatbots", description: "Intelligent chatbots for customer support and lead generation.", icon: MessageSquare },
      { title: "Business Process Automation", description: "Automate repetitive workflows and operations.", icon: Cog },
      { title: "AI Content Generation", description: "AI tools for generating marketing content, blogs, and product descriptions.", icon: FileText },
      { title: "AI Data Analysis", description: "Extract insights from business data using AI models.", icon: LineChart },
      { title: "Custom AI Integrations", description: "Integrate AI APIs like OpenAI, GPT, and automation tools.", icon: Blocks },
      { title: "Workflow Automation", description: "Automate tasks using tools like Zapier, Make, or custom integrations.", icon: Workflow },
    ],
  },
];

type ServicesMegaMenuProps = {
  isOpen?: boolean;
  alwaysOpen?: boolean;
};

// --- Component ---
export default function ServicesMegaMenu({ isOpen: controlledOpen, alwaysOpen = false }: ServicesMegaMenuProps) {
  const [activeTab, setActiveTab] = useState<string>(servicesData[0].id);
  const [isHovered, setIsHovered] = useState(false);

  const activeCategory = servicesData.find((c) => c.id === activeTab) || servicesData[0];
  const open = alwaysOpen || Boolean(controlledOpen || isHovered);

  const dropdownWrapperClass = alwaysOpen
    ? 'relative mt-2 w-full max-w-[980px]'
    : 'absolute top-full left-1/2 mt-2 w-[850px] -translate-x-1/2';

  return (
    <div
      className={`relative ${alwaysOpen ? 'w-full' : 'inline-block'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Trigger Button (Navbar Link) */}
      <button className="flex items-center gap-1 px-4 py-2 text-lg font-bold text-white hover:text-blue-500 transition-colors">
        Services
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Mega Menu Dropdown */}
      <div
        className={`${dropdownWrapperClass} transition-all duration-200 z-50 ${
          open
            ? 'opacity-100 visible pointer-events-auto'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="flex bg-[#f8faff] rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          
          {/* Left Sidebar */}
          <div className="w-[300px] p-4 flex flex-col gap-2 border-r border-slate-200">
            {servicesData.map((category) => {
              const Icon = category.icon;
              const isActive = activeTab === category.id;
              
              return (
                <button
                  key={category.id}
                  onMouseEnter={() => setActiveTab(category.id)}
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-left transition-all ${
                    isActive
                      ? "bg-white text-blue-600 shadow-sm font-semibold"
                      : "text-slate-600 hover:bg-slate-100 font-medium"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{category.title}</span>
                </button>
              );
            })}
          </div>

          {/* Right Content Area */}
          <div className="flex-1 p-8 bg-[#f8faff] flex flex-col">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-3 text-slate-900 mb-2">
                <activeCategory.icon className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold">{activeCategory.title}</h3>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                {activeCategory.description}
              </p>
            </div>

            {/* Grid Items */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {activeCategory.items.map((item, index) => {
                const ItemIcon = item.icon;
                return (
                  <div
                    key={index}
                    className="flex gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="mt-1">
                      <ItemIcon className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer / CTA Action */}
            <div className="mt-auto">
              <button className="flex items-center gap-2 bg-[#3b82f6] hover:bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-md shadow-blue-500/20">
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </button>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}