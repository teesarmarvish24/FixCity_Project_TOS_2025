import React, { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import MapView from '../components/Dashboard/MapView';
import FeedView from '../components/Dashboard/FeedView';
import ReportModal from '../components/modals/ReportModal';
import { generateSeedData } from '../utils/seedData';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('feed');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [issues, setIssues] = useState([]);

  useEffect(() => { setIssues(generateSeedData()); }, []);

  const handleNewReport = (report) => {
    setIssues([{ ...report, id: Date.now() }, ...issues]);
    setActiveTab('feed');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col font-sans transition-colors">
      <Navbar />
      <div className="flex flex-1 pt-16">
        <div className="hidden lg:block w-64 fixed h-full z-20"><Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onReportClick={() => setIsModalOpen(true)} /></div>
        <main className="flex-1 lg:ml-64 p-6 relative h-[calc(100vh-64px)] overflow-hidden">
           {activeTab === 'map' && <MapView issues={issues} />}
           {(activeTab === 'feed' || activeTab === 'home') && <div className="h-full overflow-y-auto pr-2 pb-20"><FeedView issues={issues} /></div>}
        </main>
      </div>
      <ReportModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleNewReport} />
    </div>
  );
};
export default Dashboard;