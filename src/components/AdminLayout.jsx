
import React from 'react';
import { Navigate, useLocation, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Loader2, LayoutDashboard, Settings, LogOut, ChevronLeft, ChevronRight, Map, Briefcase, FileText, Image as ImageIcon, Globe, MessageSquare, KeyRound, Users, Flag, Building, Tag, Bus, Train, Ticket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const AdminLayout = ({ children }) => {
  const { user, loading, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [isSidebarMinimized, setIsSidebarMinimized] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getActiveTabFromQuery = () => new URLSearchParams(location.search).get('tab') || 'destinations';
  const activeTab = getActiveTabFromQuery();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const menuItems = [
    { key: 'destinations', label: 'Destinations', icon: Map },
    { key: 'districts', label: 'Districts', icon: Flag },
    { key: 'cities', label: 'Cities', icon: Building },
    { key: 'services', label: 'Services', icon: Users },
    { key: 'service_categories', label: 'Service Categories', icon: Briefcase },
    { key: 'service_subcategories', label: 'Service Subcategories', icon: Briefcase },
    { key: 'bus_schedules', label: 'Bus Schedules', icon: Bus },
    { key: 'bus_types', label: 'Bus Types', icon: Ticket },
    { key: 'train_schedules', label: 'Train Schedules', icon: Train },
    { key: 'train_types', label: 'Train Types', icon: Ticket },
    { key: 'blog_posts', label: 'Blog Posts', icon: FileText },
    { key: 'blog_categories', label: 'Blog Categories', icon: Tag },
    { key: 'banners', label: 'Banners', icon: ImageIcon },
    { key: 'translations', label: 'Translations', icon: Globe },
    { key: 'contact_submissions', label: 'Contact Submissions', icon: MessageSquare },
    { key: 'site_settings', label: 'Site Settings', icon: Settings },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100 dark:bg-slate-900">
        <Loader2 className="h-12 w-12 animate-spin text-green-600" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 dark:border-slate-700">
        <Link to="/" className="flex items-center gap-2">
          <LayoutDashboard className="h-8 w-8 text-green-600" />
          {!isSidebarMinimized && <span className="text-xl font-bold">Admin Panel</span>}
        </Link>
      </div>
      <nav className="flex-grow p-2 space-y-1 overflow-y-auto">
        {menuItems.map(item => (
          <Link
            key={item.key}
            to={`/admin?tab=${item.key}`}
            onClick={() => isMobileMenuOpen && setIsMobileMenuOpen(false)}
            className={`flex items-center p-2 rounded-lg transition-colors ${activeTab === item.key ? 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300' : 'hover:bg-gray-100 dark:hover:bg-slate-700'}`}
          >
            <item.icon className="h-5 w-5" />
            {!isSidebarMinimized && <span className="ml-3">{item.label}</span>}
          </Link>
        ))}
      </nav>
      <div className="p-2 border-t border-gray-200 dark:border-slate-700">
        <Button
          onClick={handleSignOut}
          variant="ghost"
          className="w-full justify-start text-red-500 hover:bg-red-50 dark:hover:bg-red-900/50 hover:text-red-600"
        >
          <LogOut className="h-5 w-5" />
          {!isSidebarMinimized && <span className="ml-3">Sign Out</span>}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-slate-950 text-gray-800 dark:text-gray-200">
      {/* Desktop Sidebar */}
      <aside className={`bg-white dark:bg-slate-800 hidden lg:flex flex-col transition-all duration-300 ${isSidebarMinimized ? 'w-20' : 'w-64'}`}>
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-slate-800 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 lg:hidden`}>
        {sidebarContent}
      </div>
      {isMobileMenuOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>}

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white dark:bg-slate-800 shadow-sm p-4 flex justify-between items-center">
          <div className="flex items-center">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <LayoutDashboard className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden lg:inline-flex" onClick={() => setIsSidebarMinimized(!isSidebarMinimized)}>
              {isSidebarMinimized ? <ChevronRight className="h-6 w-6" /> : <ChevronLeft className="h-6 w-6" />}
            </Button>
            <h1 className="text-xl font-semibold ml-2 capitalize">{getActiveTabFromQuery().replace(/_/g, ' ')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-sm">
              Welcome, <span className="font-semibold">{user.email}</span>
            </span>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
