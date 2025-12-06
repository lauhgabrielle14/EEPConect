import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Header } from '../components/Header';
import { NewsCard } from '../components/NewsCard';
import { Footer } from '../components/Footer';
import { colors } from '../styles/colors';
import { News } from '../types';
import { newsService } from '../services/api';

// Definir os tipos de navegação
type RootStackParamList = {
  Home: undefined;
  Register: undefined;
  Users: undefined;
};

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [news, setNews] = useState<News[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const handleConnectFriends = () => {
    navigation.navigate('Users');
  };

  // Carregar notícias
  const loadNews = async () => {
    try {
      setLoading(true);
      const response = await newsService.getAll();
      setNews(response.data);
    } catch (error) {
      console.error('Erro ao carregar notícias:', error);
      // Mock data para desenvolvimento
      setNews(mockNews);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadNews();
    setRefreshing(false);
  };

  const handleAddNews = () => {
    Alert.alert('Adicionar Notícia', 'Funcionalidade em desenvolvimento');
  };

  const handleConnect = () => {
    // Navegar para a tela de cadastro
    navigation.navigate('Register');
  };

  // ✅ Função para clicar na logo e recarregar
  const handleLogoPress = () => {
    onRefresh();
  };

  const handleNewsPress = (newsItem: News) => {
    Alert.alert(newsItem.title, newsItem.description);
  };

  // Renderizar grid de cards (2 colunas)
  const renderNewsGrid = () => {
    // Se não há notícias, mostrar placeholders
    const items = news.length > 0 ? news : Array(8).fill(null);
    
    return (
      <View style={styles.grid}>
        {items.map((item, index) => (
          <NewsCard
            key={item?.id || index}
            news={item}
            onPress={() => item && handleNewsPress(item)}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header 
        onAddNews={handleAddNews}
        onConnect={handleConnect}
        onLogoPress={handleLogoPress}  // ✅ Adicionar handler da logo
      />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Text style={styles.sectionTitle}>O que há de novo?</Text>
        
        {renderNewsGrid()}
        
        <Footer
          onConnectFriends={handleConnectFriends} 
          onAccessPortal={() => Alert.alert('Acessar portal')}
        />
      </ScrollView>
    </View>
  );
};

// Mock data para desenvolvimento
const mockNews: News[] = [
  {
    id: '1',
    title: 'Evento de Networking',
    description: 'Grande encontro de egressos',
    date: '05/12/2024',
    author: 'EEP',
  },
  {
    id: '2',
    title: 'Nova Parceria',
    description: 'EEP firma parceria com empresa',
    date: '04/12/2024',
    author: 'EEP',
  },
  {
    id: '3',
    title: 'Palestra Online',
    description: 'Tema: Carreira e Mercado',
    date: '03/12/2024',
    author: 'EEP',
  },
  {
    id: '4',
    title: 'Workshop Gratuito',
    description: 'Inscrições abertas',
    date: '02/12/2024',
    author: 'EEP',
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 20,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
});