import React from 'react';
import { Handle, Position } from 'reactflow';
import { Play, Square, AlertCircle, CheckCircle } from 'lucide-react';

const getNodeIcon = (type, label) => {
  if (label.toLowerCase().includes('start')) return Play;
  if (label.toLowerCase().includes('end')) return Square;
  if (label.toLowerCase().includes('error')) return AlertCircle;
  return CheckCircle;
};

const getNodeColor = (type, color) => {
  if (color) return color;
  switch (type) {
    case 'input': return 'green-500';
    case 'output': return 'gray-500';
    default: return 'blue-500';
  }
};

const CustomNode = ({ data, selected }) => {
  const Icon = getNodeIcon(data.type, data.label);
  const colorClass = getNodeColor(data.type, data.color);
  
  return (
    <div className={`
      px-4 py-3 shadow-lg rounded-lg bg-white border-2 min-w-[150px]
      ${selected ? 'border-blue-500 node-glow' : 'border-gray-200'}
      transition-all duration-200 hover:shadow-xl
    `}>
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-gray-400 border-2 border-white"
      />
      
      <div className="flex items-center space-x-3">
        <div className={`w-8 h-8 bg-${colorClass} rounded-lg flex items-center justify-center flex-shrink-0`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="font-medium text-gray-900 text-sm">{data.label}</div>
          {data.description && (
            <div className="text-xs text-gray-500 mt-1">{data.description}</div>
          )}
        </div>
      </div>
      
      {data.status && (
        <div className={`mt-2 text-xs px-2 py-1 rounded-full inline-block ${
          data.status === 'success' ? 'bg-green-100 text-green-800' :
          data.status === 'error' ? 'bg-red-100 text-red-800' :
          data.status === 'running' ? 'bg-blue-100 text-blue-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {data.status}
        </div>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 !bg-gray-400 border-2 border-white"
      />
    </div>
  );
};

export default CustomNode;