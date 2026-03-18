import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function Pantalla3({ navigation }) {
  
  const [diaSeleccionado, setDiaSeleccionado] = useState(5);
  const [tareas, setTareas] = useState([
    { id: 1, titulo: 'Insulina cena', info: '7:30 PM • 12 Units', icono: 'pill', completada: false },
    { id: 2, titulo: 'Control de glucosa nocturno', info: '10:00 PM • Antes de dormir', icono: 'chart-line', completada: false },
    { id: 3, titulo: 'Registrar merienda', info: 'Completado a las 4:15 PM', icono: 'silverware-fork-knife', completada: true },
  ]);

  const toggleTarea = (id) => {
    setTareas(prev => prev.map(t => t.id === id ? { ...t, completada: !t.completada } : t));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.greenHeader} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* CALENDARIO */}
        <View style={styles.calendarCard}>
          <View style={styles.calendarHeader}>
            <Ionicons name="chevron-back" size={20} color="black" />
            <Text style={styles.monthText}>Octubre 2023</Text>
            <Ionicons name="chevron-forward" size={20} color="black" />
          </View>
          <View style={styles.daysRow}>
            {['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((d, i) => <Text key={i} style={styles.dayLetter}>{d}</Text>)}
          </View>
          <View style={styles.datesGrid}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <TouchableOpacity 
                key={num} 
                onPress={() => setDiaSeleccionado(num)}
                style={[styles.dateCircle, diaSeleccionado === num && styles.dateSelected]}
              >
                <Text style={[styles.dateText, diaSeleccionado === num && styles.dateTextWhite]}>{num}</Text>
                {num < 5 && <View style={styles.dotIndicator} />}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {}
        <Text style={styles.sectionTitle}>Resumen del día seleccionado</Text>
        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.dateLabel}>Jueves, 5 de oct.</Text>
            <View style={styles.glucoseRow}>
              <Text style={styles.glucoseValue}>112</Text>
              <Text style={styles.glucoseUnit}> mg/dL</Text>
            </View>
            <Text style={styles.statusText}>✓ Promedio óptimo</Text>
          </View>
          <MaterialCommunityIcons name="chart-bell-curve-cumulative" size={60} color="#6200EE" />
        </View>

        {}
        <View style={styles.tasksHeader}>
          <Text style={styles.sectionTitle}>Próximas Tareas</Text>
          <TouchableOpacity><Text style={styles.verTodo}>Ver todo</Text></TouchableOpacity>
        </View>

        {tareas.map((tarea) => (
          <View key={tarea.id} style={styles.taskCard}>
            <View style={[styles.iconBox, {backgroundColor: tarea.completada ? '#E8F5E9' : '#F3E5F5'}]}>
              <MaterialCommunityIcons name={tarea.icono} size={24} color={tarea.completada ? '#4CAF50' : '#6200EE'} />
            </View>
            <View style={styles.taskInfo}>
              <Text style={[styles.taskTitle, tarea.completada && styles.textDone]}>{tarea.titulo}</Text>
              <Text style={styles.taskTime}>{tarea.info}</Text>
            </View>
            <TouchableOpacity onPress={() => toggleTarea(tarea.id)}>
              <Ionicons 
                name={tarea.completada ? "checkbox" : "square-outline"} 
                size={28} 
                color={tarea.completada ? "#4CAF50" : "#D1D1D1"} 
              />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>

      {}
      <View style={styles.bottomTab}>
        {}
        <TouchableOpacity 
            style={styles.tabButton} 
            onPress={() => navigation.navigate('pantalla2')}
        >
          <Ionicons name="home-outline" size={24} color="#9E9E9E" />
        </TouchableOpacity>

        {}
        <View style={styles.tabActive}>
          <Ionicons name="calendar" size={24} color="black" />
        </View>

        {}
        <TouchableOpacity 
            style={styles.tabButton} 
            onPress={() => navigation.navigate('pantalla4')}
        >
          <MaterialCommunityIcons name="clipboard-text-outline" size={24} color="#9E9E9E" />
        </TouchableOpacity>

        {}
        <TouchableOpacity 
            style={styles.tabButton} 
            onPress={() => navigation.navigate('pantalla5')}
        >
          <Ionicons name="person-outline" size={24} color="#9E9E9E" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  greenHeader: { position: 'absolute', top: 0, width: '100%', height: 180, backgroundColor: '#A2D149' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 40, paddingBottom: 120 },
  calendarCard: { backgroundColor: 'white', borderRadius: 20, padding: 20, elevation: 4, marginBottom: 25 },
  calendarHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  monthText: { fontSize: 16, fontWeight: 'bold' },
  daysRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  dayLetter: { color: '#9E9E9E', fontSize: 12 },
  datesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' },
  dateCircle: { width: 38, height: 38, justifyContent: 'center', alignItems: 'center', borderRadius: 19, marginBottom: 10 },
  dateSelected: { backgroundColor: '#6200EE' },
  dateText: { fontSize: 14, color: '#333' },
  dateTextWhite: { color: 'white', fontWeight: 'bold' },
  dotIndicator: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#4CAF50', marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  summaryCard: { backgroundColor: 'white', borderRadius: 20, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2, marginBottom: 25 },
  dateLabel: { color: '#BA68C8', fontWeight: '600' },
  glucoseRow: { flexDirection: 'row', alignItems: 'baseline' },
  glucoseValue: { fontSize: 32, fontWeight: 'bold', color: '#6200EE' },
  glucoseUnit: { fontSize: 16, color: '#6200EE' },
  statusText: { color: '#4CAF50', fontSize: 14, fontWeight: '500', marginTop: 5 },
  tasksHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  verTodo: { color: '#6200EE', fontWeight: 'bold' },
  taskCard: { backgroundColor: 'white', borderRadius: 18, padding: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 12, elevation: 1 },
  iconBox: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  taskInfo: { flex: 1, marginLeft: 15 },
  taskTitle: { fontSize: 15, fontWeight: 'bold' },
  taskTime: { fontSize: 13, color: '#9E9E9E' },
  textDone: { textDecorationLine: 'line-through', color: '#9E9E9E' },
  fab: { position: 'absolute', right: 20, bottom: 100, width: 56, height: 56, borderRadius: 28, backgroundColor: '#6200EE', justifyContent: 'center', alignItems: 'center', elevation: 5 },
  bottomTab: { position: 'absolute', bottom: 20, left: 20, right: 20, height: 70, backgroundColor: 'white', borderRadius: 35, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', elevation: 10, borderWidth: 1, borderColor: '#EEE' },
  tabButton: { padding: 10 },
  tabActive: { backgroundColor: '#A2D149', padding: 12, borderRadius: 20 }
});