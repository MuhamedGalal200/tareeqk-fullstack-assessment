import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface StatItemProps {
  label: string;
  value: number;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

const StatItem = ({ label, value, icon, color }: StatItemProps) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <View style={[styles.statCard, { backgroundColor: theme.background }]}>
      <View style={[styles.iconContainer, { backgroundColor: color + "15" }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View>
        <Text style={[styles.statValue, { color: theme.text }]}>{value}</Text>
        <Text style={[styles.statLabel, { color: theme.icon }]}>{label}</Text>
      </View>
    </View>
  );
};

interface DashboardStatsProps {
  total: number;
  pending: number;
  responses: number;
}

export default function DashboardStats({
  total,
  pending,
  responses,
}: DashboardStatsProps) {
  return (
    <View style={styles.container}>
      <StatItem
        label="Total Orders"
        value={total}
        icon="list-outline"
        color="#007AFF"
      />
      <View style={styles.row}>
        <View style={styles.flex1}>
          <StatItem
            label="Pending"
            value={pending}
            icon="time-outline"
            color="#FFA500"
          />
        </View>
        <View style={{ width: 12 }} />
        <View style={styles.flex1}>
          <StatItem
            label="Responses"
            value={responses}
            icon="checkmark-circle-outline"
            color="#28a745"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 12,
    width: "100%",
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  flex1: {
    flex: 1,
  },
  statCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
});
