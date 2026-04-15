// import React, { useEffect, useState } from 'react';
// import {
//   View, Text, StyleSheet, TouchableOpacity,
//   PermissionsAndroid, Alert, Platform
// } from 'react-native';

// export default function CameraScreen({ navigation }) {
//   const [permissionStatus, setPermissionStatus] = useState(null);

//   const requestCameraPermission = async () => {
//     if (Platform.OS === 'android') {
//       try {
//         const result = await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.CAMERA,
//           {
//             title: 'Camera Permission',
//             message: 'InstaLite needs access to your camera.',
//             buttonPositive: 'Allow',
//             buttonNegative: 'Deny',
//           }
//         );

//         if (result === PermissionsAndroid.RESULTS.GRANTED) {
//           setPermissionStatus('granted');
//         } else {
//           setPermissionStatus('denied');
//         }

//       } catch (error) {
//         Alert.alert('Error', 'Something went wrong.');
//       }
//     } else {
//       setPermissionStatus('granted'); // iOS
//     }
//   };

//   // Ask for permission as soon as screen opens
//   useEffect(() => {
//     requestCameraPermission();
//   }, []);

//   return (
//     <View style={styles.container}>

//       {permissionStatus === 'granted' && (
//         <View style={styles.messageBox}>
//           <Text style={styles.emoji}>✅</Text>
//           <Text style={styles.grantedText}>Camera Permission Granted!</Text>
//           <Text style={styles.subText}>Camera is ready to use.</Text>
//         </View>
//       )}

//       {permissionStatus === 'denied' && (
//         <View style={styles.messageBox}>
//           <Text style={styles.emoji}>❌</Text>
//           <Text style={styles.deniedText}>Camera Permission Denied</Text>
//           <Text style={styles.subText}>Please enable camera access in your device settings.</Text>
//           {/* Retry button */}
//           <TouchableOpacity style={styles.retryButton} onPress={requestCameraPermission}>
//             <Text style={styles.retryText}>Try Again</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       {permissionStatus === null && (
//         <Text style={styles.subText}>Requesting permission...</Text>
//       )}

//       {/* Back Button */}
//       <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
//         <Text style={styles.backText}>Go Back</Text>
//       </TouchableOpacity>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#000000',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 30,
//   },
//   messageBox: {
//     alignItems: 'center',
//     marginBottom: 40,
//   },
//   emoji: {
//     fontSize: 60,
//     marginBottom: 15,
//   },
//   grantedText: {
//     color: '#4CAF50',
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   deniedText: {
//     color: '#ed4956',
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   subText: {
//     color: '#8e8e8e',
//     fontSize: 14,
//     textAlign: 'center',
//   },
//   retryButton: {
//     marginTop: 20,
//     backgroundColor: '#0095f6',
//     paddingHorizontal: 30,
//     paddingVertical: 12,
//     borderRadius: 8,
//   },
//   retryText: {
//     color: '#ffffff',
//     fontWeight: '600',
//     fontSize: 15,
//   },
//   backButton: {
//     borderWidth: 1,
//     borderColor: '#363636',
//     paddingHorizontal: 30,
//     paddingVertical: 12,
//     borderRadius: 8,
//   },
//   backText: {
//     color: '#ffffff',
//     fontSize: 15,
//   },
// });


//=================================================================================================================================


import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  PermissionsAndroid, Platform
} from 'react-native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';

export default function CameraScreen({ navigation }) {
  const [permissionStatus, setPermissionStatus] = useState(null);
  const device = useCameraDevice('back'); // Use back camera

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const result = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'InstaLite needs access to your camera.',
            buttonPositive: 'Allow',
            buttonNegative: 'Deny',
          }
        );

        if (result === PermissionsAndroid.RESULTS.GRANTED) {
          setPermissionStatus('granted');
        } else {
          setPermissionStatus('denied');
        }
      } catch (error) {
        setPermissionStatus('denied');
      }
    } else {
      const permission = await Camera.requestCameraPermission();
      setPermissionStatus(permission === 'granted' ? 'granted' : 'denied');
    }
  };

  useEffect(() => {
    requestCameraPermission();
  }, []);

  // ✅ Permission granted — show live camera
  if (permissionStatus === 'granted' && device) {
    return (
      <View style={styles.cameraContainer}>
        <Camera
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={true}
        />
        {/* Back button floating over camera */}
        <TouchableOpacity style={styles.backOverlay} onPress={() => navigation.goBack()}>
          <Text style={styles.backOverlayText}>✕ Close</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ❌ Permission denied — show warning
  if (permissionStatus === 'denied') {
    return (
      <View style={styles.container}>
        <Text style={styles.emoji}>✕</Text>
        <Text style={styles.deniedText}>Camera Permission Denied</Text>
        <Text style={styles.subText}>Please enable camera access in your device settings.</Text>
        <TouchableOpacity style={styles.retryButton} onPress={requestCameraPermission}>
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ⏳ Loading state
  return (
    <View style={styles.container}>
      <Text style={styles.subText}>Opening camera...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  emoji: {
    fontSize: 70,
    color: '#ed4956',
    marginBottom: 15,
    fontWeight: 'bold',
  },
  deniedText: {
    color: '#ed4956',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subText: {
    color: '#8e8e8e',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#0095f6',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 15,
    width: '80%',
    alignItems: 'center',
  },
  retryText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 15,
  },
  backButton: {
    borderWidth: 1,
    borderColor: '#363636',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    width: '80%',
    alignItems: 'center',
  },
  backText: {
    color: '#ffffff',
    fontSize: 15,
  },
  backOverlay: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 8,
  },
  backOverlayText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});