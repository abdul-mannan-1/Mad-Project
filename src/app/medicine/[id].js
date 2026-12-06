import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatPrice, medicines } from '@/features/pharmacy/data';
import { usePharmacy } from '@/features/pharmacy/store';
import { colors } from '@/features/pharmacy/theme';

export default function MedicineDetailScreen() {
  const { id } = useLocalSearchParams();
  const medicineId = Array.isArray(id) ? id[0] : id;
  const medicine = medicines.find((item) => item.id === medicineId);
  const { addToCart, cartCount } = usePharmacy();

  if (!medicine) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.missingContent}>
          <Text style={styles.title}>Medicine not found</Text>
          <Text style={styles.body}>Return to the list to choose another item.</Text>
          <Pressable onPress={() => router.replace('/')} style={styles.linkButton}>
            <Text style={styles.linkButtonText}>Browse medicines</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.page}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            style={styles.roundButton}>
            <Text style={styles.backGlyph}>‹</Text>
          </Pressable>
          <Text style={styles.headerTitle}>Medicine details</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Open cart, ${cartCount} items`}
            onPress={() => router.push('/cart')}
            style={styles.cartButton}>
            <Text style={styles.cartButtonText}>Cart {cartCount}</Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          <View style={[styles.productArt, { backgroundColor: medicine.tint }]}>
            <View style={styles.artHalo} />
            <View style={styles.artPack}>
              <Text style={styles.artPlus}>+</Text>
              <View style={styles.artDivider} />
              <Text style={styles.artLabel}>PHARMA</Text>
            </View>
            <View style={styles.artPill}>
              <Text style={styles.artPillText}>{medicine.icon}</Text>
            </View>
          </View>

          <View style={styles.productHeading}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{medicine.category}</Text>
            </View>
            <Text style={styles.title}>{medicine.name}</Text>
            <Text style={styles.strength}>{medicine.strength}</Text>
          </View>

          <View style={styles.priceRow}>
            <View>
              <Text style={styles.caption}>DEMO PRICE</Text>
              <Text style={styles.price}>{formatPrice(medicine.price)}</Text>
            </View>
            <Text style={styles.packSize}>{medicine.packSize}</Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.sectionTitle}>About this medicine</Text>
            <Text style={styles.body}>{medicine.description}</Text>
            <View style={styles.separator} />
            <Text style={styles.infoLabel}>Prescription</Text>
            <Text style={styles.body}>
              {medicine.needsPrescription
                ? 'A prescription may be required. Ask a qualified healthcare professional.'
                : 'No prescription required for this sample item.'}
            </Text>
          </View>

          <View style={styles.notice}>
            <Text style={styles.noticeMark}>i</Text>
            <Text style={styles.noticeText}>
              Student demo only. This screen does not provide medical advice or a real purchase.
            </Text>
          </View>
        </ScrollView>

        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.caption}>PRICE</Text>
            <Text style={styles.bottomPrice}>{formatPrice(medicine.price)}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              addToCart(medicine.id);
              router.push('/cart');
            }}
            style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Add to cart</Text>
            <Text style={styles.buttonArrow}>›</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  page: {
    flex: 1,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  header: {
    minHeight: 58,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  roundButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backGlyph: {
    color: colors.ink,
    fontSize: 30,
    lineHeight: 32,
    marginTop: -3,
  },
  headerTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  cartButton: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 13,
  },
  cartButtonText: {
    color: colors.green,
    fontSize: 12,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
  },
  productArt: {
    height: 230,
    borderRadius: 22,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  artHalo: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#FFFFFF60',
  },
  artPack: {
    width: 120,
    height: 150,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-7deg' }],
    elevation: 3,
  },
  artPlus: {
    color: colors.green,
    fontSize: 38,
    fontWeight: '700',
  },
  artDivider: {
    width: 76,
    height: 2,
    backgroundColor: colors.pale,
    marginVertical: 5,
  },
  artLabel: {
    color: colors.muted,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  artPill: {
    position: 'absolute',
    right: '22%',
    bottom: 36,
    width: 54,
    height: 30,
    borderRadius: 16,
    backgroundColor: '#E99674',
    borderColor: '#FFFFFF',
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-28deg' }],
  },
  artPillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  productHeading: {
    marginTop: 20,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: colors.pale,
  },
  badgeText: {
    color: colors.green,
    fontSize: 10,
    fontWeight: '700',
  },
  title: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginTop: 10,
  },
  strength: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 3,
  },
  priceRow: {
    marginTop: 18,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  caption: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  price: {
    color: colors.ink,
    fontSize: 19,
    fontWeight: '800',
    marginTop: 4,
  },
  packSize: {
    color: colors.muted,
    fontSize: 11,
    textAlign: 'right',
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginTop: 16,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 7,
  },
  body: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 13,
  },
  infoLabel: {
    color: colors.ink,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  notice: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginTop: 14,
  },
  noticeMark: {
    width: 17,
    height: 17,
    borderRadius: 9,
    overflow: 'hidden',
    textAlign: 'center',
    color: colors.green,
    backgroundColor: colors.pale,
    fontSize: 11,
    fontWeight: '800',
  },
  noticeText: {
    flex: 1,
    color: colors.muted,
    fontSize: 10,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 10,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  bottomPrice: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 3,
  },
  primaryButton: {
    minHeight: 48,
    flex: 1,
    maxWidth: 250,
    borderRadius: 15,
    paddingHorizontal: 18,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  buttonArrow: {
    color: '#FFFFFF',
    fontSize: 23,
    lineHeight: 25,
  },
  missingContent: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  linkButton: {
    marginTop: 16,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 13,
    backgroundColor: colors.green,
  },
  linkButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
