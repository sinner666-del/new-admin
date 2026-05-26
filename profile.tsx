import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function ProfileScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Profile</ThemedText>
        <ThemedText themeColor="textSecondary">
          Page placeholder for profile.
        </ThemedText>
      </ThemedView>

      <ThemedView type="backgroundElement" style={styles.card}>
        <ThemedText type="subtitle">Account</ThemedText>
        <ThemedText themeColor="textSecondary">Show user details and preferences here.</ThemedText>

        <ThemedView style={styles.row}>
          <ThemedText themeColor="textSecondary">Name</ThemedText>
          <ThemedText>Tosio</ThemedText>
        </ThemedView>
        <ThemedView style={styles.row}>
          <ThemedText themeColor="textSecondary">Role</ThemedText>
          <ThemedText>Admin</ThemedText>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.footer}>
        <ThemedText themeColor="textSecondary">v1 UI stub</ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.four,
    gap: Spacing.four,
  },
  header: {
    gap: Spacing.one,
  },
  card: {
    borderRadius: 16,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.one,
  },
  footer: {
    paddingTop: Spacing.two,
  },
});

