import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
// ✅ On utilise 'router' directement (plus simple)
import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';

// ✅ Assure-toi que le chemin './config' est bon (si le fichier est à côté)
import { LOGIN_URL, REGISTER_URL } from './config'; 

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = async () => {
    if (!email || !password || (!isLogin && !name)) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    setLoading(true);

    const url = isLogin ? LOGIN_URL : REGISTER_URL;
    const payload = isLogin 
      ? { email, password } 
      : { name, email, password };

    try {
      console.log(`Tentative vers :`, url);
      
      const response = await axios.post(url, payload);
      
      // Laravel renvoie le token et l'user
      const { access_token, user } = response.data;

      // 💾 On sauvegarde dans le téléphone
      await SecureStore.setItemAsync('user_token', access_token);
      
      // On sauvegarde le nom pour l'afficher plus tard
      if(user && user.name) {
        await SecureStore.setItemAsync('user_name', user.name);
      }

      Alert.alert('Succès', `Bienvenue ${user.name} !`);
      
      // 🚀 Redirection vers l'accueil
      router.replace('/(tabs)'); 

    } catch (error: any) {
      console.log("Erreur Auth:", error);
      const msg = error.response?.data?.message || "Une erreur est survenue.";
      Alert.alert('Echec', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.logoContainer}>
        <Ionicons name="diamond-outline" size={60} color="#D4AF37" />
        <Text style={styles.title}>Caftan<Text style={{color:'#D4AF37'}}>Location</Text></Text>
        <Text style={styles.subtitle}>{isLogin ? 'Espace Client' : 'Créer un compte'}</Text>
      </View>

      <View style={styles.form}>
        {!isLogin && (
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={20} color="#666" style={styles.icon} />
            <TextInput 
              style={styles.input} 
              placeholder="Nom complet" 
              placeholderTextColor="#999"
              value={name}
              onChangeText={setName}
            />
          </View>
        )}

        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={20} color="#666" style={styles.icon} />
          <TextInput 
            style={styles.input} 
            placeholder="Adresse Email" 
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.icon} />
          <TextInput 
            style={styles.input} 
            placeholder="Mot de passe" 
            placeholderTextColor="#999"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity style={styles.btn} onPress={handleAuth} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <Text style={styles.btnText}>{isLogin ? 'SE CONNECTER' : "S'INSCRIRE"}</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={styles.switchContainer}>
          <Text style={styles.switchText}>
            {isLogin ? "Pas encore de compte ? " : "Déjà membre ? "}
            <Text style={styles.switchLink}>{isLogin ? "Créer un compte" : "Se connecter"}</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', padding: 20 },
  logoContainer: { alignItems: 'center', marginBottom: 40 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginTop: 10 },
  subtitle: { fontSize: 16, color: '#888', marginTop: 5 },
  form: { width: '100%' },
  inputContainer: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1E1E', 
    borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: '#333', paddingHorizontal: 15
  },
  icon: { marginRight: 10 },
  input: { flex: 1, color: '#fff', paddingVertical: 15, fontSize: 16 },
  btn: {
    backgroundColor: '#D4AF37', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 10,
    shadowColor: '#D4AF37', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5
  },
  btnText: { fontWeight: 'bold', fontSize: 16, color: '#000' },
  switchContainer: { marginTop: 25, alignItems: 'center' },
  switchText: { color: '#888' },
  switchLink: { color: '#D4AF37', fontWeight: 'bold' }
});