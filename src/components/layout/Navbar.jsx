import React from 'react';
import { Bell, User, Globe, Moon, Sun, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../services/firebase';

const Navbar = () => {
  const { currentUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { t, i18n } = useTranslation();
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/auth');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 z-50 px-6 flex items-center justify-between transition-colors">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">F</div>
        <span className="text-xl font-bold text-slate-900 dark:text-white">{t('app_name')}</span>
      </Link>
      
      <div className="flex items-center gap-4">
        {/* Language */}
        <div className="flex items-center gap-1 bg-gray-100 dark:bg-slate-800 px-3 py-1 rounded-full">
          <Globe size={14} className="text-gray-500 dark:text-gray-400" />
          <select onChange={(e) => i18n.changeLanguage(e.target.value)} className="bg-transparent text-xs text-slate-900 dark:text-white outline-none cursor-pointer">
            <option value="en">EN</option>
            <option value="fr">FR</option>
            <option value="yo">YO</option>
            <option value="ha">HA</option>
            <option value="ig">IG</option>
          </select>
        </div>

        {/* Theme Toggle */}
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition">
          {theme === 'dark' ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
        </button>

        {currentUser ? (
          <div className="relative">
            <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                {currentUser.email[0].toUpperCase()}
              </div>
              <ChevronDown size={14} className="text-gray-500" />
            </button>
            
            {/* Profile Dropdown */}
            {isProfileOpen && (
              <div className="absolute right-0 top-12 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-200 dark:border-slate-700 py-2">
                <div className="px-4 py-2 border-b border-gray-100 dark:border-slate-700">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">User</p>
                  <p className="text-xs text-gray-500 truncate">{currentUser.email}</p>
                </div>
                <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-50 dark:hover:bg-slate-700">
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/auth" className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-500">
            {t('btn_login')}
          </Link>
        )}
      </div>
    </nav>
  );
};
export default Navbar;