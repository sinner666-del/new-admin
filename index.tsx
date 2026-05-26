import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";

const users = [
  {
    id: "1",
    name: "Jane D.",
    items: 10,
    action: "APPROVE" as const,
    avatar: "https://i.pravatar.cc/100?img=5",
  },
  {
    id: "2",
    name: "Mark L.",
    items: 25,
    action: "BLOCK" as const,
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    id: "3",
    name: "Noit E.",
    items: 41,
    action: "BLOCK" as const,
    avatar: "https://i.pravatar.cc/100?img=15",
  },
  {
    id: "4",
    name: "Gary J.",
    items: 21,
    action: "VIEW" as const,
    avatar: "https://i.pravatar.cc/100?img=20",
  },
] as const;

type ActionType = (typeof users)[number]["action"];

type ActionChoice = {
  key: ActionType;
  label: string;
};

const actionChoices: ActionChoice[] = [
  { key: "APPROVE", label: "Approve" },
  { key: "BLOCK", label: "Block" },
  { key: "VIEW", label: "Only viewing" },
];


export default function HomeScreen() {
  const [userActionLog, setUserActionLog] = React.useState<string>("");
  const [selectedActions, setSelectedActions] = React.useState<Record<string, ActionType>>(() =>
    Object.fromEntries(users.map((u) => [u.id, u.action]))
  );

  const renderUser = ({ item }: { item: (typeof users)[number] }) => (
    <View style={styles.row}>
      <View style={styles.userInfo}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />

        <View>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.items}>{item.items} items</Text>
        </View>
      </View>

      <View style={styles.actionGroup}>
        {actionChoices.map((choice) => {
          const isSelected = selectedActions[item.id] === choice.key;

          const styleForChoice =
            choice.key === 'APPROVE'
              ? styles.approveButton
              : choice.key === 'BLOCK'
                ? styles.blockButton
                : styles.viewButton;

          return (
            <TouchableOpacity
              key={choice.key}
              style={[styles.actionButton, styleForChoice, isSelected && styles.actionButtonSelected]}
              activeOpacity={0.85}
              onPress={() => {
                setSelectedActions((prev) => ({ ...prev, [item.id]: choice.key }));
                setUserActionLog(`${item.name} -> ${choice.key}`);
              }}>
              <Text style={styles.actionButtonText}>{choice.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );


  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>USER ADMIN</Text>

      {userActionLog.length > 0 ? (
        <Text style={styles.actionLog}>Last action: {userActionLog}</Text>
      ) : null}

      {/* Stats */}

      <View style={styles.statsContainer}>
        <View style={[styles.card, styles.blueCard]}>
          <Text style={styles.cardTitle}>TOTAL USERS</Text>
          <Text style={styles.cardValue}>35</Text>
        </View>

        <View style={[styles.card, styles.yellowCard]}>
          <Text style={styles.cardTitle}>ITEMS SWAP</Text>
          <Text style={styles.cardValue}>1%</Text>
        </View>
      </View>

      {/* User List */}
      <Text style={styles.sectionTitle}>USER MANAGEMENT</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={renderUser}
        showsVerticalScrollIndicator={false}
      />

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          onPress={() => setUserActionLog("Roulette")}
          activeOpacity={0.8}>
          <Text style={styles.navText}>🎲 Roulette</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setUserActionLog("Closet")} activeOpacity={0.8}>
          <Text style={styles.navText}>👜 Closet</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setUserActionLog("Profile")} activeOpacity={0.8}>
          <Text style={styles.navText}>👤 Profile</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
    color: "#222",
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  card: {
    width: "48%",
    borderRadius: 20,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },

  blueCard: {
    backgroundColor: "#EEF4FF",
  },

  yellowCard: {
    backgroundColor: "#FFF2D9",
  },

  cardTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#444",
    marginBottom: 10,
  },

  cardValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#222",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#222",
  },

  row: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },

  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
  },

  items: {
    color: "#777",
    marginTop: 3,
  },

  actionGroup: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },

  actionButton: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
  },

  actionButtonSelected: {
    opacity: 1,
    transform: [{ scale: 1.02 }],
  },

  actionButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 11,
  },

  approveButton: {
    backgroundColor: '#4CAF50',
  },

  blockButton: {
    backgroundColor: '#F44336',
  },

  viewButton: {
    backgroundColor: '#9E9E9E',
  },


  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 18,
    borderTopWidth: 1,
    borderColor: "#eee",
    marginTop: 10,
  },

  navText: {
    fontSize: 14,
    color: "#888",
    fontWeight: "500",
  },

  actionLog: {
    marginTop: -10,
    marginBottom: 18,
    textAlign: "center",
    color: "#555",
    fontSize: 13,
    fontWeight: "600",
  },

});

