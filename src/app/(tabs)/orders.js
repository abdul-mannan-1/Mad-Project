import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatPrice, medicines } from '@/features/pharmacy/data';
import { usePharmacy } from '@/features/pharmacy/store';
import { colors } from '@/features/pharmacy/theme';

export default function OrdersScreen() {
  const { orders } = usePharmacy();
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>PHARMA ONLINE</Text>
            <Text style={styles.title}>Your orders</Text>
            <Text style={styles.subtitle}>A little history of your essentials.</Text>
          </View>
          <View style={styles.headerMark}>
            <Text style={styles.headerPlus}>+</Text>
          </View>
        </View>

        <View style={styles.demoNotice}>
          <Text style={styles.noticeMark}>i</Text>
          <Text style={styles.noticeText}>
            Demo orders stay on this screen only while the app is open.
          </Text>
        </View>

        {orders.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Text style={styles.emptyGlyph}>↻</Text>
            </View>
            <Text style={styles.emptyTitle}>No orders yet</Text>
            <Text style={styles.emptyMessage}>
              Once you place a demo order, it will appear here.
            </Text>
            <Pressable onPress={() => router.replace('/')} style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Browse medicines</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.orderList}>
            <Text style={styles.sectionTitle}>Recent orders</Text>
            {orders.map((order) => {
              const isExpanded = expandedOrderId === order.id;
              const itemCount = order.items.reduce((count, item) => count + item.quantity, 0);
              return (
                <View key={order.id} style={styles.orderCard}>
                  <View style={styles.orderTop}>
                    <View style={styles.orderBadge}>
                      <Text style={styles.orderBadgeText}>DEMO ORDER</Text>
                    </View>
                    <Text style={styles.orderDate}>
                      {new Date(order.createdAt).toLocaleDateString('en-PK', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </Text>
                  </View>
                  <Text style={styles.orderNumber}>{order.id}</Text>
                  <View style={styles.orderSummary}>
                    <Text style={styles.summaryText}>
                      {itemCount} {itemCount === 1 ? 'item' : 'items'}
                    </Text>
                    <View style={styles.summaryDot} />
                    <Text style={styles.summaryText}>Cash on delivery</Text>
                  </View>
                  <View style={styles.orderFooter}>
                    <View>
                      <Text style={styles.totalCaption}>TOTAL</Text>
                      <Text style={styles.orderTotal}>{formatPrice(order.total)}</Text>
                    </View>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{ expanded: isExpanded }}
                      onPress={() => setExpandedOrderId(isExpanded ? null : order.id)}
                      style={styles.detailsButton}>
                      <Text style={styles.detailsButtonText}>
                        {isExpanded ? 'Hide items' : 'View items'}
                      </Text>
                      <Text style={styles.detailsChevron}>{isExpanded ? '⌃' : '⌄'}</Text>
                    </Pressable>
                  </View>

                  {isExpanded && (
                    <View style={styles.itemList}>
                      {order.items.map((item) => {
                        const medicine = medicines.find((entry) => entry.id === item.medicineId);
                        if (!medicine) {
                          return null;
                        }
                        return (
                          <View key={item.medicineId} style={styles.itemRow}>
                            <Text style={styles.itemName}>
                              {medicine.name} <Text style={styles.itemQuantity}>× {item.quantity}</Text>
                            </Text>
                            <Text style={styles.itemPrice}>
                              {formatPrice(medicine.price * item.quantity)}
                            </Text>
                          </View>
                        );
                      })}
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eyebrow: {
    color: colors.green,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  title: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginTop: 5,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 4,
  },
  headerMark: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerPlus: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '700',
    lineHeight: 33,
  },
  demoNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 11,
    marginTop: 18,
    borderRadius: 13,
    backgroundColor: colors.pale,
  },
  noticeMark: {
    width: 16,
    height: 16,
    borderRadius: 8,
    overflow: 'hidden',
    textAlign: 'center',
    color: colors.green,
    backgroundColor: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  noticeText: {
    color: colors.green,
    fontSize: 10,
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 56,
  },
  emptyIcon: {
    width: 76,
    height: 76,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 17,
  },
  emptyGlyph: {
    color: colors.green,
    fontSize: 38,
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '800',
  },
  emptyMessage: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    maxWidth: 240,
    marginTop: 7,
  },
  primaryButton: {
    minHeight: 45,
    marginTop: 20,
    paddingHorizontal: 19,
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
  orderList: {
    marginTop: 24,
    gap: 11,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  orderCard: {
    padding: 15,
    backgroundColor: colors.surface,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.border,
  },
  orderTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  orderBadge: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: colors.pale,
  },
  orderBadgeText: {
    color: colors.green,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  orderDate: {
    color: colors.muted,
    fontSize: 10,
  },
  orderNumber: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '800',
    marginTop: 12,
  },
  orderSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 5,
  },
  summaryText: {
    color: colors.muted,
    fontSize: 10,
  },
  summaryDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.muted,
  },
  orderFooter: {
    paddingTop: 12,
    marginTop: 13,
    borderTopWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalCaption: {
    color: colors.muted,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1,
  },
  orderTotal: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 3,
  },
  detailsButton: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    borderRadius: 11,
    backgroundColor: colors.pale,
  },
  detailsButtonText: {
    color: colors.green,
    fontSize: 10,
    fontWeight: '700',
  },
  detailsChevron: {
    color: colors.green,
    fontSize: 15,
    lineHeight: 17,
  },
  itemList: {
    borderTopWidth: 1,
    borderColor: colors.border,
    marginTop: 12,
    paddingTop: 5,
    gap: 9,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemName: {
    color: colors.ink,
    fontSize: 11,
    fontWeight: '600',
  },
  itemQuantity: {
    color: colors.muted,
    fontWeight: '400',
  },
  itemPrice: {
    color: colors.ink,
    fontSize: 11,
    fontWeight: '700',
  },
});
