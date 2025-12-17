import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import { useTranslation } from 'react-i18next';

const Landing = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white dark:bg-slate-950 transition-colors">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center bg-cover bg-center text-center px-4 relative"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")' }}>
        <div className="absolute inset-0 bg-slate-950/80"></div>
        <div className="relative z-10 max-w-4xl text-white">
          <h1 className="text-6xl font-bold mb-6">{t('hero_title')}</h1>
          <p className="text-xl text-gray-300 mb-10">{t('hero_subtitle')}</p>
          <div className="flex gap-4 justify-center">
            <Link to="/auth" className="px-8 py-4 bg-blue-600 rounded-xl font-bold hover:bg-blue-500">{t('btn_get_started')}</Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Landing;