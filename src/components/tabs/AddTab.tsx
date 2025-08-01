// src/components/tabs/AddTab.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
} from "react-native";
import { Item, PantoneColor, Warehouse } from "../../types";
import { DropdownModal } from "../common/DropdownModal";
import { ColorSwatch } from "../common/ColorSwatch";
import { apiService } from "../../services/api";

interface AddTabProps {
  items: Item[];
  pantoneColors: PantoneColor[];
  warehouses: Warehouse[];
}

interface ValidationState {
  isValid: boolean;
  message: string;
}

export const AddTab: React.FC<AddTabProps> = ({
  items,
  pantoneColors,
  warehouses,
}) => {
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [selectedColor, setSelectedColor] = useState<PantoneColor | null>(null);
  const [selectedWarehouse, setSelectedWarehouse] = useState<Warehouse | null>(
    null
  );
  const [quantity, setQuantity] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Modal states
  const [showItemModal, setShowItemModal] = useState(false);
  const [showColorModal, setShowColorModal] = useState(false);
  const [showWarehouseModal, setShowWarehouseModal] = useState(false);

  // Validation states
  const [quantityValidation, setQuantityValidation] = useState<ValidationState>(
    {
      isValid: true,
      message: "",
    }
  );

  const validateQuantity = (value: string): ValidationState => {
    if (!value.trim()) {
      return { isValid: false, message: "Quantity is required" };
    }

    const numValue = parseFloat(value);
    if (isNaN(numValue) || numValue <= 0) {
      return { isValid: false, message: "Quantity must be a positive number" };
    }

    return { isValid: true, message: "Valid quantity" };
  };

  const handleQuantityChange = (value: string) => {
    setQuantity(value);
    const validation = validateQuantity(value);
    setQuantityValidation(validation);
  };

  const canSubmit = () => {
    return (
      selectedItem &&
      selectedColor &&
      selectedWarehouse &&
      quantityValidation.isValid &&
      quantity.trim() &&
      !loading
    );
  };

  const handleSubmit = async () => {
    if (!canSubmit()) return;

    setLoading(true);
    try {
      const success = await apiService.addItemStock({
        item_id: selectedItem!.id,
        color_id: selectedColor!.id,
        warehouse_id: selectedWarehouse!.id,
        qty: parseFloat(quantity),
      });

      if (success) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);

        // Reset form
        setSelectedItem(null);
        setSelectedColor(null);
        setSelectedWarehouse(null);
        setQuantity("");
        setQuantityValidation({ isValid: true, message: "" });

        Alert.alert("Success!", "Stock item has been added successfully.", [
          { text: "OK", onPress: () => {} },
        ]);
      } else {
        Alert.alert("Error", "Failed to add stock item. Please try again.", [
          { text: "OK", onPress: () => {} },
        ]);
      }
    } catch (error) {
      console.error("Error adding stock item:", error);
      Alert.alert(
        "Error",
        "Failed to add stock item. Please check your connection and try again.",
        [{ text: "OK", onPress: () => {} }]
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Stock Item</Text>
      <Text style={styles.description}>
        Add new stock items with color and quantity information
      </Text>

      <ScrollView
        style={styles.formContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Item Selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Item *</Text>
          <TouchableOpacity
            style={styles.formDropdown}
            onPress={() => setShowItemModal(true)}
          >
            <Text
              style={[
                styles.dropdownText,
                !selectedItem && styles.placeholderText,
              ]}
            >
              {selectedItem ? selectedItem.item_code : "Select an item"}
            </Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* Color Selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Color *</Text>
          <TouchableOpacity
            style={styles.formDropdown}
            onPress={() => setShowColorModal(true)}
          >
            <View style={styles.colorDropdownContent}>
              {selectedColor && (
                <ColorSwatch color={selectedColor.hex_colour} size="small" />
              )}
              <Text
                style={[
                  styles.dropdownText,
                  !selectedColor && styles.placeholderText,
                ]}
              >
                {selectedColor ? selectedColor.name : "Select a color"}
              </Text>
            </View>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* Warehouse Selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Warehouse *</Text>
          <TouchableOpacity
            style={styles.formDropdown}
            onPress={() => setShowWarehouseModal(true)}
          >
            <Text
              style={[
                styles.dropdownText,
                !selectedWarehouse && styles.placeholderText,
              ]}
            >
              {selectedWarehouse
                ? selectedWarehouse.name
                : "Select a warehouse"}
            </Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* Quantity Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Quantity (meters) *</Text>
          <TextInput
            style={[
              styles.formInput,
              !quantityValidation.isValid && styles.invalidInput,
            ]}
            value={quantity}
            onChangeText={handleQuantityChange}
            placeholder="Enter quantity in meters"
            keyboardType="numeric"
            placeholderTextColor="#999"
          />
          {quantity.trim() && (
            <Text
              style={[
                styles.validationText,
                quantityValidation.isValid
                  ? styles.validText
                  : styles.invalidText,
              ]}
            >
              {quantityValidation.message}
            </Text>
          )}
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.addButton, !canSubmit() && styles.disabledButton]}
          onPress={handleSubmit}
          disabled={!canSubmit()}
        >
          <Text style={styles.addButtonText}>
            {loading ? "Adding..." : "Add Stock Item"}
          </Text>
        </TouchableOpacity>

        {/* Success Message */}
        {showSuccess && (
          <View style={styles.successContainer}>
            <Text style={styles.successText}>
              ✅ Stock item added successfully!
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Modals */}
      <DropdownModal
        visible={showItemModal}
        title="Select Item"
        data={items}
        onSelect={(item) => {
          setSelectedItem(item);
          setShowItemModal(false);
        }}
        onClose={() => setShowItemModal(false)}
        renderItem={(item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.modalItem}
            onPress={() => {
              setSelectedItem(item);
              setShowItemModal(false);
            }}
          >
            <Text style={styles.modalItemText}>{item.item_code}</Text>
          </TouchableOpacity>
        )}
      />

      <DropdownModal
        visible={showColorModal}
        title="Select Color"
        data={pantoneColors}
        onSelect={(color) => {
          setSelectedColor(color);
          setShowColorModal(false);
        }}
        onClose={() => setShowColorModal(false)}
        showColorSwatch={true}
      />

      <DropdownModal
        visible={showWarehouseModal}
        title="Select Warehouse"
        data={warehouses}
        onSelect={(warehouse) => {
          setSelectedWarehouse(warehouse);
          setShowWarehouseModal(false);
        }}
        onClose={() => setShowWarehouseModal(false)}
        renderItem={(warehouse) => (
          <TouchableOpacity
            key={warehouse.id}
            style={styles.modalItem}
            onPress={() => {
              setSelectedWarehouse(warehouse);
              setShowWarehouseModal(false);
            }}
          >
            <Text style={styles.modalItemText}>{warehouse.name}</Text>
          </TouchableOpacity>
        )}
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
  formContainer: {
    flex: 1,
    paddingHorizontal: 10,
  },
  inputGroup: {
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    marginBottom: 8,
  },
  formInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  formDropdown: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: 48,
  },
  dropdownText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  dropdownArrow: {
    fontSize: 14,
    color: "#666",
  },
  placeholderText: {
    color: "#999",
  },
  colorDropdownContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  addButton: {
    backgroundColor: "#28a745",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  disabledButton: {
    backgroundColor: "#ccc",
  },
  successContainer: {
    marginTop: 10,
    padding: 15,
    backgroundColor: "#d4edda",
    borderColor: "#c3e6cb",
    borderWidth: 1,
    borderRadius: 8,
    alignItems: "center",
  },
  successText: {
    color: "#155724",
    fontSize: 14,
    fontWeight: "500",
  },
  invalidInput: {
    borderColor: "#dc3545",
    borderWidth: 2,
  },
  validationText: {
    marginTop: 5,
    fontSize: 12,
    fontWeight: "500",
  },
  validText: {
    color: "#28a745",
  },
  invalidText: {
    color: "#dc3545",
  },
  modalItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  modalItemText: {
    fontSize: 16,
    color: "#333",
  },
});
