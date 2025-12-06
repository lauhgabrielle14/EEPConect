import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Linking,
} from 'react-native';
import { colors } from '../styles/colors';

// URL da imagem da logo
const LOGO_URL = 'https://ik.imagekit.io/laurengf/EEP/EEP_EscritoLateral_Clorida_Transparente_.avif?updatedAt=1764875019524';

interface FooterProps {
  onConnectFriends?: () => void;
  onAccessPortal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onConnectFriends,
  onAccessPortal
}) => {
  
  const handleAccessPortal = () => {
    Linking.openURL('https://www.eep.br/');
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: LOGO_URL }}
        style={styles.logoImage}
      />

      <View style={styles.linksContainer}>
        <TouchableOpacity onPress={onConnectFriends}>
          <Text style={styles.link}>Conecte-se com amigos</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleAccessPortal}>
          <Text style={styles.link}>Acesse nosso portal</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    paddingVertical: 10,        // ✅ Reduzido para aproximar os elementos
    paddingHorizontal: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    marginTop: 30,              // ✅ Reduzido de 230 para 30
  },
  logoImage: {
    width: 80,                  // ✅ Ajustado para ficar mais proporcional
    height: 80,
    resizeMode: 'contain',
    marginBottom: 8,            // ✅ Espaço pequeno entre logo e links
  },
  linksContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 5,            // ✅ Espaço mínimo na parte inferior
  },
  link: {
    fontSize: 12,               // ✅ Tamanho de fonte consistente
    color: colors.primary,
    textDecorationLine: 'underline',
  },
});