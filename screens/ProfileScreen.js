import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
  ScrollView,
  StatusBar,
  SafeAreaView,
  Linking,
} from 'react-native';
import {
  Grid,
  Clapperboard,
  Bookmark,
  ChevronDown,
  Menu,
  PlusSquare,
  UserPlus,
  Home,
  Search,
  Send,
  User,
} from 'lucide-react-native';

const screenWidth = Dimensions.get('window').width;
const postSize = (screenWidth - 4) / 3; // 3 columns with 2px gap

// Sample grid posts using existing assets
const GRID_POSTS = [
  { id: '1', image: require('../assets/post1.jpg') },
  { id: '2', image: require('../assets/post.jpg') },
  { id: '3', image: require('../assets/post2.jpg') },
  { id: '4', image: require('../assets/post3.jpeg') },
  { id: '5', image: require('../assets/post2.jpeg') },
  { id: '6', image: require('../assets/profile.jpeg') },
];

// Story highlights data
const HIGHLIGHTS = [
  { id: '1', name: 'Travel', img: require('../assets/arya.jpg') },
  { id: '2', name: 'Food', img: require('../assets/aman.jpg') },
  { id: '3', name: 'Coding', img: require('../assets/aada.jpg') },
  { id: '4', name: 'Gym', img: require('../assets/abn.jpg') },
];

// --- SUB-COMPONENTS ---

// Top bar with username and icons
const ProfileHeader = () => (
  <View style={styles.topBar}>
    <View style={styles.usernameRow}>
      <Text style={styles.usernameTop}>bablubhaiya110</Text>
      <ChevronDown color="#ffffff" size={16} />
    </View>
    <View style={styles.topBarIcons}>
      <TouchableOpacity style={{ marginRight: 22 }}>
        <PlusSquare color="#ffffff" size={24} />
      </TouchableOpacity>
      <TouchableOpacity>
        <Menu color="#ffffff" size={24} />
      </TouchableOpacity>
    </View>
  </View>
);

// Profile info section (picture, stats, name, bio)
const ProfileInfo = () => (
  <View style={styles.profileSection}>
    {/* Profile picture and stats row */}
    <View style={styles.profileRow}>
      <View style={styles.profilePicBorder}>
        <Image source={require('../assets/me.jpg')} style={styles.profilePic} />
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>6</Text>
          <Text style={styles.statLabel}>Posts</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>248</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>312</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
      </View>
    </View>

    {/* Name and Bio */}
    <Text style={styles.displayName}>Aryaman Kanoi </Text>
    <Text style={styles.bio}>📱 React Native Developer</Text>
    <Text style={styles.bio}>🎓 Student | Learning to build cool apps</Text>
    <Text
      style={styles.bioLink}
      onPress={() => Linking.openURL('https://github.com/aryamankanoirvu')}
    >
      🔗 github.com
    </Text>

    {/* Action Buttons */}
    <View style={styles.actionRow}>
      <TouchableOpacity style={styles.editButton}>
        <Text style={styles.editButtonText}>Edit profile</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.shareButton}>
        <Text style={styles.shareButtonText}>Share profile</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.addPersonButton}>
        <UserPlus color="#ffffff" size={16} />
      </TouchableOpacity>
    </View>
  </View>
);

// Story highlights row
const HighlightsSection = () => (
  <View style={styles.highlightsContainer}>
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {/* New highlight button */}
      <View style={styles.highlightItem}>
        <View style={styles.newHighlightCircle}>
          <Text style={styles.plusIcon}>+</Text>
        </View>
        <Text style={styles.highlightText}>New</Text>
      </View>

      {HIGHLIGHTS.map((item) => (
        <View key={item.id} style={styles.highlightItem}>
          <View style={styles.highlightBorder}>
            <Image source={item.img} style={styles.highlightImage} />
          </View>
          <Text style={styles.highlightText}>{item.name}</Text>
        </View>
      ))}
    </ScrollView>
  </View>
);

// Tab selector (Posts, Reels, Tagged)
const TabSelector = ({ activeTab, setActiveTab }) => (
  <View style={styles.tabContainer}>
    <TouchableOpacity
      style={[styles.tab, activeTab === 'posts' && styles.activeTab]}
      onPress={() => setActiveTab('posts')}
    >
      <Grid color={activeTab === 'posts' ? '#ffffff' : '#8e8e8e'} size={22} />
    </TouchableOpacity>
    <TouchableOpacity
      style={[styles.tab, activeTab === 'reels' && styles.activeTab]}
      onPress={() => setActiveTab('reels')}
    >
      <Clapperboard color={activeTab === 'reels' ? '#ffffff' : '#8e8e8e'} size={22} />
    </TouchableOpacity>
    <TouchableOpacity
      style={[styles.tab, activeTab === 'tagged' && styles.activeTab]}
      onPress={() => setActiveTab('tagged')}
    >
      <Bookmark color={activeTab === 'tagged' ? '#ffffff' : '#8e8e8e'} size={22} />
    </TouchableOpacity>
  </View>
);

// --- MAIN SCREEN ---

export default function ProfileScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('posts');

  const renderGridItem = ({ item }) => (
    <TouchableOpacity>
      <Image source={item.image} style={styles.gridImage} />
    </TouchableOpacity>
  );

  const ListHeader = () => (
    <>
      <ProfileHeader />
      <ProfileInfo />
      <HighlightsSection />
      <TabSelector activeTab={activeTab} setActiveTab={setActiveTab} />
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <FlatList
        data={GRID_POSTS}
        keyExtractor={(item) => item.id}
        renderItem={renderGridItem}
        numColumns={3}
        ListHeaderComponent={<ListHeader />}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.gridRow}
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}><Home color="white" size={26} /></TouchableOpacity>
        <TouchableOpacity><Search color="white" size={26} /></TouchableOpacity>
        <TouchableOpacity><Send color="white" size={26} /></TouchableOpacity>
        <TouchableOpacity><Clapperboard color="white" size={26} /></TouchableOpacity>
        <TouchableOpacity><User color="white" size={26} /></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// --- STYLES ---

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },

  // Top Bar
  topBar: {
    marginTop: 28,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  usernameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  usernameTop: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginRight: 4,
  },
  topBarIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Profile Section
  profileSection: {
    paddingHorizontal: 15,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  profilePicBorder: {
    padding: 3,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: '#ff592f',
  },
  profilePic: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  statsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginLeft: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#8e8e8e',
    fontSize: 13,
    marginTop: 2,
  },

  // Name & Bio
  displayName: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 2,
  },
  bio: {
    color: '#ffffff',
    fontSize: 14,
    lineHeight: 20,
  },
  bioLink: {
    color: '#e0f1ff',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 2,
  },

  // Action Buttons
  actionRow: {
    flexDirection: 'row',
    marginTop: 15,
    marginBottom: 10,
  },
  editButton: {
    flex: 1,
    backgroundColor: '#262626',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    marginRight: 5,
  },
  editButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 13,
  },
  shareButton: {
    flex: 1,
    backgroundColor: '#262626',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    marginRight: 5,
  },
  shareButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 13,
  },
  addPersonButton: {
    backgroundColor: '#262626',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Highlights
  highlightsContainer: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#262626',
  },
  highlightItem: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  highlightBorder: {
    padding: 2,
    borderRadius: 36,
    borderWidth: 1,
    borderColor: '#363636',
  },
  highlightImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  newHighlightCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: '#363636',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusIcon: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '200',
  },
  highlightText: {
    color: '#ffffff',
    fontSize: 11,
    marginTop: 4,
  },

  // Tabs
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#262626',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#ffffff',
  },

  // Grid
  gridRow: {
    justifyContent: 'flex-start',
    gap: 2,
  },
  gridImage: {
    width: postSize,
    height: postSize,
    marginBottom: 2,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#262626',
    backgroundColor: '#000000',
    marginBottom: 15,
  },
});
