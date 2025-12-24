import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import axios from 'axios';
import * as SQLite from 'expo-sqlite';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// 👇 IMPORT DEPUIS TA CONFIG
import { CAFTANS_URL, STORAGE_URL } from '../config';

const db = SQLite.openDatabaseSync('caftans.db');

interface Caftan {
  id: number;
  nom: string;
  taille: string;
  prix_jour: number;
  description: string;
  image_url: string | null;
}

export default function HomeScreen() {
  const [caftans, setCaftans] = useState<Caftan[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  // Utilisation de l'URL importée
  const API_URL = CAFTANS_URL;

  useEffect(() => {
    createTable();
    loadData();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      loadData();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [search, selectedSize]);

  const createTable = () => {
    try {
      db.execSync('CREATE TABLE IF NOT EXISTS caftans (id INTEGER PRIMARY KEY, nom TEXT, taille TEXT, prix_jour REAL, image_url TEXT);');
    } catch (e) { console.log(e); }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL, {
        params: { search: search, taille: selectedSize }
      });
      
      const apiData = response.data;
      setCaftans(apiData);
      setLoading(false);
      
      if (search === '' && selectedSize === '') {
        saveToLocalDB(apiData);
      }
    } catch (error) {
      console.log("Mode Hors-Ligne (Recherche indisponible).");
      loadLocalData(); 
    }
  };

  const loadLocalData = () => {
    try {
      const localData = db.getAllSync('SELECT * FROM caftans');
      // @ts-ignore
      setCaftans(localData);
    } catch(e) {}
    setLoading(false);
  }

  const saveToLocalDB = (data: Caftan[]) => {
    try {
      db.runSync('DELETE FROM caftans');
      data.forEach(item => {
        db.runSync(
          'INSERT INTO caftans (id, nom, taille, prix_jour, image_url) VALUES (?, ?, ?, ?, ?)',
          [item.id, item.nom, item.taille, item.prix_jour, item.image_url ?? '']
        );
      });
    } catch (e) { console.log(e); }
  };

  const tailles = ['36', '38', '40', '42', '44'];

  // ✅ FONCTION CORRIGÉE POUR AFFICHER LES IMAGES
  const getImageUrl = (url: string | null) => {
    if (!url) return 'https://via.placeholder.com/200';
    if (url.startsWith('http')) return url; // Si c'est déjà un lien complet
    
    // On enlève le '/' au début s'il y en a un pour éviter le double '//'
    const cleanPath = url.startsWith('/') ? url.substring(1) : url;
    return `${STORAGE_URL}${cleanPath}`;
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>Caftan<Text style={{color:'#D4AF37'}}>Location</Text></Text>
      </View>
      
      {/* 🔍 BARRE DE RECHERCHE */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#888" style={{marginRight: 10}} />
        <TextInput 
          placeholder="Rechercher (ex: Vert, Mariage...)" 
          placeholderTextColor="#999"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
           <TouchableOpacity onPress={() => setSearch('')}>
             <Ionicons name="close-circle" size={20} color="#ccc" />
           </TouchableOpacity>
        )}
      </View>

      {/* 🏷️ FILTRES */}
      <View style={styles.filtersWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersContainer}>
            <TouchableOpacity 
                style={[styles.filterChip, selectedSize === '' && styles.filterChipActive]}
                onPress={() => setSelectedSize('')}
            >
                <Text style={[styles.filterText, selectedSize === '' && styles.filterTextActive]}>Tous</Text>
            </TouchableOpacity>

            {tailles.map(t => (
                <TouchableOpacity 
                    key={t}
                    style={[styles.filterChip, selectedSize === t && styles.filterChipActive]}
                    onPress={() => setSelectedSize(selectedSize === t ? '' : t)}
                >
                    <Text style={[styles.filterText, selectedSize === t && styles.filterTextActive]}>{t}</Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
      </View>

      {/* LISTE DES RÉSULTATS */}
      {loading ? (
        <ActivityIndicator size="large" color="#d4af37" style={{marginTop: 50}} />
      ) : (
        <FlatList
          data={caftans}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{paddingBottom: 20}}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.center}>
                <Ionicons name="shirt-outline" size={50} color="#eee" />
                <Text style={{marginTop: 10, color: '#888'}}>Aucun caftan trouvé.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.card} 
              activeOpacity={0.9}
              onPress={() => {
                router.push({
                  pathname: '/detail',
                  params: { 
                    id: item.id,
                    nom: item.nom, 
                    prix_jour: item.prix_jour, 
                    taille: item.taille, 
                    description: item.description, 
                    image_url: item.image_url 
                  }
                });
              }}
            >
              {/* ✅ UTILISATION DE LA FONCTION POUR L'IMAGE */}
              <Image source={{ uri: getImageUrl(item.image_url) }} style={styles.image} />
              
              <View style={styles.cardContent}>
                <View style={styles.textRow}>
                    <Text style={styles.name}>{item.nom}</Text>
                    <View style={styles.priceTag}>
                        <Text style={styles.price}>{item.prix_jour} DH</Text>
                    </View>
                </View>
                <View style={styles.metaRow}>
                    <Ionicons name="resize-outline" size={14} color="#666" />
                    <Text style={styles.size}> Taille {item.taille}</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA', paddingTop: 50, paddingHorizontal: 20 },
  
  header: { marginBottom: 15, alignItems: 'center' },
  appTitle: { fontSize: 26, fontWeight: '800', color: '#000', letterSpacing: -0.5 },

  center: { alignItems: 'center', marginTop: 50 },

  // Barre de recherche
  searchContainer: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12, 
    alignItems: 'center', 
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2
  },
  searchInput: { flex: 1, fontSize: 16, color: '#333' },

  // Filtres
  filtersWrapper: { height: 50, marginBottom: 10 },
  filtersContainer: { alignItems: 'center', paddingRight: 20 },
  filterChip: { 
    paddingHorizontal: 20, 
    paddingVertical: 8, 
    backgroundColor: '#fff', 
    borderRadius: 25, 
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  filterChipActive: { 
    backgroundColor: '#000', // Noir pour le contraste Luxe
    borderColor: '#000',
  },
  filterText: { fontWeight: '600', color: '#666' },
  filterTextActive: { color: '#D4AF37' }, // Texte Doré sur fond Noir

  // Carte Caftan
  card: { 
    backgroundColor: 'white', 
    borderRadius: 16, 
    marginBottom: 20, 
    overflow: 'hidden', 
    borderWidth: 1,
    borderColor: '#f0f0f0',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 3
  },
  image: { width: '100%', height: 220, resizeMode: 'cover' },
  
  cardContent: { padding: 15 },
  textRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#222' },
  
  priceTag: { backgroundColor: '#FFF9E6', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  price: { fontSize: 14, color: '#D4AF37', fontWeight: 'bold' },
  
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  size: { fontSize: 14, color: '#666', marginLeft: 4 },
});