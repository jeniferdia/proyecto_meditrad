import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { db } from '../database/firebase'; 
import { collection, onSnapshot, query } from 'firebase/firestore';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons'; 

export default function ListaUsuario() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    const q = query(collection(db, 'Usuario'));
    const unsuscribe = onSnapshot(q, (querySnapshot) => {
      const docs = [];
      querySnapshot.forEach((doc) => {
        docs.push({ ...doc.data(), id: doc.id });
      });
      setUsuarios(docs);
      setLoading(false);
    });
    return () => unsuscribe();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#155b94" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {}
      <View style={styles.caja}>
        <Text style={styles.titlePrincipal}>Usuarios</Text>
        <Image source={require('./img/logo-removebg-preview.jpg')} style={styles.logo} />
      </View>

      <View style={styles.principal}>
        <FlatList
          data={usuarios}
          keyExtractor={(item) => item.id}
       
          ItemSeparatorComponent={() => <View style={styles.separador} />}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.itemSimple}
              onPress={() => navigation.navigate('DetalleUsuario', { userId: item.id })}
            >
              <View style={styles.contenedorTexto}>
                <Ionicons name="person-circle-outline" size={40} color="#155b94" />
                <View style={{ marginLeft: 15 }}>
                  <Text style={styles.nombreText}>{item.Usuario || 'Sin Nombre'}</Text>
                  <Text style={styles.correoText}>{item.correo || 'correo@ejemplo.com'}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
          )}
        />

        <TouchableOpacity 
          style={styles.button} 
          onPress={() => navigation.navigate('nuevo_usuario')}
        >
          <Text style={styles.Inicio}>AGREGAR NUEVO</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#dbd3d3', alignItems: 'center' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  caja: { 
    backgroundColor: '#155b94', padding: 20, height: 130, width: 365, right: 25, 
    borderTopLeftRadius: 15, borderTopRightRadius: 50, borderBottomRightRadius: 30, 
    borderBottomLeftRadius: 12, elevation: 5, marginTop: 20 
  },
  titlePrincipal: { color: 'white', fontSize: 40, fontWeight: 'bold', marginTop: 40, marginLeft: 15 },
  logo: { width: 100, height: 100, left: 235, borderRadius: 50, top: -75 },
  
  principal: { 
    backgroundColor: 'white', 
    borderRadius: 20, 
    width: 350, 
    flex: 1, 
    marginVertical: 20,
    padding: 10,
    elevation: 2
  },
  
  itemSimple: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  contenedorTexto: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nombreText: { fontSize: 18, fontWeight: '600', color: '#333' },
  correoText: { fontSize: 14, color: '#666' },
  
  separador: {
    height: 1,
    backgroundColor: '#E0E0E0', 
    width: '90%',
    alignSelf: 'center'
  },
  
  button: { 
    backgroundColor: '#155b94', padding: 15, alignItems: 'center', 
    borderRadius: 12, margin: 10 
  },
  Inicio: { color: 'white', fontWeight: 'bold' }
});