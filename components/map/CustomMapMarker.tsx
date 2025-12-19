import React from "react";
import { View, Image } from "react-native";
import { Marker } from "react-native-maps";

export interface MarkerData {
  id: number;
  avatar: string;
  coordinates: { latitude: number; longitude: number };
}

interface CustomMapMarkerProps {
  data: MarkerData;
  type: 'activity' | 'friend';
  onPress?: (data: MarkerData, type: 'activity' | 'friend') => Promise<void> | void;
}

export default function CustomMapMarker({ data, type, onPress }: CustomMapMarkerProps) {
  return (
    <Marker
      key={`${type}-${data.id}`}
      coordinate={data.coordinates}
      onPress={() => onPress?.(data, type)}
    >
      <View className="items-center">
        <View className={`w-12 h-12 rounded-full border-2 ${type === 'friend' ? 'border-green-400' : 'border-secondary-600'} overflow-hidden bg-white`}>
          <Image 
            source={{ uri: data.avatar }} 
            className="w-full h-full"
          />
        </View>
        <View className={`w-3 h-3 ${type === 'friend' ? 'bg-green-400' : 'bg-secondary-600'} rounded-full -mt-1`} />
      </View>
    </Marker>
  );
}
