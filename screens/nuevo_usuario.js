import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Image, Alert, ScrollView } from 'react-native';
import { db } from '../database/firebase';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';

import { collection, addDoc } from 'firebase/firestore'; 
import { useNavigation } from '@react-navigation/native';

export default function NuevoUsuario() {
  const navigation = useNavigation();
  
  const [state, setState] = useState({
    nombreUsuario: '',
    correo: '', 
    contrasena: '',
  });

  const handleChangeText = (name, value) => {
    setState({ ...state, [name]: value });
  };

  const auth = getAuth();

  const handleRegister = async () => {
    const { nombreUsuario, correo, contrasena } = state;

    if (nombreUsuario === '' || correo === '' || contrasena === '') {
      Alert.alert('Aviso', 'Por favor, completa todos los campos');
      return;
    }

    try {
     
      await createUserWithEmailAndPassword(auth, correo, contrasena);

      
      await addDoc(collection(db, 'Usuario'), {
        Usuario: nombreUsuario, 
        correo: correo,         
        contrasena: contrasena  
      });

      Alert.alert(
        '¡Éxito!', 
        `Bienvenido ${nombreUsuario}, tu cuenta ha sido creada.`,
        [
          { 
            text: 'OK', 
            onPress: () => {
              setState({ nombreUsuario: '', correo: '', contrasena: '' }); 
            
              navigation.navigate('ListaUsuario'); 
            }
          }
        ]
      );

    } catch (error) {
      console.log("Error detallado:", error);
      if (error.code === 'auth/email-already-in-use') {
        Alert.alert('Error', 'Este correo ya está registrado.');
      } else if (error.code === 'auth/invalid-email') {
        Alert.alert('Error', 'El formato del correo es incorrecto.');
      } else {
        Alert.alert('Error', 'No se pudo completar el registro. Revisa tu conexión.');
      }
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.caja}>
        <Text style={styles.titlePrincipal}>Registro</Text>
        <Image source={require('./img/logo-removebg-preview.jpg')} style={styles.logo} />
      </View>

      <View style={styles.principal}>
        <Text style={styles.subtitle}>Gestionemos Tu Salud Juntos</Text>
        <Text style={styles.title}>Nuevo Usuario</Text>
        
        <Text style={styles.user}>Nombre de Usuario</Text>
        <TextInput 
          style={styles.input} 
          placeholder='Ej: Jenifer Diaz' 
          value={state.nombreUsuario}
          onChangeText={(value) => handleChangeText('nombreUsuario', value)} 
        />

        <Text style={styles.user}>Correo Electrónico</Text>
        <TextInput 
          style={styles.input} 
          placeholder='correo@ejemplo.com' 
          value={state.correo}
          onChangeText={(value) => handleChangeText('correo', value)} 
          autoCapitalize="none"
          keyboardType="email-address"
        />
        
        <Text style={styles.user}>Contraseña</Text>
        <TextInput 
          style={styles.input} 
          placeholder='Mínimo 6 caracteres' 
          secureTextEntry={true} 
          value={state.contrasena}
          onChangeText={(value) => handleChangeText('contrasena', value)} 
        />
        
        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.Inicio}>Registrar Usuario</Text>
        </TouchableOpacity>

        <View style={styles.contenerdorBotones}>
          <TouchableOpacity 
            style={styles.recuperar} 
            onPress={() => navigation.goBack()}
          >
            <Text>Volver al Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 20, backgroundColor: '#dbd3d3' },
  caja: { backgroundColor: '#155b94', padding: 20, marginBottom: 30, height: 130, width: 365, right: 25, borderTopLeftRadius: 15, borderTopRightRadius: 50, borderBottomRightRadius: 30, borderBottomLeftRadius: 12, elevation: 5 },
  titlePrincipal: { color: 'white', fontSize: 45, fontWeight: 'bold', marginTop: 40, right: 15 },
  logo: { width: 100, height: 100, left: 235, borderRadius: 50, top: -80 },
  principal: { backgroundColor: '#73c976', borderRadius: 20, width: 350, paddingBottom: 20 },
  subtitle: { marginTop: 20, fontSize: 20, color: '#080808', textAlign: "center", fontWeight: 'bold' },
  title: { fontSize: 30, fontWeight: 'bold', textAlign: 'left', marginBottom: 15, color: '#dbd3d3', marginLeft: 15 },
  user: { left: 12, fontSize: 18, fontWeight: 'bold' },
  input: { backgroundColor: '#a9e7b1', padding: 12, borderRadius: 50, width: 280, left: 18, margin: 8 },
  button: { backgroundColor: '#155b94', padding: 15, alignItems: 'center', borderRadius: 12, margin: 12 },
  Inicio: { color: '#e2e8ec', fontWeight: 'bold' },
  contenerdorBotones: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 },
  recuperar: { borderRadius: 16, backgroundColor: '#a9e7b1', height: 40, width: 150, justifyContent: 'center', alignItems: 'center' }
});