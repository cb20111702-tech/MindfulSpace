// Language service for MindfulSpace
export type Language = 'en' | 'es' | 'fr' | 'de' | 'hi' | 'zh' | 'ja' | 'pt' | 'ar';

export type LanguageOption = {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
};

export const languages: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
];

type Translations = {
  [key: string]: {
    [key in Language]: string;
  };
};

const translations: Translations = {
  // Navigation
  'nav.home': {
    en: 'Home',
    es: 'Inicio',
    fr: 'Accueil',
    de: 'Startseite',
    hi: 'होम',
    zh: '首页',
    ja: 'ホーム',
    pt: 'Início',
    ar: 'الرئيسية',
  },
  'nav.support': {
    en: 'Support',
    es: 'Apoyo',
    fr: 'Soutien',
    de: 'Unterstützung',
    hi: 'सहायता',
    zh: '支持',
    ja: 'サポート',
    pt: 'Suporte',
    ar: 'الدعم',
  },
  'nav.journal': {
    en: 'Journal',
    es: 'Diario',
    fr: 'Journal',
    de: 'Tagebuch',
    hi: 'जर्नल',
    zh: '日记',
    ja: '日記',
    pt: 'Diário',
    ar: 'اليومية',
  },
  'nav.explore': {
    en: 'Explore',
    es: 'Explorar',
    fr: 'Explorer',
    de: 'Entdecken',
    hi: 'अन्वेषण करें',
    zh: '探索',
    ja: '探索',
    pt: 'Explorar',
    ar: 'استكشف',
  },
  'nav.premium': {
    en: 'Premium',
    es: 'Premium',
    fr: 'Premium',
    de: 'Premium',
    hi: 'प्रीमियम',
    zh: '高级',
    ja: 'プレミアム',
    pt: 'Premium',
    ar: 'بريميوم',
  },
  'nav.profile': {
    en: 'Profile',
    es: 'Perfil',
    fr: 'Profil',
    de: 'Profil',
    hi: 'प्रोफ़ाइल',
    zh: '个人资料',
    ja: 'プロフィール',
    pt: 'Perfil',
    ar: 'الملف الشخصي',
  },

  // Greetings
  'greeting.morning': {
    en: 'Good Morning',
    es: 'Buenos Días',
    fr: 'Bonjour',
    de: 'Guten Morgen',
    hi: 'सुप्रभात',
    zh: '早上好',
    ja: 'おはようございます',
    pt: 'Bom Dia',
    ar: 'صباح الخير',
  },
  'greeting.afternoon': {
    en: 'Good Afternoon',
    es: 'Buenas Tardes',
    fr: 'Bon Après-midi',
    de: 'Guten Tag',
    hi: 'नमस्ते',
    zh: '下午好',
    ja: 'こんにちは',
    pt: 'Boa Tarde',
    ar: 'مساء الخير',
  },
  'greeting.evening': {
    en: 'Good Evening',
    es: 'Buenas Noches',
    fr: 'Bonsoir',
    de: 'Guten Abend',
    hi: 'शुभ संध्या',
    zh: '晚上好',
    ja: 'こんばんは',
    pt: 'Boa Noite',
    ar: 'مساء الخير',
  },

  // Common
  'common.welcome': {
    en: 'Welcome',
    es: 'Bienvenido',
    fr: 'Bienvenue',
    de: 'Willkommen',
    hi: 'स्वागत है',
    zh: '欢迎',
    ja: 'ようこそ',
    pt: 'Bem-vindo',
    ar: 'مرحبا',
  },
  'common.logout': {
    en: 'Log Out',
    es: 'Cerrar Sesión',
    fr: 'Se Déconnecter',
    de: 'Abmelden',
    hi: 'लॉग आउट',
    zh: '登出',
    ja: 'ログアウト',
    pt: 'Sair',
    ar: 'تسجيل الخروج',
  },
  'common.save': {
    en: 'Save',
    es: 'Guardar',
    fr: 'Enregistrer',
    de: 'Speichern',
    hi: 'सहेजें',
    zh: '保存',
    ja: '保存',
    pt: 'Salvar',
    ar: 'حفظ',
  },
  'common.cancel': {
    en: 'Cancel',
    es: 'Cancelar',
    fr: 'Annuler',
    de: 'Abbrechen',
    hi: 'रद्द करें',
    zh: '取消',
    ja: 'キャンセル',
    pt: 'Cancelar',
    ar: 'إلغاء',
  },
  'common.settings': {
    en: 'Settings',
    es: 'Configuración',
    fr: 'Paramètres',
    de: 'Einstellungen',
    hi: 'सेटिंग्स',
    zh: '设置',
    ja: '設定',
    pt: 'Configurações',
    ar: 'الإعدادات',
  },
  'common.language': {
    en: 'Language',
    es: 'Idioma',
    fr: 'Langue',
    de: 'Sprache',
    hi: 'भाषा',
    zh: '语言',
    ja: '言語',
    pt: 'Idioma',
    ar: 'اللغة',
  },

  // Mood Check
  'mood.question': {
    en: 'How are you feeling today?',
    es: '¿Cómo te sientes hoy?',
    fr: 'Comment vous sentez-vous aujourd\'hui?',
    de: 'Wie fühlst du dich heute?',
    hi: 'आज आप कैसा महसूस कर रहे हैं?',
    zh: '你今天感觉怎么样？',
    ja: '今日の気分はいかがですか？',
    pt: 'Como você está se sentindo hoje?',
    ar: 'كيف تشعر اليوم؟',
  },
  'mood.submit': {
    en: 'Log Mood',
    es: 'Registrar Ánimo',
    fr: 'Enregistrer l\'Humeur',
    de: 'Stimmung Erfassen',
    hi: 'मूड दर्ज करें',
    zh: '记录心情',
    ja: '気分を記録',
    pt: 'Registrar Humor',
    ar: 'سجل المزاج',
  },

  // Profile
  'profile.personalInfo': {
    en: 'Personal Information',
    es: 'Información Personal',
    fr: 'Informations Personnelles',
    de: 'Persönliche Informationen',
    hi: 'व्यक्तिगत जानकारी',
    zh: '个人信息',
    ja: '個人情報',
    pt: 'Informações Pessoais',
    ar: 'المعلومات الشخصية',
  },
  'profile.notifications': {
    en: 'Notifications',
    es: 'Notificaciones',
    fr: 'Notifications',
    de: 'Benachrichtigungen',
    hi: 'सूचनाएं',
    zh: '通知',
    ja: '通知',
    pt: 'Notificações',
    ar: 'الإشعارات',
  },
  'profile.privacy': {
    en: 'Privacy & Security',
    es: 'Privacidad y Seguridad',
    fr: 'Confidentialité et Sécurité',
    de: 'Datenschutz & Sicherheit',
    hi: 'गोपनीयता और सुरक्षा',
    zh: '隐私与安全',
    ja: 'プライバシーとセキュリティ',
    pt: 'Privacidade e Segurança',
    ar: 'الخصوصية والأمان',
  },

  // Premium
  'premium.upgrade': {
    en: 'Upgrade to Premium',
    es: 'Actualizar a Premium',
    fr: 'Passer à Premium',
    de: 'Auf Premium Upgraden',
    hi: 'प्रीमियम में अपग्रेड करें',
    zh: '升级到高级版',
    ja: 'プレミアムにアップグレード',
    pt: 'Atualizar para Premium',
    ar: 'الترقية إلى بريميوم',
  },
};

class LanguageService {
  private LANGUAGE_KEY = 'mindfulspace_language';

  getLanguage(): Language {
    const saved = localStorage.getItem(this.LANGUAGE_KEY);
    return (saved as Language) || 'en';
  }

  setLanguage(language: Language) {
    localStorage.setItem(this.LANGUAGE_KEY, language);
  }

  translate(key: string, language?: Language): string {
    const lang = language || this.getLanguage();
    return translations[key]?.[lang] || key;
  }

  getLanguageOption(code: Language): LanguageOption | undefined {
    return languages.find(l => l.code === code);
  }
}

export const languageService = new LanguageService();
