import React, { useRef, useState } from "react";
import {
  View,
  Dimensions,
  Animated,
  StyleSheet,
} from "react-native";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";
import { CustomMapMarker, MapControls, MarkerDialog } from "../../components/map";
import type { MarkerData } from "../../components/map";
import { BottomDrawer } from "../../components/drawer";
import { ActivityList } from "../../components/activity";
import type { ActivityItem } from "../../components/activity";
import type { FriendItem } from "../../components/user";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Mock data for map activities
const mockMapActivities: ActivityItem[] = [
  {
    id: 1,
    user: "Sarah Chen",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    action: "checked in at",
    location: "Sarona Market",
    time: "2 min ago",
    likes: 15,
    distance: "0.3 km",
    coordinates: { latitude: 32.0715, longitude: 34.7865 },
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=300&h=200&fit=crop",
    status: "🍕 Having an amazing lunch!"
  },
  {
    id: 2,
    user: "David Kim",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    action: "started an activity at",
    location: "Tel Aviv Beach",
    time: "15 min ago",
    likes: 32,
    distance: "1.2 km",
    coordinates: { latitude: 32.0853, longitude: 34.7818 },
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300&h=200&fit=crop",
    status: "🏖️ Beach volleyball anyone?"
  },
  {
    id: 3,
    user: "Maya Rodriguez",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    action: "shared a moment at",
    location: "Rothschild Blvd",
    time: "1 hour ago",
    likes: 24,
    distance: "0.8 km",
    coordinates: { latitude: 32.0668, longitude: 34.7748 },
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=300&h=200&fit=crop",
    status: "☕ Perfect coffee spot!"
  },
  {
    id: 4,
    user: "Alex Thompson",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    action: "exploring",
    location: "Jaffa Port",
    time: "2 hours ago",
    likes: 18,
    distance: "2.1 km",
    coordinates: { latitude: 32.0543, longitude: 34.7516 },
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=200&fit=crop",
    status: "🌅 Sunset vibes"
  }
];

// Mock nearby friends
const mockNearbyFriends: FriendItem[] = [
  {
    id: 1,
    name: "Emma Wilson",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    location: "Dizengoff Center",
    distance: "0.5 km",
    isOnline: true,
    coordinates: { latitude: 32.0740, longitude: 34.7749 }
  },
  {
    id: 2,
    name: "Jake Miller",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    location: "Carmel Market",
    distance: "0.7 km",
    isOnline: true,
    coordinates: { latitude: 32.0667, longitude: 34.7703 }
  }
];

// User's current location (Tel Aviv center)
const USER_LOCATION = {
  latitude: 32.0701,
  longitude: 34.7675,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

export default function Map() {
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<{
    data: ActivityItem | FriendItem;
    type: 'activity' | 'friend';
    position: { x: number; y: number };
  } | null>(null);
  const dialogScale = useRef(new Animated.Value(0)).current;
  const dialogOpacity = useRef(new Animated.Value(0)).current;
  const mapRef = useRef<MapView>(null);

  const handleMarkerPress = async (data: MarkerData, type: 'activity' | 'friend') => {
    if (mapRef.current) {
      try {
        const point = await mapRef.current.pointForCoordinate(data.coordinates);
        setSelectedMarker({
          data: data as ActivityItem | FriendItem,
          type,
          position: point
        });
        
        if (type === 'activity') {
          setSelectedActivity(data as ActivityItem);
        }
        
        // Animate dialog in
        Animated.parallel([
          Animated.spring(dialogScale, {
            toValue: 1,
            useNativeDriver: true,
            tension: 100,
            friction: 8,
          }),
          Animated.timing(dialogOpacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start();
      } catch (error) {
        // Fallback if coordinate conversion fails
        setSelectedMarker({
          data: data as ActivityItem | FriendItem,
          type,
          position: { x: SCREEN_WIDTH / 2, y: SCREEN_HEIGHT / 2 }
        });
        
        // Animate dialog in
        Animated.parallel([
          Animated.spring(dialogScale, {
            toValue: 1,
            useNativeDriver: true,
            tension: 100,
            friction: 8,
          }),
          Animated.timing(dialogOpacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start();
      }
    }
  };

  const closeDialog = () => {
    Animated.parallel([
      Animated.timing(dialogScale, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(dialogOpacity, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setSelectedMarker(null);
    });
  };

  const handleActivityPress = (item: ActivityItem) => {
    setSelectedActivity(item);
  };

  const handleNavigate = (item: ActivityItem) => {
    console.log('Navigate to:', item);
  };

  const handleLike = (item: ActivityItem) => {
    console.log('Like activity:', item);
  };

  const handleComment = (item: ActivityItem) => {
    console.log('Comment on activity:', item);
  };

  const handleShare = (item: ActivityItem) => {
    console.log('Share activity:', item);
  };

  const handleMenuPress = () => {
    console.log('Menu pressed');
  };

  const handleLocationPress = () => {
    mapRef.current?.animateToRegion(USER_LOCATION, 1000);
  };

  const handleAddPress = () => {
    console.log('Add pressed');
  };

  const handleFilter = () => {
    console.log('Filter pressed');
  };

  const handleRefresh = () => {
    console.log('Refresh pressed');
  };

  return (
    <View className="flex-1 bg-primary">
      {/* Google Maps */}
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFillObject}
        provider={PROVIDER_GOOGLE}
        initialRegion={USER_LOCATION}
        showsUserLocation={true}
        showsMyLocationButton={false}
      >
        {/* Map Markers for Activities */}
        {mockMapActivities.map(item => (
          <CustomMapMarker
            key={`activity-${item.id}`}
            data={item}
            type="activity"
            onPress={handleMarkerPress}
          />
        ))}
        
        {/* Map Markers for Friends */}
        {mockNearbyFriends.map(item => (
          <CustomMapMarker
            key={`friend-${item.id}`}
            data={item}
            type="friend"
            onPress={handleMarkerPress}
          />
        ))}
      </MapView>

      {/* Map Controls */}
      <MapControls
        currentLocation="Tel Aviv"
        onMenuPress={handleMenuPress}
        onLocationPress={handleLocationPress}
        onAddPress={handleAddPress}
      />

      {/* Marker Details Dialog */}
      {selectedMarker && (
        <MarkerDialog
          data={selectedMarker.data}
          type={selectedMarker.type}
          position={selectedMarker.position}
          scale={dialogScale}
          opacity={dialogOpacity}
          onClose={closeDialog}
          onViewProfile={(data) => console.log('View profile:', data)}
          onMessage={(data) => console.log('Message:', data)}
          onNavigate={(data) => {
            mapRef.current?.animateToRegion({
              ...data.coordinates,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }, 1000);
            closeDialog();
          }}
          onLike={(data) => console.log('Like:', data)}
          onShare={(data) => console.log('Share:', data)}
        />
      )}

      {/* Bottom Drawer */}
      <BottomDrawer
        title="📍 Activity Around You"
        activityCount={mockMapActivities.length}
        friendsCount={mockNearbyFriends.length}
        onFilter={handleFilter}
        onRefresh={handleRefresh}
      >
        <ActivityList
          data={mockMapActivities}
          onActivityPress={handleActivityPress}
          onNavigate={handleNavigate}
          onLike={handleLike}
          onComment={handleComment}
          onShare={handleShare}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      </BottomDrawer>
    </View>
  );
}