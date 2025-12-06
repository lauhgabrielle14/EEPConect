import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Image,
  Linking,
} from 'react-native';
import { colors } from '../styles/colors';
import { authService } from '../services/api';
import { Footer } from '../components/Footer';  // ✅ Importar o Footer

const LOGO_URL = 'https://ik.imagekit.io/laurengf/EEP/logo.png?updatedAt=1764874816045';

interface RegisterScreenProps {
  navigation?: any;
  onRegisterSuccess?: () => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({ 
  navigation,
  onRegisterSuccess 
}) => {
  const [formData, setFormData] = useState({
    nome: '',
    foto: '',
    dataNasc: '',
    curso: '',
    email: '',
    senha: '',
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const formatDate = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    
    if (cleaned.length <= 2) {
      return cleaned;
    } else if (cleaned.length <= 4) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
    } else {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}/${cleaned.slice(4, 8)}`;
    }
  };

  const handleDateChange = (text: string) => {
    const formatted = formatDate(text);
    handleInputChange('dataNasc', formatted);
  };

  const validateForm = (): boolean => {
    if (!formData.nome.trim()) {
      Alert.alert('Erro', 'Por favor, insira seu nome');
      return false;
    }

    if (!formData.dataNasc || formData.dataNasc.length !== 10) {
      Alert.alert('Erro', 'Por favor, insira uma data de nascimento válida (DD/MM/AAAA)');
      return false;
    }

    if (!formData.curso.trim()) {
      Alert.alert('Erro', 'Por favor, insira seu curso');
      return false;
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      Alert.alert('Erro', 'Por favor, insira um e-mail válido');
      return false;
    }

    if (!formData.senha || formData.senha.length < 6) {
      Alert.alert('Erro', 'A senha deve ter no mínimo 6 caracteres');
      return false;
    }

    return true;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);

      const response = await authService.register({
        nome: formData.nome,
        email: formData.email,
        senha: formData.senha,
        dataNascimento: formData.dataNasc,
        curso: formData.curso,
        foto: formData.foto || null,
      });

      Alert.alert(
        'Sucesso!',
        'Cadastro realizado com sucesso!',
        [
          {
            text: 'OK',
            onPress: () => {
              if (onRegisterSuccess) {
                onRegisterSuccess();
              } else if (navigation) {
                navigation.navigate('Home');
              }
            }
          }
        ]
      );

    } catch (error: any) {
      console.error('Erro no cadastro:', error);
      Alert.alert(
        'Erro no Cadastro',
        error.response?.data?.message || 'Não foi possível realizar o cadastro. Tente novamente.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogoPress = () => {
    if (navigation) {
      navigation.goBack();
    }
  };

  // ✅ Handlers do Footer reutilizados
  const handleConnectFriends = () => {
    Alert.alert('Conectar com Amigos', 'Funcionalidade em desenvolvimento');
  };

  const handleAccessPortal = () => {
    Linking.openURL('https://www.eep.br/');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header com Logo Clicável */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={handleLogoPress}
          activeOpacity={0.7}
        >
          <Image
            source={{ uri: LOGO_URL }}
            style={styles.headerLogo}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Connect EEP</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formContainer}>
          <Text style={styles.title}>INSIRA SUAS INFORMAÇÕES</Text>

          {/* Nome */}
          <TextInput
            style={styles.input}
            placeholder="Nome"
            placeholderTextColor="#8A8A8A"
            value={formData.nome}
            onChangeText={(text) => handleInputChange('nome', text)}
            autoCapitalize="words"
          />

          {/* Foto (Opcional) */}
          <TextInput
            style={styles.input}
            placeholder="Foto (Opcional)"
            placeholderTextColor="#8A8A8A"
            value={formData.foto}
            onChangeText={(text) => handleInputChange('foto', text)}
          />

          {/* Data Nascimento e Curso - Lado a Lado */}
          <View style={styles.rowInputs}>
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="Data nasc"
              placeholderTextColor="#8A8A8A"
              value={formData.dataNasc}
              onChangeText={handleDateChange}
              keyboardType="numeric"
              maxLength={10}
            />

            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="Curso"
              placeholderTextColor="#8A8A8A"
              value={formData.curso}
              onChangeText={(text) => handleInputChange('curso', text)}
              autoCapitalize="words"
            />
          </View>

          {/* E-mail */}
          <TextInput
            style={styles.input}
            placeholder="E-mail"
            placeholderTextColor="#8A8A8A"
            value={formData.email}
            onChangeText={(text) => handleInputChange('email', text)}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {/* Senha */}
          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#8A8A8A"
            value={formData.senha}
            onChangeText={(text) => handleInputChange('senha', text)}
            secureTextEntry
          />

          {/* Botão Salvar */}
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={colors.primary} />
            ) : (
              <Text style={styles.buttonText}>Salvar</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* ✅ Reutilizando o componente Footer */}
        <Footer
          onConnectFriends={handleConnectFriends}
          onAccessPortal={handleAccessPortal}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EEF3',
  },
  header: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    paddingTop: 5,
  },
  headerLogo: {
    width: 90,
    height: 90,
    marginRight: -80,
  },
  headerTitle: {
    fontSize: 20,
    color: colors.white,
    flex: 1,
    fontWeight: '600',
    textAlign: 'center',
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 30,
  },
  formContainer: {
    backgroundColor: '#D9E4ED',
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 30,
    paddingTop: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 30,  // ✅ Espaço antes do Footer
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C4A6B',
    textAlign: 'center',
    marginBottom: 25,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 16,
    color: colors.text,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#B8C9D9',
  },
  rowInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  button: {
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#B8C9D9',
    alignSelf: 'flex-end',
    paddingHorizontal: 40,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});