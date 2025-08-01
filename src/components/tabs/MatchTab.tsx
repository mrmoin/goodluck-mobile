// src/components/tabs/MatchTab.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { DataItem, PantoneColor } from "../../types";
import { ColorSwatch } from "../common/ColorSwatch";
import { DropdownModal } from "../common/DropdownModal";
import { CameraModal } from "../camera/CameraModal";

interface MatchTabProps {
  hexValue: string;
  setHexValue: (value: string) => void;
  data: DataItem[];
  loading: boolean;
  pantoneColors: PantoneColor[];
  selectedPantoneColor: string;
  onSearch: () => void;
  onColorSelect: (color: PantoneColor) => void;
  onCameraScan: () => void;
  // Camera props
  showCameraScan: boolean;
  scanningColor: boolean;
  colorSamples: any[];
  detectedColors: string[];
  onCameraCapture: () => void;
  onCameraCancel: () => void;
}

export const MatchTab: React.FC<MatchTabProps> = ({
  hexValue,
  setHexValue,
  data,
  loading,
  pantoneColors,
  selectedPantoneColor,
  onSearch,
  onColorSelect,
  onCameraScan,
  showCameraScan,
  scanningColor,
  colorSamples,
  detectedColors,
  onCameraCapture,
  onCameraCancel,
}) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const renderItem = ({ item }: { item: DataItem }) => (
    <View style={styles.listItem}>
      <ColorSwatch color={item.hex_colour} size="large" />
      <View style={styles.listItemInfo}>
        <Text style={styles.listItemCode}>{item.item_code}</Text>
        <Text style={styles.listItemHex}>{item.hex_colour}</Text>
      </View>
      <Text style={styles.listItemQty}>{item.qty}m</Text>
    </View>
  );

  return (
    <>
      <View style={styles.dropdownContainer}>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setShowDropdown(true)}
        >
          <Text style={styles.dropdownText}>{selectedPantoneColor}</Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </TouchableOpacity>
      </View>

      <DropdownModal
        visible={showDropdown}
        title="Select Pantone Color"
        data={pantoneColors}
        onSelect={(color) => {
          onColorSelect(color);
          setShowDropdown(false);
        }}
        onClose={() => setShowDropdown(false)}
        showColorSwatch={true}
      />

      <CameraModal
        visible={showCameraScan}
        scanning={scanningColor}
        colorSamples={colorSamples}
        detectedColors={detectedColors}
        onCapture={onCameraCapture}
        onCancel={onCameraCancel}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={hexValue}
          onChangeText={setHexValue}
          placeholder="Enter hex color (e.g., #0077C8)"
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.scanButton} onPress={onCameraScan}>
          <Text style={styles.scanButtonText}>📷 Scan</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.searchButton} onPress={onSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text>Searching for closest colors...</Text>
        </View>
      )}

      {!loading && data.length > 0 && (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
        />
      )}

      {!loading && data.length === 0 && hexValue.trim() && (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>No matching colors found</Text>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  dropdownContainer: {
    paddingHorizontal: 10,
    marginTop: 10,
    marginBottom: 15,
  },
  dropdown: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dropdownText: {
    fontSize: 13,
    color: "#333",
    flex: 1,
  },
  dropdownArrow: {
    fontSize: 12,
    color: "#666",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
    paddingHorizontal: 10,
    alignItems: "center",
  },
  textInput: {
    flex: 1,
    height: 45,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    fontSize: 16,
    marginRight: 8,
  },
  scanButton: {
    backgroundColor: "#FF6B35",
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  scanButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  searchButton: {
    backgroundColor: "#007bff",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  searchButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  listContainer: {
    paddingBottom: 20,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 10,
    marginVertical: 3,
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
  listItemInfo: {
    flex: 1,
    marginLeft: 10,
  },
  listItemCode: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    marginBottom: 2,
  },
  listItemHex: {
    fontSize: 12,
    color: "#666",
  },
  listItemQty: {
    fontSize: 12,
    color: "#007bff",
    fontWeight: "bold",
  },
  noDataContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 50,
  },
  noDataText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
});
