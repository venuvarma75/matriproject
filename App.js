/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

// App.js
import React, { useState, useEffect } from 'react';
import { Alert, View } from 'react-native';
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import LoginForm from './src/screens/LoginForm';
import Register from './src/screens/Register';
import Dashboard from './src/screens/Dashboard';
import MatchesScreen from './src/screens/MatchesScreen';
import ChatScreen from "./src/screens/ChatScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import EditProfileScreen from './src/screens/EditProfileScreen';
import SettingsScreen from './src/screens/settings';
import PremiumSubscription from './src/screens/PremiumSubscription';
import RequestsScreen from './src/screens/Requests';
import BottomNavigationWrapper from './src/screens/BottomNavigationWrapper';

// Safe image imports with fallback
const images = {
  Sanath: require('./src/assets/banner2.jpg'),
  onboarding1: require('./src/assets/onboarding1.jpg'),
  onboarding2: require('./src/assets/onboarding2.jpg'),
  onboarding3: require('./src/assets/onboarding3.jpg'),
  group37: require('./src/assets/Group37.jpg'),
  saathjanam: require('./src/assets/saathjanam_logo.jpg')
};

// Demo profiles for matches
const demoProfiles = [
  {
    id: 1,
    name: "Aarushi Sharma",
    age: 24,
    job: "Software Engineer",
    education: "B.Tech",
    location: "Hyderabad",
    community: "Hindu | Brahmin",
    height: "5'4\"",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
  },
  {
    id: 2,
    name: "Arjun Reddy",
    age: 27,
    job: "Business Analyst",
    education: "MBA",
    location: "Bangalore",
    community: "Hindu | Reddy",
    height: "5'9\"",
    image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg"
  },
  {
    id: 3,
    name: "Sneha Patil",
    age: 25,
    job: "Doctor",
    education: "MBBS",
    location: "Pune",
    community: "Hindu | Maratha",
    height: "5'5\"",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
  },
  {
    id: 4,
    name: "Rohit Verma",
    age: 29,
    job: "Civil Engineer",
    education: "M.Tech",
    location: "Delhi",
    community: "Hindu | Kayastha",
    height: "6'0\"",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"
  }
];

// Navigation wrapper for all main screens
const ScreenWithBottomNav = ({ children, navigation, activeTab }) => {
  return (
    <View style={{ flex: 1 }}>
      {children}
      <BottomNavigationWrapper navigation={navigation} activeTab={activeTab} />
    </View>
  );
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [currentUser, setCurrentUser] = useState(null);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState([
    // Demo users for testing
    {
      id: 1,
      username: "demo",
      password: "demo123",
      email: "demo@example.com",
      mobile: "1234567890",
      fullName: "Demo User",
      firstName: "Demo",
      lastName: "User",
      isRegistered: true
    },
    {
      id: 2,
      username: "user",
      password: "password123",
      email: "user@example.com",
      mobile: "9876543210",
      fullName: "Test User",
      firstName: "Test",
      lastName: "User",
      isRegistered: true
    }
  ]);

  // Initialize demo data
  const initializeDemoData = () => {
    // Add demo profiles to registered users
    demoProfiles.forEach(profile => {
      const existingUser = registeredUsers.find(user => user.id === profile.id);
      if (!existingUser) {
        setRegisteredUsers(prevUsers => [
          ...prevUsers,
          {
            id: profile.id,
            username: profile.name.toLowerCase().replace(' ', ''),
            email: `${profile.name.toLowerCase().replace(' ', '')}@example.com`,
            password: "password123",
            fullName: profile.name,
            firstName: profile.name.split(' ')[0],
            lastName: profile.name.split(' ')[1] || '',
            age: profile.age,
            occupation: profile.job,
            education: profile.education,
            location: profile.location,
            community: profile.community,
            height: profile.height,
            image: profile.image,
            isRegistered: true
          }
        ]);
      }
    });
  };

  useEffect(() => {
    initializeDemoData();
  }, []);

  const navigateToScreen = (screenName, params = {}) => {
    console.log('🚀 NAVIGATION TRIGGERED:', screenName, params);
    setCurrentScreen(screenName);
  };

  // Enhanced navigation object for screens
  const getNavigationObject = (activeTab = 'dashboard') => ({
    navigate: (screen, params = {}) => {
      console.log('📱 Navigation to:', screen, 'with params:', params);
      
      if (screen === 'Dashboard') {
        navigateToScreen('dashboard');
      } else if (screen === 'EditProfile') {
        navigateToScreen('editprofile');
      } else if (screen === 'Profile') {
        navigateToScreen('profile');
      } else if (screen === 'Matches') {
        navigateToScreen('matches');
      } else if (screen === 'Chat') {
        navigateToScreen('chat', params);
      } else if (screen === 'Settings') {
        navigateToScreen('settings');
      } else if (screen === 'PremiumSubscription') {
        navigateToScreen('premiumsubscription');
      } else if (screen === 'Requests') {
        navigateToScreen('requests');
      } else {
        navigateToScreen(screen.toLowerCase(), params);
      }
    },
    goBack: () => {
      console.log('🔙 GoBack called from active tab:', activeTab);
      // Navigate back to dashboard for most screens
      navigateToScreen('dashboard');
    },
    reset: (routes) => {
      if (routes && routes.length > 0) {
        navigateToScreen(routes[0].name.toLowerCase());
      }
    },
    getState: () => ({
      routes: [{ name: activeTab }],
      index: 0
    })
  });

  // Handle successful login
  const handleLoginSuccess = (userData) => {
    console.log('✅ Login successful, navigating to dashboard:', userData);
    
    // Find the complete user data from registeredUsers
    const completeUserData = registeredUsers.find(
      user => user.username === userData.username || user.email === userData.email
    );
    
    console.log('🔍 COMPLETE USER DATA FOUND:', completeUserData);

    if (completeUserData) {
      setCurrentUser(completeUserData);
      navigateToScreen('dashboard');
    } else {
      // Fallback to the basic user data from login
      console.log('⚠️ No complete user data found, using basic login data');
      setCurrentUser(userData);
      navigateToScreen('dashboard');
    }
  };

  // Handle logout
  const handleLogout = () => {
    setCurrentUser(null);
    setShowRegisterModal(false);
    navigateToScreen('login');
  };

  // Handle profile update from EditProfileScreen
  const handleProfileUpdate = (updatedData) => {
    console.log('🔄 Updating user profile with:', updatedData);
    
    // Update current user state
    setCurrentUser(prevUser => ({
      ...prevUser,
      ...updatedData
    }));

    // Update in registeredUsers array
    setRegisteredUsers(prevUsers => 
      prevUsers.map(user => 
        user.username === currentUser.username 
          ? { ...user, ...updatedData }
          : user
      )
    );

    Alert.alert("Success", "Profile updated successfully!");
    navigateToScreen('profile');
  };

  // Handle registration completion
  const handleRegistrationComplete = (userData) => {
    try {
      console.log('📦 Registration Data Received:', userData);

      // Use the generated username from Register component or create one
      const username = userData.username || userData.email?.split('@')[0] || `user${Date.now()}`;
      const password = userData.createPassword || userData.password || "default123";

      if (!userData.emailId && !userData.email) {
        Alert.alert(
          "Registration Error", 
          "Email is required for registration."
        );
        return;
      }

      const email = userData.emailId || userData.email;

      // Check if user already exists
      const userExists = registeredUsers.find(
        user => user.email.toLowerCase() === email.toLowerCase()
      );

      if (userExists) {
        Alert.alert(
          "Registration Failed",
          "User with this email already exists. Please login instead."
        );
        return;
      }

      // Create complete user profile from form data
      const newUser = {
        id: Math.random().toString(36).substr(2, 9),
        username: username,
        password: password,
        fullName: `${userData.firstName || ''} ${userData.lastName || ''}`.trim(),
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        gender: userData.gender,
        dateOfBirth: userData.dateOfBirth || `${userData.dobDay}-${userData.dobMonth}-${userData.dobYear}`,
        email: email,
        mobileNumber: userData.mobileNumber || userData.mobile,
        religion: userData.religion,
        community: userData.caste,
        subCommunity: userData.subCaste,
        country: userData.country,
        city: userData.city,
        maritalStatus: userData.maritalStatus,
        height: userData.height,
        highestEducation: userData.highestEducation,
        collegeName: userData.collegeName,
        occupation: userData.occupation,
        companyName: userData.companyName,
        annualIncome: userData.annualIncome,
        workSector: userData.sector,
        registrationDate: new Date().toISOString(),
        isRegistered: true,
        interests: ["Reading", "Travel", "Music"],
        motherTongue: userData.motherTongue,
        age: userData.age,
        noOfChildren: userData.noOfChildren,
        workLocation: userData.workLocation
      };

      // Add to registered users
      setRegisteredUsers(prevUsers => {
        const updatedUsers = [...prevUsers, newUser];
        console.log('✅ New user added. Total users:', updatedUsers.length);
        console.log('🔐 New user credentials:', { username, password });
        return updatedUsers;
      });

      console.log('✅ Registration Complete - New User:', newUser);
      
      // Navigate to login after registration
      setShowRegisterModal(false);
      Alert.alert(
        "Registration Successful! 🎉",
        `Your account has been created successfully!\n\nUsername: ${username}\nPassword: ${password}\n\nPlease login to continue.`,
        [
          {
            text: "Login Now",
            onPress: () => {
              navigateToScreen('login');
            }
          }
        ]
      );

    } catch (error) {
      console.error('❌ Registration error:', error);
      Alert.alert("Registration Failed", "Something went wrong. Please try again.");
    }
  };

  // Profile navigation handlers
  const handleNavigateToProfile = () => navigateToScreen('profile');
  const handleNavigateToEditProfile = () => navigateToScreen('editprofile');
  const handleNavigateBackFromProfile = () => navigateToScreen('dashboard');
  const handleNavigateBackFromEditProfile = () => navigateToScreen('profile');
  const handleCancelEditProfile = () => navigateToScreen('profile');

  // Settings navigation handlers
  const handleNavigateToSettings = () => navigateToScreen('settings');
  const handleNavigateBackFromSettings = () => navigateToScreen('dashboard');

  // Premium Subscription navigation handlers
  const handleNavigateToPremiumSubscription = () => {
    console.log('💰 Navigating to Premium Subscription');
    navigateToScreen('premiumsubscription');
  };
  
  const handleNavigateBackFromPremiumSubscription = () => {
    console.log('🔙 Navigating back from Premium Subscription to Dashboard');
    navigateToScreen('dashboard');
  };

  // Requests navigation handlers
  const handleNavigateToRequests = () => navigateToScreen('requests');
  const handleNavigateBackFromRequests = () => navigateToScreen('dashboard');

  // Register modal handlers
  const handleOpenRegister = () => setShowRegisterModal(true);
  const handleCloseRegister = () => {
    setShowRegisterModal(false);
  };

  // Handle navigation to login with pre-filled email
  const handleNavigateToLoginWithEmail = (email) => {
    setShowRegisterModal(false);
    navigateToScreen('login');
  };

  console.log('🔄 App Rendered - Current Screen:', currentScreen);
  console.log('👥 Registered Users Count:', registeredUsers.length);
  console.log('👤 Current User:', currentUser ? currentUser.username : 'None');
  console.log('📝 Register Modal:', showRegisterModal);

  // Screen routing - Clean and organized
  const renderCurrentScreen = () => {
    console.log('📱 Rendering screen:', currentScreen);
    
    switch (currentScreen) {
      case 'splash':
        return (
          <SplashScreen
            backgroundImage={images.Sanath}
            logoImage={images.saathjanam}
            onFinish={() => navigateToScreen('onboarding')}
          />
        );

      case 'onboarding':
        return (
          <OnboardingScreen
            images={images}
            onComplete={() => navigateToScreen('login')}
            onNavigateToRegister={handleOpenRegister}
            onNavigateToLogin={() => navigateToScreen('login')}
          />
        );

      case 'login':
        return (
          <LoginForm
            backgroundImage={images.group37}
            onLoginSuccess={handleLoginSuccess}
            onNavigateToRegister={handleOpenRegister}
            registeredUsers={registeredUsers}
          />
        );

      case 'dashboard':
        return (
          <ScreenWithBottomNav 
            navigation={getNavigationObject('dashboard')}
            activeTab="dashboard"
          >
            <Dashboard 
              user={currentUser} 
              onLogout={handleLogout}
              profileImages={images}
              navigation={getNavigationObject('dashboard')}
            />
          </ScreenWithBottomNav>
        );

      case 'matches':
        return (
          <ScreenWithBottomNav 
            navigation={getNavigationObject('matches')}
            activeTab="matches"
          >
            <MatchesScreen 
              user={currentUser}
              registeredUsers={registeredUsers}
              navigation={getNavigationObject('matches')}
            />
          </ScreenWithBottomNav>
        );

      case 'requests':
        return (
          <ScreenWithBottomNav 
            navigation={getNavigationObject('requests')}
            activeTab="requests"
          >
            <RequestsScreen 
              navigation={getNavigationObject('requests')}
            />
          </ScreenWithBottomNav>
        );

      case 'chat':
        return (
          <ScreenWithBottomNav 
            navigation={getNavigationObject('chat')}
            activeTab="chat"
          >
            <ChatScreen 
              route={{ params: { chatId: null, otherUser: null } }} 
              user={currentUser}
              registeredUsers={registeredUsers}
              navigation={getNavigationObject('chat')}
            />
          </ScreenWithBottomNav>
        );

      case 'profile':
        return (
          <ScreenWithBottomNav 
            navigation={getNavigationObject('profile')}
            activeTab="edit"
          >
            <ProfileScreen 
              user={currentUser}
              onNavigateBack={handleNavigateBackFromProfile}
              onLogout={handleLogout}
              navigation={getNavigationObject('profile')}
            />
          </ScreenWithBottomNav>
        );

      case 'editprofile':
        return (
          <ScreenWithBottomNav 
            navigation={getNavigationObject('edit')}
            activeTab="edit"
          >
            <EditProfileScreen 
              user={currentUser}
              onSave={handleProfileUpdate}
              onCancel={handleCancelEditProfile}
              navigation={getNavigationObject('edit')}
            />
          </ScreenWithBottomNav>
        );

      case 'settings':
        return (
          <ScreenWithBottomNav 
            navigation={getNavigationObject('settings')}
            activeTab="settings"
          >
            <SettingsScreen 
              user={currentUser}
              onNavigateBack={handleNavigateBackFromSettings}
              onLogout={handleLogout}
              navigation={getNavigationObject('settings')}
            />
          </ScreenWithBottomNav>
        );

      case 'premiumsubscription':
        console.log('💰 Rendering PremiumSubscription screen');
        return (
          <ScreenWithBottomNav 
            navigation={getNavigationObject('dashboard')}
            activeTab="dashboard"
          >
            <PremiumSubscription
              navigation={getNavigationObject('dashboard')}
            />
          </ScreenWithBottomNav>
        );

      default:
        // Fallback to login screen
        console.log('⚠️ Default screen - showing login');
        return (
          <LoginForm
            backgroundImage={images.group37}
            onLoginSuccess={handleLoginSuccess}
            onNavigateToRegister={handleOpenRegister}
            registeredUsers={registeredUsers}
          />
        );
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Main Screen Content */}
      {renderCurrentScreen()}
      
      {/* Global Register Modal - Can be opened from any screen */}
      <Register 
        show={showRegisterModal}
        onClose={handleCloseRegister}
        onRegistrationComplete={handleRegistrationComplete}
        onNavigateToLogin={handleNavigateToLoginWithEmail}
      />
    </View>
  );
}