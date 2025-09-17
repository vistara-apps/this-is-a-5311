import React from 'react';
import { Play, Zap, Bot, BarChart, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import Button from './ui/Button';

const LandingPage = () => {
  const { setCurrentView, setUser } = useAppStore();

  const handleGetStarted = () => {
    // Simulate user login
    setUser({ id: '1', email: 'user@example.com', subscriptionTier: 'free' });
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="relative z-10 px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-xl font-bold text-white">FlowForge</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8 text-white/90">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#templates" className="hover:text-white transition-colors">Templates</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <Button variant="outline" className="text-white border-white/30 hover:bg-white/10">
              Sign In
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Change how you've
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                  visual workflows
                </span>
              </h1>
              <p className="text-xl text-white/80 mt-6 max-w-2xl">
                Create, automate, and optimize your workflows with AI-powered insights. 
                Drag, drop, and deploy powerful automations in minutes, not hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button 
                  onClick={handleGetStarted}
                  className="bg-yellow-400 text-black hover:bg-yellow-300 font-semibold px-8 py-3"
                >
                  Get started for free
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
                <Button variant="outline" className="text-white border-white/30 hover:bg-white/10">
                  <Play className="w-5 h-5 mr-2" />
                  Watch demo
                </Button>
              </div>
              <div className="flex items-center gap-6 mt-8 text-white/70 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  Free forever plan
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  No credit card required
                </div>
              </div>
            </div>
            
            {/* Visual Workflow Preview */}
            <div className="relative">
              <div className="glass-effect rounded-2xl p-8 relative overflow-hidden">
                <div className="grid grid-cols-3 gap-4">
                  {/* Workflow Nodes */}
                  <div className="col-span-3 flex justify-center mb-4">
                    <div className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
                      Start
                    </div>
                  </div>
                  
                  <div className="bg-white/90 p-4 rounded-lg">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                      <Bot className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-sm font-medium text-gray-900">AI Process</div>
                    <div className="text-xs text-gray-600 mt-1">Generate content</div>
                  </div>
                  
                  <div className="bg-white/90 p-4 rounded-lg">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                      <BarChart className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="text-sm font-medium text-gray-900">Analytics</div>
                    <div className="text-xs text-gray-600 mt-1">Track metrics</div>
                  </div>
                  
                  <div className="bg-white/90 p-4 rounded-lg">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                      <Zap className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="text-sm font-medium text-gray-900">Action</div>
                    <div className="text-xs text-gray-600 mt-1">Execute task</div>
                  </div>
                </div>
                
                {/* Connection Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M150 80 L150 140 M100 180 L150 140 M200 180 L150 140"
                    stroke="url(#lineGradient)"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="5,5"
                    className="animate-pulse-slow"
                  />
                </svg>
              </div>
              
              {/* Mobile Preview */}
              <div className="absolute -right-4 -bottom-4 w-32 h-64 bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-gray-300">
                <div className="bg-blue-600 h-12 flex items-center justify-center">
                  <div className="text-white text-xs font-medium">FlowForge Mobile</div>
                </div>
                <div className="p-3 space-y-2">
                  <div className="bg-gray-100 h-3 rounded"></div>
                  <div className="bg-gray-100 h-3 rounded w-3/4"></div>
                  <div className="bg-blue-100 h-8 rounded flex items-center justify-center mt-4">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Powerful features for modern workflows
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Everything you need to build, deploy, and optimize automated workflows with AI assistance.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Zap,
                title: 'Visual Node Editor',
                description: 'Drag-and-drop interface for intuitive workflow design'
              },
              {
                icon: Bot,
                title: 'AI Code Translation',
                description: 'Convert natural language to executable code automatically'
              },
              {
                icon: BarChart,
                title: 'Smart Monitoring',
                description: 'Real-time performance insights and anomaly detection'
              },
              {
                icon: Play,
                title: 'Ready Templates',
                description: 'Pre-built workflows for common automation tasks'
              }
            ].map((feature, index) => (
              <div key={index} className="glass-effect rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-white/70 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;