import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

export default function DetailScreen() {
  // On récupère les infos du caftan actuel
  const item = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Grande Image */}
        {item.image_url ? (
          <Image source={{ uri: item.image_url as string }} style={styles.image} />
        ) : (
          <View style={[styles.image, styles.placeholder]} />
        )}

        {/* Contenu */}
        <View style={styles.content}>
          <Text style={styles.title}>{item.nom}</Text>
          <Text style={styles.price}>{item.prix_jour} DH / jour</Text>
          
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Taille : {item.taille}</Text>
          </View>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            {item.description ? item.description : "Aucune description disponible pour ce magnifique caftan."}
          </Text>
        </View>
      </ScrollView>

      {/* Bouton de Réservation (Fixe en bas) */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => {
            // C'est ici que la magie opère !
            // On navigue vers la page 'reservation' en passant les infos
            router.push({
              pathname: "/reservation" as any,
              params: { 
                id: item.id,     // Indispensable pour l'API Laravel
                nom: item.nom    // Pour afficher le titre
              }
            });
          }}
        >
          <Text style={styles.buttonText}>Réserver ce Caftan</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 400, resizeMode: 'cover' },
  placeholder: { backgroundColor: '#ddd', height: 400 },
  content: { padding: 20, paddingBottom: 100 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  price: { fontSize: 22, color: '#d4af37', fontWeight: 'bold', marginBottom: 15 },
  badge: { backgroundColor: '#f0f0f0', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, alignSelf: 'flex-start', marginBottom: 20 },
  badgeText: { fontWeight: '600', color: '#555' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, marginTop: 10 },
  description: { fontSize: 16, lineHeight: 24, color: '#666' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: 'white', borderTopWidth: 1, borderTopColor: '#eee' },
  button: { backgroundColor: '#d4af37', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});