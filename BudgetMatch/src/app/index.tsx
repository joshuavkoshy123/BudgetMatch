import { useState } from "react";
import { Text, View, StyleSheet, TextInput, Pressable, ActivityIndicator, Keyboard, KeyboardAvoidingView } from "react-native";
import { router } from 'expo-router';
import { useFonts, IBMPlexSans_400Regular, IBMPlexSans_700Bold } from '@expo-google-fonts/ibm-plex-sans';
import { Ionicons } from '@expo/vector-icons';

import DataManager from "@/data-manager";

export default function Index() {
  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const [isLoginValid, setIsLoginValid] = useState(true);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const [fontsLoaded] = useFonts({
    IBMPlexSans_400Regular,
    IBMPlexSans_700Bold,
  });

  if (!fontsLoaded) {
    return <ActivityIndicator size="large" />;
  }

  const login = async () => {
    if (form.username === "TestUser" && form.password === "Budget123") {
      await DataManager.loadData();
      router.replace("/(tabs)/expense-tracker");
    }
    else {
      setIsLoginValid(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <Pressable style={styles.page} onPress={Keyboard.dismiss}>
        <Text style={styles.pageTitle}>Welcome to BudgetMatch!</Text>
        <View style={styles.form}>
          <Text style={styles.formLabel}>Username</Text>
          <TextInput id="username" style={styles.formField}
            onChangeText={value => setForm({...form, username: value})} />
          <Text style={styles.formLabel}>Password</Text>
          <View style={styles.passwordField}>
            <TextInput
              id="password"
              style={[styles.formField, styles.passwordInput]}
              secureTextEntry={!isPasswordVisible}
              onChangeText={value => setForm({...form, password: value})}
            />
            <Pressable
              style={styles.passwordButton}
              onPress={() => setIsPasswordVisible(!isPasswordVisible)}
              accessibilityRole="button"
              accessibilityLabel={isPasswordVisible ? "Hide password" : "Show password"}
              hitSlop={8}
            >
              <Ionicons name={isPasswordVisible ? "eye-off-outline" : "eye-outline"} size={22} color="#25292e" />
            </Pressable>
          </View>
          {isLoginValid ? <></> : <Text style={styles.errorText}>Invalid username or password. Please try again.</Text>}
          <Pressable style={styles.formButton} onPress={login}>
            <Text style={[styles.formLabel, styles.formButtonText]}>Log In</Text>
          </Pressable>
        </View>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: '#25292e'
  },
  pageTitle: {
    width: "80%",
    paddingBottom: 40,
    textAlign: "center",
    fontSize: 30,
    fontWeight: 'bold',
    fontFamily: 'IBMPlexSans_700Bold',
    color: 'white'
  },
  form: {
    width: "80%",
    gap: 16
  },
  formLabel: {
    fontSize: 16,
    color: 'white'
  },
  formField: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: 'white'
  },
  passwordField: {
    position: 'relative',
  },
  passwordInput: {
    paddingRight: 44,
  },
  passwordButton: {
    position: 'absolute',
    right: 12,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  errorText: {
    textAlign: "center",
    color: "red",
    fontSize: 16,
    fontWeight: "bold",
  },
  formButton: {
    width: "30%",
    alignSelf: "center",
    alignItems: "center",
    marginTop: 30,
    color: 'white',
    backgroundColor: '#043574',
    borderWidth: 2,
    borderColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  formButtonText: {
    color: "white"
  }
});