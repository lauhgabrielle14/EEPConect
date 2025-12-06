import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Alert,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Header } from '../components/Header';
import { UserCard } from '../components/UserCard';
import { Footer } from '../components/Footer';
import { colors } from '../styles/colors';
import { User } from '../types';
import { userService } from '../services/api';
import { Linking } from 'react-native';

type RootStackParamList = {
  Home: undefined;
  Register: undefined;
  Users: undefined;
};

type UsersScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Users'>;

interface UsersScreenProps {
  navigation: UsersScreenNavigationProp;
}

export const UsersScreen: React.FC<UsersScreenProps> = ({ navigation }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  // Carregar usuários
  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await userService.getAll();
      setUsers(response.data);
      setFilteredUsers(response.data);
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
      // Mock data para desenvolvimento
      setUsers(mockUsers);
      setFilteredUsers(mockUsers);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // Buscar usuários
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    if (query.trim() === '') {
      setFilteredUsers(users);
      return;
    }

    const filtered = users.filter(user => 
      user.nome.toLowerCase().includes(query.toLowerCase()) ||
      user.curso.toLowerCase().includes(query.toLowerCase())
    );
    
    setFilteredUsers(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUsers();
    setRefreshing(false);
  };

  const handleAddNews = () => {
    Alert.alert('Adicionar Notícia', 'Funcionalidade em desenvolvimento');
  };

  const handleConnect = () => {
    navigation.navigate('Register');
  };

  const handleLogoPress = () => {
    navigation.navigate('Home');
  };

  const handleUserPress = (user: User) => {
    Alert.alert(
      user.nome,
      `Curso: ${user.curso}\nEmail: ${user.email}`,
      [
        {
          text: 'Fechar',
          style: 'cancel'
        }
      ]
    );
  };

  const handleConnectFriends = () => {
    // Já está na tela de usuários
    Alert.alert('Você já está conectado!', 'Esta é a tela de conexão com amigos.');
  };

  const handleAccessPortal = () => {
    Linking.openURL('https://www.eep.br/');
  };

  return (
    <View style={styles.container}>
      <Header 
        onAddNews={handleAddNews}
        onConnect={handleConnect}
        onLogoPress={handleLogoPress}
      />
      
      <View style={styles.content}>
        {/* Título e Contador */}
        <View style={styles.headerSection}>
          <Text style={styles.title}>Conecte-se com Egressos</Text>
          <Text style={styles.subtitle}>
            {filteredUsers.length} {filteredUsers.length === 1 ? 'pessoa encontrada' : 'pessoas encontradas'}
          </Text>
        </View>

        {/* Barra de Busca */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por nome ou curso..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>

        {/* Lista de Usuários */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={styles.loadingText}>Carregando egressos...</Text>
            </View>
          ) : filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onPress={() => handleUserPress(user)}
              />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {searchQuery ? 'Nenhum egresso encontrado' : 'Nenhum egresso cadastrado ainda'}
              </Text>
            </View>
          )}

          <Footer
            onConnectFriends={handleConnectFriends}
            onAccessPortal={handleAccessPortal}
          />
        </ScrollView>
      </View>
    </View>
  );
};

// Mock data para desenvolvimento
const mockUsers: User[] = [
  {
    id: '1',
    nome: 'João Silva',
    email: 'joao.silva@email.com',
    curso: 'Engenharia de Software',
    dataNascimento: '15/03/1995',
    anoFormatura: 2018,
  },
  {
    id: '2',
    nome: 'Maria Santos',
    email: 'maria.santos@email.com',
    curso: 'Administração',
    dataNascimento: '22/07/1996',
    anoFormatura: 2019,
  },
  {
    id: '3',
    nome: 'Pedro Oliveira',
    email: 'pedro.oliveira@email.com',
    curso: 'Ciência da Computação',
    dataNascimento: '10/11/1994',
    anoFormatura: 2017,
  },
  {
    id: '4',
    nome: 'Ana Costa',
    email: 'ana.costa@email.com',
    curso: 'Marketing Digital',
    dataNascimento: '05/09/1997',
    anoFormatura: 2020,
  },
  {
    id: '5',
    nome: 'Carlos Mendes',
    email: 'carlos.mendes@email.com',
    curso: 'Gestão de Projetos',
    dataNascimento: '18/02/1993',
    anoFormatura: 2016,
  },
  {
    id: '6',
    nome: 'Juliana Ferreira',
    email: 'juliana.ferreira@email.com',
    curso: 'Design Gráfico',
    dataNascimento: '30/06/1998',
    anoFormatura: 2021,
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
  headerSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: colors.darkGray,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: colors.white,
  },
  searchInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: colors.darkGray,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: colors.darkGray,
    textAlign: 'center',
  },
});