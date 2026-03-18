import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Image, Alert } from 'react-native';
import { db } from '../database/firebase';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigation } from '@react-navigation/native';

export default function Pantalla1() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const auth = getAuth(); 

  const handleSignIn = () => {
    if (email === '' || password === '') {
      Alert.alert('Aviso', 'Por favor, ingresa tu correo y contraseña');
      return;
    }

    
    signInWithEmailAndPassword(auth, email.trim(), password.trim())
      .then((userCredential) => {
        const user = userCredential.user;
        console.log('Usuario autenticado:', user.email);
        Alert.alert("Éxito", "Sesión iniciada correctamente");
        navigation.navigate('pantalla2'); 
      })
      .catch((error) => {
        console.log('Error de autenticación:', error.code);
       
        if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-login-credentials') {
          Alert.alert("Error", "El correo o la contraseña son incorrectos.");
        } else if (error.code === 'auth/wrong-password') {
          Alert.alert("Error", "Contraseña incorrecta.");
        } else if (error.code === 'auth/invalid-email') {
          Alert.alert("Error", "El formato del correo no es válido.");
        } else {
          Alert.alert("Error", "Ocurrió un error inesperado. Intenta de nuevo.");
        }
      });
  };

  return (
    <View style={styles.container}>
      <View style={styles.caja}>
        <Text style={styles.titlePrincipal}>Bienvenido!</Text>
        <Image source={require('./img/logo-removebg-preview.jpg')} style={styles.logo} />
      </View>

      <View style={styles.principal}>
        <Text style={styles.subtitle}>
          Gestionemos Tu Salud Juntos y Mantegamos Al Tanto Tus Objetivos
        </Text>
        
        <Text style={styles.title}>Login</Text>
        
        <Text style={styles.user}>Correo</Text>
        <TextInput 
          style={styles.input} 
          placeholder='correo@ejemplo.com' 
          value={email}
          onChangeText={(text) => setEmail(text)} 
          autoCapitalize="none"
          keyboardType="email-address"
        />
        
        <Text style={styles.user}>Contraseña</Text>
        <TextInput 
          style={styles.input} 
          placeholder='Contraseña' 
          secureTextEntry={true} 
          value={password}
          onChangeText={(text) => setPassword(text)} 
        />
        
        <TouchableOpacity style={styles.button} onPress={handleSignIn}>
          <Text style={styles.Inicio}>Iniciar sesión</Text>
        </TouchableOpacity>

        <View style={styles.contenerdorBotones}>
          <TouchableOpacity 
            style={styles.recuperar} 
            onPress={() => navigation.navigate('nueva_contrasena')}
          >
            <Text style={styles.txtBotones}>¿Olvidaste tu Contraseña?</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.nuevo} 
            onPress={() => navigation.navigate('nuevo_usuario')}
          >
            <Text style={styles.txtBotones}>Usuario nuevo</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#dbd3d3' },
  caja: { backgroundColor: '#155b94', padding: 20, marginBottom: 30, height: 130, width: 365, right: 25, borderTopLeftRadius: 15, borderTopRightRadius: 50, borderBottomRightRadius: 30, borderBottomLeftRadius: 12, elevation: 5 },
  titlePrincipal: { color: 'white', fontSize: 45, fontWeight: 'bold', marginTop: 40, right: 15 },
  logo: { width: 100, height: 100, left: 235, borderRadius: 50, top: -80 },
  principal: { backgroundColor: '#73c976', borderRadius: 20, width: 350, height: 600 },
  subtitle: { marginTop: 30, paddingHorizontal: 15, fontSize: 20, color: '#080808', textAlign: "center", fontWeight: 'bold' },
  title: { fontSize: 35, fontWeight: 'bold', textAlign: 'left', marginBottom: 20, color: '#dbd3d3', marginLeft: 15 },
  user: { left: 12, fontSize: 20, fontWeight: 'bold' },
  input: { backgroundColor: '#a9e7b1', padding: 15, borderRadius: 50, width: 280, left: 18, margin: 12 },
  button: { backgroundColor: '#155b94', padding: 15, alignItems: 'center', borderRadius: 12, margin: 12 },
  Inicio: { color: '#e2e8ec', fontWeight: 'bold' },
  contenerdorBotones: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 20 },
  recuperar: { borderRadius: 16, backgroundColor: '#a9e7b1', height: 45, width: 155, justifyContent: 'center', alignItems: 'center', padding: 5 },
  nuevo: { borderRadius: 16, backgroundColor: '#a9e7b1', height: 45, width: 155, justifyContent: 'center', alignItems: 'center' },
  txtBotones: { textAlign: 'center', fontSize: 12, fontWeight: '500' }
});