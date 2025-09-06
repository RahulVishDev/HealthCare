import React, { useRef } from "react";

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  Animated,
  TouchableOpacity,
} from "react-native";
import FastImage from 'react-native-fast-image';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from "@react-navigation/native";

const pharmacies = [
  {
    id: 1,
    name: "Path lab pharmacy",
    distance: "5km Away",
    rating: 4.5,
    reviews: 120,
    image: require("../assets/images/FormacyImg1.jpg"),
  },
  {
    id: 2,
    name: "24 pharmacy",
    distance: "5km Away",
    rating: 4.5,
    reviews: 120,
    image: require("../assets/images/FormacyImg2.jpg"),
  },
];

const ShopNow = () => {
  const navigation = useNavigation();

  // Animations
  const scaleLink = useRef(new Animated.Value(1)).current;
  const scaleFile = useRef(new Animated.Value(1)).current;

  const animateIn = (scale) => {
    Animated.spring(scale, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const animateOut = (scale) => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerIconBtn}>
          <FastImage
            source={require('../assets/images/ArrowPng.png')}
            style={styles.arrowIcon}
            resizeMode={FastImage.resizeMode.contain}
          />
        </TouchableOpacity>
        <View style={styles.headerLocationRow}>
          <FastImage
            source={require('../assets/images/locationGif.gif')}
            style={styles.locationGif}
            resizeMode={FastImage.resizeMode.contain}
          />
          <Text style={styles.locationText}>Mohali</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Pharmacy Nearby */}
        <Text style={styles.sectionTitle}>Pharmacy Nearby</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pharmacyRow}
        >
          {pharmacies.map((pharmacy) => (
            <View key={pharmacy.id} style={styles.pharmacyCard}>
              <FastImage
                source={pharmacy.image}
                style={styles.pharmacyImage}
                resizeMode={FastImage.resizeMode.cover}
              />
              <View style={styles.pharmacyCardContent}>
                <Text style={styles.pharmacyName}>{pharmacy.name}</Text>
                <Text style={styles.pharmacyDistance}>{pharmacy.distance}</Text>
                <Text style={styles.pharmacyRating}>
                  <Ionicons name="star" size={16} color="#FFD700" /> {pharmacy.rating} ({pharmacy.reviews} review)
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Upload Prescription */}
        <Text style={styles.uploadTitle}>Upload Prescription</Text>
        <Text style={styles.uploadDesc}>
          We will show the pharmacy that fits as per your prescription.
        </Text>
        <View style={styles.uploadBoxRowOuter}>
          <View style={styles.uploadBoxRowInner}>
            <Animated.View style={[styles.uploadBoxCol, { transform: [{ scale: scaleLink }] }]}> 
              <Pressable
                onPressIn={() => animateIn(scaleLink)}
                onPressOut={() => animateOut(scaleLink)}
                style={styles.uploadBoxBtn}
              >
                <FastImage
                  source={require('../assets/images/uploadLinkGif.gif')}
                  style={styles.uploadGif}
                  resizeMode={FastImage.resizeMode.contain}
                />
                <Text style={styles.uploadBoxText}>Upload Link</Text>
              </Pressable>
            </Animated.View>
            <Animated.View style={[styles.uploadBoxCol, { transform: [{ scale: scaleFile }] }]}> 
              <Pressable
                onPressIn={() => animateIn(scaleFile)}
                onPressOut={() => animateOut(scaleFile)}
                style={styles.uploadBoxBtn}
              >
                <FastImage
                  source={require('../assets/images/uploadGif.gif')}
                  style={styles.uploadGif}
                  resizeMode={FastImage.resizeMode.contain}
                />
                <Text style={styles.uploadBoxText}>Upload File</Text>
              </Pressable>
            </Animated.View>
          </View>
        </View>
      </ScrollView>

      {/* Continue Button */}
      <Pressable style={styles.continueBtn}>
        <Text style={styles.continueText}>Continue</Text>
      </Pressable>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <Ionicons name="home-outline" size={24} color="#000" />
        <Ionicons name="calendar-outline" size={24} color="#000" />
        <Ionicons name="document-outline" size={24} color="#000" />
        <Ionicons name="chatbubble-ellipses-outline" size={24} color="#00BFFF" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  headerIconBtn: {
    padding: 4,
    marginRight: 8,
  },
  arrowIcon: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
  },
  headerLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationGif: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
    marginRight: 2,
  },
  locationText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    textDecorationLine: 'underline',
    textDecorationColor: '#00BFFF',
    textDecorationStyle: 'solid',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    marginTop: 8,
  },
  pharmacyRow: {
    flexDirection: 'row',
    gap: 20,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  pharmacyCard: {
    width: 220,
    height: 190,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1a1a1a22',
    overflow: 'hidden',
    marginRight: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  pharmacyImage: {
    width: '100%',
    height: 100,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    resizeMode: 'cover',
  },
  pharmacyCardContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  pharmacyName: {
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 4,
    color: '#111',
  },
  pharmacyDistance: {
    color: '#888',
    fontSize: 14,
    marginBottom: 4,
  },
  pharmacyRating: {
    color: '#444',
    fontSize: 15,
    marginTop: 2,
    fontWeight: '500',
  },
  uploadTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    marginTop: 8,
    textAlign: "center",
  },
  uploadDesc: {
    fontSize: 14,
    color: "#444",
    marginBottom: 16,
    textAlign: "center",
  },
  uploadBoxRowOuter: {
    borderWidth: 0.5,
    borderColor: '#000',
    borderRadius: 20,
    backgroundColor: '#fff',
    marginHorizontal: 8,
    marginBottom: 24,
    marginTop: 8,
    overflow: 'hidden',
  },
  uploadBoxRowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 390,
    height: 190,
    alignSelf: 'center',
  },
  uploadBoxCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  uploadBoxBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
  },
  uploadGif: {
    width: 70,
    height: 70,
    marginBottom: 12,
    resizeMode: 'contain',
  },
  uploadBoxText: {
    marginTop: 8,
    fontWeight: '600',
    color: '#000',
    fontSize: 20,
    textAlign: 'center',
  },
  continueBtn: {
    backgroundColor: "#3ec6ad",
    margin: 16,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },
  continueText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
});

export default ShopNow;
