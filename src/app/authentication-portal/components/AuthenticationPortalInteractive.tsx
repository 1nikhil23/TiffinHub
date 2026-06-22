'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/common/Header';
import Icon from '@/components/ui/AppIcon';

interface FormData {
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  businessName?: string;
  fssaiLicense?: string;
  userType: 'customer' | 'provider';
  acceptTerms: boolean;
  newsletter: boolean;
}

const AuthenticationPortalInteractive = () => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [userType, setUserType] = useState<'customer' | 'provider'>('customer');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    businessName: '',
    fssaiLicense: '',
    userType: 'customer',
    acceptTerms: false,
    newsletter: false,
  });

  const [formErrors, setFormErrors] = useState<Partial<FormData>>({});

  useEffect(() => {
    setIsHydrated(true);
    setFormData(prev => ({ ...prev, userType }));
  }, [userType]);

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Partial<FormData> = {};

    if (activeTab === 'register') {
      if (!formData.fullName.trim()) errors.fullName = 'Full name is required';
      if (userType === 'provider' && !formData.businessName?.trim()) {
        errors.businessName = 'Business name is required';
      }
      if (!formData.confirmPassword) errors.confirmPassword = 'Please confirm your password';
      if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
      }
      if (!formData.acceptTerms) errors.acceptTerms = 'You must accept the terms and conditions';
    }

    if (!formData.email.trim()) errors.email = 'Email is required';
    if (!formData.email.includes('@')) errors.email = 'Please enter a valid email';
    if (!formData.password) errors.password = 'Password is required';
    if (formData.password.length < 6) errors.password = 'Password must be at least 6 characters';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Redirect based on user type
      if (userType === 'customer') {
        window.location.href = '/customer-dashboard';
      } else {
        window.location.href = '/provider-dashboard';
      }
    }, 2000);
  };

  const handleSocialLogin = (provider: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Handle social login
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
                Welcome to <span className="text-primary">TiffinHub</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join thousands of food lovers and trusted providers in India's largest tiffin service platform
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Left Side - User Type Selection & Benefits */}
              <div className="space-y-8">
                {/* User Type Selection */}
                <div className="bg-card rounded-xl p-6 shadow-warm border border-border">
                  <h2 className="text-2xl font-poppins font-bold text-foreground mb-6">
                    Choose Your Journey
                  </h2>
                  
                  <div className="space-y-4">
                    <button
                      onClick={() => setUserType('customer')}
                      className={`w-full p-4 rounded-xl border-2 transition-all ${
                        userType === 'customer' ?'border-primary bg-primary/10' :'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          userType === 'customer' ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
                        }`}>
                          <Icon name="UserIcon" size={24} />
                        </div>
                        <div className="text-left flex-1">
                          <h3 className="font-semibold text-foreground mb-1">I'm a Customer</h3>
                          <p className="text-sm text-muted-foreground">
                            Looking for delicious homemade meals and tiffin services
                          </p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="text-xs bg-success/20 text-success px-2 py-1 rounded">Fresh Meals</span>
                            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">Daily Delivery</span>
                          </div>
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => setUserType('provider')}
                      className={`w-full p-4 rounded-xl border-2 transition-all ${
                        userType === 'provider' ?'border-secondary bg-secondary/10' :'border-border hover:border-secondary/50'
                      }`}
                    >
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          userType === 'provider' ? 'bg-secondary text-white' : 'bg-muted text-muted-foreground'
                        }`}>
                          <Icon name="HomeIcon" size={24} />
                        </div>
                        <div className="text-left flex-1">
                          <h3 className="font-semibold text-foreground mb-1">I'm a Provider</h3>
                          <p className="text-sm text-muted-foreground">
                            Want to share my cooking skills and start a tiffin business
                          </p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">Earn Money</span>
                            <span className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded">Flexible Hours</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Benefits Section */}
                <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-6 border border-primary/20">
                  <h3 className="font-poppins font-bold text-foreground mb-4">
                    {userType === 'customer' ? 'Customer Benefits' : 'Provider Benefits'}
                  </h3>
                  
                  {userType === 'customer' ? (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Icon name="CheckCircleIcon" size={20} className="text-success" />
                        <span className="text-foreground">Fresh, homemade meals daily</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="CheckCircleIcon" size={20} className="text-success" />
                        <span className="text-foreground">Subscription-based convenience</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="CheckCircleIcon" size={20} className="text-success" />
                        <span className="text-foreground">Real-time order tracking</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="CheckCircleIcon" size={20} className="text-success" />
                        <span className="text-foreground">Multiple payment options</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Icon name="CheckCircleIcon" size={20} className="text-success" />
                        <span className="text-foreground">Earn ₹15,000 - ₹50,000/month</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="CheckCircleIcon" size={20} className="text-success" />
                        <span className="text-foreground">Work from home flexibility</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="CheckCircleIcon" size={20} className="text-success" />
                        <span className="text-foreground">Marketing & customer support</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="CheckCircleIcon" size={20} className="text-success" />
                        <span className="text-foreground">Quick payments & analytics</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side - Authentication Form */}
              <div className="bg-card rounded-xl shadow-warm border border-border p-8">
                {/* Form Tabs */}
                <div className="flex bg-muted rounded-lg p-1 mb-8">
                  <button
                    onClick={() => setActiveTab('login')}
                    className={`flex-1 py-2 px-4 rounded-md font-medium transition-warm ${
                      activeTab === 'login' ?'bg-primary text-white shadow-warm' :'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => setActiveTab('register')}
                    className={`flex-1 py-2 px-4 rounded-md font-medium transition-warm ${
                      activeTab === 'register' ?'bg-primary text-white shadow-warm' :'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Register
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Registration Fields */}
                  {activeTab === 'register' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => handleInputChange('fullName', e.target.value)}
                          className={`w-full px-4 py-3 rounded-lg border transition-warm focus:outline-none focus:ring-2 ${
                            formErrors.fullName
                              ? 'border-error focus:ring-error/20' :'border-border focus:border-primary focus:ring-primary/20'
                          }`}
                          placeholder="Enter your full name"
                        />
                        {formErrors.fullName && (
                          <p className="mt-1 text-sm text-error">{formErrors.fullName}</p>
                        )}
                      </div>

                      {userType === 'provider' && (
                        <>
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                              Business Name *
                            </label>
                            <input
                              type="text"
                              value={formData.businessName || ''}
                              onChange={(e) => handleInputChange('businessName', e.target.value)}
                              className={`w-full px-4 py-3 rounded-lg border transition-warm focus:outline-none focus:ring-2 ${
                                formErrors.businessName
                                  ? 'border-error focus:ring-error/20' :'border-border focus:border-primary focus:ring-primary/20'
                              }`}
                              placeholder="Your tiffin service name"
                            />
                            {formErrors.businessName && (
                              <p className="mt-1 text-sm text-error">{formErrors.businessName}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                              FSSAI License (Optional)
                            </label>
                            <input
                              type="text"
                              value={formData.fssaiLicense || ''}
                              onChange={(e) => handleInputChange('fssaiLicense', e.target.value)}
                              className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-warm"
                              placeholder="FSSAI Registration Number"
                            />
                            <p className="mt-1 text-xs text-muted-foreground">
                              Required for food business. Can be added later.
                            </p>
                          </div>
                        </>
                      )}
                    </>
                  )}

                  {/* Common Fields */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border transition-warm focus:outline-none focus:ring-2 ${
                        formErrors.email
                          ? 'border-error focus:ring-error/20' :'border-border focus:border-primary focus:ring-primary/20'
                      }`}
                      placeholder="your.email@example.com"
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-sm text-error">{formErrors.email}</p>
                    )}
                  </div>

                  {activeTab === 'register' && (
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-warm"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className={`w-full px-4 py-3 pr-12 rounded-lg border transition-warm focus:outline-none focus:ring-2 ${
                          formErrors.password
                            ? 'border-error focus:ring-error/20' :'border-border focus:border-primary focus:ring-primary/20'
                        }`}
                        placeholder="Create a strong password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-warm"
                      >
                        <Icon name={showPassword ? 'EyeSlashIcon' : 'EyeIcon'} size={20} />
                      </button>
                    </div>
                    {formErrors.password && (
                      <p className="mt-1 text-sm text-error">{formErrors.password}</p>
                    )}
                  </div>

                  {activeTab === 'register' && (
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Confirm Password *
                      </label>
                      <div className="relative">
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                          className={`w-full px-4 py-3 pr-12 rounded-lg border transition-warm focus:outline-none focus:ring-2 ${
                            formErrors.confirmPassword
                              ? 'border-error focus:ring-error/20' :'border-border focus:border-primary focus:ring-primary/20'
                          }`}
                          placeholder="Confirm your password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-warm"
                        >
                          <Icon name={showConfirmPassword ? 'EyeSlashIcon' : 'EyeIcon'} size={20} />
                        </button>
                      </div>
                      {formErrors.confirmPassword && (
                        <p className="mt-1 text-sm text-error">{formErrors.confirmPassword}</p>
                      )}
                    </div>
                  )}

                  {/* Terms & Newsletter for Registration */}
                  {activeTab === 'register' && (
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          id="acceptTerms"
                          checked={formData.acceptTerms}
                          onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                          className="mt-1 w-4 h-4 text-primary border-border rounded focus:ring-primary"
                        />
                        <label htmlFor="acceptTerms" className="text-sm text-foreground">
                          I accept the{' '}
                          <Link href="/terms" className="text-primary hover:underline">
                            Terms & Conditions
                          </Link>{' '}
                          and{' '}
                          <Link href="/privacy" className="text-primary hover:underline">
                            Privacy Policy
                          </Link>{' '}
                          *
                        </label>
                      </div>
                      {formErrors.acceptTerms && (
                        <p className="text-sm text-error">{formErrors.acceptTerms}</p>
                      )}

                      <div className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          id="newsletter"
                          checked={formData.newsletter}
                          onChange={(e) => handleInputChange('newsletter', e.target.value)}
                          className="mt-1 w-4 h-4 text-primary border-border rounded focus:ring-primary"
                        />
                        <label htmlFor="newsletter" className="text-sm text-muted-foreground">
                          Subscribe to our newsletter for updates, offers, and cooking tips
                        </label>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-3 px-4 rounded-lg font-poppins font-semibold transition-warm ${
                      userType === 'customer' ?'bg-primary hover:bg-primary/90 text-white' :'bg-secondary hover:bg-secondary/90 text-white'
                    } disabled:opacity-50 disabled:cursor-not-allowed shadow-warm`}
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Please wait...</span>
                      </div>
                    ) : (
                      activeTab === 'login' ? 'Sign In' : 'Create Account'
                    )}
                  </button>

                  {/* Social Login */}
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-card text-muted-foreground">Or continue with</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleSocialLogin('google')}
                      className="flex items-center justify-center px-4 py-3 border border-border rounded-lg hover:bg-muted transition-warm"
                    >
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      <span className="text-sm text-foreground">Google</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSocialLogin('phone')}
                      className="flex items-center justify-center px-4 py-3 border border-border rounded-lg hover:bg-muted transition-warm"
                    >
                      <Icon name="DevicePhoneMobileIcon" size={20} className="mr-2 text-muted-foreground" />
                      <span className="text-sm text-foreground">Phone</span>
                    </button>
                  </div>

                  {/* Additional Links */}
                  {activeTab === 'login' && (
                    <div className="text-center">
                      <Link
                        href="/forgot-password"
                        className="text-sm text-primary hover:underline"
                      >
                        Forgot your password?
                      </Link>
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 bg-card rounded-xl p-8 border border-border">
              <h3 className="text-xl font-poppins font-bold text-center text-foreground mb-8">
                Trusted by 50,000+ Users Across India
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon name="ShieldCheckIcon" size={24} className="text-success" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">Secure & Safe</h4>
                  <p className="text-sm text-muted-foreground">Bank-level security for all transactions</p>
                </div>

                <div>
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon name="ClockIcon" size={24} className="text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">24/7 Support</h4>
                  <p className="text-sm text-muted-foreground">Round-the-clock customer assistance</p>
                </div>

                <div>
                  <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon name="StarIcon" size={24} className="text-secondary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">Quality Assured</h4>
                  <p className="text-sm text-muted-foreground">FSSAI certified food providers</p>
                </div>

                <div>
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon name="TruckIcon" size={24} className="text-accent" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">Fast Delivery</h4>
                  <p className="text-sm text-muted-foreground">On-time delivery guaranteed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AuthenticationPortalInteractive;