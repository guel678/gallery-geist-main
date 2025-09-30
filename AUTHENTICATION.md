# Authentication System Documentation

## Overview
This PhotoVault application now includes a fully functional authentication system with the following features:

## Features Implemented

### ✅ User Authentication
- **Sign Up**: Create a new account with email, password, and name
- **Sign In**: Log in with email and password
- **Sign Out**: Logout functionality with session cleanup
- **Form Validation**: Real-time validation for email and password fields
- **Password Visibility Toggle**: Show/hide password feature

### ✅ Session Management
- **Persistent Sessions**: User sessions are stored in localStorage
- **Auto-login**: Users remain logged in across page refreshes
- **Protected Routes**: Profile page requires authentication

### ✅ User Profile
- Authenticated users have profiles with:
  - Unique ID
  - Name
  - Email
  - Avatar (auto-generated based on email)
  - Member since date
  - Optional: bio, location, website

### ✅ UI Components
- **Navigation Bar**: Shows different options for authenticated/guest users
- **User Dropdown Menu**: Access profile and logout options
- **Protected Routes**: Automatically redirect to login if not authenticated
- **Loading States**: Show loading spinner during authentication

## How It Works

### 1. Authentication Context (`src/contexts/AuthContext.tsx`)
The AuthContext provides global authentication state management:
- `user`: Current user object or null
- `isAuthenticated`: Boolean indicating auth status
- `isLoading`: Loading state during initialization
- `login(email, password)`: Login function
- `signup(email, password, name)`: Signup function
- `logout()`: Logout function
- `updateProfile(data)`: Update user profile data

### 2. Protected Routes (`src/components/ProtectedRoute.tsx`)
A wrapper component that:
- Checks if user is authenticated
- Shows loading spinner while checking
- Redirects to `/auth` if not authenticated
- Renders protected content if authenticated

### 3. Auth Page (`src/pages/Auth.tsx`)
Modern login/signup interface with:
- Toggle between login and signup modes
- Form validation
- Password visibility toggle
- Google OAuth placeholder (ready for integration)
- Auto-redirect if already authenticated

### 4. Navigation (`src/components/Navigation.tsx`)
Dynamic navigation that shows:
- "Sign In" button for guests
- Full navigation with avatar dropdown for authenticated users
- Logout option in dropdown menu

## Using the Authentication System

### For End Users:
1. Click "Sign In" in the navigation
2. Toggle to "Sign up" if you don't have an account
3. Fill in your details:
   - **Name** (signup only): Your full name
   - **Email**: Valid email address
   - **Password**: At least 6 characters
4. Click "Sign In" or "Create Account"
5. You'll be logged in and redirected to the home page

### For Developers:

#### Access User Data Anywhere:
```typescript
import { useAuth } from "@/contexts/AuthContext";

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();
  
  if (isAuthenticated) {
    console.log(`Welcome ${user.name}!`);
  }
}
```

#### Create Protected Routes:
```typescript
import ProtectedRoute from "@/components/ProtectedRoute";

<Route 
  path="/my-protected-page" 
  element={
    <ProtectedRoute>
      <MyProtectedPage />
    </ProtectedRoute>
  } 
/>
```

#### Update User Profile:
```typescript
const { updateProfile } = useAuth();

updateProfile({
  bio: "New bio",
  location: "New York",
  website: "example.com"
});
```

## Current Implementation Notes

### Authentication is Currently Simulated
The current implementation uses **local simulation** instead of a real backend:
- User data is stored in localStorage
- Password validation is basic (minimum 6 characters)
- No actual password hashing or security measures
- No email verification

### Ready for Backend Integration
The system is designed to easily integrate with a real backend:

1. **Replace the API calls in AuthContext**:
   - `login()` function: Replace setTimeout with actual API call
   - `signup()` function: Replace setTimeout with actual API call
   - Add token management (JWT, etc.)

2. **Example Integration**:
```typescript
const login = async (email: string, password: string) => {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message);
    }
    
    setUser(data.user);
    localStorage.setItem('auth_token', data.token);
    toast.success("Welcome back!");
  } catch (error) {
    toast.error(error.message);
    throw error;
  }
};
```

3. **Add Backend Services**:
   - User registration endpoint
   - Login endpoint
   - Token refresh endpoint
   - Password reset endpoint
   - Profile update endpoint

## Security Considerations for Production

When moving to production, implement:

1. **Password Security**:
   - Hash passwords with bcrypt or similar
   - Enforce strong password policies
   - Add password strength indicator

2. **Token Management**:
   - Use JWT or similar for authentication
   - Implement token refresh mechanism
   - Store tokens securely (httpOnly cookies)

3. **Additional Features**:
   - Email verification
   - Password reset functionality
   - Two-factor authentication (2FA)
   - OAuth integration (Google, GitHub, etc.)
   - Rate limiting on auth endpoints

4. **Data Validation**:
   - Server-side validation
   - CSRF protection
   - Input sanitization

## Google OAuth Integration

The button is already in place. To integrate:

1. Set up Google OAuth credentials
2. Install oauth library: `npm install @react-oauth/google`
3. Update the `handleGoogleLogin` function in Auth.tsx
4. Add Google OAuth callback route

## Testing the System

1. **Create an account**:
   - Go to `/auth`
   - Click "Sign up"
   - Enter: name, email, password
   - Submit

2. **Sign in**:
   - Use the same email/password
   - You'll be redirected to home page

3. **Check persistence**:
   - Refresh the page
   - You should remain logged in

4. **Test protected routes**:
   - Sign out
   - Try to visit `/profile`
   - You'll be redirected to `/auth`

5. **Sign out**:
   - Click your avatar in navigation
   - Click "Log out"

## File Structure
```
src/
├── contexts/
│   └── AuthContext.tsx          # Global auth state management
├── components/
│   ├── ProtectedRoute.tsx       # Protected route wrapper
│   └── Navigation.tsx           # Updated with auth features
├── pages/
│   ├── Auth.tsx                 # Login/Signup page
│   └── Profile.tsx              # Protected profile page
└── App.tsx                      # App with AuthProvider
```

## Next Steps

To make this production-ready:

1. ✅ **Backend API**: Integrate with real authentication API
2. ✅ **Email Verification**: Add email verification flow
3. ✅ **Password Reset**: Implement forgot password functionality
4. ✅ **OAuth**: Complete Google OAuth integration
5. ✅ **2FA**: Add two-factor authentication
6. ✅ **Profile Editing**: Add profile edit functionality
7. ✅ **Avatar Upload**: Allow custom avatar uploads

---

*Last Updated: September 30, 2025*
