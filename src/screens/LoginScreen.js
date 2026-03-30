import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Toast from 'react-native-toast-message';
import api from "../api/axios"

export default function LoginScreen({ navigation }) {
  const [mobile, setMobile] = useState('');

  const isValid = mobile.length === 10;

 const handleLogin = async () => {
  if (!isValid) {
    Toast.show({
      type: 'error',
      text1: 'Invalid Number',
      text2: 'Enter a valid 10 digit mobile number',
    });
    return;
  }

  try {
    const response = await api.post('/user/login', {
        mobile_no: mobile,
        domain:"eeil.online",
        source:"app"
    });
    const data = response.data;

    if (data?.success) {
      Toast.show({
        type: 'success',
        text1: 'OTP Sent',
        text2: 'OTP has been sent to your mobile number',
      });

      navigation.navigate('Otp', { mobile });
    } else {
      Toast.show({
        type: 'error',
        text1: 'Login Failed',
        text2: data?.message || 'Failed to send OTP',
      });
    }
  } catch (error) {
    Toast.show({
      type: 'error',
      text1: 'Server Error',
      text2: 'Something went wrong',
    });

    console.log(error);
  }
};

  return (
  <View style={styles.container}>
    
    {/* Title */}
    <Text style={styles.heading}>Welcome 👋</Text>
    <Text style={styles.subText}>Login with your mobile number</Text>

    {/* Input Card */}
    <View style={styles.card}>
      <TextInput
        placeholder="Enter Mobile Number"
        placeholderTextColor="#999"
        keyboardType="numeric"
        maxLength={10}
        value={mobile}
        onChangeText={setMobile}
        style={styles.input}
      />

      <TouchableOpacity
        onPress={handleLogin}
        style={[
          styles.button,
          { opacity: isValid ? 1 : 0.5 },
        ]}
      >
        <Text style={styles.btnText}>Send OTP</Text>
      </TouchableOpacity>
    </View>

  </View>
);
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', // dark modern bg
    justifyContent: 'center',
    padding: 20,
  },

  heading: {
    fontSize: 28,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 5,
  },

  subText: {
    color: '#94a3b8',
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#1e293b',
    padding: 20,
    borderRadius: 16,
  },

  input: {
    backgroundColor: '#0f172a',
    color: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#6366f1', // modern purple/indigo
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});