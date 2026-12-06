import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from './theme';

const tabs = [
  { key: 'home', title: 'Home', path: '/' },
  { key: 'orders', title: 'Orders', path: '/orders' },
];

export default function BottomNav({ active }) {
  return (
    <View style={styles.bar}>
      {tabs.map((tab) => {
        const selected = active === tab.key;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected }}
            key={tab.key}
            onPress={() => router.replace(tab.path)}
            style={[styles.tab, selected && styles.selectedTab]}>
            <Text style={[styles.label, selected && styles.selectedLabel]}>{tab.title}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    bottom: 12,
    alignSelf: 'center',
    width: '90%',
    maxWidth: 360,
    flexDirection: 'row',
    padding: 5,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    boxShadow: '0px 4px 18px rgba(23, 52, 43, 0.12)',
  },
  tab: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
  },
  selectedTab: { backgroundColor: colors.pale },
  label: { color: colors.muted, fontSize: 12, fontWeight: '600' },
  selectedLabel: { color: colors.green, fontWeight: '800' },
});
