import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';

export default function RegisterScreen({ navigation }) {
  // State management for form inputs
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);

  // Validate form whenever inputs change
  useEffect(() => {
    validateForm();
  }, [phoneNumber, email, firstName, lastName, username, password, dateOfBirth]);

  // Validate all fields
  const validateForm = () => {
    let newErrors = {};

    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = 'Mobile number is required.';
    } else if (!/^[0-9]{10}$/.test(phoneNumber.replace(/[^0-9]/g, ''))) {
      newErrors.phoneNumber = 'Enter a valid phone number.';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Enter a valid email address.';
    }

    if (!firstName.trim()) {
      newErrors.firstName = 'First name is required.';
    }

    if (!lastName.trim()) {
      newErrors.lastName = 'Last name is required.';
    }

    if (!username.trim()) {
      newErrors.username = 'Username is required.';
    } else if (username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters.';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    if (!dateOfBirth.trim()) {
      newErrors.dateOfBirth = 'Date of birth is required.';
    } else if (!/^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/.test(dateOfBirth)) {
      newErrors.dateOfBirth = 'Use MM/DD/YYYY format.';
    }

    setErrors(newErrors);
    setIsFormValid(Object.keys(newErrors).length === 0);
  };

  // Handle date of birth with auto-formatting (MM/DD/YYYY)
  const handleDateOfBirthChange = (value) => {
    // Remove all non-numeric characters
    const numericValue = value.replace(/[^0-9]/g, '');
    
    // Limit to 8 digits (MMDDYYYY)
    if (numericValue.length > 8) {
      return;
    }
    
    // Auto-format: MM/DD/YYYY
    let formatted = '';
    if (numericValue.length > 0) {
      formatted = numericValue.slice(0, 2);
    }
    if (numericValue.length > 2) {
      formatted += '/' + numericValue.slice(2, 4);
    }
    if (numericValue.length > 4) {
      formatted += '/' + numericValue.slice(4, 8);
    }
    
    setDateOfBirth(formatted);
  };

  // Handle registration
  const handleRegister = () => {
    if (isFormValid) {
      navigation.navigate('Login');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          {/* Instagram Logo */}
          <Text style={styles.logo}>Instagram</Text>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            Sign up to see photos and videos from your friends.
          </Text>

          {/* Phone number or Email */}
          <TextInput
            placeholder="Mobile number"
            placeholderTextColor="#8e8e8e"
            style={styles.input}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
          />

          <TextInput
            placeholder="Email address"
            placeholderTextColor="#8e8e8e"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {/* First Name & Last Name */}
          <View style={styles.nameRow}>
            <TextInput
              placeholder="First name"
              placeholderTextColor="#8e8e8e"
              style={[styles.input, styles.nameInput]}
              value={firstName}
              onChangeText={setFirstName}
            />
            <TextInput
              placeholder="Last name"
              placeholderTextColor="#8e8e8e"
              style={[styles.input, styles.nameInput]}
              value={lastName}
              onChangeText={setLastName}
            />
          </View>

          {/* Username */}
          <TextInput
            placeholder="Username"
            placeholderTextColor="#8e8e8e"
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          {/* Password */}
          <TextInput
            placeholder="Password"
            placeholderTextColor="#8e8e8e"
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {/* Date of Birth */}
          <TextInput
            placeholder="Date of birth (MM/DD/YYYY)"
            placeholderTextColor="#8e8e8e"
            style={styles.input}
            value={dateOfBirth}
            onChangeText={handleDateOfBirthChange}
            keyboardType="numeric"
          />

          {/* Display Errors */}
          <View style={styles.errorsContainer}>
            {Object.values(errors).map((error, index) => (
              <Text key={index} style={styles.error}>{error}</Text>
            ))}
          </View>

          {/* Terms & Policy Info */}
          <Text style={styles.termsText}>
            People who use our service may have uploaded your contact information
            to Instagram.{' '}
            <Text style={styles.linkText}>Learn more</Text>
          </Text>

          <Text style={styles.termsText}>
            By signing up, you agree to our{' '}
            <Text style={styles.linkText}>Terms</Text>,{' '}
            <Text style={styles.linkText}>Privacy Policy</Text> and{' '}
            <Text style={styles.linkText}>Cookies Policy</Text>.
          </Text>

          {/* Sign Up Button */}
          <TouchableOpacity
            style={[
              styles.button,
              { opacity: isFormValid ? 1 : 0.5 },
            ]}
            onPress={handleRegister}
            disabled={!isFormValid}
          >
            <Text style={styles.buttonText}>Sign up</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Already have account */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>Log in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: '#000000',
  },
  logo: {
    fontSize: 45,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#ffffff',
    fontFamily: Platform.OS === 'ios' ? 'Snell Roundhand' : 'serif',
  },
  subtitle: {
    fontSize: 15,
    color: '#8e8e8e',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
  },
  input: {
    borderWidth: 1,
    borderColor: '#2a2a2a',
    backgroundColor: '#1a1a1a',
    padding: 12,
    marginBottom: 12,
    borderRadius: 5,
    color: '#ffffff',
    fontSize: 14,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nameInput: {
    width: '48%',
  },
  button: {
    backgroundColor: '#0095f6',
    padding: 14,
    borderRadius: 8,
    marginTop: 5,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 15,
  },
  termsText: {
    color: '#8e8e8e',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 18,
  },
  linkText: {
    color: '#1696ff',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#363636',
  },
  dividerText: {
    color: '#8e8e8e',
    paddingHorizontal: 15,
    fontSize: 13,
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  loginText: {
    color: '#8e8e8e',
    fontSize: 14,
  },
  loginLink: {
    color: '#0095f6',
    fontSize: 14,
    fontWeight: '600',
  },
  errorsContainer: {
    marginTop: 8,
    marginBottom: 12,
  },
  error: {
    color: '#ff6b6b',
    fontSize: 12,
    marginBottom: 4,
    fontWeight: '500',
  },
});