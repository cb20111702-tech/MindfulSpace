# MindfulSpace Testing Guide

## Quick Test Scenarios

### 1. Authentication Testing

#### Test 1.1: Sign Up New User
1. Open the application
2. Click "Don't have an account? Sign up"
3. Enter:
   - Name: "Test User"
   - Email: "test@example.com"
   - Password: "test123"
4. Click "Create Account"
5. ✅ Should see success message
6. ✅ Should be redirected to sign in

#### Test 1.2: Sign In with Demo Account
1. On login screen, use:
   - Email: demo@mindfulspace.com
   - Password: demo123
2. Click "Sign In"
3. ✅ Should see "Welcome back!" message
4. ✅ Should enter the dashboard

#### Test 1.3: Logout
1. Navigate to Profile tab (bottom right)
2. Scroll to bottom
3. Click "Log Out" button
4. ✅ Should see "Logged out successfully" message
5. ✅ Should return to login screen

#### Test 1.4: Session Persistence
1. Sign in with any account
2. Refresh the page (F5 or Cmd+R)
3. ✅ Should remain logged in
4. ✅ User data should persist

---

### 2. Account Management Testing

#### Test 2.1: Edit Profile Name
1. Sign in and go to Profile tab
2. Click "Personal Information"
3. Edit name field
4. Click "Save"
5. ✅ Should see "Profile updated successfully"
6. ✅ Name should update in header

#### Test 2.2: View Account Details
1. Go to Profile tab
2. ✅ Check user name is displayed
3. ✅ Check email is displayed
4. ✅ Check "Member since" date
5. ✅ Check current plan (Free/Premium)
6. ✅ Check usage statistics (streak, entries, resources)

#### Test 2.3: Settings Navigation
1. In Profile tab, click:
   - "Personal Information" → ✅ Opens edit mode
   - "Notifications" → ✅ Shows "coming soon" message
   - "Privacy & Security" → ✅ Shows "coming soon" message
   - "Help Center" → ✅ Shows "coming soon" message
   - "Settings" → ✅ Shows "coming soon" message

---

### 3. Payment Gateway Testing

#### Test 3.1: Card Payment
1. Go to Premium tab
2. Click "Upgrade to Premium" button
3. Payment modal opens
4. Select "Card" payment method
5. Enter test card details:
   - Card Number: 1234 5678 9012 3456
   - Name: Test User
   - Expiry: 12/26
   - CVV: 123
6. Click "Pay $9.99"
7. ✅ Should show processing animation
8. ✅ Should see "Payment successful!" message
9. ✅ Premium badge should appear in header
10. ✅ Should show "Premium Plan" in profile

#### Test 3.2: UPI Payment
1. Go to Premium tab
2. Click "Upgrade to Premium"
3. Select "UPI" payment method
4. Enter: test@upi
5. Click "Pay $9.99"
6. ✅ Should process and activate premium

#### Test 3.3: Net Banking Payment
1. Click "Upgrade to Premium"
2. Select "Net Banking"
3. Choose any bank from dropdown
4. Click "Pay $9.99"
5. ✅ Should process and activate premium

#### Test 3.4: Wallet Payment
1. Click "Upgrade to Premium"
2. Select "Wallet"
3. Click any wallet (Paytm, Google Pay, etc.)
4. Click "Pay $9.99"
5. ✅ Should process and activate premium

#### Test 3.5: Cancel Payment
1. Click "Upgrade to Premium"
2. Click the X button (top right)
3. ✅ Modal should close
4. ✅ No payment should be processed

---

### 4. End-to-End Encryption Testing

#### Test 4.1: Chat Encryption
1. Sign in and go to Support tab
2. Send a message: "This is a test message"
3. Open browser DevTools (F12)
4. Go to Application → Local Storage
5. Find `chat_messages_${userId}`
6. ✅ Messages should be encrypted (gibberish text)
7. ✅ Shield icon should appear next to message timestamp

#### Test 4.2: Chat Decryption
1. Send messages in chat
2. Refresh the page
3. Go back to Support tab
4. ✅ Messages should be readable
5. ✅ All messages should be decrypted correctly

#### Test 4.3: Journal Encryption
1. Go to Journal tab
2. Click "New Entry"
3. Create an entry:
   - Mood: 😊
   - Title: "Test Entry"
   - Content: "This is encrypted content"
4. Click "Save Entry"
5. Open DevTools → Local Storage
6. Find `journal_entries_${userId}`
7. ✅ Title and content should be encrypted

#### Test 4.4: Cross-User Encryption
1. Sign out
2. Create new account
3. Go to Support/Journal
4. ✅ Should not see previous user's data
5. ✅ Each user has separate encrypted storage

---

### 5. Premium Features Testing

#### Test 5.1: Free User Experience
1. Create new account (free tier)
2. Go to Premium tab
3. ✅ Should see "Free Plan" highlighted
4. ✅ Should see list of free features
5. ✅ Should see "Upgrade" button

#### Test 5.2: Premium User Experience
1. Upgrade to premium (follow Test 3.1)
2. ✅ Premium badge in header
3. ✅ "Premium Plan" shown in profile
4. ✅ Premium expiry date displayed
5. ✅ "Active Premium Member" in premium tab

#### Test 5.3: Premium Status Persistence
1. Upgrade to premium
2. Refresh the page
3. ✅ Premium status should persist
4. ✅ Premium badge still visible

---

### 6. Data Persistence Testing

#### Test 6.1: Chat History
1. Send several messages in Support tab
2. Refresh the page
3. Go back to Support tab
4. ✅ All messages should be there
5. ✅ Timestamps should be preserved

#### Test 6.2: Journal Entries
1. Create 3 journal entries
2. Refresh the page
3. Go to Journal tab
4. ✅ All entries should be visible
5. ✅ Dates and moods preserved

#### Test 6.3: Mood Check-ins
1. Log a mood in Home tab
2. Refresh the page
3. ✅ "Thank you for checking in" should show

---

### 7. Error Handling Testing

#### Test 7.1: Invalid Login
1. Try to sign in with:
   - Email: wrong@email.com
   - Password: wrongpassword
2. ✅ Should see "User not found" error

#### Test 7.2: Duplicate Sign Up
1. Sign up with existing email
2. ✅ Should see "User already exists" error

#### Test 7.3: Invalid Email
1. Try sign up with: "notanemail"
2. ✅ Should see "Please enter a valid email" error

#### Test 7.4: Short Password
1. Try sign up with password: "123"
2. ✅ Should see "Password must be at least 6 characters"

#### Test 7.5: Incomplete Card Details
1. Go to payment with card
2. Leave CVV empty
3. ✅ Should see "Please fill in all card details"

---

### 8. UI/UX Testing

#### Test 8.1: Navigation
1. Click through all bottom tabs
2. ✅ Each tab should load correctly
3. ✅ Active tab should be highlighted
4. ✅ Content should change

#### Test 8.2: Responsive Design
1. Resize browser window
2. ✅ Layout should adapt
3. ✅ No horizontal scrolling
4. ✅ All elements accessible

#### Test 8.3: Toast Notifications
1. Perform various actions
2. ✅ Success: Green toast
3. ✅ Error: Red toast
4. ✅ Info: Blue toast
5. ✅ Toasts auto-dismiss

---

### 9. AI Chat Testing

#### Test 9.1: Crisis Detection
1. Send message: "I'm thinking about suicide"
2. ✅ Should get crisis helpline information
3. ✅ Should show 988 and crisis text line

#### Test 9.2: Anxiety Response
1. Send message: "I'm feeling very anxious"
2. ✅ Should get breathing techniques
3. ✅ Should get supportive response

#### Test 9.3: Positive Interaction
1. Send message: "I'm feeling great today"
2. ✅ Should get encouraging response
3. ✅ Should ask about positive feelings

---

### 10. Security Testing

#### Test 10.1: Session Expiry
1. Sign in
2. Open DevTools → Application → Local Storage
3. Find `mindfulspace_session`
4. Change `expiresAt` to past date
5. Refresh page
6. ✅ Should be logged out automatically

#### Test 10.2: Password Security
1. Sign up with password
2. Check Local Storage → `mindfulspace_users`
3. ✅ Password should be hashed (not plain text)

---

## Quick Smoke Test (5 minutes)

Run this quick test to verify everything works:

1. ✅ Sign in with demo account
2. ✅ Navigate to each tab (Home, Support, Journal, Explore, Premium, Profile)
3. ✅ Send a chat message
4. ✅ Create a journal entry
5. ✅ Log a mood
6. ✅ Click upgrade to premium (view payment modal)
7. ✅ Edit profile name
8. ✅ Logout
9. ✅ Sign back in
10. ✅ Verify data persists

---

## Browser Compatibility

Test in:
- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

---

## Performance Checks

1. ✅ Page loads within 2 seconds
2. ✅ Navigation is instant
3. ✅ No console errors
4. ✅ Smooth animations
5. ✅ No memory leaks

---

## Accessibility Checks

1. ✅ Tab navigation works
2. ✅ Buttons have hover states
3. ✅ Forms have labels
4. ✅ Color contrast is good
5. ✅ Text is readable

---

**Happy Testing! 🚀**

For any issues, check the browser console (F12) for error messages.
