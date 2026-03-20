import { useState } from 'react';
import { Globe, Check } from 'lucide-react';
import { languageService, languages, type Language } from '../lib/language';
import { toast } from 'sonner';

type LanguageSelectorProps = {
  onLanguageChange?: () => void;
};

export function LanguageSelector({ onLanguageChange }: LanguageSelectorProps) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(languageService.getLanguage());

  const handleLanguageChange = (language: Language) => {
    languageService.setLanguage(language);
    setCurrentLanguage(language);
    
    const langOption = languages.find(l => l.code === language);
    toast.success(`Language changed to ${langOption?.nativeName}`);
    
    // Small delay to let the toast show before closing modal
    setTimeout(() => {
      if (onLanguageChange) {
        onLanguageChange();
      }
    }, 300);
  };

  return (
    <div className="space-y-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => handleLanguageChange(lang.code)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            currentLanguage === lang.code 
              ? 'bg-purple-100 border-2 border-purple-500 shadow-sm' 
              : 'border-2 border-gray-200 hover:border-purple-300 hover:bg-purple-50'
          }`}
        >
          <span className="text-2xl">{lang.flag}</span>
          <div className="flex-1 text-left">
            <div className={`font-medium ${currentLanguage === lang.code ? 'text-purple-900' : 'text-gray-900'}`}>
              {lang.nativeName}
            </div>
            <div className="text-xs text-gray-500">{lang.name}</div>
          </div>
          {currentLanguage === lang.code && (
            <div className="bg-purple-600 rounded-full p-1">
              <Check className="w-4 h-4 text-white" />
            </div>
          )}
        </button>
      ))}
    </div>
  );
}