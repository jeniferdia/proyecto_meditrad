import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, ScrollView, TouchableOpacity, 
  SafeAreaView, ImageBackground, Alert 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';


const CONTENIDOS = {
  'Nutrición': [
    { id: 1, label: 'DIETA', title: 'Índice glucémico: Guía rápida', icon: 'food-apple', color: '#4CAF50' },
    { id: 2, label: 'MÉDICO', title: 'Interpretando tu prueba de HbA1c', icon: 'microscope', color: '#2196F3' },
  ],
  'Ejercicio': [
    { id: 3, label: 'CARDIO', title: 'Rutinas de bajo impacto: Caminata', icon: 'run', color: '#FF9800' },
    { id: 4, label: 'FUERZA', title: 'Beneficios de las pesas en diabetes', icon: 'weight-lifter', color: '#6200EE' },
  ],
  'Estilo de Vida': [
    { id: 5, label: 'RELAX', title: 'Meditación para reducir el cortisol', icon: 'meditation', color: '#E91E63' },
    { id: 6, label: 'SUEÑO', title: 'Higiene del sueño y glucosa', icon: 'bed', color: '#3F51B5' },
  ]
};

export default function Pantalla4({ navigation }) {
  const [categoriaActiva, setCategoriaActiva] = useState('Nutrición');

  return (
    <SafeAreaView style={styles.mainContainer}>
      {}
      <View style={[styles.topBackground, { zIndex: -1 }]} />

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
       
        keyboardShouldPersistTaps="handled" 
      >
        
        <Text style={styles.headerTitle}>Consejo del Día</Text>
        
        <ImageBackground 
          source={{ uri: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=500' }} 
          style={styles.mainFeatureCard}
          imageStyle={{ borderRadius: 24 }}
        >
          <View style={styles.overlay}>
            <View style={styles.tagRow}>
              <View style={styles.greenTag}>
                <View style={styles.smallDot} />
                <Text style={styles.tagText}>NUTRICIÓN INTELIGENTE</Text>
              </View>
              <Text style={styles.hoyText}>HOY</Text>
            </View>
            <Text style={styles.featureTitle}>Mantén tus niveles estables con snacks ricos en fibra</Text>
            <View style={styles.featureFooter}>
              <Text style={styles.readingTime}>Lectura de 4 min</Text>
              <TouchableOpacity 
                style={styles.btnLeer} 
                onPress={() => Alert.alert("Lectura", "Abriendo artículo...")}
                activeOpacity={0.7}
              >
                <Text style={styles.btnLeerText}>Leer ahora</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categorías</Text>
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.searchIcon} onPress={() => Alert.alert('Buscar', 'Buscando...')}>
              <Ionicons name="search" size={22} color="#333" />
            </TouchableOpacity>
            <View style={styles.bluePillHighlight} />
          </View>
        </View>

        {}
        <View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesRow}>
            {Object.keys(CONTENIDOS).map((cat) => (
              <TouchableOpacity 
                key={cat}
              
                style={[
                  styles.catItem, 
                  categoriaActiva === cat && styles.catItemActive
                ]}
                onPress={() => {
                   console.log("Cambiando a:", cat); 
                   setCategoriaActiva(cat);
                }}
                activeOpacity={0.8}
              >
                <MaterialCommunityIcons 
                  name={cat === 'Nutrición' ? 'silverware-fork-knife' : cat === 'Ejercicio' ? 'lightning-bolt' : 'meditation'} 
                  size={18} 
                  color={categoriaActiva === cat ? "#4CAF50" : "#666"} 
                />
                <Text style={categoriaActiva === cat ? styles.catTextActive : styles.catText}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <Text style={styles.sectionTitle}>Recomendados para ti</Text>

        {}
        {CONTENIDOS[categoriaActiva].map((item) => (
          <RecommendedItem 
            key={item.id}
            label={item.label} 
            title={item.title} 
            icon={item.icon} 
            color={item.color} 
          />
        ))}

      </ScrollView>

      {}
      <View style={[styles.bottomTab, { zIndex: 10 }]}>
        <TouchableOpacity onPress={() => navigation.navigate('pantalla2')}>
          <Ionicons name="home-outline" size={24} color="#9E9E9E" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('pantalla3')}>
          <Ionicons name="calendar-outline" size={24} color="#9E9E9E" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabActive}>
          <MaterialCommunityIcons name="book-open-variant" size={24} color="black" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('pantalla5')}>
          <Ionicons name="person-outline" size={24} color="#9E9E9E" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={[styles.fab, { zIndex: 11 }]} 
        onPress={() => Alert.alert("Nuevo", "Crear nuevo recordatorio")}
      >
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const RecommendedItem = ({ label, title, icon, color }) => (
  <TouchableOpacity 
    style={styles.articleCard} 
    onPress={() => Alert.alert("Artículo", title)}
    activeOpacity={0.9}
  >
    <View style={[styles.articleImageContainer, { backgroundColor: color }]}>
      <MaterialCommunityIcons name={icon} size={40} color="white" />
    </View>
    <View style={styles.articleInfo}>
      <Text style={[styles.articleLabel, { color: color }]}>{label}</Text>
      <Text style={styles.articleTitle}>{title}</Text>
      <View style={styles.articleMeta}>
        <Ionicons name="time-outline" size={14} color="#999" />
        <Text style={styles.metaText}>3 min</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#FFFFFF' },
  topBackground: { position: 'absolute', top: 0, left: 0, right: 0, height: 180, backgroundColor: '#8BC34A' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 120 },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  mainFeatureCard: { height: 220, overflow: 'hidden', marginBottom: 10 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', padding: 20, justifyContent: 'space-between', borderRadius: 24 },
  tagRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greenTag: { backgroundColor: '#4CAF50', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  smallDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'white', marginRight: 6 },
  tagText: { color: 'white', fontSize: 9, fontWeight: 'bold' },
  hoyText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  featureTitle: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  featureFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  readingTime: { color: 'white', fontSize: 12 },
  btnLeer: { backgroundColor: '#6200EE', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20 },
  btnLeerText: { color: 'white', fontSize: 12, fontWeight: 'bold' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 25, marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#212121', marginVertical: 10 },
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  searchIcon: { marginRight: 15 },
  bluePillHighlight: { width: 60, height: 30, backgroundColor: '#3F51B5', borderRadius: 15 },
  categoriesRow: { flexDirection: 'row', marginBottom: 20 },
  catItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FAFAFA', paddingHorizontal: 15, paddingVertical: 10, borderRadius: 25, marginRight: 10, borderWidth: 1, borderColor: 'transparent' },
  catItemActive: { backgroundColor: 'white', elevation: 2, borderColor: '#EEE' },
  catTextActive: { marginLeft: 8, fontWeight: 'bold', color: '#000' },
  catText: { marginLeft: 8, color: '#666' },
  articleCard: { flexDirection: 'row', backgroundColor: 'white', borderRadius: 24, padding: 12, marginBottom: 15, elevation: 2 },
  articleImageContainer: { width: 80, height: 80, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  articleInfo: { flex: 1, marginLeft: 15, justifyContent: 'center' },
  articleLabel: { fontSize: 10, fontWeight: 'bold', marginBottom: 4 },
  articleTitle: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  articleMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  metaText: { fontSize: 11, color: '#999', marginLeft: 4 },
  bottomTab: { 
    position: 'absolute', bottom: 20, left: 20, right: 20, height: 70, 
    backgroundColor: '#EDEDED', borderRadius: 35, flexDirection: 'row', 
    justifyContent: 'space-around', alignItems: 'center', elevation: 5 
  },
  tabActive: { backgroundColor: '#FFB74D', width: 60, height: 45, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  fab: { position: 'absolute', bottom: 100, right: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: '#6200EE', justifyContent: 'center', alignItems: 'center', elevation: 8 }
});