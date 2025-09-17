import React from 'react';
import { 
  Play, 
  Pause, 
  Square, 
  Save, 
  Undo, 
  Redo, 
  ZoomIn, 
  ZoomOut,
  Menu,
  Bot
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import Button from './ui/Button';

const Toolbar = () => {
  const { setSidebarOpen, sidebarOpen } = useAppStore();
  const [isRunning, setIsRunning] = React.useState(false);

  const handleRun = () => {
    setIsRunning(!isRunning);
    // Simulate workflow execution
    if (!isRunning) {
      setTimeout(() => setIsRunning(false), 3000);
    }
  };

  return (
    <div className="h-16 glass-effect border-b border-white/20 flex items-center justify-between px-4">
      <div className="flex items-center space-x-2">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-white hover:bg-white/10"
        >
          <Menu className="w-4 h-4" />
        </Button>
        
        <div className="h-6 w-px bg-white/20"></div>
        
        <Button 
          onClick={handleRun}
          className={`${
            isRunning 
              ? 'bg-red-600 hover:bg-red-700' 
              : 'bg-green-600 hover:bg-green-700'
          } text-white`}
        >
          {isRunning ? (
            <>
              <Square className="w-4 h-4 mr-2" />
              Stop
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Run
            </>
          )}
        </Button>
        
        <Button variant="ghost" className="text-white hover:bg-white/10">
          <Save className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex items-center space-x-2">
        <Button variant="ghost" className="text-white hover:bg-white/10">
          <Undo className="w-4 h-4" />
        </Button>
        <Button variant="ghost" className="text-white hover:bg-white/10">
          <Redo className="w-4 h-4" />
        </Button>
        
        <div className="h-6 w-px bg-white/20"></div>
        
        <Button variant="ghost" className="text-white hover:bg-white/10">
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Button variant="ghost" className="text-white hover:bg-white/10">
          <ZoomIn className="w-4 h-4" />
        </Button>
        
        <div className="h-6 w-px bg-white/20"></div>
        
        <Button className="bg-purple-600 hover:bg-purple-700 text-white">
          <Bot className="w-4 h-4 mr-2" />
          AI Assist
        </Button>
      </div>
    </div>
  );
};

export default Toolbar;