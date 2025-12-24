import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Image, RefreshControl } from 'react-native';
import axios from 'axios';

// 👇 IMPORT DEPUIS TA CONFIG (On remonte d'un dossier avec ../)
import { RESERVATIONS_URL, STORAGE_URL } from '../config';

// ✅ ON UTILISE L'URL IMPORTÉE
const API_URL = RESERVATIONS_URL;

export default function MesReservationsScreen() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchReservations = async () => {
    try {
      const response = await axios.get(API_URL);
      setReservations(response.data);
    } catch (error) {
      console.log("Erreur chargement réservations", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchReservations();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'validee': return '#4CAF50'; 
      case 'refusee': return '#F44336'; 
      default: return '#FF9800';        
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'validee': return 'Confirmée';
      case 'refusee': return 'Refusée';
      default: return 'En attente';
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#d4af37" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mes Réservations</Text>

      {reservations.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyText}>Aucune réservation pour le moment.</Text>
        </View>
      ) : (
        <FlatList
          data={reservations}
          keyExtractor={(item: any) => item.id.toString()}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* Image utilisant STORAGE_URL importée */}
              <Image 
                source={{ 
                  uri: item.caftan?.image_url 
                    ? `${STORAGE_URL}${item.caftan.image_url}` 
                    : 'https://via.placeholder.com/150'
                }} 
                style={styles.image} 
              />
              <View style={styles.info}>
                <View style={styles.row}>
                  <Text style={styles.caftanName} numberOfLines={1}>{item.caftan?.nom || 'Caftan inconnu'}</Text>
                  <View style={[styles.badge, { backgroundColor: getStatusColor(item.statut) }]}>
                    <Text style={styles.badgeText}>{getStatusText(item.statut)}</Text>
                  </View>
                </View>
                <Text style={styles.dates}>Du {item.date_debut} au {item.date_fin}</Text>
                <Text style={styles.client}>Client : {item.nom_client}</Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9', padding: 20, paddingTop: 50 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#888', fontSize: 16 },
  card: { backgroundColor: 'white', borderRadius: 12, marginBottom: 15, overflow: 'hidden', elevation: 2, flexDirection: 'row', height: 100 },
  image: { width: 100, height: '100%', resizeMode: 'cover' },
  info: { flex: 1, padding: 10, justifyContent: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  caftanName: { fontSize: 16, fontWeight: 'bold', color: '#333', flex: 1, marginRight: 5 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
  dates: { fontSize: 13, color: '#666', marginBottom: 4 },
  client: { fontSize: 12, color: '#999', fontStyle: 'italic' },
});