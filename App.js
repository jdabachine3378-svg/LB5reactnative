// App.js
// Fichier principal de l'application TechMarket

import * as React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import ProductList from './components/ProductList';

// Composant principal de l'application
export default function App() {
  return (
    <SafeAreaView style={styles.appContainer}>
      <ProductList />
    </SafeAreaView>
  );
}

// Styles de l'application principale
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#EDEFEE',
  },
});
