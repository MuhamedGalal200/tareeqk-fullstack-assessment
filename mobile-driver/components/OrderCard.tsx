import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Order } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface OrderCardProps {
  order: Order;
  onAssign: (id: number) => void;
  onMap: (location: string) => void;
  isAssigning: boolean;
}

export default function OrderCard({
  order,
  onAssign,
  onMap,
  isAssigning,
}: OrderCardProps) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "#FFA500"; // Orange
      case "assigned":
        return "#007AFF"; // Blue
      case "completed":
        return "#28a745"; // Green
      default:
        return "#687076"; // Gray
    }
  };

  const statusColor = getStatusColor(order.status);

  return (
    <View style={[styles.card, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <View style={styles.customerInfo}>
          <Ionicons name="person-circle-outline" size={24} color={theme.text} />
          <Text style={[styles.name, { color: theme.text }]}>
            {order.customer_name}
          </Text>
        </View>
        <View style={[styles.badge, { backgroundColor: statusColor + "20" }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>
            {order.status.toUpperCase()}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => onMap(order.location)}
        style={styles.locationContainer}
        activeOpacity={0.7}
      >
        <Ionicons name="location" size={20} color={Colors.light.tint} />
        <Text style={styles.locationText}>{order.location}</Text>
        <Ionicons name="chevron-forward" size={16} color={Colors.light.icon} />
      </TouchableOpacity>

      <View style={styles.noteContainer}>
        <Ionicons
          name="document-text-outline"
          size={18}
          color={Colors.light.icon}
        />
        <Text style={[styles.noteText, { color: theme.icon }]}>
          {order.note || "No additional notes"}
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.date}>
          {new Date(order.created_at).toLocaleString()}
        </Text>
        {order.status === "pending" && (
          <TouchableOpacity
            style={[styles.button, isAssigning && styles.buttonDisabled]}
            onPress={() => onAssign(order.id)}
            disabled={isAssigning}
          >
            {isAssigning ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.buttonText}>Accept Request</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  customerInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F7FA",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    gap: 8,
  },
  locationText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  noteContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 16,
  },
  noteText: {
    fontSize: 14,
    lineHeight: 20,
    flex: 1,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    paddingTop: 12,
  },
  date: {
    fontSize: 12,
    color: "#999",
  },
  button: {
    backgroundColor: "#28a745",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    minWidth: 120,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
