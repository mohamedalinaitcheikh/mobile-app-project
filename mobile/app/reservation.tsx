import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';

// 👇 IMPORT DEPUIS TA CONFIG (Même dossier donc ./)
import { RESERVATIONS_URL } from './config';

// ✅ ON UTILISE L'URL IMPORTÉE
const API_URL = RESERVATIONS_URL;

export default function ReservationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const caftanId = Array.isArray(params.id) ? params.id[0] : params.id;
  const caftanNom = Array.isArray(params.nom) ? params.nom[0] : params.nom;

  const [nomClient, setNomClient] = useState('');
  const [telephone, setTelephone] = useState('');
  const [dateDebut, setDateDebut] = useState(new Date());
  const [dateFin, setDateFin] = useState(new Date());
  const [showDebut, setShowDebut] = useState(false);
  const [showFin, setShowFin] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleReservation = async () => {
    if (!caftanId) {
        Alert.alert("Erreur", "L'ID du caftan est introuvable.");
        return;
    }
    if (!nomClient || !telephone) {
      Alert.alert('Champs manquants', 'Remplissez tous les champs.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          caftan_id: caftanId,
          nom_client: nomClient,
          telephone: telephone,
          date_debut: dateDebut.toISOString().split('T')[0],
          date_fin: dateFin.toISOString().split('T')[0],
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Succès !', 'Votre demande a été envoyée.');
        router.back();
      } else {
        Alert.alert('Erreur', 'Le serveur a refusé la commande : ' + JSON.stringify(data));
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Erreur Réseau', 'Impossible de contacter le serveur.');
    } finally {
      setLoading(false);
    }
  };

  const onChangeDebut = (event: any, selectedDate?: Date) => {
    setShowDebut(false);
    if (selectedDate) setDateDebut(selectedDate);
  };

  const onChangeFin = (event: any, selectedDate?: Date) => {
    setShowFin(false);
    if (selectedDate) setDateFin(selectedDate);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{paddingBottom: 40}}>
      <Text style={styles.headerTitle}>Finaliser la réservation</Text>
      <Text style={styles.subTitle}>Caftan choisi : {caftanNom}</Text>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Nom complet</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Ex: Ayoub Benali" 
          placeholderTextColor="#666"
          value={nomClient}
          onChangeText={setNomClient}
        />
        <Text style={styles.label}>Téléphone</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Ex: 06 12 34 56 78" 
          placeholderTextColor="#666"
          keyboardType="phone-pad"
          value={telephone}
          onChangeText={setTelephone}
        />
        <Text style={styles.label}>Date de début</Text>
        <TouchableOpacity style={styles.dateInput} onPress={() => setShowDebut(true)}>
          <Text style={styles.dateText}>{dateDebut.toLocaleDateString()}</Text>
        </TouchableOpacity>
        {showDebut && <DateTimePicker value={dateDebut} mode="date" display="default" onChange={onChangeDebut} />}
        
        <Text style={styles.label}>Date de fin</Text>
        <TouchableOpacity style={styles.dateInput} onPress={() => setShowFin(true)}>
          <Text style={styles.dateText}>{dateFin.toLocaleDateString()}</Text>
        </TouchableOpacity>
        {showFin && <DateTimePicker value={dateFin} mode="date" display="default" onChange={onChangeFin} minimumDate={dateDebut} />}
      </View>

      <TouchableOpacity style={[styles.btn, loading && styles.btnDisabled]} onPress={handleReservation} disabled={loading}>
        {loading ? <ActivityIndicator color="#000" /> : <Text style={styles.btnText}>CONFIRMER LA DEMANDE</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 20 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#D4AF37', marginBottom: 5, marginTop: 10 },
  subTitle: { fontSize: 16, color: '#ccc', marginBottom: 30 },
  formGroup: { marginBottom: 20 },
  label: { color: '#D4AF37', fontSize: 14, marginBottom: 8, fontWeight: '600' },
  input: { backgroundColor: '#1a1a1a', borderWidth: 1, borderColor: '#333', color: '#fff', padding: 15, borderRadius: 8, marginBottom: 20, fontSize: 16 },
  dateInput: { backgroundColor: '#1a1a1a', borderWidth: 1, borderColor: '#333', padding: 15, borderRadius: 8, marginBottom: 20, justifyContent: 'center' },
  dateText: { color: '#fff', fontSize: 16 },
  btn: { backgroundColor: '#D4AF37', paddingVertical: 16, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  btnDisabled: { backgroundColor: '#555' },
  btnText: { color: '#000', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 }
});