import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Alert, StyleSheet } from "react-native";
// import { MatchTab } from "./components/tabs/MatchTab";

import { MatchTab } from "./src/components/tabs/MatchTab";

import { ListTab } from "./src/components/tabs/ListTab";
import { AddTab } from "./src/components/tabs/AddTab";
import { apiService } from "./src/services/api";
import { requestCameraPermission } from "./src/services/permissions";
import {
  simulateRealColorFromCamera,
  extractColorFromCameraImage,
} from "./src/utils/colorUtils";
import {
  DataItem,
  PantoneColor,
  Item,
  Warehouse,
  ColorSample,
} from "./src/types";

function App() {
  // State management
  const [activeTab, setActiveTab] = useState("Match");
  const [data, setData] = useState<DataItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [hexValue, setHexValue] = useState("#0077C8");
  const [pantoneColors, setPantoneColors] = useState<PantoneColor[]>([]);
  const [selectedPantoneColor, setSelectedPantoneColor] = useState(
    "Select a Pantone Color"
  );

  // Camera state
  const [showCameraScan, setShowCameraScan] = useState(false);
  const [scanningColor, setScanningColor] = useState(false);
  const [detectedColors, setDetectedColors] = useState<string[]>([]);
  const [cameraActive, setCameraActive] = useState(false);
  const [colorSamples, setColorSamples] = useState<ColorSample[]>([]);
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Other state for tabs
  const [stockItems, setStockItems] = useState<DataItem[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);

  useEffect(() => {
    initializeData();
    return () => {
      if (scanIntervalRef.current) {
        clearInterval(scanIntervalRef.current);
      }
    };
  }, []);

  const initializeData = async () => {
    try {
      await Promise.all([
        fetchPantoneColors(),
        fetchItems(),
        fetchWarehouses(),
      ]);
    } catch (error) {
      console.error("Error initializing data:", error);
    }
  };

  const fetchPantoneColors = async () => {
    try {
      const colors = await apiService.fetchPantoneColors();
      setPantoneColors(colors);
    } catch (error) {
      console.error("Error fetching pantone colors:", error);
    }
  };

  const fetchItems = async () => {
    try {
      const itemsData = await apiService.fetchItems();
      setItems(itemsData);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };

  const fetchWarehouses = async () => {
    try {
      const warehousesData = await apiService.fetchWarehouses();
      setWarehouses(warehousesData);
    } catch (error) {
      console.error("Error fetching warehouses:", error);
    }
  };

  const fetchData = async () => {
    if (!hexValue.trim()) return;

    setLoading(true);
    try {
      const result = await apiService.searchByHexColor(hexValue);
      setData(result);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleColorSelect = (color: PantoneColor) => {
    setHexValue(color.hex_colour);
    setSelectedPantoneColor(color.name);
    setTimeout(() => {
      fetchData();
    }, 100);
  };

  // Camera functions
  const openCameraForColorScan = async () => {
    const hasPermission = await requestCameraPermission();

    if (!hasPermission) {
      Alert.alert(
        "Permission Required",
        "Camera permission is required to scan colors. Please enable it in settings."
      );
      return;
    }

    Alert.alert(
      "Camera Color Scanner",
      "This will open your camera to capture and analyze colors from real objects.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Open Camera",
          onPress: () => startCameraScanning(),
        },
      ]
    );
  };

  const startCameraScanning = () => {
    setShowCameraScan(true);
    setCameraActive(true);
    setScanningColor(true);
    startColorScanning();
  };

  const startColorScanning = () => {
    let scanCount = 0;
    const maxScans = 30;

    scanIntervalRef.current = setInterval(() => {
      scanCount++;

      const newSamples = Array.from({ length: 5 }, (_, i) => ({
        x: Math.random() * 250 + 50,
        y: Math.random() * 250 + 100,
        color: simulateRealColorFromCamera(),
      }));

      setColorSamples(newSamples);

      const latestColors = newSamples.map((sample) => sample.color);
      setDetectedColors(latestColors.slice(0, 3));

      if (scanCount >= maxScans) {
        clearInterval(scanIntervalRef.current!);
        captureRealColor(newSamples[0].color);
      }
    }, 100);
  };

  const captureRealColor = (detectedColor: string) => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
    }

    setHexValue(detectedColor);
    setScanningColor(false);
    setShowCameraScan(false);
    setCameraActive(false);
    setDetectedColors([]);
    setColorSamples([]);

    setTimeout(() => {
      fetchData();
    }, 100);

    Alert.alert(
      "Color Captured!",
      `Color ${detectedColor} has been detected and automatically set for searching.`,
      [{ text: "OK", onPress: () => {} }]
    );
  };

  const captureAndAnalyzeColor = async () => {
    try {
      if (scanIntervalRef.current) {
        clearInterval(scanIntervalRef.current);
      }

      setScanningColor(true);
      const detectedColor = await extractColorFromCameraImage();
      captureRealColor(detectedColor);
    } catch (error) {
      console.error("Camera color analysis failed:", error);
      cancelColorScan();
      Alert.alert(
        "Error",
        "Failed to analyze color from camera. Please try again."
      );
    }
  };

  const cancelColorScan = () => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
    }
    setScanningColor(false);
    setShowCameraScan(false);
    setCameraActive(false);
    setDetectedColors([]);
    setColorSamples([]);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "Match":
        return (
          <MatchTab
            hexValue={hexValue}
            setHexValue={setHexValue}
            data={data}
            loading={loading}
            pantoneColors={pantoneColors}
            selectedPantoneColor={selectedPantoneColor}
            onSearch={fetchData}
            onColorSelect={handleColorSelect}
            onCameraScan={openCameraForColorScan}
            showCameraScan={showCameraScan}
            scanningColor={scanningColor}
            colorSamples={colorSamples}
            detectedColors={detectedColors}
            onCameraCapture={captureAndAnalyzeColor}
            onCameraCancel={cancelColorScan}
          />
        );
      case "List":
        return <ListTab stockItems={stockItems} />;
      case "Add":
        return (
          <AddTab
            items={items}
            pantoneColors={pantoneColors}
            warehouses={warehouses}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerText}>
            🎨{" "}
            {activeTab === "Match"
              ? "Color Matcher"
              : activeTab === "List"
              ? "Stock Items"
              : "Add Stock"}
          </Text>
          <Text style={styles.bannerSubtext}>Color Management System</Text>
        </View>
      </View>

      <View style={styles.contentContainer}>{renderTabContent()}</View>

      <View style={styles.bottomTabs}>
        {["Match", "List", "Add"].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  banner: {
    backgroundColor: "#667eea",
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  bannerContent: {
    alignItems: "center",
    justifyContent: "center",
  },
  bannerText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 4,
  },
  bannerSubtext: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    textAlign: "center",
    fontWeight: "500",
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 10,
  },
  bottomTabs: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 8,
    backgroundColor: "#f8f8f8",
  },
  activeTab: {
    backgroundColor: "#007bff",
  },
  tabText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#666",
  },
  activeTabText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export { App as default };
