import React, { useEffect, useState } from 'react';
import { ScrollView, Text, Image, ActivityIndicator, StyleSheet } from 'react-native';
import api from '../services/api';

export default function Details({ route }) {
  const { id } = route.params;
  const [anime, setAnime] = useState(null);

  useEffect(() => {
    api.get(`/anime/${id}`).then(res => setAnime(res.data.data));
  }, [id]);

  if (!anime) return <ActivityIndicator style={{ flex: 1 }} />;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: anime.images.jpg.large_image_url }} style={styles.image} />
      <Text style={styles.title}>{anime.title}</Text>
      <Text style={styles.score}>⭐ Nota: {anime.score}</Text>
      <Text style={styles.synopsis}>{anime.synopsis}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 350 },
  title: { fontSize: 22, fontWeight: 'bold', padding: 15 },
  score: { fontSize: 18, paddingHorizontal: 15, color: '#f1c40f' },
  synopsis: { padding: 15, fontSize: 16, lineHeight: 22 }
});