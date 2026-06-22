'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { name: 'Home', href: '/homepage', icon: 'HomeIcon' },
    { name: 'Marketplace', href: '/tiffin-provider-marketplace', icon: 'ShoppingBagIcon' },
    { name: 'Subscriptions', href: '/menu-subscription-hub', icon: 'CalendarIcon' },
    { name: 'Track Orders', href: '/live-order-tracking', icon: 'TruckIcon' },
  ];

  const userMenuItems = [
    { name: 'Provider Dashboard', href: '/provider-dashboard', icon: 'ChartBarIcon' },
    { name: 'Customer Dashboard', href: '/customer-dashboard', icon: 'UserIcon' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-warm ${className}`}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/homepage" className="flex items-center space-x-3 transition-warm hover:opacity-80">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-warm">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-poppins font-bold text-foreground">
                  TiffinHub
                </h1>
                <p className="text-xs text-muted-foreground font-medium">India</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-card transition-warm"
              >
                <Icon name={item.icon as any} size={18} />
                <span>{item.name}</span>
              </Link>
            ))}
            <Link
              href="/location-services-hub"
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-card transition-warm"
            >
              <Icon name="MapPinIcon" size={18} />
              <span>Location Services</span>
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Desktop User Menu */}
            <div className="hidden lg:flex items-center space-x-2">
              <div className="relative group">
                <button className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-card transition-warm">
                  <Icon name="UserIcon" size={18} />
                  <span>Account</span>
                  <Icon name="ChevronDownIcon" size={16} />
                </button>
                
                {/* Dropdown Menu */}
                <div className="absolute right-0 top-full mt-2 w-56 bg-popover border border-border rounded-lg shadow-brand opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-2">
                    {userMenuItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center space-x-3 px-3 py-2 rounded-md text-sm text-popover-foreground hover:bg-muted transition-warm"
                      >
                        <Icon name={item.icon as any} size={16} />
                        <span>{item.name}</span>
                      </Link>
                    ))}
                    <hr className="my-2 border-border" />
                    <button className="flex items-center space-x-3 px-3 py-2 rounded-md text-sm text-popover-foreground hover:bg-muted transition-warm w-full">
                      <Icon name="Cog6ToothIcon" size={16} />
                      <span>Settings</span>
                    </button>
                    <button className="flex items-center space-x-3 px-3 py-2 rounded-md text-sm text-error hover:bg-muted transition-warm w-full">
                      <Icon name="ArrowRightOnRectangleIcon" size={16} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <Link
              href="/menu-subscription-hub"
              className="hidden sm:inline-flex items-center px-4 py-2 bg-cta hover:bg-cta/90 text-white text-sm font-poppins font-semibold rounded-lg transition-warm shadow-warm hover:shadow-brand"
            >
              Start Subscription
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg text-foreground hover:text-primary hover:bg-card transition-warm"
            >
              <Icon name={isMobileMenuOpen ? "XMarkIcon" : "Bars3Icon"} size={24} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-3 px-3 py-2 rounded-lg text-base font-medium text-foreground hover:text-primary hover:bg-card transition-warm"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Icon name={item.icon as any} size={20} />
                  <span>{item.name}</span>
                </Link>
              ))}
              
              <Link
                href="/location-services-hub"
                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-base font-medium text-foreground hover:text-primary hover:bg-card transition-warm"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Icon name="MapPinIcon" size={20} />
                <span>Location Services</span>
              </Link>
              
              <Link
                href="/authentication-portal"
                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-base font-medium text-foreground hover:text-primary hover:bg-card transition-warm"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Icon name="UserIcon" size={20} />
                <span>Login / Register</span>
              </Link>
              
              <hr className="my-3 border-border" />
              
              {userMenuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-3 px-3 py-2 rounded-lg text-base font-medium text-foreground hover:text-primary hover:bg-card transition-warm"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Icon name={item.icon as any} size={20} />
                  <span>{item.name}</span>
                </Link>
              ))}
              
              <button className="flex items-center space-x-3 px-3 py-2 rounded-lg text-base font-medium text-foreground hover:text-primary hover:bg-card transition-warm w-full">
                <Icon name="Cog6ToothIcon" size={20} />
                <span>Settings</span>
              </button>
              
              <Link
                href="/menu-subscription-hub"
                className="flex items-center justify-center px-4 py-3 mt-4 bg-cta hover:bg-cta/90 text-white text-base font-poppins font-semibold rounded-lg transition-warm shadow-warm"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Start Subscription
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;