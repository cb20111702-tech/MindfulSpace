import { useState } from 'react';
import { Home, MessageCircle, BookOpen, Compass, Crown, User, Globe, ChevronDown } from 'lucide-react';
import { HomeView } from './HomeView';
import { ChatView } from './ChatView';
import { JournalView } from './JournalView';
import { ExploreView } from './ExploreView';
import { PremiumView } from './PremiumView';
import { ProfileView } from './ProfileView';
import { LanguageSelector } from './LanguageSelector';
import { authService } from '../lib/auth';
import { languageService, type Language } from '../lib/language';

export type View = 'home' | 'chat' | 'journal' | 'explore' | 'premium' | 'profile';

type DashboardProps = {
  onLogout: () => void;
};

export function Dashboard({ onLogout }: DashboardProps) {
  const [currentView, setCurrentView] = useState<View>('home');
  const [currentLanguage, setCurrentLanguage] = useState<Language>(languageService.getLanguage());
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const session = authService.getSession();
  const currentLang = languageService.getLanguageOption(currentLanguage);

  const handleLanguageChange = () => {
    setCurrentLanguage(languageService.getLanguage());
  };

  const handleLanguageModalChange = () => {
    setShowLanguageModal(false);
    handleLanguageChange();
  };

  const navItems = [
    { id: 'home' as View, icon: Home, label: languageService.translate('nav.home', currentLanguage) },
    { id: 'chat' as View, icon: MessageCircle, label: languageService.translate('nav.support', currentLanguage) },
    { id: 'journal' as View, icon: BookOpen, label: languageService.translate('nav.journal', currentLanguage) },
    { id: 'explore' as View, icon: Compass, label: languageService.translate('nav.explore', currentLanguage) },
    { id: 'premium' as View, icon: Crown, label: languageService.translate('nav.premium', currentLanguage) },
    { id: 'profile' as View, icon: User, label: languageService.translate('nav.profile', currentLanguage) },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView key={currentLanguage} />;
      case 'chat':
        return <ChatView key={currentLanguage} />;
      case 'journal':
        return <JournalView key={currentLanguage} />;
      case 'explore':
        return <ExploreView key={currentLanguage} />;
      case 'premium':
        return <PremiumView onViewChange={setCurrentView} key={currentLanguage} />;
      case 'profile':
        return <ProfileView onLogout={onLogout} onLanguageChange={handleLanguageChange} key={currentLanguage} />;
      default:
        return <HomeView key={currentLanguage} />;
    }
  };

  return (
    <div className="size-full flex flex-col bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Language Selector Modal */}
      {showLanguageModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{languageService.translate('common.language', currentLanguage)}</h3>
                <p className="text-sm text-gray-500 mt-1">Select your preferred language</p>
              </div>
              <button
                onClick={() => setShowLanguageModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>
            <LanguageSelector onLanguageChange={handleLanguageModalChange} />
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-purple-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xl">✨</span>
            </div>
            <div>
              <h1 className="font-semibold text-gray-900">MindfulSpace</h1>
              <p className="text-xs text-gray-500">{languageService.translate('common.welcome', currentLanguage)}, {session?.user.name || 'User'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Language Indicator - Clickable */}
            <button 
              onClick={() => setShowLanguageModal(true)}
              className="flex items-center gap-2 bg-purple-50 px-3 py-1.5 rounded-full hover:bg-purple-100 transition-colors cursor-pointer group"
            >
              <Globe className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-700">{currentLang?.flag} {currentLang?.nativeName}</span>
              <ChevronDown className="w-3 h-3 text-purple-600 group-hover:translate-y-0.5 transition-transform" />
            </button>
            {session?.user.isPremium && (
              <div className="flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 px-3 py-1.5 rounded-full">
                <Crown className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-medium text-amber-700">Premium</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          {renderView()}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white/90 backdrop-blur-sm border-t border-purple-100 px-4 py-3">
        <div className="max-w-7xl mx-auto flex justify-around items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                  isActive
                    ? 'text-purple-600 bg-purple-50'
                    : 'text-gray-500 hover:text-purple-500 hover:bg-purple-50/50'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}