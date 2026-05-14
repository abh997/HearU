import React, { useState } from 'react';

const MentalHealthAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      console.log('Login data:', { email: formData.email, password: formData.password });
      // Add your login API call here
    } else {
      console.log('Register data:', formData);
      // Add your register API call here
    }
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-700 p-5">
      <div className="flex w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl" style={{ minHeight: '650px' }}>
        
        {/* Left Panel - Branding & Features */}
        <div className="flex-1 bg-gradient-to-br from-purple-600 to-indigo-700 p-12 text-white flex flex-col justify-between">
          <div className="text-center">
            <div className="flex justify-center mb-5">
              <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
                <circle cx="25" cy="25" r="23" stroke="#fff" strokeWidth="3" opacity="0.3"/>
                <path d="M25 10 C15 10, 12 20, 12 25 C12 35, 20 40, 25 40 C30 40, 38 35, 38 25 C38 20, 35 10, 25 10" 
                      fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="20" cy="22" r="2" fill="#fff"/>
                <circle cx="30" cy="22" r="2" fill="#fff"/>
                <path d="M18 30 Q25 35, 32 30" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              </svg>
            </div>
            <h1 className="text-4xl font-bold mb-3">MindCare</h1>
            <p className="text-base opacity-90">Your journey to mental wellness starts here</p>
          </div>
          
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <span className="text-3xl flex-shrink-0">🛡️</span>
              <div>
                <h3 className="text-lg font-semibold mb-1">Safe & Confidential</h3>
                <p className="text-sm opacity-85">Your privacy is our priority</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl flex-shrink-0">💚</span>
              <div>
                <h3 className="text-lg font-semibold mb-1">Professional Support</h3>
                <p className="text-sm opacity-85">Connect with licensed therapists</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl flex-shrink-0">🌟</span>
              <div>
                <h3 className="text-lg font-semibold mb-1">24/7 Available</h3>
                <p className="text-sm opacity-85">Support whenever you need it</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Form */}
        <div className="flex-1 p-12 flex items-center justify-center bg-white">
          <div className="w-full max-w-md">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-600 mb-8">
              {isLogin 
                ? 'Sign in to continue your wellness journey' 
                : 'Join our supportive community today'}
            </p>

            <div className="flex flex-col gap-5">
              {!isLogin && (
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-gray-700">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="px-4 py-3.5 text-base border-2 border-gray-200 rounded-xl outline-none transition-all focus:border-purple-600 focus:shadow-lg focus:shadow-purple-100"
                    placeholder="Enter your full name"
                    required={!isLogin}
                  />
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="px-4 py-3.5 text-base border-2 border-gray-200 rounded-xl outline-none transition-all focus:border-purple-600 focus:shadow-lg focus:shadow-purple-100"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="px-4 py-3.5 text-base border-2 border-gray-200 rounded-xl outline-none transition-all focus:border-purple-600 focus:shadow-lg focus:shadow-purple-100"
                  placeholder="Enter your password"
                  required
                />
              </div>

              {!isLogin && (
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-gray-700">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="px-4 py-3.5 text-base border-2 border-gray-200 rounded-xl outline-none transition-all focus:border-purple-600 focus:shadow-lg focus:shadow-purple-100"
                    placeholder="Confirm your password"
                    required={!isLogin}
                  />
                </div>
              )}

              {isLogin && (
                <div className="text-right -mt-2">
                  <button className="text-purple-600 text-sm font-medium hover:underline">
                    Forgot password?
                  </button>
                </div>
              )}

              <button 
                onClick={handleSubmit}
                className="mt-2 px-6 py-4 text-base font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-700 rounded-xl transition-all hover:shadow-xl hover:shadow-purple-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>

              {!isLogin && (
                <p className="text-xs text-gray-600 text-center mt-2">
                  By creating an account, you agree to our{' '}
                  <button className="text-purple-600 font-medium hover:underline">Terms of Service</button> and{' '}
                  <button className="text-purple-600 font-medium hover:underline">Privacy Policy</button>
                </p>
              )}
            </div>

            <div className="relative text-center my-8 border-t border-gray-200">
              <span className="relative -top-3 bg-white px-4 text-sm text-gray-500">or continue with</span>
            </div>

            <div className="flex gap-3 mb-6">
              <button className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center gap-2 transition-all hover:border-purple-600 hover:bg-gray-50">
                <svg width="20" height="20" viewBox="0 0 20 20">
                  <path fill="#4285F4" d="M19.6 10.23c0-.82-.1-1.42-.25-2.05H10v3.72h5.5c-.15.96-.74 2.31-2.04 3.22v2.45h3.16c1.89-1.73 2.98-4.3 2.98-7.34z"/>
                  <path fill="#34A853" d="M13.46 15.13c-.83.59-1.96 1-3.46 1-2.64 0-4.88-1.74-5.68-4.15H1.07v2.52C2.72 17.75 6.09 20 10 20c2.7 0 4.96-.89 6.62-2.42l-3.16-2.45z"/>
                  <path fill="#FBBC05" d="M3.99 10c0-.69.12-1.35.32-1.97V5.51H1.07A9.973 9.973 0 000 10c0 1.61.39 3.14 1.07 4.49l3.24-2.52c-.2-.62-.32-1.28-.32-1.97z"/>
                  <path fill="#EA4335" d="M10 3.88c1.88 0 3.13.81 3.85 1.48l2.84-2.76C14.96.99 12.7 0 10 0 6.09 0 2.72 2.25 1.07 5.51l3.24 2.52C5.12 5.62 7.36 3.88 10 3.88z"/>
                </svg>
                Google
              </button>
              <button className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center gap-2 transition-all hover:border-purple-600 hover:bg-gray-50">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="#1877F2">
                  <path d="M20 10c0-5.523-4.477-10-10-10S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.988C16.343 19.128 20 14.991 20 10z"/>
                </svg>
                Facebook
              </button>
            </div>

            <p className="text-center text-sm text-gray-600">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={toggleForm}
                className="text-purple-600 font-semibold hover:underline"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .flex.w-full.max-w-6xl {
            flex-direction: column;
          }
          .flex-1.bg-gradient-to-br {
            min-height: auto !important;
            padding: 2.5rem 2rem !important;
          }
          .flex-1.p-12 {
            padding: 2.5rem 2rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default MentalHealthAuth;