import React, { useState, useEffect } from 'react';
import { View, FlatList, TextInput, ActivityIndicator, StyleSheet } from 'react-native';
import api from '../services/api';
import AnimeCard from '../components/AnimeCard';

export default function Home({ navigation }) {
  const [animes, setAnimes] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  const loadAnimes = async (reset = false) => {
    if (loading) return;
    setLoading(true);
    try {
      const currentPage = reset ? 1 : page;
      const endpoint = search 
        ? `/anime?q=${search}&page=${currentPage}` 
        : `/top/anime?page=${currentPage}`;
      
      const response = await api.get(endpoint);
      const newData = response.data.data;

      setAnimes(reset ? newData : [...animes, ...newData]);
      setPage(currentPage + 1);
    } catch (err) {
      console.error("Erro na API", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAnimes(true); }, []);

  return (
    <View style={styles.container}>
      <TextInput 
        style={styles.searchBar}
        placeholder="Buscar anime..."
        value={search}
        onChangeText={setSearch}
        onSubmitEditing={() => loadAnimes(true)}
      />
      <FlatList
        data={animes}
        numColumns={2}
        keyExtractor={(item, index) => String(item.mal_id) + index}
        renderItem={({ item }) => (
          <AnimeCard item={item} onPress={() => navigation.navigate('Details', { id: item.mal_id })} />
        )}
        onEndReached={() => loadAnimes()}
        onEndReachedThreshold={0.5}
        ListFooterComponent={loading && <ActivityIndicator size="large" color="#0000ff" />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  searchBar: { backgroundColor: '#fff', padding: 10, margin: 10, borderRadius: 8, borderWidth: 1, borderColor: '#ddd' }
});