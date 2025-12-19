import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import Icons from "react-native-vector-icons/Ionicons";

export type ActivityItem = {
  id: number;
  user: string;
  avatar: string;
  action: string;
  location: string;
  time: string;
  likes: number;
  distance: string;
  coordinates: { latitude: number; longitude: number };
  image?: string;
  status: string;
};

interface ActivityCardProps {
  item: ActivityItem;
  onPress?: (item: ActivityItem) => void;
  onNavigate?: (item: ActivityItem) => void;
  onLike?: (item: ActivityItem) => void;
  onComment?: (item: ActivityItem) => void;
  onShare?: (item: ActivityItem) => void;
}

export default function ActivityCard({ 
  item, 
  onPress, 
  onNavigate, 
  onLike, 
  onComment, 
  onShare 
}: ActivityCardProps) {
  return (
    <TouchableOpacity 
      className="bg-primary-100 rounded-2xl p-4 mb-4 mx-4"
      onPress={() => onPress?.(item)}
    >
      <View className="flex-row items-center mb-3">
        <Image 
          source={{ uri: item.avatar }} 
          className="w-12 h-12 rounded-full"
        />
        <View className="ml-3 flex-1">
          <Text className="text-white font-pmedium text-sm">
            <Text className="font-psemibold">{item.user}</Text> {item.action}{" "}
            <Text className="text-secondary-600 font-psemibold">{item.location}</Text>
          </Text>
          <View className="flex-row items-center mt-1">
            <Icons name="location-outline" size={14} color="#5edcd9" />
            <Text className="text-gray-100 font-pregular text-xs ml-1">{item.distance} • {item.time}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => onNavigate?.(item)}>
          <Icons name="navigate-outline" size={20} color="#5edcd9" />
        </TouchableOpacity>
      </View>
      
      {item.image && (
        <Image 
          source={{ uri: item.image }} 
          className="w-full h-32 rounded-xl mb-3"
        />
      )}
      
      <Text className="text-white font-pregular text-sm mb-3">{item.status}</Text>
      
      <View className="flex-row items-center justify-between">
        <TouchableOpacity 
          className="flex-row items-center"
          onPress={() => onLike?.(item)}
        >
          <Icons name="heart-outline" size={18} color="#5edcd9" />
          <Text className="text-gray-100 font-pregular text-sm ml-2">{item.likes} likes</Text>
        </TouchableOpacity>
        <View className="flex-row space-x-4">
          <TouchableOpacity onPress={() => onComment?.(item)}>
            <Icons name="chatbubble-outline" size={18} color="#5edcd9" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onShare?.(item)}>
            <Icons name="share-outline" size={18} color="#5edcd9" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}
