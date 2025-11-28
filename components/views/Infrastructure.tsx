import React, { useState, useEffect, useRef } from 'react';
import { Database, Server, Cloud, Shield, CheckCircle, AlertTriangle, Cpu, Activity, RefreshCw, Zap, Trash2, Terminal as TerminalIcon, Search, Code, Bug, FileText, Play, Check } from 'lucide-react';
import { generateCodebaseAudit, AuditIssue } from '../../services/geminiService';

const Terminal = ({ logs }: { logs: string[] }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden flex flex-col h-full font-mono text-xs shadow-2xl">
      <div className="bg-gray-900/80 px-4 py-2 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <TerminalIcon size={14} className="text-gray-500" />
          <span className="text-gray-300 font-medium">Live System Logs</span>
        </div>
        <div className="flex space-x-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50"></div>
        </div>
      </div>
      <div className="flex-1 p-4 overflow-y-auto space-y-1.5 custom-scrollbar" ref={scrollRef}>
        {logs.length === 0 && <span className="text-gray-600 italic">Connecting to SAR stream...</span>}
        {logs.map((log, i) => (
          <div key={i} className="flex space-x-2 animate-fade-in break-words">
             <span className="text-gray-600 select-none whitespace-nowrap">[{new Date().toLocaleTimeString()}]</span>
             <span className={log.includes('ERROR') ? 'text-red-400' : log.includes('WARN') ? 'text-yellow-400' : 'text-green-400'}>
               {log}
             </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const SERVICE_STYLES = {
  blue: { text: 'text-blue-400' },
  purple: { text: 'text-purple-400' },
  indigo: { text: 'text-indigo-400' },
  emerald: { text: 'text-emerald-400' },
};

const ServiceStatus = ({ name, status, uptime, load, icon: Icon, color, onRestart, onScale }: any) => {
  const statusColor = status === 'Healthy' ? 'green' : status === 'Warning' ? 'yellow' : 'red';
  const [isHovered, setIsHovered] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const style = SERVICE_STYLES[color as keyof typeof SERVICE_STYLES] || SERVICE_STYLES.blue;

  const handleAction = (action: string) => {
    setLoading(true);
    if(action === 'restart') onRestart(name);
    else onScale(name);
    
    setTimeout(() => setLoading(false), 2000);
  };
  
  return (
    <div 
      className="glass-card rounded-2xl p-5 border border-white/5 transition-all duration-300 hover:border-white/20 group relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background glow based on status */}
      <div className={`absolute -right-6 -top-6 w-24 h-24 blur-2xl rounded-full transition-opacity group-hover:opacity-40 pointer-events-none opacity-20 ${status === 'Healthy' ? 'bg-green-500' : status === 'Warning' ? 'bg-yellow-500' : 'bg-red-500'}`}></div>

      {loading && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-20 flex items-center justify-center flex-col">
          <RefreshCw className="animate-spin text-white mb-2" size={24} />
          <span className="text-xs text-white font-medium tracking-wider">EXECUTING...</span>
        </div>
      )}

      <div className="flex items-start justify-between mb-6 relative z-10">
        <div className="flex items-center space-x-4">
          <div className={`p-3 bg-gray-800/80 rounded-xl ${style.text} border border-white/5 shadow-inner`}>
            <Icon size={22} />
          </div>
          <div>
            <h4 className="font-semibold text-white text-base tracking-wide">{name}</h4>
            <div className="flex items-center mt-1">
              <span className={`w-1.5 h-1.5 rounded-full mr-2 ${status === 'Healthy' ? 'bg-green-500 animate-pulse' : status === 'Warning' ? 'bg-yellow-500' : 'bg-red-500'}`}></span>
              <span className={`text-xs font-medium uppercase tracking-wider ${status === 'Healthy' ? 'text-green-400' : status === 'Warning' ? 'text-yellow-400' : 'text-red-400'}`}>
                {status}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Uptime</div>
          <div className="text-sm font-mono text-white bg-white/5 px-2 py-0.5 rounded border border-white/5">{uptime}</div>
        </div>
      </div>
      
      {/* Actions Overlay or Content */}
      <div className="relative h-14">
        <div className={`absolute inset-0 transition-all duration-300 ${isHovered ? 'opacity-0 translate-y-2 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
           <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-2 font-medium">
                <span className="flex items-center"><Activity size={12} className="mr-1"/> Load</span>
                <span className={load > 80 ? 'text-red-400' : 'text-gray-300'}>{load}%</span>
              </div>
              <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${
                    load > 80 ? 'bg-gradient-to-r from-red-600 to-red-400' : 
                    load > 50 ? 'bg-gradient-to-r from-yellow-600 to-yellow-400' : 
                    'bg-gradient-to-r from-green-600 to-green-400'
                  }`} 
                  style={{ width: `${load}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className={`absolute inset-0 flex items-center justify-between space-x-2 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
          <button 
            onClick={() => handleAction('restart')}
            className="flex-1 flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-2 transition-colors text-xs text-gray-300 hover:text-white"
          >
            <RefreshCw size={16} className="mb-1" />
            <span>Restart</span>
          </button>
           <button 
            onClick={() => handleAction('scale')}
            className="flex-1 flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-2 transition-colors text-xs text-gray-300 hover:text-white"
          >
            <Zap size={16} className="mb-1" />
            <span>Scale +1</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const CodebaseAnalyzer = () => {
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentFile, setCurrentFile] = useState('');
  const [issues, setIssues] = useState<AuditIssue[]>([]);
  const [fixedIssues, setFixedIssues] = useState<Set<string>>(new Set());
  const [scanComplete, setScanComplete] = useState(false);

  const fileList = [
    'src/App.tsx', 'src/components/Layout.tsx', 'src/services/auth.ts', 'server/api/routes.js',
    'database/schema.sql', 'src/utils/helpers.ts', 'src/components/Dashboard.tsx', 'config/tailwind.js'
  ];

  const startScan = async () => {
    setScanning(true);
    setScanComplete(false);
    setIssues([]);
    setProgress(0);
    setFixedIssues(new Set());

    // Simulation loop
    for (let i = 0; i <= 100; i += 2) {
      setProgress(i);
      if (i % 10 === 0) {
        setCurrentFile(fileList[Math.floor(Math.random() * fileList.length)]);
      }
      await new Promise(r => setTimeout(r, 40)); // 4s total scan
    }

    const report = await generateCodebaseAudit();
    setIssues(report);
    setScanning(false);
    setScanComplete(true);
    setCurrentFile('Scan Complete');
  };

  const handleFix = (id: string) => {
    // Simulate fix
    setFixedIssues(prev => new Set(prev).add(id));
  };

  return (
    <div className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col h-full relative overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400 border border-indigo-500/20">
            <Search size={20} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">DeepScan™ Codebase Analyzer</h3>
            <p className="text-xs text-gray-400">Full stack static analysis & bug detection</p>
          </div>
        </div>
        {!scanning && (
          <button 
            onClick={startScan}
            className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-lg shadow-primary-900/20"
          >
            <Play size={16} />
            <span>{scanComplete ? 'Rescan' : 'Start Audit'}</span>
          </button>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 min-h-[300px] relative">
        {/* Empty State */}
        {!scanning && !scanComplete && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="w-16 h-16 bg-gray-800/50 rounded-full flex items-center justify-center mb-4">
              <Code size={32} className="text-gray-500" />
            </div>
            <h4 className="text-white font-medium mb-2">Ready to Scan</h4>
            <p className="text-gray-500 text-sm max-w-sm">
              Initiate a deep scan to analyze all project files for security vulnerabilities, performance bottlenecks, and logic errors.
            </p>
          </div>
        )}

        {/* Scanning State */}
        {scanning && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="w-full max-w-md space-y-4">
              <div className="flex justify-between text-xs text-gray-400 font-mono">
                <span>Scanning: {currentFile}</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden border border-white/5">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 animate-pulse" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-500 font-mono mt-2 h-4">
                {progress > 80 ? 'Finalizing report...' : progress > 50 ? 'Analyzing complexity...' : 'Parsing syntax tree...'}
              </div>
            </div>
          </div>
        )}

        {/* Results State */}
        {scanComplete && (
          <div className="absolute inset-0 overflow-y-auto custom-scrollbar pr-2">
            <div className="flex items-center justify-between mb-4">
               <div className="text-sm text-gray-400">Found <span className="text-white font-bold">{issues.length}</span> issues</div>
               <div className="flex gap-2">
                 <span className="flex items-center text-[10px] bg-red-500/10 text-red-400 px-2 py-1 rounded border border-red-500/20">
                   <div className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></div> Critical
                 </span>
                 <span className="flex items-center text-[10px] bg-yellow-500/10 text-yellow-400 px-2 py-1 rounded border border-yellow-500/20">
                   <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-1.5"></div> Warning
                 </span>
               </div>
            </div>
            
            <div className="space-y-3">
              {issues.map((issue) => (
                <div key={issue.id} className="bg-white/5 border border-white/5 rounded-xl p-4 hover:border-white/10 transition-colors group">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        issue.severity === 'Critical' ? 'bg-red-500/20 text-red-400' :
                        issue.severity === 'High' ? 'bg-orange-500/20 text-orange-400' :
                        issue.severity === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {issue.severity}
                      </span>
                      <span className="text-xs text-gray-500 font-mono">{issue.type}</span>
                    </div>
                    {fixedIssues.has(issue.id) ? (
                      <span className="flex items-center text-green-400 text-xs font-medium bg-green-500/10 px-2 py-1 rounded">
                        <Check size={12} className="mr-1" /> Fixed
                      </span>
                    ) : (
                      <button 
                        onClick={() => handleFix(issue.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1 rounded-lg"
                      >
                        Auto-Fix
                      </button>
                    )}
                  </div>
                  <h5 className="text-sm font-medium text-gray-200 mb-1">{issue.message}</h5>
                  <div className="flex items-center text-xs text-gray-500 font-mono">
                    <FileText size={12} className="mr-1.5" />
                    {issue.file} <span className="mx-1">:</span> <span className="text-gray-400">{issue.line}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const Infrastructure: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([
    "System init sequence started...",
    "Loading modules: [AUTH, CORE, DB_CONN]...",
    "SAR Network Gateway: ONLINE",
    "Monitoring agents attached.",
  ]);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-49), msg]);
  };

  useEffect(() => {
    const messages = [
      "GET /api/v1/status 200 OK - 45ms",
      "Heartbeat received from Node-Alpha",
      "Database connection pool: 24 active",
      "AuthService: Token refreshed for user_882",
      "WARN: High memory usage on worker_03",
      "Cache miss key: tenant_config_12",
      "Background job 'AnalyticsAggregator' completed in 1.2s",
    ];

    const interval = setInterval(() => {
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      addLog(`${randomMsg}`);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const handleRestart = (service: string) => {
    addLog(`CMD: Restarting ${service}...`);
    setTimeout(() => addLog(`${service} restart sequence complete.`), 1500);
  };

  const handleScale = (service: string) => {
     addLog(`CMD: Scaling ${service} capacity...`);
     setTimeout(() => addLog(`${service} scaled to +1 unit.`), 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex justify-between items-center flex-shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">System Infrastructure</h1>
          <p className="text-gray-400 mt-1">Real-time operational status and control center.</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-sm transition-colors flex items-center">
            <AlertTriangle size={16} className="mr-2" />
            Emergency Stop
          </button>
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm border border-white/10 transition-colors backdrop-blur-md">
            View Audit Logs
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 flex-shrink-0">
        <ServiceStatus name="Primary SQL DB" status="Healthy" uptime="99.99%" load={45} icon={Database} color="blue" onRestart={handleRestart} onScale={handleScale} />
        <ServiceStatus name="Node API Cluster" status="Healthy" uptime="99.95%" load={72} icon={Server} color="purple" onRestart={handleRestart} onScale={handleScale} />
        <ServiceStatus name="Redis Cache" status="Healthy" uptime="100.00%" load={23} icon={Cloud} color="indigo" onRestart={handleRestart} onScale={handleScale} />
        <ServiceStatus name="Auth Service" status="Healthy" uptime="99.98%" load={34} icon={Shield} color="emerald" onRestart={handleRestart} onScale={handleScale} />
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        {/* Resource Monitor */}
        <div className="lg:col-span-4 glass-card rounded-2xl p-6 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center flex-shrink-0">
            <Cpu className="mr-3 text-primary-500" size={20} />
            Resource Distribution
          </h3>
          <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar">
             {[
               { name: 'Compute Engine (vCPU)', usage: '128 / 200', percent: 64, color: 'bg-blue-500' },
               { name: 'Memory (RAM)', usage: '512GB / 1TB', percent: 50, color: 'bg-purple-500' },
               { name: 'Object Storage (S3)', usage: '45TB / ∞', percent: 25, color: 'bg-pink-500' },
               { name: 'Load Balancers', usage: '8 / 10', percent: 80, color: 'bg-indigo-500' },
             ].map((item, i) => (
               <div key={i} className="group">
                 <div className="flex justify-between text-sm mb-2">
                   <span className="text-gray-300 font-medium">{item.name}</span>
                   <span className="text-gray-400 font-mono bg-white/5 px-2 rounded text-xs py-0.5">{item.usage}</span>
                 </div>
                 <div className="h-2 bg-gray-800/50 rounded-full overflow-hidden border border-white/5">
                   <div 
                    className={`h-full rounded-full ${item.color} shadow-[0_0_10px_rgba(0,0,0,0.3)]`} 
                    style={{ width: `${item.percent}%` }}
                   ></div>
                 </div>
               </div>
             ))}
             
             {/* Region Map Placeholder */}
             <div className="mt-8 pt-6 border-t border-white/5">
               <h4 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Active Regions</h4>
               <div className="grid grid-cols-2 gap-4">
                 {['US-East-1', 'EU-West-2', 'AP-South-1', 'SA-East-1'].map(region => (
                   <div key={region} className="bg-white/5 rounded-lg p-3 text-center border border-white/5 hover:border-primary-500/50 transition-colors">
                     <div className="w-2 h-2 rounded-full bg-green-500 mx-auto mb-2 animate-pulse"></div>
                     <span className="text-xs text-gray-300 font-mono">{region}</span>
                   </div>
                 ))}
               </div>
             </div>
          </div>
        </div>
        
        {/* Codebase Analyzer (New Component) */}
        <div className="lg:col-span-5 h-full">
           <CodebaseAnalyzer />
        </div>

        {/* Terminal */}
        <div className="lg:col-span-3 h-full">
           <Terminal logs={logs} />
        </div>
      </div>
    </div>
  );
};
