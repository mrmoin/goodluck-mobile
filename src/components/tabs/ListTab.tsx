// src/components/tabs/ListTab.tsx
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
} from "react-native";
import { DataItem } from "../../types";
import { ColorSwatch } from "../common/ColorSwatch";
import { apiService } from "../../services/api";

interface ListTabProps {
  stockItems: DataItem[];
}

export const ListTab: React.FC<ListTabProps> = ({
  stockItems: initialStockItems,
}) => {
  const [stockItems, setStockItems] = useState<DataItem[]>(initialStockItems);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    if (stockItems.length === 0) {
      fetchStockItems(true);
    }
  }, []);

  const fetchStockItems = async (refresh = false) => {
    if (loading) return;

    setLoading(true);
    if (refresh) {
      setRefreshing(true);
      setPage(1);
      setHasMore(true);
    }

    try {
      const newPage = refresh ? 1 : page;
      const items = await apiService.fetchStockItems(newPage, 20);

      if (refresh) {
        setStockItems(items);
      } else {
        setStockItems((prev) => [...prev, ...items]);
      }

      setHasMore(items.length === 20);
      setPage(newPage + 1);
    } catch (error) {
      console.error("Error fetching stock items:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const loadMore = () => {
    if (hasMore && !loading) {
      fetchStockItems();
    }
  };

  const renderItem = ({ item }: { item: DataItem }) => (
    <View style={styles.listItem}>
      <ColorSwatch color={item.hex_colour} size="large" />
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.item_name}</Text>
        <Text style={styles.itemCode}>{item.item_code}</Text>
        <Text style={styles.itemHex}>{item.hex_colour}</Text>
      </View>
      <Text style={styles.itemQty}>{item.qty}m</Text>
    </View>
  );

  const renderFooter = () => {
    if (!loading) return null;

    return (
      <View style={styles.loadingFooter}>
        <ActivityIndicator size="small" color="#007bff" />
        <Text style={styles.loadingFooterText}>Loading more items...</Text>
      </View>
    );
  };

  if (stockItems.length === 0 && !loading) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No stock items found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Stock Items</Text>
      <Text style={styles.description}>
        Browse all available stock items with their colors and quantities
      </Text>

      <FlatList
        data={stockItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        onEndReached={loadMore}
        onEndReachedThreshold={0.1}
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => fetchStockItems(true)}
            colors={["#007bff"]}
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#333",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
    paddingHorizontal: 20,
  },
  listContainer: {
    paddingBottom: 20,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 3,
    marginHorizontal: 5,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 15,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
    marginBottom: 4,
  },
  itemCode: {
    fontSize: 14,
    fontWeight: "500",
    color: "#007bff",
    marginBottom: 2,
  },
  itemHex: {
    fontSize: 12,
    color: "#666",
  },
  itemQty: {
    fontSize: 14,
    color: "#28a745",
    fontWeight: "bold",
  },
  loadingFooter: {
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingFooterText: {
    marginTop: 8,
    fontSize: 14,
    color: "#666",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
});
