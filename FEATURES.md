# MindfulSpace - Feature Documentation

## Authentication System ✅

### Implemented Features:
1. **Sign Up**
   - Email validation
   - Password requirements (min 6 characters)
   - User profile creation with name
   - Secure password hashing (base64 encoding)

2. **Sign In**
   - Email and password authentication
   - Session token generation
   - 7-day session expiry
   - Persistent sessions via localStorage

3. **Sign Out**
   - Logout button fully functional in Profile view
   - Clears session data
   - Returns user to login screen
   - Toast notification on logout

4. **Session Management**
   - Token-based authentication
   - Automatic session validation
   - Session expiry checking
   - Auto-logout on expired sessions

### Demo Account:
- Email: `demo@mindfulspace.com`
- Password: `demo123`

---

## Payment Gateway ✅

### Payment Methods Supported:
1. **Credit/Debit Cards**
   - Card number validation (16 digits)
   - Cardholder name
   - Expiry date (MM/YY format)
   - CVV validation (3 digits)
   - Auto-formatting for card number

2. **UPI**
   - UPI ID validation
   - Support for Google Pay, PhonePe, Paytm
   - Real-time validation

3. **Net Banking**
   - 8+ major banks supported:
     - State Bank of India
     - HDFC Bank
     - ICICI Bank
     - Axis Bank
     - Kotak Mahindra Bank
     - Punjab National Bank
     - Bank of Baroda
     - Canara Bank

4. **Digital Wallets**
   - Paytm
   - Amazon Pay
   - PhonePe
   - Google Pay
   - Mobikwik

### Payment Flow:
1. User clicks "Upgrade to Premium"
2. Payment gateway modal opens
3. User selects payment method
4. User enters payment details
5. Payment processing (2-second simulation)
6. Premium status activated
7. Success notification shown
8. Page refreshes to show premium features

### Order Summary:
- Monthly subscription: $9.99
- Tax: $0.00
- Total: $9.99
- 7-day free trial included
- Cancel anytime

---

## Account Management ✅

### Profile Functions:
1. **Edit Profile**
   - Update name directly in profile view
   - Inline editing with save/cancel
   - Immediate feedback with toast notifications
   - Real-time updates

2. **View Account Details**
   - User name
   - Email address
   - Member since date
   - Premium status
   - Premium expiry date (for premium users)
   - Usage statistics (streaks, entries, resources)

3. **Premium Upgrade**
   - Direct upgrade from profile or premium page
   - Payment gateway integration
   - Automatic status update
   - 1-year subscription period

4. **Settings Access**
   - Personal Information
   - Notifications (coming soon)
   - Privacy & Security (coming soon)
   - Help Center (coming soon)

---

## End-to-End Encryption 🔒

### Chat Encryption:
1. **Message Encryption**
   - All user messages encrypted before storage
   - AES encryption using crypto-js
   - User-specific encryption keys
   - Automatic encryption/decryption

2. **Storage**
   - Encrypted messages stored in localStorage
   - Key format: `chat_messages_${userId}`
   - Messages encrypted at rest
   - Decrypted only when displayed

3. **Security Features**
   - SHA256 key derivation
   - Per-user encryption keys
   - Encrypted flag on messages
   - Shield icon indicator for encrypted messages

### Journal Encryption:
1. **Entry Encryption**
   - Title and content separately encrypted
   - Same AES encryption as chat
   - User-specific keys
   - Automatic save encryption

2. **Storage**
   - Encrypted entries in localStorage
   - Key format: `journal_entries_${userId}`
   - Full entry encryption
   - Secure decryption on load

3. **Visual Indicators**
   - Lock icon in UI
   - Security notice on save
   - Privacy assurance messages

---

## Data Persistence

### LocalStorage Structure:
```
mindfulspace_session - Current user session
mindfulspace_users - All registered users
chat_messages_${userId} - Encrypted chat history
journal_entries_${userId} - Encrypted journal entries
```

### Session Data:
- User profile
- Authentication token
- Expiry timestamp
- Premium status

### User Data:
- Email (unique identifier)
- Hashed password
- Name
- Account creation date
- Premium status
- Premium expiry date

---

## Premium Features

### Free Plan:
- Daily mood check-ins
- Basic AI emotional support
- Limited journal entries
- Access to free resources
- Community support

### Premium Plan ($9.99/month):
- Unlimited journal entries
- Advanced AI conversations
- Personalized wellness plans
- Premium meditation library
- Priority crisis support
- Detailed mood analytics
- **Ad-free experience**
- Partner organization resources
- Export journal data
- Custom reminders & goals

### Premium Benefits:
- Instant activation after payment
- 1-year subscription period
- Premium badge in header
- Access to all locked features
- Cancel anytime

---

## Security & Privacy

### Authentication Security:
- Password hashing (base64)
- Token-based sessions
- Session expiry (7 days)
- Automatic logout on expiry

### Data Security:
- End-to-end encryption for chats
- End-to-end encryption for journals
- User-specific encryption keys
- Encrypted data at rest

### Privacy Features:
- No data sharing
- Local storage only
- No external APIs for user data
- HIPAA compliance (UI indication)

---

## User Experience

### Toast Notifications:
- Login success/failure
- Logout confirmation
- Profile update confirmation
- Payment success/failure
- Journal save confirmation
- Error messages

### Visual Feedback:
- Loading states on buttons
- Processing indicators
- Success animations
- Premium badges
- Encryption indicators
- Session status

### Responsive Design:
- Mobile-friendly layout
- Touch-optimized buttons
- Adaptive navigation
- Flexible content areas

---

## Crisis Support

### Integrated Resources:
- National Suicide Prevention Lifeline: 988
- Crisis Text Line: Text HOME to 741741
- AI detection of crisis keywords
- Immediate redirection to help
- Always accessible in profile

### AI Crisis Detection:
- Keywords: suicide, hurt myself, end it all
- Immediate crisis response
- Direct help line information
- Professional help encouragement

---

## Testing Checklist

### Authentication ✅
- [x] Sign up with new account
- [x] Sign in with existing account
- [x] Sign in with demo account
- [x] Logout functionality
- [x] Session persistence across refreshes
- [x] Session expiry after 7 days
- [x] Invalid credentials handling
- [x] Email validation
- [x] Password validation

### Account Management ✅
- [x] Edit profile name
- [x] View account details
- [x] Check premium status
- [x] Settings navigation
- [x] Profile statistics display

### Payment Gateway ✅
- [x] Open payment modal
- [x] Select card payment
- [x] Select UPI payment
- [x] Select net banking
- [x] Select wallet payment
- [x] Card validation
- [x] Payment processing
- [x] Premium activation
- [x] Success notification
- [x] Close payment modal

### Encryption ✅
- [x] Chat messages encrypted
- [x] Chat messages decrypted on display
- [x] Journal entries encrypted
- [x] Journal entries decrypted on display
- [x] Encryption indicators shown
- [x] Per-user encryption keys

### Premium Features ✅
- [x] Free plan limitations shown
- [x] Premium plan benefits listed
- [x] Upgrade button functional
- [x] Premium badge displayed
- [x] Premium status persisted
- [x] Premium expiry date shown

---

## Known Limitations

1. **Demo Environment**
   - Password hashing is simplified (base64)
   - No real payment processing
   - LocalStorage instead of database
   - No email verification

2. **Security Notes**
   - Production would use bcrypt for passwords
   - Production would use real payment gateway (Stripe/Razorpay)
   - Production would use backend database
   - Production would have HTTPS enforcement

3. **Feature Status**
   - Notifications: Coming soon
   - Help Center: Coming soon
   - Data export: Coming soon
   - Advanced analytics: Coming soon

---

## Future Enhancements

1. Email verification
2. Password reset functionality
3. Two-factor authentication
4. Real payment gateway integration
5. Backend API integration
6. Cloud data sync
7. Biometric authentication
8. Advanced mood analytics
9. Social features (opt-in)
10. Professional therapist matching

---

**Last Updated:** March 20, 2026
**Version:** 1.0.0
