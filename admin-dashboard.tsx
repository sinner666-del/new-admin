import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

// ─── Color Palette ─────────────────────────────────────────────
const COLORS = {
  bgStart: '#fce4ec',
  bgMid: '#f8bbd0',
  bgEnd: '#e1bee7',
  pinkLight: '#f48fb1',
  pink: '#ec407a',
  purpleLight: '#ce93d8',
  purple: '#ab47bc',
  blueLight: '#90caf9',
  amberLight: '#ffe082',
  amber: '#ffb300',
  greenLight: '#a5d6a7',
  green: '#66bb6a',
  redLight: '#ef9a9a',
  red: '#ef5350',
  white: '#ffffff',
  glass: 'rgba(255,255,255,0.85)',
  glassBorder: 'rgba(255,255,255,0.5)',
  textDark: '#37474f',
  textMed: '#78909c',
  textLight: '#b0bec5',
};

// ─── Data ──────────────────────────────────────────────────────
const LISTINGS = [
  { id: '1', name: 'Denim Jacket', size: 'M', color: '#90caf9', bg: '#e3f2fd' },
  { id: '2', name: 'Neon Dress', size: 'S', color: '#a5d6a7', bg: '#e8f5e9' },
  { id: '3', name: 'Sweater', size: 'L', color: '#ef9a9a', bg: '#ffebee' },
];

const USERS = [
  { id: '1', name: 'Jane D.', items: 10, initials: 'JD', color: '#f48fb1' },
  { id: '2', name: 'Mark L.', items: 25, initials: 'ML', color: '#90caf9' },
  { id: '3', name: 'Gary J.', items: 11, initials: 'GJ', color: '#a5d6a7' },
];

// ─── Reusable Components ───────────────────────────────────────

const GlassCard = ({ children, style, onPress }: any) => {
  const CardWrapper = onPress ? TouchableOpacity : View;
  return (
    <CardWrapper
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.glassCard, style]}
    >
      {children}
    </CardWrapper>
  );
};

const StatCard = ({ icon, label, value, borderColor }: any) => (
  <GlassCard style={[styles.statCard, { borderLeftColor: borderColor, borderLeftWidth: 4 }]}>
    <Text style={styles.statLabel}>{label}</Text>
    <Text style={styles.statValue}>{value}</Text>
  </GlassCard>
);

const ActionButton = ({ label, color, bgColor, onPress }: any) => (
  <TouchableOpacity
    style={[styles.actionBtn, { backgroundColor: bgColor }]}
    onPress={onPress}
    activeOpacity={0.6}
  >
    <Text style={[styles.actionBtnText, { color }]}>{label}</Text>
  </TouchableOpacity>
);

const TabButton = ({ label, active, onPress }: any) => (
  <TouchableOpacity
    style={[styles.tabBtn, active && styles.tabBtnActive]}
    onPress={onPress}
    activeOpacity={0.8}
  >
    <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{label}</Text>
  </TouchableOpacity>
);

// ─── Screens ───────────────────────────────────────────────────

const ListingsScreen = () => (
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.screenPadding}>
    <Text style={styles.sectionTitle}>MY LISTINGS</Text>
    <View style={styles.listingsGrid}>
      {LISTINGS.map((item) => (
        <GlassCard key={item.id} style={styles.itemCard} onPress={() => {}}>
          <View style={[styles.itemImage, { backgroundColor: item.bg }]} />
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemSize}>Size {item.size}</Text>
        </GlassCard>
      ))}
    </View>
  </ScrollView>
);

const UsersScreen = () => (
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.screenPadding}>
    <View style={styles.statsRow}>
      <StatCard
        label="TEAM"
        value="35"
        borderColor="#42a5f5"
      />
      <StatCard
        label="PENDING"
        value="1%"
        borderColor="#ffa726"
      />
    </View>

    <Text style={styles.sectionTitle}>USER MANAGEMENT</Text>
    <GlassCard style={styles.userTable}>
      {USERS.map((user, index) => (
        <View key={user.id} style={[styles.userRow, index !== USERS.length - 1 && styles.userRowBorder]}>
          <View style={[styles.userAvatar, { backgroundColor: user.color }]}>
            <Text style={styles.userAvatarText}>{user.initials}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userItems}>{user.items} Items</Text>
          </View>
          <View style={styles.userActions}>
            <ActionButton label="View" color={COLORS.green} bgColor="#e8f5e9" onPress={() => {}} />
            <ActionButton label="Ban" color={COLORS.red} bgColor="#ffebee" onPress={() => {}} />
          </View>
        </View>
      ))}
    </GlassCard>
  </ScrollView>
);

const ProfileScreen = () => (
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.screenPadding, { alignItems: 'center' }]}>
    <View style={styles.profileAvatar}>
      <Text style={styles.profileAvatarText}>AD</Text>
    </View>
    <Text style={styles.profileName}>Admin User</Text>
    <Text style={styles.profileEmail}>admin@fashionswap.com</Text>

    <View style={styles.profileSettings}>
      <GlassCard style={styles.settingRow}>
        <View>
          <Text style={styles.settingLabel}>Email</Text>
          <Text style={styles.settingValue}>admin@fashionswap.com</Text>
        </View>
      </GlassCard>

      <GlassCard style={styles.settingRow}>
        <View>
          <Text style={styles.settingLabel}>Listings</Text>
          <Text style={styles.settingValue}>290 Items</Text>
        </View>
      </GlassCard>

      <GlassCard style={styles.settingRow}>
        <View>
          <Text style={styles.settingLabel}>Active Swaps</Text>
          <Text style={styles.settingValue}>2 Swaps</Text>
        </View>
      </GlassCard>
    </View>
  </ScrollView>
);

// ─── Main App ──────────────────────────────────────────────────

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('listings');

  const renderScreen = () => {
    switch (activeTab) {
      case 'listings':
        return <ListingsScreen />;
      case 'users':
        return <UsersScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <ListingsScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bgStart} translucent={false} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>USER ADMIN</Text>
      </View>

      {/* Main Card */}
      <GlassCard style={styles.mainCard}>
        {/* Stats */}
        <View style={styles.statsRow}>
          <StatCard
            label="ACTIVE SWAPS"
            value="2"
            borderColor={COLORS.pinkLight}
          />
          <StatCard
            label="ITEMS LISTED"
            value="290"
            borderColor={COLORS.purpleLight}
          />
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabNav}>
          <TabButton
            label="Listings"
            active={activeTab === 'listings'}
            onPress={() => setActiveTab('listings')}
          />
          <TabButton
            label="Users"
            active={activeTab === 'users'}
            onPress={() => setActiveTab('users')}
          />
          <TabButton
            label="Profile"
            active={activeTab === 'profile'}
            onPress={() => setActiveTab('profile')}
          />
        </View>

        {/* Screen Content */}
        <View style={styles.screenContainer}>
          {renderScreen()}
        </View>
      </GlassCard>
    </SafeAreaView>
  );
}

// ─── Styles ────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgStart,
  },

  // Header
  header: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textDark,
    letterSpacing: 2,
  },

  // Glass Card
  glassCard: {
    backgroundColor: COLORS.glass,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    shadowColor: '#e91e63',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 32,
    elevation: 8,
  },
  mainCard: {
    flex: 1,
    margin: 16,
    padding: 16,
    overflow: 'hidden',
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    padding: 14,
    borderRadius: 16,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMed,
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textDark,
  },

  // Tab Navigation
  tabNav: {
    flexDirection: 'row',
    backgroundColor: 'rgba(236,239,241,0.5)',
    borderRadius: 16,
    padding: 4,
    marginBottom: 16,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 12,
  },
  tabBtnActive: {
    backgroundColor: COLORS.pinkLight,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMed,
  },
  tabLabelActive: {
    color: COLORS.white,
  },

  // Screen
  screenContainer: {
    flex: 1,
    marginBottom: 8,
  },
  screenPadding: {
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textDark,
    letterSpacing: 1,
    marginBottom: 12,
  },

  // Listings
  listingsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  itemCard: {
    width: (width - 80) / 3,
    padding: 8,
    alignItems: 'center',
  },
  itemImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    marginBottom: 6,
  },
  itemName: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textDark,
    textAlign: 'center',
  },
  itemSize: {
    fontSize: 10,
    color: COLORS.textLight,
    marginTop: 2,
  },

  // Users
  userTable: {
    overflow: 'hidden',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    gap: 10,
  },
  userRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(236,239,241,0.8)',
  },
  userAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatarText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.white,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textDark,
  },
  userItems: {
    fontSize: 11,
    color: COLORS.textMed,
    marginTop: 2,
  },
  userActions: {
    flexDirection: 'row',
    gap: 6,
  },
  actionBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  actionBtnText: {
    fontSize: 11,
    fontWeight: '600',
  },

  // Profile
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.pinkLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  profileAvatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.white,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 13,
    color: COLORS.textLight,
    marginBottom: 20,
  },
  profileSettings: {
    width: '100%',
    gap: 10,
  },
  settingRow: {
    padding: 14,
  },
  settingLabel: {
    fontSize: 11,
    color: COLORS.textLight,
    marginBottom: 4,
  },
  settingValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textDark,
  },
});

