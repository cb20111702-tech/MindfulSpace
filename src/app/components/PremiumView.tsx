import { Check, Crown, Sparkles, Lock, Users, Brain, Heart } from 'lucide-react';
import { authService } from '../lib/auth';
import { PaymentGateway } from './PaymentGateway';
import { useState } from 'react';
import { toast } from 'sonner';
import type { View } from './Dashboard';

type PremiumViewProps = {
  onViewChange: (view: View) => void;
};

export function PremiumView({ onViewChange }: PremiumViewProps) {
  const session = authService.getSession();
  const currentPlan = session?.user.isPremium ? 'premium' : 'free';
  const [showPaymentGateway, setShowPaymentGateway] = useState(false);

  const handleUpgradeClick = () => {
    setShowPaymentGateway(true);
  };

  const handlePaymentSuccess = () => {
    setShowPaymentGateway(false);
    toast.success('Successfully upgraded to Premium!');
    // Refresh the page or update state
    window.location.reload();
  };

  const features = {
    free: [
      'Daily mood check-ins',
      'Basic AI emotional support',
      'Limited journal entries',
      'Access to free resources',
      'Community support',
    ],
    premium: [
      'Unlimited journal entries',
      'Advanced AI conversations',
      'Personalized wellness plans',
      'Premium meditation library',
      'Priority crisis support',
      'Detailed mood analytics',
      'Ad-free experience',
      'Partner organization resources',
      'Export journal data',
      'Custom reminders & goals',
    ],
  };

  const stats = [
    { icon: Users, value: '10K+', label: 'Active Users' },
    { icon: Heart, value: '4.8', label: 'User Rating' },
    { icon: Brain, value: '95%', label: 'Feel Better' },
  ];

  return (
    <div className="space-y-6">
      {showPaymentGateway && (
        <PaymentGateway
          onClose={() => setShowPaymentGateway(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}

      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full mb-4">
          <Crown className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-semibold text-gray-900 mb-2">
          {currentPlan === 'premium' ? 'Premium Member' : 'Upgrade to Premium'}
        </h2>
        <p className="text-gray-600">
          {currentPlan === 'premium' 
            ? 'Thank you for being a premium member!'
            : 'Unlock advanced tools for your mental wellness journey'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-4 text-center border border-purple-100">
              <Icon className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Free Plan */}
        <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
          <div className="text-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Free Plan</h3>
            <div className="text-4xl font-bold text-gray-900 mb-1">$0</div>
            <p className="text-gray-500">Forever free</p>
          </div>

          <ul className="space-y-3 mb-6">
            {features.free.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>

          {currentPlan === 'free' && (
            <div className="bg-gray-100 text-gray-600 text-center py-3 rounded-lg">
              Current Plan
            </div>
          )}
        </div>

        {/* Premium Plan */}
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="w-5 h-5" />
              <span className="text-sm uppercase tracking-wide">Most Popular</span>
            </div>

            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold mb-2">Premium Plan</h3>
              <div className="text-4xl font-bold mb-1">$9.99</div>
              <p className="text-purple-100">per month</p>
            </div>

            <ul className="space-y-3 mb-6">
              {features.premium.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {currentPlan === 'premium' ? (
              <div className="bg-white/20 backdrop-blur-sm text-white text-center py-3 rounded-lg">
                Active Premium Member
              </div>
            ) : (
              <button
                onClick={handleUpgradeClick}
                className="w-full bg-white text-purple-600 py-3 rounded-lg hover:bg-purple-50 transition-colors font-medium"
              >
                Upgrade to Premium
              </button>
            )}

            <p className="text-center text-purple-100 text-sm mt-4">
              7-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </div>

      {/* Why Premium Section */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-purple-200">
        <h3 className="font-semibold text-gray-900 mb-4">Why Go Premium?</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Brain className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Advanced AI Support</h4>
              <p className="text-sm text-gray-600">Get deeper, more personalized emotional support powered by advanced AI</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-pink-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">No Ads, Pure Focus</h4>
              <p className="text-sm text-gray-600">Enjoy an ad-free experience focused entirely on your well-being</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="text-center text-sm text-gray-500">
        <p className="mb-2">Trusted by mental health professionals</p>
        <div className="flex items-center justify-center gap-4">
          <div className="flex items-center gap-1">
            <Lock className="w-4 h-4" />
            <span>Secure & Private</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Check className="w-4 h-4" />
            <span>HIPAA Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
}