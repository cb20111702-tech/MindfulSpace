import { User, Settings, Bell, Lock, HelpCircle, LogOut, ChevronRight, Globe } from 'lucide-react';
import { authService } from '../lib/auth';
import { toast } from 'sonner';
import { useState } from 'react';
import { LanguageSelector } from './LanguageSelector';
import { languageService } from '../lib/language';

type ProfileViewProps = {
  onLogout: () => void;
  onLanguageChange?: () => void;
};

export function ProfileView({ onLogout, onLanguageChange }: ProfileViewProps) {
  const session = authService.getSession();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(session?.user.name || '');
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);

  const user = session?.user || {
    name: 'Guest',
    email: 'guest@example.com',
    createdAt: new Date().toISOString(),
    isPremium: false,
  };

  const memberSince = new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const handleLogout = () => {
    authService.signOut();
    toast.success(languageService.translate('common.logout'));
    onLogout();
  };

  const handleSaveProfile = () => {
    const result = authService.updateProfile({ name: editName });
    if (result.success) {
      toast.success(languageService.translate('common.save'));
      setIsEditingProfile(false);
    } else {
      toast.error(result.message);
    }
  };

  const handleLanguageSelectorChange = () => {
    setShowLanguageSelector(false);
    if (onLanguageChange) {
      onLanguageChange();
    }
  };

  const currentLang = languageService.getLanguageOption(languageService.getLanguage());

  type SettingsItem = {
    icon: any;
    label: string;
    action: string;
    onClick: () => void;
    suffix?: string;
  };

  type SettingsSection = {
    title: string;
    items: SettingsItem[];
  };

  const settingsSections: SettingsSection[] = [
    {
      title: 'Account',
      items: [
        { icon: User, label: languageService.translate('profile.personalInfo'), action: 'edit-profile', onClick: () => setIsEditingProfile(true) },
        { icon: Bell, label: languageService.translate('profile.notifications'), action: 'notifications', onClick: () => toast.info('Notifications settings coming soon') },
        { icon: Lock, label: languageService.translate('profile.privacy'), action: 'privacy', onClick: () => toast.info('Privacy settings coming soon') },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { 
          icon: Globe, 
          label: languageService.translate('common.language'), 
          action: 'language', 
          onClick: () => setShowLanguageSelector(!showLanguageSelector),
          suffix: `${currentLang?.flag} ${currentLang?.nativeName}`
        },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help Center', action: 'help', onClick: () => toast.info('Help center coming soon') },
        { icon: Settings, label: languageService.translate('common.settings'), action: 'settings', onClick: () => toast.info('Settings coming soon') },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Language Selector Modal */}
      {showLanguageSelector && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{languageService.translate('common.language')}</h3>
                <p className="text-sm text-gray-500 mt-1">Select your preferred language</p>
              </div>
              <button
                onClick={() => setShowLanguageSelector(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>
            <LanguageSelector onLanguageChange={handleLanguageSelectorChange} />
          </div>
        </div>
      )}

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-3xl">
            👤
          </div>
          <div className="flex-1">
            {isEditingProfile ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="bg-white/20 backdrop-blur-sm text-white placeholder-white/60 px-3 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 w-full"
                  placeholder="Your name"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleSaveProfile}
                    className="bg-white text-purple-600 px-4 py-1 rounded-lg text-sm hover:bg-purple-50"
                  >
                    {languageService.translate('common.save')}
                  </button>
                  <button
                    onClick={() => {
                      setIsEditingProfile(false);
                      setEditName(user.name);
                    }}
                    className="bg-white/20 text-white px-4 py-1 rounded-lg text-sm hover:bg-white/30"
                  >
                    {languageService.translate('common.cancel')}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-semibold">{user.name}</h2>
                <p className="text-purple-100">{user.email}</p>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center gap-6 pt-4 border-t border-white/20">
          <div>
            <div className="text-2xl font-bold">7</div>
            <div className="text-sm text-purple-100">Day Streak</div>
          </div>
          <div>
            <div className="text-2xl font-bold">24</div>
            <div className="text-sm text-purple-100">Journal Entries</div>
          </div>
          <div>
            <div className="text-2xl font-bold">12</div>
            <div className="text-sm text-purple-100">Resources Used</div>
          </div>
        </div>
      </div>

      {/* Membership Info */}
      <div className="bg-white rounded-2xl p-6 border border-purple-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">
              {user.isPremium ? 'Premium Plan' : 'Free Plan'}
            </h3>
            <p className="text-sm text-gray-500">Member since {memberSince}</p>
            {user.isPremium && user.premiumUntil && (
              <p className="text-xs text-green-600 mt-1">
                Active until {new Date(user.premiumUntil).toLocaleDateString()}
              </p>
            )}
          </div>
          {!user.isPremium && (
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all text-sm">
              Upgrade to Premium
            </button>
          )}
        </div>
      </div>

      {/* Settings Sections */}
      {settingsSections.map((section, sectionIndex) => (
        <div key={sectionIndex} className="bg-white rounded-2xl overflow-hidden border border-purple-100">
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-100">
            <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
              {section.title}
            </h3>
          </div>
          <div className="divide-y divide-gray-100">
            {section.items.map((item, itemIndex) => {
              const Icon = item.icon;
              return (
                <button
                  key={itemIndex}
                  onClick={item.onClick}
                  className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-900">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.suffix && (
                      <span className="text-sm text-gray-500">{item.suffix}</span>
                    )}
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Crisis Resources */}
      <div className="bg-red-50 rounded-2xl p-6 border border-red-200">
        <h3 className="font-semibold text-gray-900 mb-2">Crisis Resources</h3>
        <p className="text-sm text-gray-700 mb-4">
          If you're in crisis or need immediate help, please reach out:
        </p>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg">
            <span className="text-gray-700">National Suicide Prevention Lifeline</span>
            <span className="font-semibold text-red-600">988</span>
          </div>
          <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg">
            <span className="text-gray-700">Crisis Text Line</span>
            <span className="font-semibold text-red-600">Text HOME to 741741</span>
          </div>
        </div>
      </div>

      {/* Logout */}
      <button 
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 transition-colors"
      >
        <LogOut className="w-5 h-5" />
        {languageService.translate('common.logout')}
      </button>

      {/* Footer */}
      <div className="text-center text-sm text-gray-500 space-y-2 pb-4">
        <div className="flex items-center justify-center gap-4">
          <a href="#" className="hover:text-purple-600">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-purple-600">Terms of Service</a>
        </div>
        <p>© 2026 MindfulSpace. All rights reserved.</p>
        <p className="text-xs">Version 1.0.0</p>
      </div>
    </div>
  );
}