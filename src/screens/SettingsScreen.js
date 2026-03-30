import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SettingsScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* PROFILE CARD */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={{ color: "white", fontSize: 18 }}>A</Text>
        </View>

        <View>
          <Text style={styles.name}>Akash</Text>
          <Text style={styles.email}>akash@email.com</Text>
        </View>
      </View>

      {/* SETTINGS LIST */}
      <View style={styles.section}>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="person-outline" size={20} color="#6366f1" />
          <Text style={styles.text}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="notifications-outline" size={20} color="#6366f1" />
          <Text style={styles.text}>Notifications</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="lock-closed-outline" size={20} color="#6366f1" />
          <Text style={styles.text}>Privacy & Security</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="help-circle-outline" size={20} color="#6366f1" />
          <Text style={styles.text}>Help & Support</Text>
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

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#6366f1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  name: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  email: {
    color: "#94a3b8",
    fontSize: 12,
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
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    borderRadius: 12,
    backgroundColor: "#1e293b",
  },

  logoutText: {
    color: "red",
    marginLeft: 10,
    fontSize: 14,
    fontWeight: "bold",
  },
});