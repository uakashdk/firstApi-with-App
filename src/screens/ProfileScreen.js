import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* PROFILE HEADER */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </View>

        <Text style={styles.name}>Akash</Text>
        <Text style={styles.email}>akash@email.com</Text>
      </View>

      {/* STATS */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>120</Text>
          <Text style={styles.statLabel}>Trips</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statValue}>₹25K</Text>
          <Text style={styles.statLabel}>Earnings</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statValue}>4.8</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>

      {/* MENU */}
      <View style={styles.section}>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="create-outline" size={20} color="#6366f1" />
          <Text style={styles.text}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="car-outline" size={20} color="#6366f1" />
          <Text style={styles.text}>My Vehicles</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="time-outline" size={20} color="#6366f1" />
          <Text style={styles.text}>Trip History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="settings-outline" size={20} color="#6366f1" />
          <Text style={styles.text}>Account Settings</Text>
        </TouchableOpacity>

      </View>

      {/* LOGOUT */}
      <TouchableOpacity style={styles.logout}>
        <Ionicons name="log-out-outline" size={20} color="red" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 15,
  },

  header: {
    alignItems: "center",
    marginBottom: 20,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#6366f1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  avatarText: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },

  name: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  email: {
    color: "#94a3b8",
    fontSize: 13,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  statBox: {
    backgroundColor: "#1e293b",
    width: "32%",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  statValue: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  statLabel: {
    color: "#94a3b8",
    fontSize: 11,
  },

  section: {
    backgroundColor: "#1e293b",
    borderRadius: 15,
    paddingVertical: 10,
    marginBottom: 20,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
  },

  text: {
    color: "white",
    marginLeft: 15,
    fontSize: 14,
  },

  logout: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 12,
  },

  logoutText: {
    color: "red",
    marginLeft: 10,
    fontWeight: "bold",
  },
});