import React from "react";
import { View, Text, TouchableOpacity, Image, Animated, Dimensions } from "react-native";
import Icons from "react-native-vector-icons/Ionicons";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export interface MarkerDialogData {
  id: number;
  avatar: string;
  location: string;
  distance: string;
  coordinates: { latitude: number; longitude: number };
  // Activity-specific fields
  user?: string;
  action?: string;
  time?: string;
  likes?: number;
  status?: string;
  image?: string;
  // Friend-specific fields
  name?: string;
  isOnline?: boolean;
}

interface MarkerDialogProps {
  data: MarkerDialogData;
  type: 'activity' | 'friend';
  position: { x: number; y: number };
  scale: Animated.Value;
  opacity: Animated.Value;
  onClose: () => void;
  onViewProfile?: (data: MarkerDialogData) => void;
  onMessage?: (data: MarkerDialogData) => void;
  onNavigate?: (data: MarkerDialogData) => void;
  onLike?: (data: MarkerDialogData) => void;
  onShare?: (data: MarkerDialogData) => void;
}

export default function MarkerDialog({
  data,
  type,
  position,
  scale,
  opacity,
  onClose,
  onViewProfile,
  onMessage,
  onNavigate,
  onLike,
  onShare
}: MarkerDialogProps) {
  return (
    <>
      {/* Background overlay */}
      <Animated.View
        className="absolute inset-0 z-15"
        style={{ opacity }}
        pointerEvents="none"
      >
        <View className="absolute inset-0 bg-black/30" />
      </Animated.View>

      {/* Dialog anchored to marker */}
      <Animated.View 
        className="absolute bg-primary-100 rounded-2xl shadow-2xl z-20"
        style={{
          width: 280,
          left: Math.max(16, Math.min(SCREEN_WIDTH - 280 - 16, position.x - 140)),
          top: Math.max(100, position.y - 320),
          opacity,
          transform: [
            { scale },
            { 
              translateY: scale.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }) 
            }
          ],
        }}
      >
        {/* Dialog arrow pointing to marker */}
        <View 
          className="absolute w-4 h-4 bg-primary-100 transform rotate-45 z-10"
          style={{
            bottom: -8,
            left: Math.max(8, Math.min(264, 140 - (position.x - Math.max(16, Math.min(SCREEN_WIDTH - 280 - 16, position.x - 140))))),
          }}
        />
        
        <View className="p-5 relative z-20">
          {/* Close Button */}
          <TouchableOpacity 
            className="absolute top-3 right-3 z-30 bg-black/20 rounded-full p-1"
            onPress={onClose}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Icons name="close" size={16} color="#fff" />
          </TouchableOpacity>

          {/* User Info */}
          <View className="items-center mb-4">
            <View className="relative mb-3">
              <Image 
                source={{ uri: data.avatar }} 
                className="w-16 h-16 rounded-full"
              />
              {/* Online indicator for friends */}
              {type === 'friend' && data.isOnline && (
                <View className="absolute bottom-0 right-0 w-5 h-5 bg-green-400 rounded-full border-2 border-primary-100" />
              )}
            </View>
            
            <Text className="text-white font-psemibold text-lg mb-1 text-center">
              {type === 'friend' ? data.name : data.user}
            </Text>
            
            <View className="flex-row items-center mb-2">
              <Icons name="location-outline" size={14} color="#5edcd9" />
              <Text className="text-gray-100 font-pregular text-xs ml-1">
                {data.location} • {data.distance}
              </Text>
            </View>

            {/* Activity specific info */}
            {type === 'activity' && data.action && data.time && (
              <View className="bg-secondary-600/20 px-3 py-1 rounded-lg mb-2">
                <Text className="text-secondary-600 font-pmedium text-xs text-center">
                  {data.action} • {data.time}
                </Text>
              </View>
            )}

            {/* Friend specific info */}
            {type === 'friend' && (
              <View className="bg-green-600/20 px-3 py-1 rounded-lg mb-2">
                <Text className="text-green-400 font-pmedium text-xs text-center">
                  {data.isOnline ? "🟢 Online" : "⚪ Offline"}
                </Text>
              </View>
            )}

            {/* Activity status */}
            {type === 'activity' && data.status && (
              <Text className="text-gray-100 font-pregular text-xs text-center mb-3 italic px-2">
                "{data.status}"
              </Text>
            )}

            {/* Activity image */}
            {type === 'activity' && data.image && (
              <Image 
                source={{ uri: data.image }} 
                className="w-full h-24 rounded-xl mb-3"
              />
            )}
          </View>

          {/* Action Buttons */}
          <View className="space-y-2">
            <TouchableOpacity 
              className="bg-secondary-600 py-3 rounded-xl flex-row items-center justify-center"
              onPress={() => onViewProfile?.(data)}
              activeOpacity={0.8}
            >
              <Icons name="person-outline" size={16} color="white" />
              <Text className="text-white font-pmedium text-sm ml-2">View Profile</Text>
            </TouchableOpacity>

            <View className="flex-row space-x-2">
              <TouchableOpacity 
                className="flex-1 bg-primary-100 border border-secondary-600 py-2 rounded-lg flex-row items-center justify-center"
                onPress={() => onMessage?.(data)}
                activeOpacity={0.8}
              >
                <Icons name="chatbubble-outline" size={14} color="#5edcd9" />
                <Text className="text-secondary-600 font-pmedium text-xs ml-1">Message</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                className="flex-1 bg-primary-100 border border-secondary-600 py-2 rounded-lg flex-row items-center justify-center"
                onPress={() => onNavigate?.(data)}
                activeOpacity={0.8}
              >
                <Icons name="navigate-outline" size={14} color="#5edcd9" />
                <Text className="text-secondary-600 font-pmedium text-xs ml-1">Navigate</Text>
              </TouchableOpacity>
            </View>

            {/* Activity specific actions */}
            {type === 'activity' && (
              <View className="flex-row space-x-2 mt-2">
                <TouchableOpacity 
                  className="flex-1 bg-red-600/20 border border-red-500 py-2 rounded-lg flex-row items-center justify-center"
                  onPress={() => onLike?.(data)}
                  activeOpacity={0.8}
                >
                  <Icons name="heart-outline" size={14} color="#ef4444" />
                  <Text className="text-red-400 font-pmedium text-xs ml-1">
                    {data.likes || 0}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  className="flex-1 bg-blue-600/20 border border-blue-500 py-2 rounded-lg flex-row items-center justify-center"
                  onPress={() => onShare?.(data)}
                  activeOpacity={0.8}
                >
                  <Icons name="share-outline" size={14} color="#3b82f6" />
                  <Text className="text-blue-400 font-pmedium text-xs ml-1">Share</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Animated.View>

      {/* Invisible tap area to close dialog when tapping outside */}
      <Animated.View
        className="absolute inset-0 z-19"
        style={{ 
          opacity: opacity.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 1],
          }),
        }}
        pointerEvents="auto"
      >
        <TouchableOpacity
          className="absolute inset-0"
          onPress={onClose}
          activeOpacity={1}
        />
      </Animated.View>
    </>
  );
}
