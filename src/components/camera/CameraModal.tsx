// src/components/camera/CameraModal.tsx
import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { ColorSample } from "../../types";

interface CameraModalProps {
  visible: boolean;
  scanning: boolean;
  colorSamples: ColorSample[];
  detectedColors: string[];
  onCapture: () => void;
  onCancel: () => void;
}

export const CameraModal: React.FC<CameraModalProps> = ({
  visible,
  scanning,
  colorSamples,
  detectedColors,
  onCapture,
  onCancel,
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.content}>
          <View style={styles.preview}>
            <ImageBackground
              source={{
                uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
              }}
              style={styles.background}
              imageStyle={{ opacity: 0.3 }}
            >
              <Text style={styles.instructions}>
                {scanning
                  ? "Analyzing colors from camera feed..."
                  : "Camera ready - tap capture when ready"}
              </Text>

              {/* Color detection indicators */}
              {colorSamples.map((sample, index) => (
                <View
                  key={index}
                  style={[
                    styles.samplePoint,
                    {
                      left: sample.x,
                      top: sample.y,
                      backgroundColor: sample.color,
                    },
                  ]}
                />
              ))}

              <View style={styles.scanningIndicator}>
                {scanning && <ActivityIndicator size="large" color="#FF6B35" />}
              </View>

              <View style={styles.targetBox}>
                <View style={styles.targetCorners}>
                  <View style={[styles.corner, styles.topLeft]} />
                  <View style={[styles.corner, styles.topRight]} />
                  <View style={[styles.corner, styles.bottomLeft]} />
                  <View style={[styles.corner, styles.bottomRight]} />
                </View>
              </View>

              {/* Real-time color detection display */}
              {detectedColors.length > 0 && (
                <View style={styles.detectionPanel}>
                  <Text style={styles.detectionTitle}>Detected Colors:</Text>
                  <View style={styles.colorRow}>
                    {detectedColors.map((color, index) => (
                      <View key={index} style={styles.detectedColorSample}>
                        <View
                          style={[styles.colorDot, { backgroundColor: color }]}
                        />
                        <Text style={styles.colorCode}>{color}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}
            </ImageBackground>
          </View>

          <View style={styles.controls}>
            <TouchableOpacity style={styles.captureButton} onPress={onCapture}>
              <Text style={styles.captureButtonText}>📷 Capture & Analyze</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    width: "95%",
    height: "85%",
    backgroundColor: "#000",
    borderRadius: 12,
    overflow: "hidden",
  },
  preview: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#222",
    position: "relative",
  },
  background: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  instructions: {
    position: "absolute",
    top: 30,
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
    paddingHorizontal: 20,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    paddingVertical: 8,
    borderRadius: 8,
  },
  scanningIndicator: {
    marginBottom: 20,
  },
  targetBox: {
    width: 200,
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  targetCorners: {
    width: "100%",
    height: "100%",
    position: "relative",
  },
  corner: {
    position: "absolute",
    width: 30,
    height: 30,
    borderColor: "#FF6B35",
    borderWidth: 3,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  samplePoint: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#fff",
  },
  detectionPanel: {
    position: "absolute",
    bottom: 100,
    left: 20,
    right: 20,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    borderRadius: 12,
    padding: 15,
  },
  detectionTitle: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  colorRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  detectedColorSample: {
    alignItems: "center",
    flex: 1,
  },
  colorDot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginBottom: 5,
    borderWidth: 2,
    borderColor: "#fff",
  },
  colorCode: {
    color: "#fff",
    fontSize: 10,
    textAlign: "center",
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 20,
    backgroundColor: "#111",
  },
  captureButton: {
    backgroundColor: "#FF6B35",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 10,
    alignItems: "center",
  },
  captureButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  cancelButton: {
    backgroundColor: "#FF4444",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 10,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
