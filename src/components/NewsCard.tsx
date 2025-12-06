import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { colors } from '../styles/colors';
import { News } from '../types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2; // 2 colunas com espaçamento

interface NewsCardProps {
  news?: News;
  onPress?: () => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({ news, onPress }) => {
  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.cardContent}>
        {news ? (
          <>
            <Text style={styles.title} numberOfLines={2}>
              {news.title}
            </Text>
            <Text style={styles.date}>{news.date}</Text>
          </>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: 120,
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  date: {
    fontSize: 11,
    color: colors.darkGray,
  },
  placeholder: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
});