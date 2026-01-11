// components/ProductList.js
// Composant principal pour afficher la liste des produits avec FlatList

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

// Catalogue de produits : tableau d'objets représentant les produits technologiques
// Chaque produit contient : id (identifiant unique), name (nom), price (prix)
const productsToDisplay = [
  { id: 'P01', name: 'Smartphone Nova X', price: '499 €' },
  { id: 'P02', name: 'Laptop Pro 15"', price: '1 199 €' },
  { id: 'P03', name: 'Casque Bluetooth AirSound', price: '149 €' },
  { id: 'P04', name: 'Montre Connectée FitTrack', price: '199 €' },
  { id: 'P05', name: 'Clavier Mécanique MX Blue', price: '89 €' },
  { id: 'P06', name: 'Souris Gamer LaserX', price: '59 €' },
  { id: 'P07', name: 'Écran 27" UltraHD', price: '349 €' },
  { id: 'P08', name: 'Disque SSD 1 To', price: '129 €' },
  { id: 'P09', name: 'Routeur WiFi 6', price: '179 €' },
  { id: 'P10', name: 'Casque VR Immersion', price: '399 €' },
  // On peut imaginer encore plus d'éléments pour simuler une "grande liste"
];

// Composant ProductItem : affiche un produit individuel
// Reçoit name et price en props pour afficher le nom et le prix du produit
function ProductItem({ name, price }) {
  return (
    <View style={styles.itemContainer}>
      <Text style={styles.itemName}>{name}</Text>
      <Text style={styles.itemPrice}>{price}</Text>
    </View>
  );
}

// Composant ProductList : utilise FlatList pour afficher la liste de produits
export default function ProductList() {
  // Fonction qui décrit comment afficher chaque élément de la liste
  // FlatList appelle cette fonction avec { item, index } pour chaque élément
  // item : contient les données du produit (ex: { id: 'P01', name: 'Smartphone Nova X', price: '499 €' })
  // index : position dans la liste (commence à 0), utilisé ici pour numéroter les produits
  const renderProductItem = ({ item, index }) => {
    return (
      <ProductItem
        name={`${index + 1}. ${item.name}`}
        price={item.price}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Catalogue TechMarket</Text>
      <FlatList
        data={productsToDisplay}
        renderItem={renderProductItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

// Styles séparés de la logique pour améliorer la lisibilité du code
const styles = StyleSheet.create({
  // Container principal : fond gris clair, flex: 1 pour occuper tout l'écran
  container: {
    flex: 1,
    backgroundColor: '#EDEFEE', // Gris clair
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  // Titre centré, lisible
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333', // Gris foncé
    marginBottom: 16,
    textAlign: 'center',
  },
  // Container d'un élément de produit
  // flexDirection: 'row' pour mettre nom et prix sur la même ligne
  // justifyContent: 'space-between' pour les séparer
  itemContainer: {
    backgroundColor: '#FFFFFF', // Blanc
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDDDDD', // Gris très clair
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  // Nom du produit : couleur gris foncé, prend l'espace disponible
  itemName: {
    fontSize: 16,
    color: '#333333', // Gris foncé
    flex: 1,
    marginRight: 10,
  },
  // Prix du produit : couleur orange/peach, en gras
  itemPrice: {
    fontSize: 16,
    color: '#EE9972', // Orange/peach
    fontWeight: 'bold',
  },
});
