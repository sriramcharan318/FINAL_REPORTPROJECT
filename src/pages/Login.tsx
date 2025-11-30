import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
// Use shared project's hero image from parent to keep duplicate projects in sync
import indianHome from '../assets/images/indian_middle_class_home.png';
import { Eye, EyeOff, User, Building, Shield, ArrowRight } from 'lucide-react';
const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'buyer'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [savedAccounts, setSavedAccounts] = useState<{email:string,password:string, role?:string}[]>([]);
  const navigate = useNavigate();

  const roles = [
    { value: 'buyer', label: 'Buyer', icon: User, color: 'blue' },
    { value: 'seller', label: 'Seller', icon: Building, color: 'green' },
    { value: 'admin', label: 'Admin', icon: Shield, color: 'purple' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Simulate API call / validation — allow saved accounts
    setTimeout(() => {
      const stored = savedAccounts && savedAccounts.length ? savedAccounts : [{ email: 'charanmaddala1@gmail.com', password: 'charan123' }];
      const match = stored.find((a) => a.email === formData.email && a.password === formData.password);
      if (match) {
        setIsLoading(false);
        // Store user data in localStorage (in real app, use proper auth)
        localStorage.setItem('user', JSON.stringify({
          email: formData.email,
          role: formData.role,
          isAuthenticated: true
        }));
      
      // Redirect based on role
      switch (formData.role) {
        case 'admin':
          navigate('/admin/dashboard');
          break;
        case 'seller':
          navigate('/seller/dashboard');
          break;
        default:
          navigate('/');
      }
      } else {
        setIsLoading(false);
        setError('Invalid email or password — please use the saved account credentials.');
      }
    }, 800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  // Password strength helper
  const getPasswordFeedback = (password: string) => {
    const suggestions: string[] = [];
    let score = 0;

    if (password.length >= 8) {
      score += 1;
    } else {
      suggestions.push('Use at least 8 characters');
    }
    if (password.length >= 12) {
      score += 1;
    }
    if (/[a-z]/.test(password)) score += 1;
    else suggestions.push('Add lowercase letters');
    if (/[A-Z]/.test(password)) score += 1;
    else suggestions.push('Add uppercase letters');
    if (/\d/.test(password)) score += 1;
    else suggestions.push('Include numbers');
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    else suggestions.push('Use special characters (e.g., !@#$%^&)');

    score = Math.max(0, Math.min(6, score));

    let label = 'Weak';
    let color = 'bg-red-500';
    if (score >= 5) {
      label = 'Strong';
      color = 'bg-green-500';
    } else if (score >= 3) {
      label = 'Medium';
      color = 'bg-yellow-400';
    }

    return { score, label, suggestions, color } as const;
  };

  const selectedRole = roles.find(role => role.value === formData.role);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('savedAccounts') || '[]');
      if (!saved || !Array.isArray(saved) || saved.length === 0) {
        const defaultSaved = [{ email: 'charanmaddala1@gmail.com', password: 'charan123', role: 'buyer' }];
        localStorage.setItem('savedAccounts', JSON.stringify(defaultSaved));
        setSavedAccounts(defaultSaved);
      } else {
        setSavedAccounts(saved);
      }
    } catch {
      const defaultSaved = [{ email: 'charanmaddala1@gmail.com', password: 'charan123', role: 'buyer' }];
      localStorage.setItem('savedAccounts', JSON.stringify(defaultSaved));
      setSavedAccounts(defaultSaved);
    }
  }, []);

  return (
    <div
      className="relative min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `url(${indianHome})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-md w-full space-y-8"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto h-16 w-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center mb-4"
            >
              {selectedRole && <selectedRole.icon size={32} className="text-white" />}
            </motion.div>
            <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
            <p className="mt-2 text-gray-600">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Your Role
              </label>
              <div className="grid grid-cols-3 gap-3">
                {roles.map((role) => {
                  const Icon = role.icon;
                  return (
                    <motion.label
                      key={role.value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`relative flex flex-col items-center p-3 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                        formData.role === role.value
                          ? `border-${role.color}-500 bg-${role.color}-50`
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={role.value}
                        checked={formData.role === role.value}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <Icon 
                        size={20} 
                        className={`mb-1 ${
                          formData.role === role.value 
                            ? `text-${role.color}-600` 
                            : 'text-gray-500'
                        }`} 
                      />
                      <span className={`text-xs font-medium ${
                        formData.role === role.value 
                          ? `text-${role.color}-700` 
                          : 'text-gray-600'
                      }`}>
                        {role.label}
                      </span>
                    </motion.label>
                  );
                })}
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                placeholder="Enter your email"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
                <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
                {/* Password Strength */}
                <div className="mt-3">
                  {formData.password && (
                    (() => {
                      const feedback = getPasswordFeedback(formData.password);
                      const pct = Math.round((feedback.score / 6) * 100);
                      return (
                        <div>
                          <div className="h-2 bg-gray-200 rounded overflow-hidden">
                            <div
                              className={`${feedback.color} h-full rounded`}
                              style={{ width: `${pct}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between mt-1">
                            <small className="text-xs text-gray-500">{feedback.label}</small>
                            <small className="text-xs text-gray-500">{pct}%</small>
                          </div>
                          {feedback.suggestions.length > 0 && (
                            <ul className="mt-2 text-xs text-gray-700 list-disc list-inside space-y-1">
                              {feedback.suggestions.map((s, i) => (
                                <li key={i}>{s}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })()
                  )}
                </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-blue-600 hover:text-blue-500 font-medium"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-green-700 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={20} />
                </>
              )}
            </motion.button>
          </form>

            {/* Error message */}
            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}

            {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="text-blue-600 hover:text-blue-500 font-medium"
              >
                Sign up here
              </Link>
            </p>
          </div>
        </div>

        {/* Saved Account */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Saved Account</h3>
          <div className="space-y-2 text-sm">
            {savedAccounts.map((acct, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div>
                  <div className="text-gray-600">Email:</div>
                  <div className="font-mono">{acct.email}</div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className="text-gray-600">Password:</div>
                    <div className="font-mono">••••••••</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, email: acct.email, password: acct.password, role: acct.role || formData.role })}
                    className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors"
                  >
                    Use
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;