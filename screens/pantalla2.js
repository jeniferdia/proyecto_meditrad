import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, ScrollView, TouchableOpacity, 
  SafeAreaView, Alert, Modal, TextInput 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function Pantalla2({ navigation }) {
 
  const [promedio, setPromedio] = useState(94);
  const [rango, setRango] = useState(92);
  const [mensajeRango, setMensajeRango] = useState('En rango objetivo');

 
  const [modalVisible, setModalVisible] = useState(false);
  const [dosisInsulina, setDosisInsulina] = useState('');
  const [historialInsulina, setHistorialInsulina] = useState([]); 

  const manejarRegistroComida = () => {
    setPromedio(prev => prev + 2);
    setMensajeRango('Postprandial registrado');
    Alert.alert("Registro", "Comida registrada con éxito");
  };

  const guardarInsulina = () => {
    if (!dosisInsulina || isNaN(dosisInsulina)) {
      Alert.alert("Error", "Por favor ingresa un número válido");
      return;
    }

    const nuevaDosis = {
      id: Date.now().toString(),
      cantidad: dosisInsulina,
      fecha: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    
    setHistorialInsulina([nuevaDosis, ...historialInsulina]);
    
   
    if (rango < 100) setRango(prev => prev + 1);
    setMensajeRango('Dosis aplicada: ' + dosisInsulina + 'u');
    
   
    setDosisInsulina('');
    setModalVisible(false);
    Alert.alert("Logrado", `Se registraron ${nuevaDosis.cantidad} unidades.`);
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.topBackground} />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.headerCard}>
          <View>
            <Text style={styles.headerLabel}>PROMEDIO 7 DÍAS</Text>
            <Text style={styles.headerValue}>{promedio} mg/dL</Text>
            <View style={styles.badge}>
              <View style={styles.dot} />
              <Text style={styles.badgeText}>{mensajeRango}</Text>
            </View>
          </View>
          <View style={styles.progressCircle}>
            <Text style={styles.progressText}>{rango}%</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Tendencia 24h</Text>
          <View style={styles.avgBadge}>
            <Text style={styles.avgText}>Dosis hoy: {historialInsulina.length}</Text>
          </View>
        </View>

        {}
        <View style={styles.chartCard}>
          {historialInsulina.length === 0 ? (
            <View style={styles.chartPlaceholder}>
              <MaterialCommunityIcons name="chart-line" size={100} color="#E1BEE7" />
              <Text style={{color: '#9E9E9E'}}>Sin registros hoy</Text>
            </View>
          ) : (
            historialInsulina.slice(0, 2).map(item => (
              <View key={item.id} style={styles.historyRow}>
                <MaterialCommunityIcons name="needle" size={20} color="#6A1B9A" />
                <Text style={styles.historyText}>Dosis de {item.cantidad} unidades</Text>
                <Text style={styles.timeText}>{item.fecha}</Text>
              </View>
            ))
          )}
        </View>

        <View style={styles.row}>
          <TouchableOpacity 
            style={[styles.actionCard, { backgroundColor: '#6200EE' }]}
            onPress={manejarRegistroComida}
          >
            <View style={styles.iconCircleWhite}>
              <MaterialCommunityIcons name="silverware-fork-knife" size={24} color="#6200EE" />
            </View>
            <Text style={styles.actionTextWhite}>Registrar{"\n"}Comida</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => setModalVisible(true)} 
          >
            <View style={[styles.iconCircleWhite, { backgroundColor: '#F3E5F5' }]}>
              <MaterialCommunityIcons name="needle" size={24} color="#6200EE" />
            </View>
            <Text style={styles.actionTextPurple}>Registrar{"\n"}Insulina</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Nueva Dosis</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: 5 unidades"
              value={dosisInsulina}
              onChangeText={setDosisInsulina}
              autoFocus={true}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.btn, styles.btnCancel]} 
                onPress={() => setModalVisible(false)}
              >
                <Text style={{color: '#666'}}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.btn, styles.btnSave]} 
                onPress={guardarInsulina}
              >
                <Text style={{color: 'white', fontWeight: 'bold'}}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {}
      <View style={styles.bottomTab}>
        <TouchableOpacity style={styles.tabActive}><Ionicons name="home" size={22} color="black" /></TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('pantalla3')}><Ionicons name="calendar-outline" size={24} color="#9E9E9E" /></TouchableOpacity>
        <TouchableOpacity><MaterialCommunityIcons name="clipboard-text-outline" size={24} color="#9E9E9E" /></TouchableOpacity>
        <TouchableOpacity><Ionicons name="person-outline" size={24} color="#9E9E9E" /></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  
  mainContainer: { flex: 1, backgroundColor: '#FFFFFF' },
  topBackground: { position: 'absolute', top: 0, left: 0, right: 0, height: 150, backgroundColor: '#8BC34A' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 100 },
  headerCard: { backgroundColor: '#6A1B9A', borderRadius: 24, padding: 25, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 8 },
  headerLabel: { color: '#E1BEE7', fontSize: 11, fontWeight: 'bold' },
  headerValue: { color: 'white', fontSize: 30, fontWeight: 'bold' },
  badge: { backgroundColor: '#43A047', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginTop: 5 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'white', marginRight: 5 },
  badgeText: { color: 'white', fontSize: 10 },
  progressCircle: { width: 60, height: 60, borderRadius: 30, borderWidth: 4, borderColor: '#9575CD', justifyContent: 'center', alignItems: 'center' },
  progressText: { color: 'white', fontWeight: 'bold' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 25, marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  avgBadge: { backgroundColor: '#F3E5F5', paddingHorizontal: 10, borderRadius: 10, justifyContent: 'center' },
  avgText: { color: '#7E57C2', fontSize: 11, fontWeight: 'bold' },
  chartCard: { backgroundColor: 'white', borderRadius: 24, padding: 20, elevation: 3, minHeight: 120 },
  chartPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  actionCard: { width: '48%', height: 150, borderRadius: 24, backgroundColor: 'white', padding: 20, elevation: 4 },
  iconCircleWhite: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center' },
  actionTextWhite: { color: 'white', fontWeight: 'bold', marginTop: 15 },
  actionTextPurple: { color: '#6A1B9A', fontWeight: 'bold', marginTop: 15 },
  bottomTab: { position: 'absolute', bottom: 20, left: 20, right: 20, height: 70, backgroundColor: '#F5F5F5', borderRadius: 35, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', elevation: 5 },
  tabActive: { backgroundColor: '#FFB74D', padding: 12, borderRadius: 20 },


  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalView: { width: '80%', backgroundColor: 'white', borderRadius: 20, padding: 25, alignItems: 'center', elevation: 10 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, color: '#6A1B9A' },
  input: { width: '100%', borderBottomWidth: 1, borderColor: '#DDD', fontSize: 24, textAlign: 'center', marginBottom: 20, padding: 10 },
  modalButtons: { flexDirection: 'row', gap: 10 },
  btn: { paddingVertical: 12, paddingHorizontal: 25, borderRadius: 12, minWidth: 100, alignItems: 'center' },
  btnCancel: { backgroundColor: '#EEE' },
  btnSave: { backgroundColor: '#6A1B9A' },
  historyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, paddingBottom: 5, borderBottomWidth: 0.5, borderColor: '#EEE' },
  historyText: { flex: 1, marginLeft: 10, fontSize: 14, color: '#333' },
  timeText: { color: '#9E9E9E', fontSize: 12 }
});