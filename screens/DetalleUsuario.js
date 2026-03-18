import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity, Alert, ScrollView, Image } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { db } from '../database/firebase'; 
import { doc, getDoc, deleteDoc, updateDoc } from 'firebase/firestore';

export default function DetalleUsuario() {
  const route = useRoute();
  const navigation = useNavigation();
  const { userId } = route.params;


  const [user, setUser] = useState({
    id: '',
    nombre: '',
    correo: '',
    contrasena: '',
  });

  const handleChangeText = (name, value) => {
    setUser({ ...user, [name]: value });
  };

  const getUsuarioById = async (id) => {
    try {
    
      const docRef = doc(db, 'Usuario', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        setUser({
          id: docSnap.id,
          nombre: data.Usuario || '', 
          correo: data.correo || '',
          contrasena: data.contrasena || '', 
        });
      }
    } catch (error) {
      console.error("Error al obtener usuario:", error);
    }
  };

  const eliminarUsuario = async (id) => {
    Alert.alert(
      'Eliminar Usuario',
      '¿Estás seguro de que deseas eliminar este registro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Eliminar', 
          style: 'destructive',
          onPress: async () => {
            try {
             
              await deleteDoc(doc(db, 'Usuario', id));
              Alert.alert('Éxito', 'Usuario eliminado');
              navigation.navigate('ListaUsuario'); 
            } catch (error) {
              console.error(error);
            }
          }
        }
      ]
    );
  };

  const actualizarUsuario = async () => {
    if (user.nombre === '' || user.correo === '') {
      Alert.alert('Error', 'El nombre y el correo no pueden estar vacíos');
      return;
    }

    try {
      const docRef = doc(db, 'Usuario', user.id);
      
      await updateDoc(docRef, {
        Usuario: user.nombre,
        correo: user.correo,
        contrasena: user.contrasena,
      });
      Alert.alert('Éxito', 'Datos actualizados correctamente');
      navigation.navigate('ListaUsuario');
    } catch (error) {
      console.error("Error al actualizar:", error);
      Alert.alert('Error', 'No se pudo actualizar el usuario');
    }
  };

  useEffect(() => {
    getUsuarioById(userId);
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.caja}>
        <Text style={styles.titlePrincipal}>Datos</Text>
        <Image source={require('./img/logo-removebg-preview.jpg')} style={styles.logo} />
      </View>

      <View style={styles.principal}>
        <Text style={styles.subtitle}>Detalle de Usuario</Text>
        
        <View style={{ marginTop: 10 }}>
          <Text style={styles.user}>Nombre</Text>
          <TextInput
            style={styles.input}
            value={user.nombre}
            onChangeText={(value) => handleChangeText('nombre', value)}
          />

          <Text style={styles.user}>Correo Electrónico</Text>
          <TextInput
            style={styles.input}
            value={user.correo}
            autoCapitalize="none"
            onChangeText={(value) => handleChangeText('correo', value)}
          />

          <Text style={styles.user}>Contraseña</Text>
          <TextInput
            style={styles.input}
            value={user.contrasena}
            secureTextEntry={true}
            onChangeText={(value) => handleChangeText('contrasena', value)}
          />

          <TouchableOpacity 
            style={styles.button} 
            onPress={actualizarUsuario}
          >
            <Text style={styles.Inicio}>ACTUALIZAR</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, { backgroundColor: '#240a85', marginTop: 0 }]} 
            onPress={() => eliminarUsuario(userId)}
          >
            <Text style={styles.Inicio}>ELIMINAR</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#dbd3d3' },
  caja: { backgroundColor: '#155b94', padding: 20, marginBottom: 30, height: 130, width: 365, right: 25, borderTopLeftRadius: 15, borderTopRightRadius: 50, borderBottomRightRadius: 30, borderBottomLeftRadius: 12, elevation: 5 },
  titlePrincipal: { color: 'white', fontSize: 45, fontWeight: 'bold', marginTop: 40, paddingLeft: 10 },
  logo: { width: 100, height: 100, left: 235, borderRadius: 50, top: -80, backgroundColor: '#a9e7b1' },
  principal: { backgroundColor: '#73c976', borderRadius: 20, width: 350, paddingBottom: 20 },
  subtitle: { marginTop: 20, fontSize: 23, color: '#080808', textAlign: "center", fontWeight: 'bold' },
  user: { left: 12, fontSize: 18, fontWeight: 'bold', color: '#080808', marginTop: 5 },
  input: { backgroundColor: '#a9e7b1', padding: 12, borderRadius: 50, width: 280, left: 18, margin: 8 },
  button: { backgroundColor: '#155b94', padding: 15, alignItems: 'center', borderRadius: 12, margin: 10, width: 280, alignSelf: 'center' },
  Inicio: { color: '#e2e8ec', fontWeight: 'bold' }
});