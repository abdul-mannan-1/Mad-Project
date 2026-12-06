import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatPrice } from '@/features/pharmacy/data';
import { usePharmacy } from '@/features/pharmacy/store';
import { colors } from '@/features/pharmacy/theme';

export default function CheckoutScreen() {
  const { cart, cartTotal, placeOrder } = usePharmacy();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);

  const submitOrder = () => {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanAddress = address.trim();
    const phoneDigits = cleanPhone.replace(/\D/g, '');

    if (!cleanName || !cleanPhone || !cleanAddress) {
      setError('Please complete your name, phone number, and delivery address.');
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setError('Enter a valid phone number.');
      return;
    }

    const order = placeOrder({
      name: cleanName,
      phone: cleanPhone,
      address: cleanAddress,
    });
    if (!order) {
      setError('Your cart is empty. Add a medicine before placing an order.');
      return;
    }
    setError('');
    setPlacedOrder(order);
  };

  if (placedOrder) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.successPage}>
          <View style={styles.successIcon}>
            <Text style={styles.successCheck}>✓</Text>
          </View>
          <Text style={styles.successEyebrow}>ORDER PLACED</Text>
          <Text style={styles.successTitle}>Thank you, {placedOrder.customer.name.split(' ')[0]}!</Text>
          <Text style={styles.successMessage}>
            Your demo order is confirmed. No medicine will actually be delivered.
          </Text>

          <View style={styles.orderCard}>
            <View style={styles.orderRow}>
              <Text style={styles.orderLabel}>Order number</Text>
              <Text style={styles.orderValue}>{placedOrder.id}</Text>
            </View>
            <View style={styles.orderDivider} />
            <View style={styles.orderRow}>
              <Text style={styles.orderLabel}>Items</Text>
              <Text style={styles.orderValue}>
                {placedOrder.items.reduce((count, item) => count + item.quantity, 0)}
              </Text>
            </View>
            <View style={styles.orderDivider} />
            <View style={styles.orderRow}>
              <Text style={styles.orderLabel}>Total</Text>
              <Text style={styles.orderValue}>{formatPrice(placedOrder.total)}</Text>
            </View>
            <View style={styles.orderDivider} />
            <View style={styles.orderRow}>
              <Text style={styles.orderLabel}>Payment</Text>
              <Text style={styles.orderValue}>Cash on delivery</Text>
            </View>
          </View>

          <Pressable onPress={() => router.replace('/orders')} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>View my orders</Text>
          </Pressable>
          <Pressable onPress={() => router.replace('/')} style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Continue browsing</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.page}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            style={styles.roundButton}>
            <Text style={styles.backGlyph}>‹</Text>
          </Pressable>
          <Text style={styles.headerTitle}>Checkout</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.stepRow}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View>
              <Text style={styles.sectionTitle}>Delivery details</Text>
              <Text style={styles.sectionSubtitle}>Where should we bring your order?</Text>
            </View>
          </View>

          <View style={styles.form}>
            <Text style={styles.fieldLabel}>Full name</Text>
            <TextInput
              autoCapitalize="words"
              onChangeText={setName}
              placeholder="e.g. Abdul Mannan"
              placeholderTextColor="#97A39D"
              style={styles.input}
              value={name}
            />

            <Text style={styles.fieldLabel}>Phone number</Text>
            <TextInput
              keyboardType="phone-pad"
              onChangeText={setPhone}
              placeholder="03XX XXXXXXX"
              placeholderTextColor="#97A39D"
              style={styles.input}
              value={phone}
            />

            <Text style={styles.fieldLabel}>Delivery address</Text>
            <TextInput
              multiline
              onChangeText={setAddress}
              placeholder="House, street, and area"
              placeholderTextColor="#97A39D"
              style={[styles.input, styles.addressInput]}
              textAlignVertical="top"
              value={address}
            />
          </View>

          {error ? (
            <View accessibilityRole="alert" style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <View style={styles.summaryCard}>
            <View style={styles.summaryTop}>
              <Text style={styles.sectionTitle}>Order summary</Text>
              <Text style={styles.itemCount}>{cart.length} {cart.length === 1 ? 'item' : 'items'}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery fee</Text>
              <Text style={styles.freeLabel}>Free</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total to pay</Text>
              <Text style={styles.totalValue}>{formatPrice(cartTotal)}</Text>
            </View>
            <Text style={styles.paymentNote}>Cash on delivery · This is a student demo</Text>
          </View>
        </ScrollView>

        <View style={styles.bottomBar}>
          <Pressable accessibilityRole="button" onPress={submitOrder} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Place demo order</Text>
            <Text style={styles.buttonArrow}>›</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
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
    minHeight: 62,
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
    fontSize: 16,
    fontWeight: '800',
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 22,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  stepNumber: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.pale,
  },
  stepNumberText: {
    color: colors.green,
    fontSize: 13,
    fontWeight: '800',
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: colors.muted,
    fontSize: 11,
    marginTop: 3,
  },
  form: {
    marginTop: 20,
  },
  fieldLabel: {
    color: colors.ink,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 7,
    marginTop: 13,
  },
  input: {
    minHeight: 47,
    paddingHorizontal: 13,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.ink,
    fontSize: 12,
  },
  addressInput: {
    minHeight: 84,
    paddingTop: 13,
  },
  errorBox: {
    marginTop: 13,
    padding: 11,
    borderRadius: 12,
    backgroundColor: '#FFF0EC',
  },
  errorText: {
    color: '#A64632',
    fontSize: 11,
  },
  summaryCard: {
    marginTop: 19,
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemCount: {
    color: colors.muted,
    fontSize: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  summaryLabel: {
    color: colors.muted,
    fontSize: 11,
  },
  freeLabel: {
    color: colors.green,
    fontSize: 11,
    fontWeight: '700',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 9,
  },
  totalLabel: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '700',
  },
  totalValue: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '800',
  },
  paymentNote: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 9,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 11,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  primaryButton: {
    minHeight: 48,
    borderRadius: 14,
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
  successPage: {
    flex: 1,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  successIcon: {
    width: 76,
    height: 76,
    borderRadius: 26,
    backgroundColor: colors.pale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successCheck: {
    color: colors.green,
    fontSize: 38,
    fontWeight: '800',
  },
  successEyebrow: {
    color: colors.green,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 20,
  },
  successTitle: {
    color: colors.ink,
    fontSize: 23,
    fontWeight: '800',
    marginTop: 7,
    textAlign: 'center',
  },
  successMessage: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    maxWidth: 290,
    marginTop: 8,
  },
  orderCard: {
    alignSelf: 'stretch',
    marginTop: 24,
    padding: 16,
    borderRadius: 17,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 23,
  },
  orderLabel: {
    color: colors.muted,
    fontSize: 11,
  },
  orderValue: {
    color: colors.ink,
    fontSize: 11,
    fontWeight: '700',
    maxWidth: '60%',
    textAlign: 'right',
  },
  orderDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 7,
  },
  secondaryButton: {
    minHeight: 46,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  secondaryButtonText: {
    color: colors.green,
    fontSize: 12,
    fontWeight: '700',
  },
});
