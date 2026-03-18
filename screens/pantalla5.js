import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, ScrollView, TouchableOpacity, 
  SafeAreaView, Image, Modal, TextInput, Alert 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function Pantalla5({ navigation }) {
  // --- ESTADOS PARA LA INFORMACIÓN PERSONAL ---
  const [edad, setEdad] = useState("29");
  const [peso, setPeso] = useState("75");
  const [estatura, setEstatura] = useState("180");
  const [tipoDiabetes, setTipoDiabetes] = useState("Tipo 1");

  // Estado para el modal y edición temporal
  const [modalVisible, setModalVisible] = useState(false);
  const [tempPeso, setTempPeso] = useState(peso);
  const [tempEstatura, setTempEstatura] = useState(estatura);
  const [tempTipo, setTempTipo] = useState(tipoDiabetes);

  // --- FUNCIÓN PARA GUARDAR ---
  const guardarCambios = () => {
    setPeso(tempPeso);
    setEstatura(tempEstatura);
    setTipoDiabetes(tempTipo);
    setModalVisible(false);
    Alert.alert("Éxito", "Perfil actualizado correctamente");
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      
      {/* MODAL DE EDICIÓN */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Editar Métricas</Text>
            
            <Text style={styles.inputLabel}>Peso Actual (kg)</Text>
            <TextInput 
              style={styles.input} 
              keyboardType="numeric" 
              value={tempPeso} 
              onChangeText={setTempPeso} 
            />

            <Text style={styles.inputLabel}>Estatura (cm)</Text>
            <TextInput 
              style={styles.input} 
              keyboardType="numeric" 
              value={tempEstatura} 
              onChangeText={setTempEstatura} 
            />

            <Text style={styles.inputLabel}>Tipo de Diabetes</Text>
            <TextInput 
              style={styles.input} 
              value={tempTipo} 
              onChangeText={setTempTipo} 
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.btnCancel} onPress={() => setModalVisible(false)}>
                <Text style={{color: '#666'}}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnSave} onPress={guardarCambios}>
                <Text style={{color: 'white', fontWeight: 'bold'}}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {}
      <View style={styles.headerGreen}>
        <View style={styles.profileInfo}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200' }} 
            style={styles.profileImg} 
          />
          <View style={styles.nameContainer}>
            <Text style={styles.greetingText}>hola, Jenifer</Text>
            <Text style={styles.nameText}>Diaz!</Text>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {}
        <TouchableOpacity style={styles.editButton} onPress={() => setModalVisible(true)}>
          <MaterialCommunityIcons name="pencil" size={18} color="white" />
          <Text style={styles.editButtonText}>Editar Perfil</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Métricas de Salud Personales</Text>

        {}
        <View style={styles.metricsGrid}>
          <MetricCard icon="calendar-blank" value={edad} label="EDAD" color="#F3E5F5" iconColor="#6A1B9A" />
          <MetricCard icon="arrow-expand" value={peso} unit="kg" label="PESO ACTUAL" color="#F5F5F5" iconColor="#7E57C2" />
          <MetricCard icon="human-male-height" value={estatura} unit="cm" label="ESTATURA" color="#F3E5F5" iconColor="#6A1B9A" />
          <MetricCard icon="water" value={tipoDiabetes} label="TIPO DE DIABETES" color="#F5F5F5" iconColor="#7E57C2" />
        </View>

        <Text style={styles.sectionTitle}>Puntaje de Consistencia</Text>

        <View style={styles.consistencyList}>
          <ListItem icon="pill" title="Insulina Principal" value="Novolog" />
          <ListItem icon="chart-timeline-variant" title="Dispositivo CGM" value="Dexcom G6" />
          <ListItem icon="calendar-check" title="Última HbA1c" value="6.1%" isGreen />
          <ListItem icon="flower-pollen" title="Contacto de Emergencia" value="Maria R." iconColor="#6A1B9A" />
        </View>

      </ScrollView>

      {}
      <View style={styles.bottomTab}>
        <TouchableOpacity onPress={() => navigation.navigate('pantalla2')}>
          <Ionicons name="home-outline" size={24} color="#9E9E9E" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('pantalla3')}>
          <Ionicons name="calendar-outline" size={24} color="#9E9E9E" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('pantalla4')}>
          <MaterialCommunityIcons name="book-open-variant" size={24} color="#9E9E9E" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabActive}>
          <Ionicons name="person" size={22} color="black" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}


const MetricCard = ({ icon, value, unit, label, color, iconColor }) => (
  <View style={styles.metricCard}>
    <View style={[styles.iconCircle, { backgroundColor: color }]}>
      <MaterialCommunityIcons name={icon} size={20} color={iconColor} />
    </View>
    <Text style={styles.metricValue}>{value} <Text style={styles.metricUnit}>{unit}</Text></Text>
    <Text style={styles.metricLabel}>{label}</Text>
  </View>
);

const ListItem = ({ icon, title, value, isGreen, iconColor = "#6200EE" }) => (
  <View style={styles.listItem}>
    <MaterialCommunityIcons name={icon} size={20} color={iconColor} />
    <Text style={styles.listTitle}>{title}</Text>
    <Text style={[styles.listValue, isGreen && { color: '#4CAF50' }]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#FFFFFF' },
  headerGreen: { backgroundColor: '#8BC34A', height: 120, justifyContent: 'center', paddingHorizontal: 20 },
  profileInfo: { flexDirection: 'row', alignItems: 'center', marginTop: 20 },
  profileImg: { width: 60, height: 60, borderRadius: 30, borderWidth: 2, borderColor: 'white' },
  nameContainer: { marginLeft: 15 },
  greetingText: { fontSize: 18, fontWeight: 'bold', color: '#1B5E20' },
  nameText: { fontSize: 18, fontWeight: 'bold', color: '#1B5E20' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 15, paddingBottom: 100 },
  editButton: { backgroundColor: '#6200EE', borderRadius: 25, height: 50, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginVertical: 10 },
  editButtonText: { color: 'white', fontWeight: 'bold', marginLeft: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginTop: 20, marginBottom: 15 },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  metricCard: { backgroundColor: 'white', width: '48%', borderRadius: 20, padding: 15, marginBottom: 15, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  iconCircle: { width: 35, height: 35, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  metricValue: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  metricUnit: { fontSize: 12, color: '#999' },
  metricLabel: { fontSize: 10, color: '#999', fontWeight: 'bold', marginTop: 2 },
  consistencyList: { backgroundColor: 'white', borderRadius: 20, padding: 5, elevation: 2 },
  listItem: { flexDirection: 'row', alignItems: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  listTitle: { flex: 1, marginLeft: 15, fontSize: 14, color: '#444' },
  listValue: { fontSize: 14, color: '#999', fontWeight: '500' },
  bottomTab: { position: 'absolute', bottom: 20, left: 20, right: 20, height: 70, backgroundColor: '#EDEDED', borderRadius: 35, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', elevation: 5 },
  tabActive: { backgroundColor: '#FFB74D', width: 60, height: 45, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: 'white', width: '85%', padding: 20, borderRadius: 25 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  inputLabel: { fontSize: 12, color: '#666', marginBottom: 5, marginLeft: 5 },
  input: { backgroundColor: '#F5F5F5', borderRadius: 10, padding: 12, marginBottom: 15, fontSize: 16 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  btnCancel: { flex: 1, alignItems: 'center', padding: 15 },
  btnSave: { flex: 1, backgroundColor: '#6200EE', borderRadius: 15, alignItems: 'center', padding: 15 }
});