/**
 * @format
 */

import { AppRegistry } from "react-native";
import App from "./App"; // Should be ./App since App.tsx is in root
import { name as appName } from "./app.json";

AppRegistry.registerComponent(appName, () => App);
