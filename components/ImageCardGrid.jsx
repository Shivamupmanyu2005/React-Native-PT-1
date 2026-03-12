// components/ImageCardGrid.jsx

import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import ImageCard from './ImageCard';

const ImageCardGrid = ({ data }) => {
  
  const renderCard = ({ item }) => (
    <View style={styles.cardWrapper}>
      <ImageCard
        image={item.image}
        title={item.title}
        description={item.description}
      />
    </View>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderCard}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      contentContainerStyle={styles.listContent}
      columnWrapperStyle={styles.row}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default ImageCardGrid;

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
  },
  cardWrapper: {
    width: '48%',
    marginBottom: 16,
  },
});