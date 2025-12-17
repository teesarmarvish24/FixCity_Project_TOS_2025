import React, { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Loader } from 'lucide-react';
import { locationData } from '../data/locations'; // Importing hardcoded data

const Auth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedLGA, setSelectedLGA] = useState('');
  const [selectedStreet, setSelectedStreet] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) await signInWithEmailAndPassword(auth, email, password);
      else await createUserWithEmailAndPassword(auth, email, password);
      navigate('/dashboard');
    } catch (err) {
      alert("Error: " + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-slate-950 font-sans">
      <div className="hidden lg:flex lg:w-1/2 bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")' }}></div>
      
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 bg-white dark:bg-slate-950 transition-colors">
        <Link to="/" className="text-gray-500 mb-6 flex items-center gap-2"><ArrowLeft size={16}/> Back</Link>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">{isLogin ? "Welcome" : "Join FixCity"}</h2>
        
        <form onSubmit={handleAuth} className="space-y-4 max-w-md w-full">
          <input className="w-full p-3 border rounded-lg bg-transparent text-slate-900 dark:text-white dark:border-slate-700" placeholder="Email" onChange={e => setEmail(e.target.value)} />
          <input className="w-full p-3 border rounded-lg bg-transparent text-slate-900 dark:text-white dark:border-slate-700" type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
          
          {/* LGA & Street - Only for Signup */}
          {!isLogin && (
            <>
              <select className="w-full p-3 border rounded-lg bg-transparent text-slate-900 dark:text-white dark:border-slate-700" onChange={e => setSelectedLGA(e.target.value)}>
                <option value="">Select LGA</option>
                {Object.keys(locationData).map(lga => <option key={lga} value={lga}>{lga}</option>)}
              </select>
              
              {selectedLGA && (
                <select className="w-full p-3 border rounded-lg bg-transparent text-slate-900 dark:text-white dark:border-slate-700" onChange={e => setSelectedStreet(e.target.value)}>
                  <option value="">Select Street</option>
                  {locationData[selectedLGA].map(street => <option key={street} value={street}>{street}</option>)}
                </select>
              )}
            </>
          )}

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold flex justify-center">
            {loading ? <Loader className="animate-spin"/> : (isLogin ? "Login" : "Sign Up")}
          </button>
        </form>
        
        <p className="mt-4 text-center text-gray-500 cursor-pointer" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Create Account" : "Login instead"}
        </p>
      </div>
    </div>
  );
};
export default Auth;