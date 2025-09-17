import React from 'react';
import { Handle, Position } from 'reactflow';
import { Code, Play, AlertTriangle } from 'lucide-react';

const CodeNode = ({ data, selected }) => {
  const language = data.language || 'javascript';
  const hasCode = data.code && data.code.trim();
  
  return (
    <div className={`
      px-4 py-3 shadow-lg rounded-lg bg-gray-900 border-2 min-w-[200px] max-w-[300px]
      ${selected ? 'border-purple-500 node-glow' : 'border-gray-700'}
      transition-all duration-200 hover:shadow-xl
    `}>
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-purple-500 border-2 border-white"
      />
      
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <Code className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="font-medium text-white text-sm">{data.label || 'Code Block'}</div>
          <div className="text-xs text-gray-400">{language}</div>
        </div>
      </div>
      
      {hasCode ? (
        <div className="bg-black/50 rounded p-2 mb-2">
          <code className="text-green-400 text-xs font-mono block overflow-hidden">
            {data.code.length > 100 ? data.code.substring(0, 100) + '...' : data.code}
          </code>
        </div>
      ) : (
        <div className="bg-yellow-900/30 border border-yellow-600/50 rounded p-2 mb-2 flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 text-yellow-500 flex-shrink-0" />
          <span className="text-yellow-200 text-xs">No code defined</span>
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <div className={`text-xs px-2 py-1 rounded-full ${
          hasCode ? 'bg-green-900/50 text-green-400' : 'bg-gray-700 text-gray-400'
        }`}>
          {hasCode ? 'Ready' : 'Configure'}
        </div>
        
        {hasCode && (
          <button className="text-green-400 hover:text-green-300 transition-colors">
            <Play className="w-3 h-3" />
          </button>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 !bg-purple-500 border-2 border-white"
      />
    </div>
  );
};

export default CodeNode;