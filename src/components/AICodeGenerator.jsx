import React, { useState } from 'react';
import { X, Bot, Loader, Copy, Check } from 'lucide-react';
import Button from './ui/Button';

const AICodeGenerator = ({ node, onClose, onCodeGenerated }) => {
  const [prompt, setPrompt] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateCode = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    try {
      // Simulated AI code generation - In real implementation, use OpenAI API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockCode = prompt.toLowerCase().includes('api') 
        ? `// Generated code for: ${prompt}
async function fetchData() {
  try {
    const response = await fetch('https://api.example.com/data', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
}`
        : `// Generated code for: ${prompt}
function processData(input) {
  // Process the input data
  const result = input
    .filter(item => item.active)
    .map(item => ({
      id: item.id,
      name: item.name,
      timestamp: new Date().toISOString()
    }));
  
  return result;
}`;
      
      setGeneratedCode(mockCode);
    } catch (error) {
      console.error('Error generating code:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const useGeneratedCode = () => {
    onCodeGenerated(generatedCode);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass-effect border border-white/20 rounded-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h3 className="text-white font-semibold flex items-center">
            <Bot className="w-5 h-5 mr-2" />
            AI Code Generator
          </h3>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onClose}
            className="text-white/70 hover:text-white"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[60vh]">
          <div>
            <label className="block text-white/90 font-medium mb-3">
              Describe what you want the code to do:
            </label>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 h-24 resize-none"
              placeholder="e.g., Make an API call to fetch user data and filter by active status..."
            />
          </div>

          <Button 
            onClick={generateCode}
            disabled={!prompt.trim() || isGenerating}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader className="w-4 h-4 mr-2 animate-spin" />
                Generating Code...
              </>
            ) : (
              <>
                <Bot className="w-4 h-4 mr-2" />
                Generate Code
              </>
            )}
          </Button>

          {generatedCode && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-white/90 font-medium">Generated Code:</label>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyToClipboard}
                  className="text-white/70 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-1" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <div className="bg-black/30 border border-white/20 rounded-lg p-4 font-mono text-sm text-white overflow-x-auto">
                <pre>{generatedCode}</pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {generatedCode && (
          <div className="flex justify-end gap-3 p-6 border-t border-white/10">
            <Button 
              variant="outline" 
              onClick={onClose}
              className="text-white border-white/30 hover:bg-white/10"
            >
              Cancel
            </Button>
            <Button 
              onClick={useGeneratedCode}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Use This Code
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AICodeGenerator;