import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { 
  Heart, 
  MessageCircle, 
  Send, 
  Home, 
  Search, 
  PlusSquare, 
  Clapperboard, 
  User 
} from 'lucide-react-native';

// --- DATA ---
const POSTS = [
  {
    id: '1',
    user: 'brandshapper',
    caption: ' Marketing nahi toh business ka future hi blur ho jata hai 📉 ...',
    profile: require('../assets/p1.jpg'),
    postImage: require('../assets/post1.jpg'),
  },
  {
    id: '2',
    user: 'meow.fia',
    caption: ' Wanna fight? 🥊...',
    profile: require('../assets/meow.jpg'),
    postImage: require('../assets/post.jpg'),
  },
];

const STORIES = [
  { id: '1', name: 'Your story', img: require('../assets/me.jpg') },
  { id: '2', name: 'aman._.verma', img: require('../assets/aman.jpg') },
  { id: '3', name: 'aadxarsh_', img: require('../assets/aada.jpg') },
  { id: '4', name: 'abneeth_', img: require('../assets/abn.jpg') },
  { id: '5', name: 'aryaman_kanoi', img: require('../assets/arya.jpg') },
];

// --- SUB-COMPONENTS ---

// ✅ navigation is passed as a prop so the + button can navigate to CameraScreen
const Header = ({ navigation }) => (
  <View style={styles.header}>
    <TouchableOpacity onPress={() => navigation.navigate('Camera')}>
      <PlusSquare color="white" size={24} />
    </TouchableOpacity>

    <Text style={styles.logo}>Instagram</Text>

    <TouchableOpacity>
      <Heart color="white" size={24} />
    </TouchableOpacity>
  </View>
);

const StoriesSection = () => (
  <View>
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false} 
      style={styles.storyContainer}
    >
      {STORIES.map((story) => (
        <View key={story.id} style={styles.storyItem}>
          <View style={styles.storyBorder}>
            <Image source={story.img} style={styles.storyImage} />
          </View>
          <Text style={styles.storyText}>{story.name}</Text>
        </View>
      ))}
    </ScrollView>
  </View>
);

const PostItem = ({ item }) => (
  <View style={styles.postCard}>
    <View style={styles.postHeader}>
      <Image source={item.profile} style={styles.profileImage} />
      <Text style={styles.username}>{item.user}</Text>
    </View>

    <Image source={item.postImage} style={styles.postImage} />

    <View style={styles.actions}>
      <TouchableOpacity style={styles.actionIcon}><Heart color="white" size={24} /></TouchableOpacity>
      <TouchableOpacity style={styles.actionIcon}><MessageCircle color="white" size={24} /></TouchableOpacity>
      <TouchableOpacity style={styles.actionIcon}><Send color="white" size={24} /></TouchableOpacity>
    </View>

    <View style={styles.captionContainer}>
      <Text style={styles.caption}>
        <Text style={styles.boldText}>{item.user} </Text>
        {item.caption}
      </Text>
    </View>
  </View>
);

// --- MAIN SCREEN ---

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <FlatList
        data={POSTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostItem item={item} />}
        ListHeaderComponent={
          <>
            {/* ✅ Pass navigation into Header so + button works */}
            <Header navigation={navigation} />
            <StoriesSection />
          </>
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity><Home color="white" size={26} /></TouchableOpacity>
        <TouchableOpacity><Search color="white" size={26} /></TouchableOpacity>
        <TouchableOpacity><Send color="white" size={26} /></TouchableOpacity>
        <TouchableOpacity><Clapperboard color="white" size={26} /></TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}><User color="white" size={26} /></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    marginTop: 28,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#000000',
  },
  logo: {
    color: '#ffffff',
    marginTop: 0,
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'serif',
  },
  storyContainer: {
    color: '#ffffff',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#000000',
  },
  storyItem: {
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  storyBorder: {
    padding: 3,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#ff592f', 
  },
  storyImage: {
    width: 65,
    height: 65,
    borderRadius: 35,
  },
  storyText: {
    color: '#ffffff',
    marginTop: 5,
    fontSize: 12,
  },
  postCard: {
    marginTop: 10,
  },
  postHeader: {
    color: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  profileImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  username: {
    fontWeight: '600',
    color: '#ffffff',
  },
  postImage: {
    width: '100%',
    height: 400,
    resizeMode: 'cover',
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 24,
    marginRight: 18,
  },
  caption: {
    paddingHorizontal: 12,
    marginBottom: 10,
    color: '#ffffff',
    fontSize: 14,
  },
  captionContainer: {
    paddingHorizontal: 12,
    marginBottom: 10,
    color: '#ffffff',
  },
  boldText: {
    fontWeight: 'bold',
    color: '#ffffff',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#000000',
    backgroundColor: '#000000',
    marginBottom: 15,
  },
});



//==================================================card view of home screen==================================================

// import React from 'react';
// import { PermissionsAndroid, Alert } from 'react-native';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   FlatList,
//   Image,
//   StatusBar,
//   TouchableOpacity
// } from 'react-native';

// export default function HomeScreen({ navigation }) {

//   const posts = [
//     {
//       id: '1',
//       user: 'john_doe',
//       caption: 'Beautiful sunset 🌅',
//       profile: require('../assets/p1.jpg'),
//       postImage: require('../assets/post1.jpg')
//     },
//     {
//       id: '2',
//       user: 'emma_wat',
//       caption: 'Vacation vibes 🌴',
//       profile: require('../assets/meow.jpg'),
//       postImage: require('../assets/post.jpg')
//     }
//   ];

//   const requestCameraPermission = async () => {
//     try {
//       const granted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.CAMERA,
//         {
//           title: "Camera Permission",
//           message: "InstaLite needs camera access to upload posts",
//           buttonNeutral: "Ask Me Later",
//           buttonNegative: "Cancel",
//           buttonPositive: "OK"
//         }
//       );

//       if (granted === PermissionsAndroid.RESULTS.GRANTED) {
//         Alert.alert("Permission Granted", "You can now use the camera 📷");
//       } else {
//         Alert.alert("Permission Denied", "Camera access was denied");
//       }

//     } catch (err) {
//       console.warn(err);
//     }
//   };

//   return (
//     <View style={styles.container}>

//       {/* STATUS BAR */}
//       <StatusBar backgroundColor="#fff" barStyle="dark-content" />

//       {/* HEADER */}
//       <View style={styles.header}>
//         <Text style={styles.logo}>Instagram</Text>
//         <View style={{ flexDirection: 'row' }}>
//           <Text style={styles.icon}>♥</Text>
//           <Text style={styles.icon}>✉</Text>
//         </View>
//       </View>

//       {/* STORIES */}
//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         style={styles.storyContainer}
//       >
//         <View style={styles.storyItem}>
//           <View style={styles.storyBorder}>
//             <Image
//               source={require('../assets/me.jpg')}
//               style={styles.storyImage}
//             />
//           </View>
//           <Text style={styles.storyText}>your_story</Text>
//         </View>

//         <View style={styles.storyItem}>
//           <View style={styles.storyBorder}>
//             <Image
//               source={require('../assets/aman.jpg')}
//               style={styles.storyImage}
//             />
//           </View>
//           <Text style={styles.storyText}>john</Text>
//         </View>
//       </ScrollView>

//       {/* POSTS */}
//       <FlatList
//         data={posts}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={{ padding: 10 }}
//         renderItem={({ item }) => (
//           <View style={styles.postCard}>

//             <View style={styles.postHeader}>
//               <Image source={item.profile} style={styles.profileImage} />
//               <Text style={styles.username}>{item.user}</Text>
//             </View>

//             <Image source={item.postImage} style={styles.postImage} />

//             <View style={styles.actions}>
//               <Text style={styles.actionIcon}>♥</Text>
//               <Text style={styles.actionIcon}>💬</Text>
//               <Text style={styles.actionIcon}>↗</Text>
//             </View>

//             <Text style={styles.caption}>
//               <Text style={{ fontWeight: 'bold' }}>{item.user} </Text>
//               {item.caption}
//             </Text>

//           </View>
//         )}
//       />

//       {/* Bottom Navigation */}
//       <View style={styles.bottomNav}>
//         <Text style={styles.navIcon}>🏠</Text>
//         <Text style={styles.navIcon}>🔍</Text>

//         {/* CAMERA BUTTON */}
//         <TouchableOpacity onPress={requestCameraPermission}>
//           <Text style={styles.navIcon}>➕</Text>
//         </TouchableOpacity>

//         <Text style={styles.navIcon}>🎬</Text>

//         {/* PROFILE BUTTON */}
//         <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
//           <Text style={styles.navIcon}>👤</Text>
//         </TouchableOpacity>
//       </View>

//     </View>
//   );
// }

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     backgroundColor: '#f2f2f2'   // card effect background
//   },

//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 15,
//     backgroundColor: '#fff',
//     borderBottomWidth: 0.5,
//     borderColor: '#ccc'
//   },

//   logo: {
//     fontSize: 22,
//     fontWeight: 'bold'
//   },

//   icon: {
//     fontSize: 20,
//     marginLeft: 15
//   },

//   storyContainer: {
//     paddingVertical: 10,
//     paddingLeft: 10,
//     backgroundColor: '#fff'
//   },

//   storyItem: {
//     alignItems: 'center',
//     marginRight: 15
//   },

//   storyBorder: {
//     padding: 3,
//     borderRadius: 40,
//     borderWidth: 2,
//     borderColor: 'pink'
//   },

//   storyImage: {
//     width: 70,
//     height: 70,
//     borderRadius: 35
//   },

//   storyText: {
//     marginTop: 5,
//     fontSize: 12
//   },

//   /* CARD STYLE */
//   postCard: {
//     backgroundColor: '#fff',
//     marginBottom: 15,
//     borderRadius: 10,
//     padding: 10,

//     elevation: 5,
//     shadowColor: '#000',
//     shadowOpacity: 0.2,
//     shadowRadius: 5
//   },

//   postHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10
//   },

//   profileImage: {
//     width: 35,
//     height: 35,
//     borderRadius: 20,
//     marginRight: 10
//   },

//   username: {
//     fontWeight: 'bold'
//   },

//   postImage: {
//     width: '100%',
//     height: 300,
//     borderRadius: 10
//   },

//   actions: {
//     flexDirection: 'row',
//     marginTop: 10
//   },

//   actionIcon: {
//     fontSize: 22,
//     marginRight: 15
//   },

//   caption: {
//     marginTop: 5
//   },

//   bottomNav: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     padding: 12,
//     backgroundColor: '#fff',
//     borderTopWidth: 0.5,
//     borderColor: '#ccc'
//   },

//   navIcon: {
//     fontSize: 22
//   }

// });
