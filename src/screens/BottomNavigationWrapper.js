import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

const BottomNavigationWrapper = ({ navigation, activeTab }) => {
  const [currentTab, setCurrentTab] = useState(activeTab || 'dashboard');

  const navItems = [
    { 
      icon: 'home', 
      label: 'Home', 
      onPress: () => {
        setCurrentTab('dashboard');
        navigation.navigate('Dashboard');
      }, 
      type: 'material',
      key: 'dashboard'
    },
    { 
      icon: 'edit', 
      label: 'Edit', 
      onPress: () => {
        setCurrentTab('edit');
        navigation.navigate('EditProfile');
      }, 
      type: 'material',
      key: 'edit'
    },
    { 
      icon: 'people', 
      label: 'Requests', 
      onPress: () => {
        setCurrentTab('requests');
        navigation.navigate('Requests');
      }, 
      type: 'material',
      key: 'requests'
    },
    { 
      icon: 'heart', 
      label: 'Matches', 
      onPress: () => {
        setCurrentTab('matches');
        navigation.navigate('Matches');
      }, 
      type: 'ionicons',
      key: 'matches'
    },
    { 
      icon: 'chatbubbles', 
      label: 'Chat', 
      onPress: () => {
        setCurrentTab('chat');
        navigation.navigate('Chat');
      }, 
      type: 'ionicons',
      key: 'chat'
    },
    { 
      icon: 'settings', 
      label: 'Settings', 
      onPress: () => {
        setCurrentTab('settings');
        navigation.navigate('Settings');
      }, 
      type: 'material',
      key: 'settings'
    },
  ];

  const renderIcon = (type, iconName, size, color) => {
    switch (type) {
      case 'material':
        return <Icon name={iconName} size={size} color={color} />;
      case 'ionicons':
        return <Ionicons name={iconName} size={size} color={color} />;
      default:
        return <Icon name={iconName} size={size} color={color} />;
    }
  };

  return (
    <View style={styles.bottomNav}>
      {navItems.map((item) => (
        <TouchableOpacity
          key={item.key}
          style={[
            styles.bottomNavItem,
            currentTab === item.key && styles.activeBottomNavItem
          ]}
          onPress={item.onPress}
        >
          {renderIcon(
            item.type, 
            item.icon, 
            22, 
            currentTab === item.key ? "#E94057" : "#666"
          )}
          <Text style={[
            styles.bottomNavText,
            currentTab === item.key && styles.activeBottomNavText
          ]}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    flexDirection: 'row',
    paddingHorizontal: 5,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 8,
    height: 70,
    zIndex: 1000,
  },
  bottomNavItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    minWidth: 60,
  },
  activeBottomNavItem: {
    backgroundColor: "#FFF5F5",
    borderRadius: 8,
  },
  bottomNavText: {
    fontSize: 10,
    fontWeight: "500",
    color: "#666",
    marginTop: 4,
    textAlign: 'center',
  },
  activeBottomNavText: {
    color: "#E94057",
    fontWeight: "600",
  },
});

export default BottomNavigationWrapper;