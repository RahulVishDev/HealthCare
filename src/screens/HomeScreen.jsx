import React from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        {/* Burger Bar Icon */}
        <View style={{ width: 33, height: 33, justifyContent: 'center', alignItems: 'center', marginLeft: 6 }}>
          <View style={{ width: 33, height: 5, backgroundColor: '#000', borderRadius: 2 }} />
          <View style={{ width: 33, height: 5, backgroundColor: '#000', borderRadius: 2, marginVertical: 6 }} />
          <View style={{ width: 33, height: 5, backgroundColor: '#000', borderRadius: 2 }} />
        </View>
        {/* Preview Logo */}
        <View style={{ flex: 1, alignItems: 'center' }}>
          <FastImage
            source={require('../assets/images/preview.png')}
            style={{ width: 47, height: 42,right:120, resizeMode: 'contain' }}
          />
        </View>
        <TouchableOpacity>
          <Ionicons name="mic-outline" size={moderateScale(24)} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Buttons Row */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.featureCard}>
            <Text style={styles.featureCardText}>Questions</Text>
            <FastImage source={require('../assets/images/QuestionPng.png')} style={styles.featureCardIcon} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.featureCard}>
            <Text style={styles.featureCardText}>Reminders</Text>
            <FastImage source={require('../assets/images/reminder.png')} style={styles.featureCardIcon} />
          </TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity style={styles.featureCard}>
            <Text style={styles.featureCardText}>Messages</Text>
            <FastImage source={require('../assets/images/messageLink.png')} style={styles.featureCardIcon} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.featureCard}>
            <Text style={styles.featureCardText}>Calendar</Text>
            <FastImage source={require('../assets/images/calender_image.png')} style={styles.featureCardIcon} />
          </TouchableOpacity>
        </View>

        {/* Upload Prescription */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>UPLOAD PRESCRIPTION</Text>
          <Text style={styles.sectionSub}>
            Upload a Prescription and Tell Us What you Need. We do the Rest. !
          </Text>
          <Text style={styles.offerText}>Flat 25% OFF ON MEDICINES</Text>
          <TouchableOpacity style={styles.orderBtn}>
            <Text style={styles.orderBtnText}>ORDER NOW</Text>
          </TouchableOpacity>
        </View>

        {/* Medical Service */}
        <View style={[styles.infoBox, { backgroundColor: '#CFF8D6' }]}>
          <Text style={styles.infoTitle}>
            Get the Best{'\n'}Medical Service
          </Text>
          <Text style={styles.infoDesc}>
            Rem illum facere quo corporis Quis in saepe itaque ut quos pariatur.
            Qui numquam rerum hic repudiandae rerum id amet tempore nam
            molestias omnis qui earum voluptatem!
          </Text>
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/3774/3774299.png',
            }}
            style={styles.infoImage}
          />
        </View>

        {/* Discount Offer */}
        <View style={[styles.infoBox, { backgroundColor: '#E6D8FF' }]}>
          <Text style={styles.bigOffer}>UPTO{'\n'}80 %</Text>
          <Text style={styles.offerDesc}>offer{'\n'}On Health Products</Text>
          <TouchableOpacity style={styles.shopBtn} onPress={() => navigation.navigate('ShopNow')}>
            <Text style={styles.shopBtnText}>SHOP NOW</Text>
          </TouchableOpacity>
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/3480/3480520.png',
            }}
            style={styles.productImage}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: moderateScale(12),
  },
  logo: {
    width: 33,
    height: 33,
    resizeMode: 'contain',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: moderateScale(12),
    marginBottom: verticalScale(12),
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 177,
    height: 52,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#6C6060',
    paddingHorizontal: 16,
    marginHorizontal: 4,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  featureCardText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#6C6060',
  },
  featureCardIcon: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
    marginLeft: 8,
  },
  section: {
    paddingHorizontal: moderateScale(15),
    marginVertical: verticalScale(20),
  },
  sectionTitle: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    marginBottom: verticalScale(5),
  },
  sectionSub: {
    fontSize: moderateScale(12),
    color: '#555',
    marginBottom: verticalScale(5),
  },
  offerText: {
    fontSize: moderateScale(12),
    fontWeight: '600',
    marginBottom: verticalScale(8),
  },
  orderBtn: {
    backgroundColor: '#4A90E2',
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(15),
    borderRadius: moderateScale(8),
    alignSelf: 'flex-start',
  },
  orderBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: moderateScale(12),
  },
  infoBox: {
    marginHorizontal: moderateScale(15),
    borderRadius: moderateScale(12),
    padding: moderateScale(12),
    marginBottom: verticalScale(15),
    position: 'relative',
  },
  infoTitle: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    marginBottom: verticalScale(5),
  },
  infoDesc: {
    fontSize: moderateScale(11),
    color: '#333',
    marginBottom: verticalScale(8),
  },
  infoImage: {
    width: scale(60),
    height: scale(60),
    resizeMode: 'contain',
    position: 'absolute',
    right: scale(10),
    bottom: scale(10),
  },
  bigOffer: { fontSize: moderateScale(20), fontWeight: '800', color: '#000' },
  offerDesc: { fontSize: moderateScale(12), marginVertical: verticalScale(4) },
  shopBtn: {
    backgroundColor: '#4A90E2',
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(12),
    borderRadius: moderateScale(8),
    alignSelf: 'flex-start',
  },
  shopBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: moderateScale(12),
  },
  productImage: {
    width: scale(70),
    height: scale(70),
    resizeMode: 'contain',
    position: 'absolute',
    right: scale(10),
    bottom: scale(10),
  },
});
