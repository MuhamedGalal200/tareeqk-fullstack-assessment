import OrderCard from "@/components/OrderCard";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import {
    assignRequest as apiAssignRequest,
    fetchOrders as apiFetchOrders,
} from "@/services/api";
import { Order } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Linking,
    Platform,
    RefreshControl,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function OrdersScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [assigningId, setAssigningId] = useState<number | null>(null);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const fetchOrders = useCallback(
    async (pageNum: number = 1, shouldRefresh: boolean = false) => {
      try {
        if (!refreshing && !loadingMore && orders.length === 0)
          setLoading(true);

        const response = await apiFetchOrders(pageNum);

        if (pageNum === 1) {
          setOrders(response.data);
        } else {
          setOrders((prev) => [...prev, ...response.data]);
        }

        setPage(response.meta.current_page);
        setLastPage(response.meta.last_page);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
        setRefreshing(false);
        setLoadingMore(false);
      }
    },
    [refreshing, loadingMore, orders.length],
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setPage(1);
    fetchOrders(1, true);
  }, [fetchOrders]);

  const handleLoadMore = () => {
    if (!loadingMore && page < lastPage) {
      setLoadingMore(true);
      fetchOrders(page + 1);
    }
  };

  const assignRequest = async (id: number) => {
    try {
      setAssigningId(id);
      await apiAssignRequest(id);
      Alert.alert("Success", "Order assigned successfully.");
      onRefresh(); // Refresh list after assignment to reflect changes
    } catch (error) {
      Alert.alert("Error", "An error occurred while accepting the request");
    } finally {
      setAssigningId(null);
    }
  };

  const openInMap = (location: string) => {
    const [lat, lng] = location.split(",").map((s) => s.trim());
    if (lat && lng) {
      const url = Platform.select({
        ios: `maps:0,0?q=${lat},${lng}`,
        android: `geo:0,0?q=${lat},${lng}`,
        web: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
        default: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
      });
      Linking.openURL(url);
    } else {
      Alert.alert(
        "Invalid Location",
        "Location coordinates are missing or invalid.",
      );
    }
  };

  useEffect(() => {
    fetchOrders(1);
    // Polling only for the first page to keep things simple and avoid duplicate issues
    const interval = setInterval(() => {
      if (!refreshing && !loadingMore && page === 1) {
        fetchOrders(1);
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [fetchOrders, page, refreshing, loadingMore]);

  const renderItem = ({ item }: { item: Order }) => (
    <OrderCard
      order={item}
      onAssign={assignRequest}
      onMap={openInMap}
      isAssigning={assigningId === item.id}
    />
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={theme.tint} />
      </View>
    );
  };

  if (loading && !refreshing && orders.length === 0) {
    return (
      <View
        style={[styles.centerContainer, { backgroundColor: theme.background }]}
      >
        <ActivityIndicator size="large" color={theme.tint} />
        <Text style={[styles.loadingText, { color: theme.icon }]}>
          Loading orders...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: "#f8f9fa" }]}>
      {orders.length === 0 && !loading && (
        <View style={styles.centerContainer}>
          <Ionicons name="documents-outline" size={64} color="#ccc" />
          <Text style={styles.emptyText}>No requests available</Text>
          <Text style={styles.emptySubText}>Pull down to refresh</Text>
        </View>
      )}

      <FlatList
        data={orders}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.tint}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
  list: {
    padding: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#555",
    marginTop: 16,
  },
  emptySubText: {
    fontSize: 14,
    color: "#999",
    marginTop: 8,
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: "center",
  },
});
