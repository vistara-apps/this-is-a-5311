import React from 'react';
import { Plus, Play, BarChart, Settings, Template, Zap, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import Button from './ui/Button';
import Card from './ui/Card';

const Dashboard = () => {
  const { workflows, templates, setCurrentView, loadTemplate } = useAppStore();

  const handleCreateWorkflow = () => {
    setCurrentView('editor');
  };

  const handleUseTemplate = (template) => {
    loadTemplate(template);
    setCurrentView('editor');
  };

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="px-4 sm:px-6 lg:px-8 py-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-xl font-bold text-white">FlowForge</span>
          </div>
          <div className="flex items-center space-x-4">
            <Button 
              onClick={handleCreateWorkflow}
              className="bg-yellow-400 text-black hover:bg-yellow-300 font-semibold"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Workflow
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/10">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back!</h1>
          <p className="text-white/70">Manage your workflows and discover new automation possibilities.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="glass-effect border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Active Workflows</p>
                <p className="text-2xl font-bold text-white">{workflows.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Play className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </Card>
          
          <Card className="glass-effect border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Total Executions</p>
                <p className="text-2xl font-bold text-white">1,247</p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <BarChart className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </Card>
          
          <Card className="glass-effect border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Success Rate</p>
                <p className="text-2xl font-bold text-white">98.5%</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Workflows */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Recent Workflows</h2>
              <Button variant="ghost" className="text-white/70 hover:text-white">
                View all
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            
            <div className="space-y-4">
              {workflows.length === 0 ? (
                <Card className="glass-effect border-white/20 text-center py-8">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Plus className="w-8 h-8 text-white/50" />
                  </div>
                  <p className="text-white/70 mb-4">No workflows yet</p>
                  <Button 
                    onClick={handleCreateWorkflow}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Create your first workflow
                  </Button>
                </Card>
              ) : (
                workflows.map((workflow, index) => (
                  <Card key={index} className="glass-effect border-white/20 hover:border-white/30 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-white font-medium">{workflow.name}</h3>
                        <p className="text-white/60 text-sm">Last run: {workflow.lastRun || 'Never'}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                          Active
                        </span>
                        <Button variant="ghost" size="sm" className="text-white/70 hover:text-white">
                          <Play className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>

          {/* Templates */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Quick Start Templates</h2>
              <Button variant="ghost" className="text-white/70 hover:text-white">
                <Template className="w-4 h-4 mr-2" />
                Browse all
              </Button>
            </div>
            
            <div className="space-y-4">
              {templates.map((template) => (
                <Card key={template.id} className="glass-effect border-white/20 hover:border-white/30 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-white font-medium">{template.name}</h3>
                      <p className="text-white/60 text-sm">{template.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {template.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-white/10 text-white/70 text-xs rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button 
                      onClick={() => handleUseTemplate(template)}
                      size="sm" 
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Use Template
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;