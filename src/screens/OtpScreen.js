import { useState, useRef } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import api from "../api/axios";
import Toast from 'react-native-toast-message';

export default function OtpScreen({ navigation, route }) {
    const { mobile } = route.params || {};

    const OTP_LENGTH = 6;
    const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));

    const inputs = useRef([]);

    const handleChange = (value, index) => {
        if (value.length > 1) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // move forward
        if (value && index < OTP_LENGTH - 1) {
            inputs.current[index + 1].focus();
        }
    };

    const handleBackspace = (value, index) => {
        if (!value && index > 0) {
            inputs.current[index - 1].focus();
        }
    };

    const handleVerify = async () => {
        const finalOtp = otp.join('');

        if (finalOtp.length !== OTP_LENGTH) {
            Toast.show({
                type: 'error',
                text1: 'Invalid OTP',
                text2: 'Please enter full OTP',
            });
            return;
        }
        try {
            const response = await api.post('/user/verify-otp', {
                mobile_no: mobile,
                req_otp: finalOtp,
                domain: "eeil.online",
            });

            const data = response.data;

            if (data?.success) {
                Toast.show({
                    type: 'success',
                    text1: 'Login Successful',
                });

                navigation.replace('Main'); // better than navigate
            } else {
                Toast.show({
                    type: 'error',
                    text1: 'Invalid OTP',
                });

                setOtp(Array(OTP_LENGTH).fill('')); // reset OTP
                inputs.current[0].focus(); // focus first box
            }

        } catch (error) {
            Toast.show({
                type: 'error',
                text1: 'Server Error',
            });

            console.log(error.response?.data);
        }
        // dummy navigation

    };
    const isOtpComplete = otp.every(d => d !== '');
   return (
  <View style={styles.container}>

    {/* Header */}
    <View style={styles.header}>
      <Text style={styles.heading}>Verify Code 🔐</Text>
      <Text style={styles.subText}>
        We sent a code to{"\n"}
        <Text style={styles.mobile}>{mobile}</Text>
      </Text>
    </View>

    {/* OTP Card */}
    <View style={styles.card}>
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => (inputs.current[index] = ref)}
            style={[
              styles.otpBox,
              digit && styles.activeOtpBox
            ]}
            keyboardType="numeric"
            maxLength={1}
            value={digit}
            onChangeText={(value) => handleChange(value, index)}
            onKeyPress={({ nativeEvent }) => {
              if (nativeEvent.key === 'Backspace') {
                handleBackspace(digit, index);
              }
            }}
          />
        ))}
      </View>

      {/* Edit number */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.editText}>Edit Mobile Number `{mobile}`</Text>
      </TouchableOpacity>

      {/* Button */}
      <TouchableOpacity
        onPress={handleVerify}
        disabled={!isOtpComplete}
        style={[
          styles.button,
          { opacity: isOtpComplete ? 1 : 0.5 }
        ]}
      >
        <Text style={styles.btnText}>Verify & Continue</Text>
      </TouchableOpacity>
    </View>

  </View>
);
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 20,
    justifyContent: 'center',
  },

  header: {
    marginBottom: 30,
  },

  heading: {
    fontSize: 28,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 8,
  },

  subText: {
    color: '#94a3b8',
    fontSize: 14,
  },

  mobile: {
    color: 'white',
    fontWeight: '600',
  },

  card: {
    backgroundColor: '#1e293b',
    padding: 25,
    borderRadius: 20,
  },

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  otpBox: {
    width: 48,
    height: 55,
    backgroundColor: '#0f172a',
    color: 'white',
    fontSize: 20,
    textAlign: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },

  activeOtpBox: {
    borderColor: '#6366f1',
  },

  editText: {
    color: '#94a3b8',
    textAlign: 'center',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#6366f1',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});