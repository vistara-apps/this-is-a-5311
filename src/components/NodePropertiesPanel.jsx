import React, { useState } from 'react';
import { X, Settings, Code, Play } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import Button from './ui/Button';
import AICodeGenerator from './AICodeGenerator';

const NodePropertiesPanel = () => {
  const { selectedNode, setSelectedNode, nodes, updateNodeData } = useAppStore();
  const [showAIGenerator, setShowAIGenerator] = useState(false);
  
  const node = nodes.find(n => n.id === selectedNode);
  
  if (!node) return null;

  const handleLabelChange = (newLabel) => {
    updateNodeData(selectedNode, { label: newLabel });
  };

  const handleConfigChange = (key, value) => {
    updateNodeData(selectedNode, { [key]: value });
  };

  return (
    <div className="w-80 glass-effect border-l border-white/20 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <h3 className="text-white font-semibold flex items-center">
          <Settings className="w-4 h-4 mr-2" />
          Node Properties
        </h3>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => setSelectedNode(null)}
          className="text-white/70 hover:text-white"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto space-y-6">
        {/* Basic Properties */}
        <div>
          <h4 className="text-white/90 font-medium mb-3">Basic Settings</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-white/70 text-sm mb-2">Node Label</label>
              <input 
                type="text" 
                value={node.data.label || ''}
                onChange={(e) => handleLabelChange(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/50"
                placeholder="Enter node label"
              />
            </div>
            
            <div>
              <label className="block text-white/70 text-sm mb-2">Node Type</label>
              <div className="text-white/90 text-sm bg-white/5 rounded-lg px-3 py-2">
                {node.type}
              </div>
            </div>
          </div>
        </div>

        {/* Node-specific Configuration */}
        {node.type === 'code' && (
          <div>
            <h4 className="text-white/90 font-medium mb-3">Code Configuration</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-white/70 text-sm mb-2">Programming Language</label>
                <select 
                  value={node.data.language || 'javascript'}
                  onChange={(e) => handleConfigChange('language', e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="json">JSON</option>
                </select>
              </div>
              
              <div>
                <label className="block text-white/70 text-sm mb-2">Code</label>
                <textarea 
                  value={node.data.code || ''}
                  onChange={(e) => handleConfigChange('code', e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/50 h-32 font-mono text-sm resize-none"
                  placeholder="Enter your code here..."
                />
              </div>
              
              <Button 
                onClick={() => setShowAIGenerator(true)}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
              >
                <Code className="w-4 h-4 mr-2" />
                Generate Code with AI
              </Button>
            </div>
          </div>
        )}

        {node.type === 'default' && (
          <div>
            <h4 className="text-white/90 font-medium mb-3">Action Configuration</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-white/70 text-sm mb-2">Action Type</label>
                <select 
                  value={node.data.actionType || 'http'}
                  onChange={(e) => handleConfigChange('actionType', e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                >
                  <option value="http">HTTP Request</option>
                  <option value="email">Send Email</option>
                  <option value="database">Database Query</option>
                  <option value="file">File Operation</option>
                </select>
              </div>
              
              {node.data.actionType === 'http' && (
                <>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">URL</label>
                    <input 
                      type="text" 
                      value={node.data.url || ''}
                      onChange={(e) => handleConfigChange('url', e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/50"
                      placeholder="https://api.example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Method</label>
                    <select 
                      value={node.data.method || 'GET'}
                      onChange={(e) => handleConfigChange('method', e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                    >
                      <option value="GET">GET</option>
                      <option value="POST">POST</option>
                      <option value="PUT">PUT</option>
                      <option value="DELETE">DELETE</option>
                    </select>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Execution Settings */}
        <div>
          <h4 className="text-white/90 font-medium mb-3">Execution Settings</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-white/70 text-sm">Retry on failure</span>
              <input 
                type="checkbox" 
                checked={node.data.retryOnFailure || false}
                onChange={(e) => handleConfigChange('retryOnFailure', e.target.checked)}
                className="rounded bg-white/10 border-white/20"
              />
            </div>
            
            <div>
              <label className="block text-white/70 text-sm mb-2">Timeout (seconds)</label>
              <input 
                type="number" 
                value={node.data.timeout || 30}
                onChange={(e) => handleConfigChange('timeout', parseInt(e.target.value))}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                min="1"
                max="300"
              />
            </div>
          </div>
        </div>

        {/* Test Execution */}
        <div>
          <Button 
            className="w-full bg-green-600 hover:bg-green-700 text-white"
          >
            <Play className="w-4 h-4 mr-2" />
            Test Node
          </Button>
        </div>
      </div>
      
      {/* AI Code Generator Modal */}
      {showAIGenerator && (
        <AICodeGenerator 
          node={node}
          onClose={() => setShowAIGenerator(false)}
          onCodeGenerated={(code) => {
            handleConfigChange('code', code);
            setShowAIGenerator(false);
          }}
        />
      )}
    </div>
  );
};

export default NodePropertiesPanel;