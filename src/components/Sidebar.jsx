import React from 'react';
import { 
  Play, 
  Square, 
  Code, 
  Database, 
  Mail, 
  Calendar,
  BarChart,
  X,
  Layers,
  Template,
  Settings
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import Button from './ui/Button';

const nodeTemplates = [
  { type: 'input', icon: Play, label: 'Start', color: 'bg-green-500' },
  { type: 'default', icon: Square, label: 'Action', color: 'bg-blue-500' },
  { type: 'code', icon: Code, label: 'Code', color: 'bg-purple-500' },
  { type: 'default', icon: Database, label: 'Database', color: 'bg-orange-500' },
  { type: 'default', icon: Mail, label: 'Email', color: 'bg-red-500' },
  { type: 'default', icon: Calendar, label: 'Schedule', color: 'bg-indigo-500' },
  { type: 'default', icon: BarChart, label: 'Analytics', color: 'bg-teal-500' },
  { type: 'output', icon: Square, label: 'End', color: 'bg-gray-500' },
];

const Sidebar = () => {
  const { setSidebarOpen, currentTab, setCurrentTab, addNode, templates, loadTemplate, setCurrentView } = useAppStore();

  const onDragStart = (event, nodeType, label, color) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({
      type: nodeType,
      label,
      color
    }));
    event.dataTransfer.effectAllowed = 'move';
  };

  const addNodeToCanvas = (nodeType, label, color) => {
    const newNode = {
      id: `node-${Date.now()}`,
      type: nodeType,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { 
        label,
        color: color.replace('bg-', ''),
      },
    };
    addNode(newNode);
  };

  const tabs = [
    { id: 'tools', label: 'Tools', icon: Layers },
    { id: 'templates', label: 'Templates', icon: Template },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-80 glass-effect border-r border-white/20 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <h3 className="text-white font-semibold">Workflow Tools</h3>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => setSidebarOpen(false)}
          className="text-white/70 hover:text-white"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCurrentTab(tab.id)}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
              currentTab === tab.id
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <tab.icon className="w-4 h-4 mx-auto mb-1" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {currentTab === 'tools' && (
          <div>
            <h4 className="text-white/90 font-medium mb-4">Node Types</h4>
            <div className="grid grid-cols-2 gap-2">
              {nodeTemplates.map((node) => (
                <div
                  key={node.label}
                  draggable
                  onDragStart={(e) => onDragStart(e, node.type, node.label, node.color)}
                  onClick={() => addNodeToCanvas(node.type, node.label, node.color)}
                  className="glass-effect border border-white/20 rounded-lg p-3 cursor-grab hover:border-white/40 transition-colors"
                >
                  <div className={`w-8 h-8 ${node.color} rounded-lg flex items-center justify-center mb-2`}>
                    <node.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/90 text-sm font-medium">{node.label}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-6">
              <h4 className="text-white/90 font-medium mb-4">AI Tools</h4>
              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full text-white border-white/30 hover:bg-white/10 justify-start"
                >
                  <Code className="w-4 h-4 mr-2" />
                  AI Code Generator
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full text-white border-white/30 hover:bg-white/10 justify-start"
                >
                  <BarChart className="w-4 h-4 mr-2" />
                  Optimize Workflow
                </Button>
              </div>
            </div>
          </div>
        )}

        {currentTab === 'templates' && (
          <div>
            <h4 className="text-white/90 font-medium mb-4">Quick Start Templates</h4>
            <div className="space-y-3">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className="glass-effect border border-white/20 rounded-lg p-4 hover:border-white/40 transition-colors"
                >
                  <h5 className="text-white font-medium mb-2">{template.name}</h5>
                  <p className="text-white/70 text-sm mb-3">{template.description}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {template.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-white/10 text-white/70 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button 
                    onClick={() => loadTemplate(template)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm"
                  >
                    Use Template
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentTab === 'settings' && (
          <div>
            <h4 className="text-white/90 font-medium mb-4">Workflow Settings</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Workflow Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/50"
                  placeholder="My Workflow"
                />
              </div>
              
              <div>
                <label className="block text-white/70 text-sm mb-2">Description</label>
                <textarea 
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/50 h-20 resize-none"
                  placeholder="Describe your workflow..."
                />
              </div>
              
              <div className="space-y-2">
                <Button 
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  Save Workflow
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full text-white border-white/30 hover:bg-white/10"
                >
                  Export JSON
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setCurrentView('dashboard')}
                  className="w-full text-white border-white/30 hover:bg-white/10"
                >
                  Back to Dashboard
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;