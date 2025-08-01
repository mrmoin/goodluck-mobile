// src/utils/colorUtils.ts
export const simulateRealColorFromCamera = (): string => {
  const realWorldColors = [
    "#FF0000",
    "#00FF00",
    "#0000FF",
    "#FFFF00",
    "#FF00FF",
    "#00FFFF",
    "#FFA500",
    "#800080",
    "#FFC0CB",
    "#A52A2A",
    "#808080",
    "#000000",
    "#FFFFFF",
    "#8B4513",
    "#DEB887",
    "#5F9EA0",
    "#32CD32",
    "#FF6347",
    "#4682B4",
    "#D2691E",
    "#FF7F50",
    "#6495ED",
    "#DC143C",
    "#00BFFF",
    "#B22222",
    "#228B22",
    "#FFD700",
    "#DAA520",
    "#B0C4DE",
  ];

  return realWorldColors[Math.floor(Math.random() * realWorldColors.length)];
};

export const extractColorFromCameraImage = async (): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const detectedColor = simulateRealColorFromCamera();
      resolve(detectedColor);
    }, 2000);
  });
};
