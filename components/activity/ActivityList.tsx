import React from "react";
import { FlatList } from "react-native";
import ActivityCard, { ActivityItem } from "./ActivityCard";
import { useDrawerScroll } from "../drawer";

interface ActivityListProps {
  data: ActivityItem[];
  onActivityPress?: (item: ActivityItem) => void;
  onNavigate?: (item: ActivityItem) => void;
  onLike?: (item: ActivityItem) => void;
  onComment?: (item: ActivityItem) => void;
  onShare?: (item: ActivityItem) => void;
  showsVerticalScrollIndicator?: boolean;
  contentContainerStyle?: any;
  onScrollBeginDrag?: () => void;
  onScrollEndDrag?: () => void;
  onScroll?: (event: any) => void;
  scrollEventThrottle?: number;
}

export default function ActivityList({ 
  data, 
  onActivityPress, 
  onNavigate, 
  onLike, 
  onComment, 
  onShare,
  showsVerticalScrollIndicator = false,
  contentContainerStyle,
  onScrollBeginDrag,
  onScrollEndDrag,
  onScroll,
  scrollEventThrottle = 16
}: ActivityListProps) {
  // Get drawer scroll handlers from context if available
  let drawerScrollHandlers = null;
  try {
    drawerScrollHandlers = useDrawerScroll();
  } catch (error) {
    // Context not available, use props instead
  }

  const renderActivityCard = ({ item }: { item: ActivityItem }) => (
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
    <FlatList
      data={data}
      renderItem={renderActivityCard}
      keyExtractor={(item) => item.id.toString()}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      contentContainerStyle={contentContainerStyle}
      onScrollBeginDrag={drawerScrollHandlers?.onScrollBeginDrag || onScrollBeginDrag}
      onScrollEndDrag={drawerScrollHandlers?.onScrollEndDrag || onScrollEndDrag}
      onScroll={drawerScrollHandlers?.onScroll || onScroll}
      scrollEventThrottle={scrollEventThrottle}
    />
  );
}
