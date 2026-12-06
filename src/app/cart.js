import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatPrice, medicines } from '@/features/pharmacy/data';
import { usePharmacy } from '@/features/pharmacy/store';
import { colors } from '@/features/pharmacy/theme';

export default function CartScreen() {
  const { cart, cartTotal, setQuantity } = usePharmacy();
  const cartItems = cart
    .map((item) => ({
      ...item,
      medicine: medicines.find((medicine) => medicine.id === item.medicineId),
    }))
    .filter((item) => item.medicine);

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
          <View style={styles.headerCopy}>
            <Text style={styles.headerTitle}>Your cart</Text>
            <Text style={styles.headerSubtitle}>
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
            </Text>
          </View>
          <View style={styles.headerSpacer} />
        </View>

        {cartItems.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Text style={styles.emptyCross}>+</Text>
            </View>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptyMessage}>
              Browse the medicine list and add something to get started.
            </Text>
            <Pressable onPress={() => router.replace('/')} style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Browse medicines</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <ScrollView
              contentContainerStyle={styles.content}
              showsVerticalScrollIndicator={false}>
              <View style={styles.deliveryNote}>
                <Text style={styles.deliveryCheck}>✓</Text>
                <Text style={styles.deliveryText}>Cash on delivery · No payment in this demo</Text>
              </View>

              <View style={styles.itemList}>
                {cartItems.map(({ medicine, quantity }) => (
                  <View key={medicine.id} style={styles.itemCard}>
                    <View style={[styles.itemIcon, { backgroundColor: medicine.tint }]}>
                      <Text style={styles.itemIconText}>{medicine.icon}</Text>
                    </View>
                    <View style={styles.itemInfo}>
                      <Text style={styles.itemName}>{medicine.name}</Text>
                      <Text style={styles.itemStrength}>{medicine.strength}</Text>
                      <Text style={styles.itemPrice}>{formatPrice(medicine.price)}</Text>
                    </View>
                    <View style={styles.quantityControl}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Remove one ${medicine.name}`}
                        onPress={() => setQuantity(medicine.id, quantity - 1)}
                        style={styles.quantityButton}>
                        <Text style={styles.quantitySymbol}>−</Text>
                      </Pressable>
                      <Text style={styles.quantityText}>{quantity}</Text>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Add one ${medicine.name}`}
                        onPress={() => setQuantity(medicine.id, quantity + 1)}
                        style={styles.quantityButton}>
                        <Text style={styles.quantitySymbol}>+</Text>
                      </Pressable>
                    </View>
                  </View>
                ))}
              </View>

              <View style={styles.summaryCard}>
                <Text style={styles.summaryTitle}>Order summary</Text>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Subtotal</Text>
                  <Text style={styles.summaryValue}>{formatPrice(cartTotal)}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Delivery</Text>
                  <Text style={styles.freeLabel}>Free</Text>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryRow}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalValue}>{formatPrice(cartTotal)}</Text>
                </View>
              </View>
              <Text style={styles.finePrint}>Sample prices only. No real order will be delivered.</Text>
            </ScrollView>

            <View style={styles.bottomBar}>
              <View>
                <Text style={styles.caption}>TOTAL</Text>
                <Text style={styles.bottomTotal}>{formatPrice(cartTotal)}</Text>
              </View>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/checkout')}
                style={styles.checkoutButton}>
                <Text style={styles.checkoutButtonText}>Continue</Text>
                <Text style={styles.buttonArrow}>›</Text>
              </Pressable>
            </View>
          </>
        )}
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
    minHeight: 66,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  headerCopy: {
    flex: 1,
  },
  headerTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: colors.muted,
    fontSize: 11,
    marginTop: 2,
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  deliveryNote: {
    minHeight: 42,
    borderRadius: 13,
    paddingHorizontal: 12,
    backgroundColor: colors.pale,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  deliveryCheck: {
    color: colors.green,
    fontSize: 14,
    fontWeight: '800',
  },
  deliveryText: {
    color: colors.green,
    fontSize: 11,
    fontWeight: '600',
  },
  itemList: {
    gap: 10,
    marginTop: 15,
  },
  itemCard: {
    minHeight: 108,
    padding: 12,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  itemIcon: {
    width: 58,
    height: 70,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemIconText: {
    color: colors.green,
    fontSize: 24,
    fontWeight: '800',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  itemStrength: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 3,
  },
  itemPrice: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 7,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 10,
    backgroundColor: colors.pale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantitySymbol: {
    color: colors.green,
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 20,
  },
  quantityText: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '700',
    minWidth: 13,
    textAlign: 'center',
  },
  summaryCard: {
    marginTop: 16,
    padding: 16,
    borderRadius: 17,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  summaryTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 13,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 5,
  },
  summaryLabel: {
    color: colors.muted,
    fontSize: 12,
  },
  summaryValue: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '600',
  },
  freeLabel: {
    color: colors.green,
    fontSize: 12,
    fontWeight: '700',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 10,
  },
  totalLabel: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  totalValue: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '800',
  },
  finePrint: {
    color: colors.muted,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 15,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 15,
  },
  caption: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  bottomTotal: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 3,
  },
  checkoutButton: {
    minHeight: 47,
    width: 190,
    borderRadius: 14,
    paddingHorizontal: 17,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  checkoutButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  buttonArrow: {
    color: '#FFFFFF',
    fontSize: 23,
    lineHeight: 25,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 34,
    paddingBottom: 50,
  },
  emptyIcon: {
    width: 82,
    height: 82,
    borderRadius: 28,
    backgroundColor: colors.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyCross: {
    color: colors.green,
    fontSize: 52,
    fontWeight: '300',
    lineHeight: 58,
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: 19,
    fontWeight: '800',
  },
  emptyMessage: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 8,
    maxWidth: 250,
  },
  primaryButton: {
    minHeight: 46,
    paddingHorizontal: 20,
    marginTop: 21,
    borderRadius: 14,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
