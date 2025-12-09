// src/screens/MatchesScreen.js
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  Modal, 
  Alert,
  RefreshControl 
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import BottomNavigationWrapper from './BottomNavigationWrapper';

const MatchesScreen = ({ route, navigation, user }) => {
  const [activeTab, setActiveTab] = useState('my_matches');
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [userConnections, setUserConnections] = useState({});

  const profiles = [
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
    },
    {
      id: 5,
      name: "Aditi Singh",
      age: 23,
      job: "HR Manager",
      education: "MBA",
      location: "Lucknow",
      community: "Hindu | Rajput",
      height: "5'3\"",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg"
    },
    {
      id: 6,
      name: "Vishal Kumar",
      age: 28,
      job: "Software Developer",
      education: "B.Tech",
      location: "Chennai",
      community: "Hindu | Yadav",
      height: "5'10\"",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg"
    },
    {
      id: 7,
      name: "Meera Nair",
      age: 26,
      job: "Fashion Designer",
      education: "BA Fashion",
      location: "Kochi",
      community: "Hindu | Nair",
      height: "5'5\"",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 8,
      name: "Karan Mehta",
      age: 30,
      job: "Entrepreneur",
      education: "MBA",
      location: "Mumbai",
      community: "Hindu | Jain",
      height: "5'11\"",
      image: "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg"
    },
    {
      id: 9,
      name: "Priya Das",
      age: 24,
      job: "Teacher",
      education: "B.Ed",
      location: "Kolkata",
      community: "Hindu | Bengali",
      height: "5'2\"",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 10,
      name: "Sandeep Gupta",
      age: 27,
      job: "Bank Officer",
      education: "B.Com",
      location: "Ahmedabad",
      community: "Hindu | Vaishya",
      height: "5'8\"",
      image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg"
    }
  ];

  // Initialize connections
  useEffect(() => {
    if (user) {
      initializeConnections();
    }
  }, [user]);

  const initializeConnections = () => {
    // Initialize with some demo connections
    const connections = {};
    profiles.forEach(profile => {
      // Demo: Some profiles are connected, some have pending requests
      if (profile.id <= 3) {
        connections[profile.id] = { status: 'connected' };
      } else if (profile.id <= 6) {
        connections[profile.id] = { status: 'request_sent' };
      } else if (profile.id <= 8) {
        connections[profile.id] = { status: 'request_received' };
      } else {
        connections[profile.id] = { status: 'not_connected' };
      }
    });
    setUserConnections(connections);
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleSendRequest = (profileId) => {
    if (!user) {
      Alert.alert('Error', 'Please login to send requests');
      return;
    }

    setUserConnections(prev => ({
      ...prev,
      [profileId]: { status: 'request_sent' }
    }));

    Alert.alert('Success', 'Request sent successfully!');
  };

  const handleAcceptRequest = (profileId) => {
    setUserConnections(prev => ({
      ...prev,
      [profileId]: { status: 'connected' }
    }));

    Alert.alert('Success', 'Request accepted! You are now connected.');
  };

  const handleProfilePress = (profile) => {
    setSelectedProfile(profile);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedProfile(null);
  };

  const renderConnectionButton = (profile) => {
    const status = userConnections[profile.id]?.status;
    
    switch (status) {
      case 'connected':
        return (
          <TouchableOpacity style={styles.connectedButton} disabled>
            <Icon name="checkmark-circle" size={16} color="white" />
            <Text style={styles.connectedButtonText}>Connected</Text>
          </TouchableOpacity>
        );
      
      case 'request_sent':
        return (
          <TouchableOpacity style={styles.pendingButton} disabled>
            <Icon name="time" size={16} color="white" />
            <Text style={styles.pendingButtonText}>Request Sent</Text>
          </TouchableOpacity>
        );
      
      case 'request_received':
        return (
          <View style={styles.requestActions}>
            <TouchableOpacity 
              style={styles.acceptButton}
              onPress={() => handleAcceptRequest(profile.id)}
            >
              <Icon name="checkmark" size={16} color="white" />
              <Text style={styles.acceptButtonText}>Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.declineButton}>
              <Icon name="close" size={16} color="white" />
              <Text style={styles.declineButtonText}>Decline</Text>
            </TouchableOpacity>
          </View>
        );
      
      default:
        return (
          <TouchableOpacity 
            style={styles.connectButton}
            onPress={() => handleSendRequest(profile.id)}
          >
            <Icon name="person-add" size={16} color="white" />
            <Text style={styles.connectButtonText}>Send Request</Text>
          </TouchableOpacity>
        );
    }
  };

  const ProfileCards = ({ profiles, onProfilePress }) => {
    return (
      <View style={profileStyles.container}>
        <Text style={profileStyles.title}>My Matches</Text>
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={profileStyles.cardsContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {profiles.map((profile) => (
            <TouchableOpacity 
              key={profile.id} 
              style={profileStyles.card}
              onPress={() => onProfilePress(profile)}
            >
              <View style={profileStyles.cardContent}>
                <Image 
                  source={{ uri: profile.image }} 
                  style={profileStyles.image}
                  resizeMode="cover"
                />
                <View style={profileStyles.details}>
                  <Text style={profileStyles.name}>{profile.name}</Text>
                  <Text style={profileStyles.info}>{profile.age} yrs • {profile.height}</Text>
                  <Text style={profileStyles.info}>{profile.job} • {profile.education}</Text>
                  <Text style={profileStyles.info}>{profile.location}</Text>
                  <Text style={profileStyles.community}>{profile.community}</Text>
                  
                  <View style={profileStyles.buttonContainer}>
                    <TouchableOpacity 
                      style={profileStyles.viewButton}
                      onPress={() => onProfilePress(profile)}
                    >
                      <Icon name="eye" size={14} color="white" />
                      <Text style={profileStyles.buttonText}>View Profile</Text>
                    </TouchableOpacity>
                    
                    {renderConnectionButton(profile)}
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderContent = () => {
    if (!user) {
      return (
        <View style={styles.screen}>
          <Icon name="log-in-outline" size={64} color="#ccc" />
          <Text style={styles.placeholderText}>Please login to view matches</Text>
          <TouchableOpacity 
            style={styles.loginButton}
            onPress={() => navigation.navigate('login')}
          >
            <Text style={styles.loginButtonText}>Login Now</Text>
          </TouchableOpacity>
        </View>
      );
    }

    switch (activeTab) {
      case 'new_matches':
        return (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>New Matches</Text>
            <ScrollView 
              style={styles.requestsContainer}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
            >
              {profiles.slice(0, 5).map(profile => (
                <View key={profile.id} style={styles.requestItem}>
                  <Image source={{ uri: profile.image }} style={styles.requestAvatar} />
                  <View style={styles.requestInfo}>
                    <Text style={styles.requestName}>{profile.name}</Text>
                    <Text style={styles.requestType}>{profile.age} yrs • {profile.job}</Text>
                    <Text style={styles.requestInfoText}>{profile.location}</Text>
                    <Text style={styles.requestCommunity}>{profile.community}</Text>
                  </View>
                  <TouchableOpacity 
                    style={styles.connectButton}
                    onPress={() => handleSendRequest(profile.id)}
                  >
                    <Icon name="person-add" size={16} color="white" />
                    <Text style={styles.connectButtonText}>Connect</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>
        );
      case 'my_matches':
        return <ProfileCards profiles={profiles} onProfilePress={handleProfilePress} />;
      case 'near_me':
        return (
          <View style={styles.screen}>
            <Icon name="location-outline" size={80} color="#007AFF" />
            <Text style={styles.placeholderTitle}>Near Me Feature</Text>
            <Text style={styles.placeholderSubtext}>
              Discover matches in your local area
            </Text>
          </View>
        );
      case 'more_matches':
        return (
          <View style={styles.screen}>
            <Icon name="search-outline" size={80} color="#34C759" />
            <Text style={styles.placeholderTitle}>More Matches</Text>
            <Text style={styles.placeholderSubtext}>
              Expand your search criteria
            </Text>
          </View>
        );
      default:
        return <ProfileCards profiles={profiles} onProfilePress={handleProfilePress} />;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Matches</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.tabContainer}
        contentContainerStyle={styles.tabContentContainer}
      >
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'new_matches' && styles.activeTabButton]}
          onPress={() => setActiveTab('new_matches')}
        >
          <Text style={[styles.tabText, activeTab === 'new_matches' && styles.activeTabText]}>
            New Matches
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'my_matches' && styles.activeTabButton]}
          onPress={() => setActiveTab('my_matches')}
        >
          <Text style={[styles.tabText, activeTab === 'my_matches' && styles.activeTabText]}>
            My Matches
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'near_me' && styles.activeTabButton]}
          onPress={() => setActiveTab('near_me')}
        >
          <Text style={[styles.tabText, activeTab === 'near_me' && styles.activeTabText]}>
            Near Me
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'more_matches' && styles.activeTabButton]}
          onPress={() => setActiveTab('more_matches')}
        >
          <Text style={[styles.tabText, activeTab === 'more_matches' && styles.activeTabText]}>
            More Matches
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.contentContainer}>
        {renderContent()}
      </View>

      {/* Profile Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={handleCloseModal}
      >
        <View style={modalStyles.overlay}>
          <View style={modalStyles.modalContent}>
            {selectedProfile && (
              <>
                <TouchableOpacity 
                  style={modalStyles.closeIcon}
                  onPress={handleCloseModal}
                >
                  <Icon name="close" size={24} color="#333" />
                </TouchableOpacity>
                
                <Image 
                  source={{ uri: selectedProfile.image }} 
                  style={modalStyles.modalImage}
                  resizeMode="cover"
                />
                <View style={modalStyles.modalDetails}>
                  <Text style={modalStyles.modalName}>{selectedProfile.name}</Text>
                  <Text style={modalStyles.modalInfo}>{selectedProfile.age} yrs • {selectedProfile.height}</Text>
                  <Text style={modalStyles.modalInfo}>{selectedProfile.job} • {selectedProfile.education}</Text>
                  <Text style={modalStyles.modalInfo}>{selectedProfile.location}</Text>
                  <Text style={modalStyles.modalCommunity}>{selectedProfile.community}</Text>
                  
                  <View style={modalStyles.modalButtons}>
                    <TouchableOpacity style={modalStyles.closeButton} onPress={handleCloseModal}>
                      <Text style={modalStyles.closeButtonText}>Close</Text>
                    </TouchableOpacity>
                    {renderConnectionButton(selectedProfile)}
                  </View>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Bottom Navigation */}
      <BottomNavigationWrapper navigation={navigation} activeTab="matches" />
    </View>
  );
};

// Styles 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  headerRight: {
    width: 24,
  },
  backButton: {
    padding: 4,
  },
  tabContainer: {
    maxHeight: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tabContentContainer: {
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  tabButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 4,
    borderRadius: 8,
  },
  activeTabButton: {
    backgroundColor: '#f0f0f0',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  activeTabText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  contentContainer: {
    flex: 1,
    marginBottom: 70, // Space for bottom navigation
  },
  screen: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    textAlign: 'center',
  },
  placeholderTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  placeholderSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 12,
  },
  placeholderDescription: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  placeholderText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 20,
  },
  loginButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  enableLocationButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  enableLocationText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
    marginLeft: 8,
  },
  featureGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
  },
  featureItem: {
    alignItems: 'center',
    padding: 12,
  },
  featureText: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
  connectedButton: {
    backgroundColor: '#34C759',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    flex: 1,
    marginLeft: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectedButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 12,
    marginLeft: 4,
  },
  connectButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 12,
    marginLeft: 4,
  },
  pendingButton: {
    backgroundColor: '#FF9500',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    flex: 1,
    marginLeft: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pendingButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 12,
    marginLeft: 4,
  },
  requestActions: {
    flexDirection: 'row',
    flex: 1,
    marginLeft: 6,
  },
  acceptButton: {
    backgroundColor: '#34C759',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    flex: 1,
    marginRight: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 12,
    marginLeft: 4,
  },
  declineButton: {
    backgroundColor: '#FF3B30',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    flex: 1,
    marginLeft: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  declineButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 12,
    marginLeft: 4,
  },
  requestsContainer: {
    flex: 1,
    width: '100%',
  },
  requestItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    marginBottom: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  requestAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  requestInfo: {
    flex: 1,
  },
  requestName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  requestType: {
    fontSize: 14,
    color: '#666',
  },
  requestInfoText: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  requestCommunity: {
    fontSize: 11,
    color: '#888',
    fontStyle: 'italic',
    marginTop: 2,
  },
  acceptRequestButton: {
    backgroundColor: '#34C759',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  acceptRequestText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 16,
    color: '#333',
  },
  cardsContainer: {
    padding: 16,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
    padding: 12,
  },
  image: {
    width: 100,
    height: 120,
    borderRadius: 8,
    marginRight: 12,
  },
  details: {
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  info: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  community: {
    fontSize: 13,
    color: '#888',
    marginBottom: 8,
    fontStyle: 'italic',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  viewButton: {
    backgroundColor: '#6C757D',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    flex: 1,
    marginRight: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 12,
    marginLeft: 4,
  },
});

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    width: '100%',
    maxWidth: 400,
    overflow: 'hidden',
    position: 'relative',
  },
  closeIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 10,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 15,
    padding: 4,
  },
  modalImage: {
    width: '100%',
    height: 300,
  },
  modalDetails: {
    padding: 20,
  },
  modalName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalInfo: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  modalCommunity: {
    fontSize: 16,
    color: '#888',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  closeButton: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
    flex: 1,
    marginRight: 8,
  },
    closeButtonText: {
    color: '#007AFF',
    textAlign: 'center',
    fontWeight: '600',
  },
});
export default MatchesScreen;