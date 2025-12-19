import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icons from "react-native-vector-icons/Ionicons";

interface MapControlsProps {
  currentLocation?: string;
  onMenuPress?: () => void;
  onLocationPress?: () => void;
  onAddPress?: () => void;
}

export default function MapControls({ 
  currentLocation = "Tel Aviv", 
  onMenuPress, 
  onLocationPress, 
  onAddPress 
}: MapControlsProps) {
  return (
    <SafeAreaView 
      className="absolute top-0 left-0 right-0 bottom-0 z-10"
      pointerEvents="box-none"
    >
      {/* Top Controls */}
      <View className="absolute top-12 left-4 right-4" pointerEvents="box-none">
        <View className="flex-row justify-between items-center">
          <TouchableOpacity 
            className="bg-white/90 p-3 rounded-full shadow-lg"
            onPress={onMenuPress}
          >
            <Icons name="menu-outline" size={24} color="#141f2a" />
          </TouchableOpacity>
          <View className="bg-white/90 px-4 py-2 rounded-full shadow-lg">
            <Text className="text-primary font-pmedium text-sm">📍 {currentLocation}</Text>
          </View>
          <TouchableOpacity 
            className="bg-white/90 p-3 rounded-full shadow-lg"
            onPress={onLocationPress}
          >
            <Icons name="locate-outline" size={24} color="#5edcd9" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Floating Action Button */}
      <TouchableOpacity 
        className="absolute bottom-40 right-4 bg-secondary-600 w-14 h-14 rounded-full items-center justify-center shadow-lg"
        style={{ elevation: 8 }}
        onPress={onAddPress}
      >
        <Icons name="add" size={28} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
