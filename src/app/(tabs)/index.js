import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatPrice, medicines } from '@/features/pharmacy/data';
import { usePharmacy } from '@/features/pharmacy/store';
import { colors as palette } from '@/features/pharmacy/theme';

const categories = ['All', 'Pain relief', 'Cold & flu', 'Vitamins', 'First aid'];

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { addToCart, cartCount } = usePharmacy();

  const filteredMedicines = useMemo(
    () =>
      medicines.filter((medicine) => {
        const matchesSearch = `${medicine.name} ${medicine.strength}`
          .toLowerCase()
          .includes(search.trim().toLowerCase());
        const matchesCategory =
          selectedCategory === 'All' || medicine.category === selectedCategory;
        return matchesSearch && matchesCategory;
      }),
    [search, selectedCategory],
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.brandMark}>
              <Text style={styles.brandPlus}>+</Text>
            </View>
            <View>
              <Text style={styles.brandName}>pharma</Text>
              <Text style={styles.brandCaption}>YOUR LOCAL CARE</Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Open cart, ${cartCount} items`}
            onPress={() => router.push('/cart')}
            style={styles.cartButton}>
            <Text style={styles.cartButtonText}>Cart</Text>
            <View style={styles.cartCount}>
              <Text style={styles.cartCountText}>{cartCount}</Text>
            </View>
          </Pressable>
        </View>

        <View style={styles.location}>
          <Text style={styles.locationLabel}>DELIVERING TO</Text>
          <Text style={styles.locationValue}>Lahore, Pakistan</Text>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroCopy}>
            <View style={styles.heroPill}>
              <Text style={styles.heroPillText}>CARE, MADE SIMPLE</Text>
            </View>
            <Text style={styles.heroTitle}>Your health,{'\n'}a little closer.</Text>
            <Text style={styles.heroSubtitle}>Everyday essentials from your local pharmacy.</Text>
          </View>
          <View style={styles.heroArt}>
            <View style={styles.heroCircle}>
              <Text style={styles.heroCross}>+</Text>
            </View>
            <View style={styles.heroCapsule}>
              <View style={styles.capsuleHalf} />
            </View>
          </View>
        </View>

        <View style={styles.demoNote}>
          <Text style={styles.demoDot}>i</Text>
          <Text style={styles.demoText}>
            Student demo only · Prices are illustrative · Not a real pharmacy
          </Text>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Find your essentials</Text>
          <Text style={styles.sectionSubtitle}>Browse our medicine list</Text>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchGlyph}>⌕</Text>
          <TextInput
            accessibilityLabel="Search medicines"
            onChangeText={setSearch}
            placeholder="Search medicines"
            placeholderTextColor="#97A39D"
            returnKeyType="search"
            style={styles.searchInput}
            value={search}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}>
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[styles.categoryChip, isSelected && styles.categoryChipSelected]}>
                <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.listHeading}>
          <Text style={styles.sectionTitle}>Popular medicines</Text>
          <Text style={styles.resultCount}>{filteredMedicines.length} items</Text>
        </View>

        <View style={styles.productList}>
          {filteredMedicines.map((medicine) => (
            <View key={medicine.id} style={styles.productCard}>
              <Pressable
                accessibilityRole="button"
                onPress={() =>
                  router.push({ pathname: '/medicine/[id]', params: { id: medicine.id } })
                }
                style={styles.productDetails}>
                <View style={[styles.productIcon, { backgroundColor: medicine.tint }]}>
                  <Text style={styles.productIconText}>{medicine.icon}</Text>
                </View>
                <View style={styles.productCopy}>
                  <Text style={styles.productName}>{medicine.name}</Text>
                  <Text style={styles.productStrength}>{medicine.strength}</Text>
                  <Text style={styles.productPack}>{medicine.packSize}</Text>
                  <Text style={styles.productPrice}>{formatPrice(medicine.price)}</Text>
                </View>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Add ${medicine.name} to cart`}
                onPress={() => addToCart(medicine.id)}
                style={styles.addButton}>
                <Text style={styles.addButtonText}>+</Text>
              </Pressable>
            </View>
          ))}
          {filteredMedicines.length === 0 && (
            <View style={styles.emptySearch}>
              <Text style={styles.emptyTitle}>No medicine found</Text>
              <Text style={styles.emptyMessage}>Try another name or choose a different category.</Text>
            </View>
          )}
        </View>
        <Text style={styles.footerNote}>For learning purposes only. Always follow professional advice.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.background,
  },
  content: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandMark: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.green,
  },
  brandPlus: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 32,
  },
  brandName: {
    color: palette.ink,
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  brandCaption: {
    color: palette.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.1,
    marginTop: 1,
  },
  cartButton: {
    minHeight: 42,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cartButtonText: {
    color: palette.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  cartCount: {
    minWidth: 21,
    height: 21,
    borderRadius: 11,
    backgroundColor: palette.pale,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  cartCountText: {
    color: palette.green,
    fontSize: 11,
    fontWeight: '800',
  },
  location: {
    marginTop: 18,
    marginBottom: 16,
  },
  locationLabel: {
    color: palette.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  locationValue: {
    color: palette.ink,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 3,
  },
  hero: {
    minHeight: 176,
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 18,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DFF0E9',
  },
  heroCopy: {
    flex: 1,
    zIndex: 1,
  },
  heroPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFFA8',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 12,
    marginBottom: 10,
  },
  heroPillText: {
    color: palette.green,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
  },
  heroTitle: {
    color: palette.ink,
    fontSize: 25,
    lineHeight: 29,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  heroSubtitle: {
    color: '#50695F',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 7,
    maxWidth: 210,
  },
  heroArt: {
    width: 112,
    height: 126,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -4,
  },
  heroCircle: {
    position: 'absolute',
    width: 102,
    height: 102,
    borderRadius: 51,
    backgroundColor: '#C8E7DA',
    alignItems: 'center',
    justifyContent: 'center',
    top: 3,
    right: -3,
  },
  heroCross: {
    color: '#84BDA7',
    fontSize: 82,
    lineHeight: 88,
    fontWeight: '300',
  },
  heroCapsule: {
    width: 36,
    height: 72,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#D1E6DC',
    transform: [{ rotate: '38deg' }],
    overflow: 'hidden',
    elevation: 3,
  },
  capsuleHalf: {
    height: '50%',
    backgroundColor: '#E99674',
  },
  demoNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    marginBottom: 22,
    paddingHorizontal: 2,
  },
  demoDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    overflow: 'hidden',
    textAlign: 'center',
    color: palette.green,
    backgroundColor: palette.pale,
    fontSize: 11,
    fontWeight: '800',
  },
  demoText: {
    color: palette.muted,
    fontSize: 10,
    flex: 1,
  },
  sectionHeading: {
    marginBottom: 13,
  },
  sectionTitle: {
    color: palette.ink,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.35,
  },
  sectionSubtitle: {
    color: palette.muted,
    fontSize: 12,
    marginTop: 4,
  },
  searchBox: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.surface,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  searchGlyph: {
    color: palette.muted,
    fontSize: 24,
    marginRight: 9,
    lineHeight: 28,
  },
  searchInput: {
    color: palette.ink,
    flex: 1,
    fontSize: 13,
    paddingVertical: 0,
  },
  categoryList: {
    gap: 8,
    paddingVertical: 14,
  },
  categoryChip: {
    minHeight: 34,
    paddingHorizontal: 13,
    justifyContent: 'center',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.surface,
  },
  categoryChipSelected: {
    borderColor: palette.green,
    backgroundColor: palette.green,
  },
  categoryText: {
    color: palette.muted,
    fontSize: 11,
    fontWeight: '600',
  },
  categoryTextSelected: {
    color: '#FFFFFF',
  },
  listHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 10,
  },
  resultCount: {
    color: palette.muted,
    fontSize: 11,
  },
  productList: {
    gap: 10,
  },
  productCard: {
    minHeight: 128,
    backgroundColor: palette.surface,
    borderRadius: 17,
    padding: 12,
    borderWidth: 1,
    borderColor: palette.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  productDetails: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minWidth: 0,
  },
  productIcon: {
    width: 66,
    height: 82,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productIconText: {
    color: palette.green,
    fontSize: 28,
    fontWeight: '800',
  },
  productCopy: {
    flex: 1,
    minWidth: 0,
  },
  productName: {
    color: palette.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  productStrength: {
    color: palette.green,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 3,
  },
  productPack: {
    color: palette.muted,
    fontSize: 10,
    marginTop: 4,
  },
  productPrice: {
    color: palette.ink,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 8,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.pale,
  },
  addButtonText: {
    color: palette.green,
    fontSize: 24,
    fontWeight: '500',
    lineHeight: 27,
  },
  emptySearch: {
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 16,
    backgroundColor: palette.surface,
    borderRadius: 16,
  },
  emptyTitle: {
    color: palette.ink,
    fontWeight: '700',
    fontSize: 14,
  },
  emptyMessage: {
    color: palette.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 6,
  },
  footerNote: {
    color: palette.muted,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 18,
  },
});
