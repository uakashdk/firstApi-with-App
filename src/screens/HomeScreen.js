import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Welcome Back</Text>
          <Text style={styles.name}>Akash 👋</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={{ color: 'white' }}>A</Text>
        </View>
      </View>

      {/* MAIN CARD (like dribbble highlight card) */}
      <View style={styles.mainCard}>
        <Text style={styles.mainTitle}>Total Earnings</Text>
        <Text style={styles.mainValue}>₹25,430</Text>
        <Text style={styles.mainSub}>+18% this week</Text>
      </View>

      {/* STATS ROW */}
      <View style={styles.row}>
        <View style={styles.smallCard}>
          <Text style={styles.value}>24</Text>
          <Text style={styles.label}>Trips</Text>
        </View>

        <View style={styles.smallCard}>
          <Text style={styles.value}>12</Text>
          <Text style={styles.label}>Vehicles</Text>
        </View>

        <View style={styles.smallCard}>
          <Text style={styles.value}>5</Text>
          <Text style={styles.label}>Active</Text>
        </View>
      </View>

      {/* LIVE TRACKING (fake map style block) */}
      <View style={styles.mapCard}>
        <Text style={styles.sectionTitle}>Live Tracking</Text>
        <View style={styles.mapPlaceholder}>
          <Text style={{ color: '#94a3b8' }}>Map Preview</Text>
        </View>
      </View>

      {/* QUICK ACTIONS */}
      <View style={styles.row}>
        <View style={styles.actionCard}>
          <Text style={styles.actionText}>+ Add Trip</Text>
        </View>
        <View style={styles.actionCard}>
          <Text style={styles.actionText}>Track Vehicle</Text>
        </View>
      </View>

      {/* ACTIVITY */}
      <View style={styles.activityCard}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>

        <Text style={styles.activity}>🚚 Truck #12 Delivered</Text>
        <Text style={styles.activity}>📦 Shipment Created</Text>
        <Text style={styles.activity}>💰 Payment Received</Text>
      </View>

    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 12,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  welcome: {
    color: '#94a3b8',
    fontSize: 12,
  },

  name: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  avatar: {
    backgroundColor: '#6366f1',
    width: 35,
    height: 35,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  mainCard: {
    backgroundColor: '#6366f1',
    borderRadius: 16,
    padding: 18,
    marginBottom: 10,
  },

  mainTitle: {
    color: '#e0e7ff',
    fontSize: 12,
  },

  mainValue: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },

  mainSub: {
    color: '#c7d2fe',
    fontSize: 11,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  smallCard: {
    backgroundColor: '#1e293b',
    width: '32%',
    padding: 10,
    borderRadius: 10,
  },

  value: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  label: {
    color: '#94a3b8',
    fontSize: 11,
  },

  mapCard: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
  },

  mapPlaceholder: {
    height: 120,
    backgroundColor: '#0f172a',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },

  actionCard: {
    backgroundColor: '#334155',
    padding: 12,
    borderRadius: 10,
    width: '48%',
    alignItems: 'center',
  },

  actionText: {
    color: 'white',
    fontSize: 12,
  },

  activityCard: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 10,
    marginBottom: 20,
  },

  sectionTitle: {
    color: 'white',
    fontSize: 13,
    marginBottom: 6,
  },

  activity: {
    color: '#94a3b8',
    fontSize: 12,
    marginBottom: 4,
  },
});