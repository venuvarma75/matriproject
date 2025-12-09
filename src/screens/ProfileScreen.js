import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Share,
  Platform
} from "react-native";
import Icon from 'react-native-vector-icons/FontAwesome';
import BottomNavigationWrapper from './BottomNavigationWrapper';

const { width } = Dimensions.get('window');

const ViewProfile = ({ navigation, user, route }) => {
  // Use user from props or route params
  const profileData = user || route.params?.user || {};

  const handleEditProfile = () => {
    navigation.navigate('EditProfile', { user: profileData });
  };

  const handleShareProfile = async () => {
    try {
      await Share.share({
        message: `Check out ${profileData.firstName}'s profile on our matrimony app!`,
        url: 'https://your-app-domain.com', // Replace with your app link
        title: `${profileData.firstName}'s Profile`
      });
    } catch (error) {
      console.log('Error sharing profile:', error);
    }
  };

  const renderSection = (title, fields) => (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionBody}>
        {fields.map(field => {
          const value = profileData[field];
          const fieldConfig = {
            firstName: "First Name",
            lastName: "Last Name",
            age: "Age",
            gender: "Gender",
            profileFor: "Profile For",
            religion: "Religion",
            caste: "Caste",
            subCaste: "Sub Caste",
            motherTongue: "Mother Tongue",
            country: "Country",
            city: "City",
            maritalStatus: "Marital Status",
            noOfChildren: "Number of Children",
            height: "Height",
            highestEducation: "Highest Education",
            collegeName: "College/University",
            sector: "Sector",
            occupation: "Occupation",
            companyName: "Company Name",
            annualIncome: "Annual Income",
            workLocation: "Work Location",
            emailId: "Email",
            mobileNumber: "Mobile Number",
            aboutMe: "About Me",
            hobbies: "Hobbies",
            familyBackground: "Family Background",
            expectations: "Expectations"
          };

          return (
            <View key={field} style={styles.row}>
              <Text style={styles.label}>{fieldConfig[field] || field}:</Text>
              <Text style={styles.value}>
                {Array.isArray(value) 
                  ? value.join(", ") 
                  : (value || "Not specified")
                }
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );

  const fieldGroups = [
    {
      title: "Personal Information",
      fields: ['firstName', 'lastName', 'age', 'gender', 'profileFor']
    },
    {
      title: "Religion & Community",
      fields: ['religion', 'caste', 'subCaste', 'motherTongue']
    },
    {
      title: "Location",
      fields: ['country', 'city']
    },
    {
      title: "Marital Status & Physical",
      fields: ['maritalStatus', 'noOfChildren', 'height']
    },
    {
      title: "Education",
      fields: ['highestEducation', 'collegeName']
    },
    {
      title: "Career",
      fields: ['sector', 'occupation', 'companyName', 'annualIncome', 'workLocation']
    },
    {
      title: "Contact Information",
      fields: ['emailId', 'mobileNumber']
    },
    {
      title: "Additional Information",
      fields: ['aboutMe', 'hobbies', 'familyBackground', 'expectations']
    }
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={20} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Profile</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={handleShareProfile}
          >
            <Icon name="share" size={18} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={handleEditProfile}
          >
            <Icon name="edit" size={18} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.photoSection}>
            {profileData.photo ? (
              <Image 
                source={{ uri: profileData.photo }} 
                style={styles.profilePhoto}
              />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Icon name="user" size={40} color="#666" />
              </View>
            )}
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>
              {profileData.firstName} {profileData.lastName}
            </Text>
            <Text style={styles.profileAge}>
              {profileData.age} years • {profileData.gender}
            </Text>
            <Text style={styles.profileLocation}>
              {profileData.city}, {profileData.country}
            </Text>
            <Text style={styles.profileOccupation}>
              {profileData.occupation} • {profileData.companyName}
            </Text>
          </View>
        </View>

        {/* Profile Sections */}
        {fieldGroups.map((group, index) => 
          renderSection(group.title, group.fields)
        )}

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <TouchableOpacity 
            style={[styles.actionBtn, styles.primaryBtn]}
            onPress={handleEditProfile}
          >
            <Icon name="edit" size={16} color="#fff" />
            <Text style={styles.primaryBtnText}>Edit Profile</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionBtn, styles.secondaryBtn]}
            onPress={handleShareProfile}
          >
            <Icon name="share" size={16} color="#695019" />
            <Text style={styles.secondaryBtnText}>Share Profile</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNavigationWrapper navigation={navigation} activeTab="profile" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF8F2",
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingBottom: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
    padding: 16,
    marginBottom: 70, // Space for bottom navigation
  },
  profileHeader: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  photoSection: {
    marginRight: 16,
  },
  profilePhoto: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  photoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ddd',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  profileAge: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  profileLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  profileOccupation: {
    fontSize: 14,
    color: '#666',
  },
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#695019',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e8e2d2',
    paddingBottom: 8,
  },
  sectionBody: {
    // Content styles
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 14,
    color: '#666',
    flex: 1,
    fontWeight: '500',
  },
  value: {
    fontSize: 14,
    color: '#333',
    flex: 2,
    textAlign: 'right',
  },
  actionSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    gap: 8,
  },
  primaryBtn: {
    backgroundColor: '#695019',
  },
  secondaryBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#695019',
  },
  primaryBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  secondaryBtnText: {
    color: '#695019',
    fontWeight: '600',
  },
});

export default ViewProfile;