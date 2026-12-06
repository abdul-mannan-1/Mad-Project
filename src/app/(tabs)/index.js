import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomNav from '@/features/pharmacy/BottomNav';
import { formatPrice, medicines } from '@/features/pharmacy/data';
import { usePharmacy } from '@/features/pharmacy/store';
import { colors } from '@/features/pharmacy/theme';

const categories = ['All', 'Pain relief', 'Cold & flu', 'Vitamins', 'First aid'];

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const { addToCart, cartCount } = usePharmacy();
  const filteredMedicines = useMemo(
    () =>
      medicines.filter((medicine) => {
        const matchesSearch = `${medicine.name} ${medicine.strength}`
          .toLowerCase()
          .includes(search.trim().toLowerCase());
        return matchesSearch && (category === 'All' || medicine.category === category);
      }),
    [search, category],
  );

  const header = (
    <View>
      <View style={styles.topBar}>
        <View style={styles.brand}>
          <View style={styles.brandMark}>
            <Text style={styles.brandPlus}>+</Text>
          </View>
          <Text style={styles.brandName}>Pharma</Text>
        </View>
        <Text style={styles.location}>Lahore</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Open cart, ${cartCount} items`}
          onPress={() => router.push('/cart')}
          style={styles.cartButton}>
          <Text style={styles.cartText}>Cart</Text>
          <Text style={styles.cartCount}>{cartCount}</Text>
        </Pressable>
      </View>

      <Text style={styles.demoNote}>Student demo · Not a real pharmacy</Text>
      <Text style={styles.title}>Medicines</Text>

      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          accessibilityLabel="Search medicines"
          onChangeText={setSearch}
          placeholder="Search medicines"
          placeholderTextColor={colors.muted}
          returnKeyType="search"
          style={styles.searchInput}
          value={search}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}>
        {categories.map((item) => {
          const selected = category === item;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected }}
              key={item}
              onPress={() => setCategory(item)}
              style={[styles.chip, selected && styles.selectedChip]}>
              <Text style={[styles.chipText, selected && styles.selectedChipText]}>{item}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.listHeading}>
        <Text style={styles.listTitle}>Popular</Text>
        <Text style={styles.count}>{filteredMedicines.length}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.page}>
        <FlatList
          contentContainerStyle={styles.list}
          data={filteredMedicines}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <Text style={styles.emptyMessage}>No medicine found. Try another name.</Text>
          }
          ListHeaderComponent={header}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Pressable
                accessibilityRole="button"
                onPress={() =>
                  router.push({ pathname: '/medicine/[id]', params: { id: item.id } })
                }
                style={styles.product}>
                <View style={[styles.productIcon, { backgroundColor: item.tint }]}>
                  <Text style={styles.productInitial}>{item.icon}</Text>
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.strength}>{item.strength}</Text>
                  <Text style={styles.price}>{formatPrice(item.price)}</Text>
                </View>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Add ${item.name} to cart`}
                onPress={() => addToCart(item.id)}
                style={styles.addButton}>
                <Text style={styles.addText}>+</Text>
              </Pressable>
            </View>
          )}
        />
        <BottomNav active="home" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  page: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
  list: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 92 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandMark: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandPlus: { color: '#FFFFFF', fontSize: 26, lineHeight: 30, fontWeight: '700' },
  brandName: { color: colors.ink, fontSize: 17, fontWeight: '800' },
  location: { color: colors.muted, fontSize: 12, marginLeft: 'auto', marginRight: 12 },
  cartButton: {
    minHeight: 38,
    paddingHorizontal: 11,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  cartText: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  cartCount: {
    color: colors.green,
    fontSize: 11,
    fontWeight: '800',
    minWidth: 18,
    textAlign: 'center',
  },
  demoNote: { color: colors.muted, fontSize: 10, marginTop: 15 },
  title: { color: colors.ink, fontSize: 22, fontWeight: '800', marginTop: 12 },
  searchBox: {
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginTop: 13,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  searchIcon: { color: colors.muted, fontSize: 22, marginRight: 8 },
  searchInput: { flex: 1, color: colors.ink, fontSize: 13, paddingVertical: 0 },
  categories: { gap: 7, paddingVertical: 12 },
  chip: {
    minHeight: 32,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 17,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectedChip: { backgroundColor: colors.green, borderColor: colors.green },
  chipText: { color: colors.muted, fontSize: 10, fontWeight: '600' },
  selectedChipText: { color: '#FFFFFF' },
  listHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 9,
  },
  listTitle: { color: colors.ink, fontSize: 15, fontWeight: '800' },
  count: { color: colors.muted, fontSize: 11 },
  card: {
    minHeight: 88,
    padding: 10,
    marginBottom: 9,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  product: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 11 },
  productIcon: {
    width: 56,
    height: 64,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productInitial: { color: colors.green, fontSize: 23, fontWeight: '800' },
  productInfo: { flex: 1, gap: 3 },
  productName: { color: colors.ink, fontSize: 13, fontWeight: '700' },
  strength: { color: colors.muted, fontSize: 10 },
  price: { color: colors.ink, fontSize: 12, fontWeight: '800', marginTop: 2 },
  addButton: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.pale,
  },
  addText: { color: colors.green, fontSize: 23, lineHeight: 26 },
  emptyMessage: {
    paddingVertical: 24,
    color: colors.muted,
    fontSize: 12,
    textAlign: 'center',
  },
});
