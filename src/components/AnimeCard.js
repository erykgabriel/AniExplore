import React from 'react';
import { TouchableOpacity, Text, Image, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const cardWidth = width / 2 - 15;

export default function AnimeCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image 
        source={{ uri: item.images.jpg.image_url }} 
        style={styles.image} 
      />
      <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { width: cardWidth, margin: 7, backgroundColor: '#fff', borderRadius: 8, elevation: 3 },
  image: { width: '100%', height: 200, borderTopLeftRadius: 8, borderTopRightRadius: 8 },
  title: { padding: 8, fontSize: 12, fontWeight: 'bold', textAlign: 'center' }
});