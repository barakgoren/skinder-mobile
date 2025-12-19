import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { ActivityCard, ActivityItem } from '../activity';

interface RecentActivityProps {
  activities: ActivityItem[];
  title?: string;
  onActivityPress?: (activity: ActivityItem) => void;
  onNavigate?: (activity: ActivityItem) => void;
  onLike?: (activity: ActivityItem) => void;
  onComment?: (activity: ActivityItem) => void;
  onShare?: (activity: ActivityItem) => void;
  horizontal?: boolean;
  showsScrollIndicator?: boolean;
}

export default function RecentActivity({
  activities,
  title = "Recent Activity",
  onActivityPress,
  onNavigate,
  onLike,
  onComment,
  onShare,
  horizontal = false,
  showsScrollIndicator = false
}: RecentActivityProps) {
  if (activities.length === 0) {
    return (
      <View className="p-4">
        <Text className="text-white font-psemibold text-lg mb-4">{title}</Text>
        <View className="bg-primary-100 rounded-xl p-6 items-center">
          <Text className="text-gray-100 font-pregular text-center">
            No recent activities to show
          </Text>
        </View>
      </View>
    );
  }

  const renderActivity = ({ item }: { item: ActivityItem }) => (
    <ActivityCard
      item={item}
      onPress={onActivityPress}
      onNavigate={onNavigate}
      onLike={onLike}
      onComment={onComment}
      onShare={onShare}
    />
  );

  return (
    <View className="flex-1">
      {title && (
        <View className="px-4 pb-2">
          <Text className="text-white font-psemibold text-lg">{title}</Text>
        </View>
      )}
      <FlatList
        data={activities}
        renderItem={renderActivity}
        keyExtractor={(item) => item.id.toString()}
        horizontal={horizontal}
        showsHorizontalScrollIndicator={showsScrollIndicator}
        showsVerticalScrollIndicator={showsScrollIndicator}
        contentContainerStyle={horizontal ? { paddingHorizontal: 16 } : { paddingBottom: 100 }}
      />
    </View>
  );
}