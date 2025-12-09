 // ChatScreen.js
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  BackHandler,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import BottomNavigationWrapper from './BottomNavigationWrapper';

const ChatScreen = ({ route, navigation, user }) => {
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "Priya Sharma",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      messages: [
        { sender: "Priya Sharma", text: "Hi Naveen, how are you?", time: "10:30 AM" },
        { sender: "Me", text: "I'm good, thanks Priya!", time: "10:32 AM" },
      ],
    },
    {
      id: 2,
      name: "Rahul Mehta",
      avatar: "https://randomuser.me/api/portraits/men/41.jpg",
      messages: [
        { sender: "Rahul Mehta", text: "Hey! Did you check the proposal?", time: "Yesterday" },
      ],
    },
    {
      id: 3,
      name: "Sneha Reddy",
      avatar: "https://randomuser.me/api/portraits/women/75.jpg",
      messages: [
        { sender: "Sneha Reddy", text: "Hi! Are you free this weekend?", time: "2:45 PM" },
      ],
    },
  ]);

  const [selectedChatId, setSelectedChatId] = useState(1);
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [viewState, setViewState] = useState('chatList'); // 'chatList', 'chatWindow'
  const flatListRef = useRef(null);

  const selectedChat = chats.find((chat) => chat.id === selectedChatId);

  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleHardwareBackPress);
    
    return () => backHandler.remove();
  }, [viewState]);

  const handleHardwareBackPress = () => {
    if (viewState === 'chatWindow') {
      handleBackToChatList();
      return true; // Prevent default back behavior
    } else if (viewState === 'chatList') {
      handleBackToDashboard();
      return true; // Prevent default back behavior
    }
    return false; // Use default back behavior
  };

  const handleSend = () => {
    if (!message.trim()) return;
    const newMessage = {
      sender: "Me",
      text: message,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === selectedChatId
          ? { ...chat, messages: [...chat.messages, newMessage] }
          : chat
      )
    );

    setMessage("");
  };

  // Handle back navigation to dashboard
  const handleBackToDashboard = () => {
    console.log('Going back to dashboard');
    navigation.navigate('Dashboard');
  };

  // Handle back to chat list (when in mobile view)
  const handleBackToChatList = () => {
    console.log('Going back to chat list');
    setViewState('chatList');
  };

  // Handle chat selection
  const handleChatSelect = (chatId) => {
    setSelectedChatId(chatId);
    if (Platform.OS !== 'web') {
      setViewState('chatWindow');
    }
  };

  // Combined back handler that works for both views
  const handleUniversalBack = () => {
    console.log('Universal back pressed, current viewState:', viewState);
    if (viewState === 'chatWindow') {
      handleBackToChatList();
    } else {
      handleBackToDashboard();
    }
  };

  useEffect(() => {
    // Scroll to bottom when messages change
    if (flatListRef.current && selectedChat?.messages.length) {
      setTimeout(() => {
        flatListRef.current.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [selectedChat?.messages]);

  // Filter chats by search term
  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderChatItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.chatlistItem,
        selectedChatId === item.id && styles.selectedChatItem,
      ]}
      onPress={() => handleChatSelect(item.id)}
    >
      <Image source={{ uri: item.avatar }} style={styles.chatlistAvatar} />
      <View style={styles.chatlistContent}>
        <Text style={styles.chatlistName}>{item.name}</Text>
        <Text style={styles.chatlistLastMessage} numberOfLines={1}>
          {item.messages[item.messages.length - 1]?.text}
        </Text>
        <Text style={styles.chatlistTime}>
          {item.messages[item.messages.length - 1]?.time}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderMessage = ({ item, index }) => (
    <View
      style={[
        styles.chatBubble,
        item.sender === "Me" ? styles.myMessage : styles.theirMessage,
      ]}
    >
      <Text style={item.sender === "Me" ? styles.myMessageText : styles.theirMessageText}>
        {item.text}
      </Text>
      <Text style={[
        styles.chatTime,
        item.sender === "Me" ? styles.myChatTime : styles.theirChatTime
      ]}>
        {item.time}
      </Text>
    </View>
  );

  // Determine which view to show based on platform and state
  const showChatList = Platform.OS === 'web' || viewState === 'chatList';
  const showChatWindow = Platform.OS === 'web' || viewState === 'chatWindow';

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.chatpageContainer}>
          {/* Chat List - Always visible on web, conditionally on mobile */}
          {showChatList && (
            <View style={[
              styles.chatlistContainer,
              Platform.OS === 'web' && styles.chatlistContainerWeb,
              Platform.OS !== 'web' && styles.chatlistContainerMobile
            ]}>
              <View style={styles.chatlistHeader}>
                {/* Back button for mobile when in chat list */}
                {Platform.OS !== 'web' && (
                  <TouchableOpacity 
                    onPress={handleBackToDashboard} 
                    style={styles.backButton}
                    testID="chat-list-back-button"
                  >
                    <Icon name="arrow-back" size={24} color="#0078ff" />
                    <Text style={styles.backButtonText}>Back</Text>
                  </TouchableOpacity>
                )}
                <Text style={styles.headerTitle}>SaathJanam</Text>
              </View>

              {/* Search Bar */}
              <View style={styles.searchContainer}>
                <Icon name="search" size={18} color="#666" />
                <TextInput
                  placeholder="Search chats..."
                  value={searchTerm}
                  onChangeText={setSearchTerm}
                  style={styles.searchInput}
                  placeholderTextColor="#666"
                />
              </View>

              {/* Chat Items */}
              <View style={styles.chatList}>
                {filteredChats.length > 0 ? (
                  <FlatList
                    data={filteredChats}
                    renderItem={renderChatItem}
                    keyExtractor={(item) => item.id.toString()}
                    showsVerticalScrollIndicator={false}
                  />
                ) : (
                  <View style={styles.noResults}>
                    <Icon name="search-outline" size={48} color="#ccc" />
                    <Text style={styles.noResultsText}>No chats found</Text>
                    <Text style={styles.noResultsSubText}>
                      {searchTerm ? 'Try a different search term' : 'Start a new conversation'}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {/* Chat Window */}
          {showChatWindow && (
            <View style={[
              styles.chatwindowContainer,
              Platform.OS !== 'web' && styles.chatwindowContainerMobile
            ]}>
              <View style={styles.chatwindowHeader}>
                <View style={styles.chatwindowUser}>
                  {/* Back button for mobile in chat window - positioned before image */}
                  {Platform.OS !== 'web' && (
                    <TouchableOpacity 
                      onPress={handleUniversalBack} 
                      style={styles.chatBackButton}
                      testID="chat-window-back-button"
                    >
                      <Icon name="arrow-back" size={24} color="#0078ff" />
                      <Text style={styles.backButtonText}>Back</Text>
                    </TouchableOpacity>
                  )}
                  <Image
                    source={{ uri: selectedChat?.avatar }}
                    style={styles.chatwindowAvatar}
                  />
                  <View style={styles.chatwindowUserInfo}>
                    <Text style={styles.chatwindowName}>{selectedChat?.name}</Text>
                    <Text style={styles.activeStatus}>Active now</Text>
                  </View>
                </View>
              </View>

              {/* Messages */}
              <View style={styles.chatwindowMessages}>
                {selectedChat?.messages && selectedChat.messages.length > 0 ? (
                  <FlatList
                    ref={flatListRef}
                    data={selectedChat.messages}
                    renderItem={renderMessage}
                    keyExtractor={(item, index) => index.toString()}
                    showsVerticalScrollIndicator={false}
                    onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
                  />
                ) : (
                  <View style={styles.noMessages}>
                    <Icon name="chatbubble-outline" size={48} color="#ccc" />
                    <Text style={styles.noMessagesText}>No messages yet</Text>
                    <Text style={styles.noMessagesSubText}>Start the conversation!</Text>
                  </View>
                )}
              </View>

              {/* Input */}
              <KeyboardAvoidingView 
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.chatwindowInput}
              >
                <TextInput
                  placeholder="Type a message..."
                  value={message}
                  onChangeText={setMessage}
                  style={styles.input}
                  placeholderTextColor="#666"
                  multiline
                />
                <TouchableOpacity 
                  onPress={handleSend} 
                  style={[
                    styles.sendButton,
                    !message.trim() && styles.sendButtonDisabled
                  ]}
                  disabled={!message.trim()}
                >
                  <Icon name="send" size={20} color="white" />
                </TouchableOpacity>
              </KeyboardAvoidingView>
            </View>
          )}
        </View>
      </SafeAreaView>

      {/* Bottom Navigation */}
      <BottomNavigationWrapper navigation={navigation} activeTab="chat" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  safeArea: {
    flex: 1,
    marginBottom: 70, // Space for bottom navigation
  },
  chatpageContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  // Chat List Styles
  chatlistContainer: {
    borderRightWidth: 1,
    borderRightColor: '#ddd',
    backgroundColor: '#fff',
  },
  chatlistContainerWeb: {
    width: '30%',
  },
  chatlistContainerMobile: {
    width: '100%',
  },
  chatlistHeader: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 16,
    padding: 8,
    zIndex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#0078ff',
    fontSize: 16,
    marginLeft: 8,
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0078ff',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f3f4',
    margin: 10,
    padding: 8,
    borderRadius: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#000',
  },
  chatList: {
    flex: 1,
  },
  chatlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  selectedChatItem: {
    backgroundColor: '#e8f0fe',
    borderLeftWidth: 3,
    borderLeftColor: '#0078ff',
  },
  chatlistAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  chatlistContent: {
    flex: 1,
  },
  chatlistName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
    color: '#333',
  },
  chatlistLastMessage: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  chatlistTime: {
    fontSize: 12,
    color: '#999',
  },
  noResults: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  noResultsText: {
    color: '#888',
    fontSize: 16,
    marginTop: 8,
  },
  noResultsSubText: {
    color: '#aaa',
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  // Chat Window Styles
  chatwindowContainer: {
    flex: 1,
    backgroundColor: '#fdfdfd',
  },
  chatwindowContainerMobile: {
    width: '100%',
  },
  chatwindowHeader: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
  },
  chatwindowUser: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  chatBackButton: {
    padding: 8,
    marginRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chatwindowAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  chatwindowUserInfo: {
    flex: 1,
  },
  chatwindowName: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 2,
    color: '#333',
  },
  activeStatus: {
    color: '#2ecc71',
    fontSize: 14,
  },
  chatwindowMessages: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  noMessages: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  noMessagesText: {
    color: '#888',
    fontSize: 16,
    marginTop: 8,
  },
  noMessagesSubText: {
    color: '#aaa',
    fontSize: 14,
    marginTop: 4,
  },
  chatBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16,
    marginVertical: 4,
    marginHorizontal: 16,
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#0078ff',
    borderBottomRightRadius: 4,
  },
  theirMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  myMessageText: {
    color: 'white',
    fontSize: 15,
  },
  theirMessageText: {
    color: '#333',
    fontSize: 15,
  },
  chatTime: {
    fontSize: 11,
    marginTop: 4,
    textAlign: 'right',
  },
  myChatTime: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  theirChatTime: {
    color: 'rgba(0, 0, 0, 0.5)',
  },
  chatwindowInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    padding: 10,
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 10,
    fontSize: 15,
    backgroundColor: '#fff',
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#0078ff',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#ccc',
  },
});

export default ChatScreen;