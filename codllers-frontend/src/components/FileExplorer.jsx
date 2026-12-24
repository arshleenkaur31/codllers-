import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Perks from './Perks';
import BenefitsSection from './BenefitsSection';
import Events from './Events';

const FileExplorer = () => {
  const [activeFile, setActiveFile] = useState('benefits.md');
  const [expandedFolders, setExpandedFolders] = useState({ src: true, components: true });

  const toggleFolder = (folder) => {
    setExpandedFolders(prev => ({ ...prev, [folder]: !prev[folder] }));
  };

  const files = [
    { name: 'benefits.md', label: 'benefits.md', icon: '📝', component: <BenefitsSection /> },
    { name: 'perks.json', label: 'perks.json', icon: '⚙️', component: <Perks /> },
    { name: 'roadmap.git', label: 'roadmap.git', icon: '📅', component: <Events /> }, // Using Events component for Roadmap for now
  ];

  return (
    <section className="file-explorer-section" id="explorer">
      <div className="explorer-container">
        {/* SIDEBAR */}
        <div className="explorer-sidebar">
           <div className="sidebar-header">EXPLORER</div>
           
           <div className="folder-item">
              <div className="folder-label" onClick={() => toggleFolder('codllers')}>
                <span className="arrow">{expandedFolders['codllers'] ? 'v' : '>'}</span> CODLLERS
              </div>
              {expandedFolders['codllers'] && (
                 <div className="folder-content">
                    {/* Source Folder */}
                    <div className="folder-item">
                      <div className="folder-label" onClick={() => toggleFolder('src')}>
                        <span className="arrow">{expandedFolders['src'] ? 'v' : '>'}</span> src
                      </div>
                      {expandedFolders['src'] && (
                        <div className="folder-content">
                           {files.map(file => (
                              <div 
                                key={file.name}
                                className={`file-item ${activeFile === file.name ? 'active' : ''}`}
                                onClick={() => setActiveFile(file.name)}
                              >
                                 <span className="file-icon">{file.icon}</span> {file.label}
                              </div>
                           ))}
                        </div>
                      )}
                    </div>
                 </div>
              )}
           </div>
        </div>

        {/* MAIN EDITOR AREA */}
        <div className="explorer-main">
           {/* TABS */}
           <div className="editor-tabs">
              {files.map(file => (
                 <div 
                    key={file.name} 
                    className={`tab ${activeFile === file.name ? 'active' : ''}`}
                    onClick={() => setActiveFile(file.name)}
                 >
                    {file.label} <span className="close-tab">x</span>
                 </div>
              ))}
           </div>

           {/* BREADCRUMBS */}
           <div className="breadcrumbs">
              src &gt; components &gt; {activeFile}
           </div>

           {/* EDITOR CONTENT */}
           <div className="editor-view-content">
              <AnimatePresence mode='wait'>
                 <motion.div
                    key={activeFile}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    style={{ width: '100%' }}
                 >
                    {files.find(f => f.name === activeFile)?.component}
                 </motion.div>
              </AnimatePresence>
           </div>
        </div>
      </div>
    </section>
  );
};

export default FileExplorer;
