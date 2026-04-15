// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'; // [cite: 56]

// export default function LoginScreen({ navigation }) {
//   const [username, setUsername] = useState(''); // [cite: 58]
//   const [password, setPassword] = useState(''); // [cite: 59]

//   return (
//     <View style={styles.container}>
//       <Text style={styles.logo}>InstaLite</Text>
      
//       <TextInput
//         placeholder="Username"
//         style={styles.input}
//         value={username}
//         onChangeText={setUsername}
//       />
      
//       <TextInput
//         placeholder="Password"
//         style={styles.input}
//         value={password}
//         onChangeText={setPassword}
//         // [cite_start]secureTextEntry // Hides password characters [cite: 74]
//       />

//       <TouchableOpacity 
//         style={styles.button} 
//         // [cite_start]onPress={() => navigation.navigate('Home')} // Navigates to Home [cite: 78]
//       >
//         <Text style={styles.buttonText}>Login</Text>
//       </TouchableOpacity>

//       <TouchableOpacity onPress={() => navigation.navigate('Register')}>
//         <Text style={styles.link}>Don't have an account? Register</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1, // Uses Flexbox to fill the screen [cite: 90]
//     justifyContent: 'center', // Vertical centering 
//     padding: 25,
//     backgroundColor: '#000000'
//   },
//   logo: {
//     fontSize: 40,
//     textAlign: 'center',
//     marginBottom: 40,
//     color: '#ffffff',
//     fontWeight: 'bold'
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 15,
//     color: '#ffffff'
//   },
//   button: {
//     backgroundColor: '#0095f6', // Instagram Blue [cite: 109]
//     padding: 15,
//     borderRadius: 8,
//     alignItems: 'center'
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: 'bold'
//   },
//   link: {
//     textAlign: 'center',
//     marginTop: 20,
//     color: '#0095f6'
//   }
// });


//=================================================================================================================================================================


import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  TouchableWithoutFeedback, 
  Keyboard 
} from 'react-native';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Simple handler for login logic
  const handleLogin = () => {
    // Here you would normally validate inputs
    navigation.navigate('Home');
  };

  return (
    // KeyboardAvoidingView prevents the keyboard from hiding the input fields
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.innerContainer}>
          
          <Text style={styles.logo}>Instagram</Text>

          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Phone number, username or email"
              placeholderTextColor="#8e8e8e"
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              keyboardType="email-address"
            />

            <TextInput
              placeholder="Password"
              placeholderTextColor="#8e8e8e"
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            
            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={[
              styles.button, 
              { opacity: username && password ? 1 : 0.6 } // Visual feedback for disabled state
            ]} 
            onPress={handleLogin}
            disabled={!username || !password}
          >
            <Text style={styles.buttonText}>Log In</Text>
          </TouchableOpacity>

          <View style={styles.divider}>
             <View style={styles.line} />
             <Text style={styles.orText}>OR</Text>
             <View style={styles.line} />
          </View>

          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.signupLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
          
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  logo: {
    fontSize: 45,
    textAlign: 'center',
    marginBottom: 40,
    fontFamily: Platform.OS === 'ios' ? 'Snell Roundhand' : 'serif', 
    fontWeight: 'bold',
    color: '#ffffff',
  },
  inputContainer: {
    width: '100%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#2a2a2a',
    backgroundColor: '#1a1a1a',
    padding: 12,
    borderRadius: 5,
    marginBottom: 12,
    fontSize: 14,
    color: '#ffffff'
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 25,
  },
  forgotText: {
    color: '#0095f6',
    fontSize: 12,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#0095f6',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#363636',
  },
  orText: {
    marginHorizontal: 15,
    color: '#8e8e8e',
    fontWeight: '600',
    fontSize: 13,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    textAlign: 'center',
    color: '#8e8e8e',
    fontSize: 13,
  },
  link: {
    color: '#0095f6',
    fontWeight: 'bold',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  signupText: {
    color: '#8e8e8e',
    fontSize: 14,
  },
  signupLink: {
    color: '#0095f6',
    fontSize: 14,
    fontWeight: '600',
  },
});