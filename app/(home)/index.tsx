import React from "react";
import { 
  Dimensions, 
  ScrollView, 
  View, 
  Text, 
  TouchableOpacity, 
  Image,
  FlatList 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icons from "react-native-vector-icons/Ionicons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import FontAwesome from "react-native-vector-icons/FontAwesome";

const PAGE_WIDTH = Dimensions.get("window").width - 40;

// Mock data
const mockFriends = [
  {
    id: 1,
    name: "Sarah Chen",
    location: "Sarona Market",
    distance: "0.3 km",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    status: "🍕 Having lunch",
    isOnline: true,
    time: "2 min ago"
  },
  {
    id: 2,
    name: "David Kim",
    location: "Tel Aviv Beach",
    distance: "1.2 km",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    status: "🏖️ Beach volleyball",
    isOnline: true,
    time: "15 min ago"
  },
  {
    id: 3,
    name: "Maya Rodriguez",
    location: "Rothschild Blvd",
    distance: "0.8 km",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    status: "☕ Coffee break",
    isOnline: false,
    time: "1 hour ago"
  }
];

const mockNearbyActivity = [
  {
    id: 1,
    user: "Alex Thompson",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    action: "checked in at",
    location: "Dizengoff Center",
    time: "5 min ago",
    likes: 12,
    distance: "0.5 km",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop"
  },
  {
    id: 2,
    user: "Emma Wilson",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    action: "shared a moment at",
    location: "Jaffa Port",
    time: "12 min ago",
    likes: 24,
    distance: "2.1 km",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=200&fit=crop"
  }
];

const mockTrendingSpots = [
  {
    id: 1,
    name: "Carmel Market",
    category: "Market",
    visitors: 45,
    rating: 4.8,
    distance: "0.7 km",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=200&h=150&fit=crop"
  },
  {
    id: 2,
    name: "Florentin District",
    category: "Nightlife",
    visitors: 32,
    rating: 4.6,
    distance: "1.3 km",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=200&h=150&fit=crop"
  },
  {
    id: 3,
    name: "Park HaYarkon",
    category: "Park",
    visitors: 28,
    rating: 4.9,
    distance: "2.0 km",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=150&fit=crop"
  }
];

function Home() {
  const renderFriendCard = ({ item }: { item: typeof mockFriends[0] }) => (
    <TouchableOpacity className="bg-primary-100 rounded-2xl p-4 mr-4 w-72">
      <View className="flex-row items-center mb-3">
        <View className="relative">
          <Image 
            source={{ uri: item.avatar }} 
            className="w-12 h-12 rounded-full"
          />
          {item.isOnline && (
            <View className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-primary-100" />
          )}
        </View>
        <View className="ml-3 flex-1">
          <Text className="text-white font-psemibold text-base">{item.name}</Text>
          <Text className="text-gray-100 font-pregular text-sm">{item.distance} away</Text>
        </View>
        <Text className="text-gray-100 font-pregular text-xs">{item.time}</Text>
      </View>
      <View className="flex-row items-center">
        <Icons name="location-outline" size={16} color="#5edcd9" />
        <Text className="text-secondary-600 font-pmedium text-sm ml-1">{item.location}</Text>
      </View>
      <Text className="text-white font-pregular text-sm mt-2">{item.status}</Text>
    </TouchableOpacity>
  );

  const renderActivityCard = ({ item }: { item: typeof mockNearbyActivity[0] }) => (
    <View className="bg-primary-100 rounded-2xl p-4 mb-4">
      <View className="flex-row items-center mb-3">
        <Image 
          source={{ uri: item.avatar }} 
          className="w-10 h-10 rounded-full"
        />
        <View className="ml-3 flex-1">
          <Text className="text-white font-pmedium text-sm">
            <Text className="font-psemibold">{item.user}</Text> {item.action}{" "}
            <Text className="text-secondary-600 font-psemibold">{item.location}</Text>
          </Text>
          <Text className="text-gray-100 font-pregular text-xs">{item.time} • {item.distance}</Text>
        </View>
      </View>
      {item.image && (
        <Image 
          source={{ uri: item.image }} 
          className="w-full h-40 rounded-xl mb-3"
        />
      )}
      <View className="flex-row items-center justify-between">
        <TouchableOpacity className="flex-row items-center">
          <Icons name="heart-outline" size={20} color="#5edcd9" />
          <Text className="text-gray-100 font-pregular text-sm ml-2">{item.likes} likes</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Icons name="chatbubble-outline" size={20} color="#5edcd9" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTrendingSpot = ({ item }: { item: typeof mockTrendingSpots[0] }) => (
    <TouchableOpacity className="bg-primary-100 rounded-2xl mr-4 overflow-hidden" style={{ width: 160 }}>
      <Image 
        source={{ uri: item.image }} 
        className="w-full h-24"
      />
      <View className="p-3">
        <Text className="text-white font-psemibold text-sm mb-1">{item.name}</Text>
        <Text className="text-secondary-600 font-pregular text-xs mb-2">{item.category}</Text>
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <FontAwesome name="star" size={12} color="#FFD700" />
            <Text className="text-white font-pregular text-xs ml-1">{item.rating}</Text>
          </View>
          <Text className="text-gray-100 font-pregular text-xs">{item.visitors} here</Text>
        </View>
        <Text className="text-gray-100 font-pregular text-xs mt-1">{item.distance}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView className="bg-primary h-full" showsVerticalScrollIndicator={false}>
      <SafeAreaView className="px-4 pb-6">
        {/* Location Header */}
        <View className="mb-6 mt-4">
          <View className="flex-row items-center mb-2">
            <Icons name="location" size={20} color="#5edcd9" />
            <Text className="text-white text-lg font-psemibold ml-2">
              Tel Aviv, Israel
            </Text>
          </View>
          <Text className="text-gray-100 text-sm font-pregular ml-7">
            12 friends nearby • 3 new check-ins today
          </Text>
        </View>

        {/* Quick Actions */}
        <View className="flex-row justify-between mb-8">
          <TouchableOpacity className="bg-secondary-600 px-6 py-4 rounded-2xl flex-1 mr-2 items-center">
            <Icons name="location" size={24} color="white" />
            <Text className="text-white font-pmedium text-sm mt-2">Check In</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-primary-100 px-6 py-4 rounded-2xl flex-1 mx-2 items-center">
            <Icons name="people" size={24} color="#5edcd9" />
            <Text className="text-white font-pmedium text-sm mt-2">Find Friends</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-primary-100 px-6 py-4 rounded-2xl flex-1 ml-2 items-center">
            <MaterialIcons name="event" size={24} color="#5edcd9" />
            <Text className="text-white font-pmedium text-sm mt-2">Events</Text>
          </TouchableOpacity>
        </View>

        {/* Friends Activity */}
        <View className="mb-8">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-white text-xl font-psemibold">
              👥 Friends Activity
            </Text>
            <TouchableOpacity>
              <Text className="text-secondary-600 font-pmedium text-sm">See All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={mockFriends}
            renderItem={renderFriendCard}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: 16 }}
          />
        </View>

        {/* Trending Spots */}
        <View className="mb-8">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-white text-xl font-psemibold">
              🔥 Trending Nearby
            </Text>
            <TouchableOpacity>
              <Text className="text-secondary-600 font-pmedium text-sm">Explore</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={mockTrendingSpots}
            renderItem={renderTrendingSpot}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: 16 }}
          />
        </View>

        {/* Nearby Activity Feed */}
        <View>
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-white text-xl font-psemibold">
              📍 Nearby Activity
            </Text>
            <TouchableOpacity>
              <Text className="text-secondary-600 font-pmedium text-sm">View All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={mockNearbyActivity}
            renderItem={renderActivityCard}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
          />
        </View>

        {/* Discover More Section */}
        <View className="bg-gradient-to-r from-secondary-600 to-secondary-400 rounded-2xl p-6 mt-6">
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-white text-lg font-psemibold mb-2">
                Discover More
              </Text>
              <Text className="text-white/80 font-pregular text-sm mb-4">
                Find new places and connect with people around you
              </Text>
              <TouchableOpacity className="bg-white px-6 py-3 rounded-xl self-start">
                <Text className="text-secondary-600 font-psemibold text-sm">Explore Now</Text>
              </TouchableOpacity>
            </View>
            <View className="ml-4">
              <Icons name="compass" size={60} color="white" style={{ opacity: 0.3 }} />
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}

export default Home;
