// src/components/common/DropdownModal.tsx
import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { ColorSwatch } from "./ColorSwatch";

interface DropdownModalProps {
  visible: boolean;
  title: string;
  data: any[];
  onSelect: (item: any) => void;
  onClose: () => void;
  renderItem?: (item: any) => React.ReactNode;
  showColorSwatch?: boolean;
}

export const DropdownModal: React.FC<DropdownModalProps> = ({
  visible,
  title,
  data,
  onSelect,
  onClose,
  renderItem,
  showColorSwatch = false,
}) => {
  const defaultRenderItem = (item: any) => (
    <TouchableOpacity
      key={item.id}
      style={styles.item}
      onPress={() => onSelect(item)}
    >
      {showColorSwatch && <ColorSwatch color={item.hex_colour} size="medium" />}
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>
          {item.name || item.code || item.item_code}
        </Text>
        {item.hex_colour && (
          <Text style={styles.itemHex}>{item.hex_colour}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity style={styles.overlay} onPress={onClose}>
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          <ScrollView style={styles.list}>
            {data.map(renderItem || defaultRenderItem)}
          </ScrollView>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    width: "90%",
    maxHeight: "70%",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#333",
  },
  list: {
    maxHeight: 400,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    marginBottom: 2,
  },
  itemHex: {
    fontSize: 12,
    color: "#666",
  },
});
