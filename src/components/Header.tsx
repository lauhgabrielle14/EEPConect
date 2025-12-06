import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { colors } from '../styles/colors';

// URL da imagem da logo
const LOGO_URL = 'https://ik.imagekit.io/laurengf/EEP/logo.png?updatedAt=1764874816045';

interface HeaderProps {
  onAddNews?: () => void;
  onConnect?: () => void;
  onLogoPress?: () => void;  // ✅ Adicionar navegação ao clicar na logo
}

export const Header: React.FC<HeaderProps> = ({ 
  onAddNews, 
  onConnect,
  onLogoPress 
}) => {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <View style={styles.container}>
        <View style={styles.topBar}>
          {/* Logo Clicável */}
          <TouchableOpacity 
            onPress={onLogoPress}
            activeOpacity={0.7}
          >
            <Image
              source={{ uri: LOGO_URL }}
              style={styles.logoImage}
            />
          </TouchableOpacity>

          <Text style={styles.connectEEP}>Connect EEP</Text>

          <View style={styles.buttonsContainer}>
            <TouchableOpacity 
              style={styles.headerButton}
              onPress={onAddNews}
            >
              <Text style={styles.buttonText}>Adicionar Notícia</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.headerButton}
              onPress={onConnect}
            >
              <Text style={styles.buttonText}>Conecte-se</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    paddingTop: 12,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
    paddingVertical: 0,
  },
  logoImage: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },
  connectEEP: {
    fontSize: 20,
    color: colors.white,
    flex: 1,
    fontWeight: '600',
    textAlign: 'center',
  },
  buttonsContainer: {
    flexDirection: 'column',
    gap: 6, 
    alignItems: 'flex-end',
  },
  headerButton: {
    backgroundColor: colors.white,
    paddingHorizontal: 6,
    paddingVertical: 5,
    borderRadius: 5,
  },
  buttonText: {
    fontSize: 8,
    fontWeight: '600',
    color: colors.primary,
  },
});