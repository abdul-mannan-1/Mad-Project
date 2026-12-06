import { NativeTabs } from 'expo-router/native-tabs';

const colors = {
  background: '#FFFFFF',
  inactive: '#75827C',
  selected: '#167A60',
  indicator: '#E4F3ED',
};

export default function TabLayout() {
  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.indicator}
      iconColor={{ default: colors.inactive, selected: colors.selected }}
      labelStyle={{
        default: { color: colors.inactive },
        selected: { color: colors.selected },
      }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="orders">
        <NativeTabs.Trigger.Label>Orders</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
