# TechMarket App - Lab 5

Application React Native développée avec Expo pour afficher un catalogue de produits technologiques en utilisant FlatList.

## Objectifs du lab

A la fin de ce lab, l'étudiant sera capable de :
- Définir une liste de données (tableau d'objets) pour un catalogue
- Utiliser le composant FlatList pour afficher une longue liste de façon performante
- Créer un composant d'élément (Item) réutilisable
- Utiliser keyExtractor pour gérer les clés
- Appliquer des styles avec StyleSheet pour séparer présentation et logique

## Pré-requis

- Environnement React Native fonctionnel (Expo ou React Native CLI)
- Savoir créer un projet React Native basique
- Avoir déjà vu les composants View, Text, StyleSheet

## Installation

1. Installer les dépendances :
```
npm install
```

2. Lancer l'application :
```
npm start
```

3. Lancer l'application dans un émulateur ou sur un téléphone

## Structure du projet

- `App.js` : Fichier principal qui intègre le composant ProductList
- `components/ProductList.js` : Composant principal contenant :
  - Le tableau de données des produits
  - Le composant ProductItem pour afficher un produit
  - Le composant ProductList utilisant FlatList
  - Les styles avec StyleSheet

## Fonctionnalités

- Affichage d'un catalogue de produits technologiques
- Liste scrollable performante avec FlatList
- Affichage du nom et du prix pour chaque produit
- Styles organisés et séparés de la logique

## Composants utilisés

- FlatList : pour afficher la liste de manière performante
- ProductItem : composant réutilisable pour un produit
- StyleSheet : pour organiser les styles

## Extension (optionnelle)

Quelques pistes d'enrichissement :
- Ajouter un champ category pour chaque produit et l'afficher
- Changer le style pour les produits de prix > 500 € (couleur différente)
- Ajouter un ListHeaderComponent pour afficher un sous-titre
- Ajouter un ItemSeparatorComponent pour dessiner une ligne de séparation
