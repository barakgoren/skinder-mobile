import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import Icons from "react-native-vector-icons/Ionicons";

export interface FriendItem {
  id: number;
  name: string;
  avatar: string;
  location: string;
  distance: string;
  isOnline: boolean;
  coordinates: { latitude: number; longitude: number };
  status?: string;
  time?: string;
}

interface FriendCardProps {
  friend: FriendItem;
  onPress?: (friend: FriendItem) => void;
  onMessage?: (friend: FriendItem) => void;
  variant?: 'default' | 'compact';
}

export default function FriendCard({ 
  friend, 
  onPress, 
  onMessage,
  variant = 'default'
}: FriendCardProps) {
  if (variant === 'compact') {
    return (
      <TouchableOpacity 
        className="bg-primary-100 rounded-xl p-3 mb-3 mx-4"
        onPress={() => onPress?.(friend)}
      >
        <View className="flex-row items-center">
          <View className="relative">
            <Image 
              source={{ uri: friend.avatar }} 
              className="w-10 h-10 rounded-full"
            />
            {friend.isOnline && (
              <View className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border border-primary-100" />
            )}
          </View>
          <View className="ml-3 flex-1">
            <Text className="text-white font-pmedium text-sm">{friend.name}</Text>
            <View className="flex-row items-center">
              <Icons name="location-outline" size={12} color="#5edcd9" />
              <Text className="text-gray-100 font-pregular text-xs ml-1">
                {friend.location} • {friend.distance}
              </Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => onMessage?.(friend)}>
            <Icons name="chatbubble-outline" size={16} color="#5edcd9" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity 
      className="bg-primary-100 rounded-2xl p-4 mb-4 mx-4"
      onPress={() => onPress?.(friend)}
    >
      <View className="flex-row items-center mb-3">
        <View className="relative">
          <Image 
            source={{ uri: friend.avatar }} 
            className="w-12 h-12 rounded-full"
          />
          {friend.isOnline && (
            <View className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 rounded-full border-2 border-primary-100" />
          )}
        </View>
        <View className="ml-3 flex-1">
          <Text className="text-white font-psemibold text-base">{friend.name}</Text>
          <View className="flex-row items-center mt-1">
            <Icons name="location-outline" size={14} color="#5edcd9" />
            <Text className="text-gray-100 font-pregular text-xs ml-1">
              {friend.location} • {friend.distance}
            </Text>
          </View>
          <Text className="text-green-400 font-pmedium text-xs mt-1">
            {friend.isOnline ? "🟢 Online" : "⚪ Offline"} {friend.time && `• ${friend.time}`}
          </Text>
        </View>
        <TouchableOpacity onPress={() => onMessage?.(friend)}>
          <Icons name="chatbubble-outline" size={20} color="#5edcd9" />
        </TouchableOpacity>
      </View>
      
      {friend.status && (
        <Text className="text-white font-pregular text-sm">{friend.status}</Text>
      )}
    </TouchableOpacity>
  );
}
