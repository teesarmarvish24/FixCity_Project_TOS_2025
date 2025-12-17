import React from 'react';
import { Home, Map, LayoutList, PlusCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Sidebar = ({ activeTab, setActiveTab, onReportClick }) => {
  const { t } = useTranslation();
  
  return (
    <aside className="w-64 h-full bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 flex flex-col pt-6 transition-colors">
      <div className="flex-1 px-4 space-y-2">
        <button onClick={() => setActiveTab('home')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium ${activeTab === 'home' ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'}`}>
          <Home size={20} /> {t('nav_home')}
        </button>
        <button onClick={() => setActiveTab('feed')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium ${activeTab === 'feed' ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'}`}>
          <LayoutList size={20} /> {t('nav_track')}
        </button>
        <button onClick={() => setActiveTab('map')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium ${activeTab === 'map' ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'}`}>
          <Map size={20} /> Map View
        </button>
        <button onClick={onReportClick} className="w-full flex items-center gap-4 px-4 py-3 mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg hover:scale-[1.02] transition">
          <PlusCircle size={20} /> {t('nav_report')}
        </button>
      </div>
    </aside>
  );
};
export default Sidebar;