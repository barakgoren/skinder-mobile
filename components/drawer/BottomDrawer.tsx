import React, { useRef, createContext, useContext } from "react";
import { View, Text, TouchableOpacity, Animated, PanResponder, Dimensions, StyleSheet } from "react-native";
import Icons from "react-native-vector-icons/Ionicons";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const DRAWER_HEIGHT = SCREEN_HEIGHT; // Increased for better full height
const DRAWER_MIN_HEIGHT = 120;
const DRAWER_HALF_HEIGHT = SCREEN_HEIGHT * 0.4;

// Context for communicating scroll state between drawer and its children
interface DrawerScrollContextType {
  onScrollBeginDrag: () => void;
  onScrollEndDrag: () => void;
  onScroll: (event: any) => void;
}

const DrawerScrollContext = createContext<DrawerScrollContextType | null>(null);

export const useDrawerScroll = () => {
  const context = useContext(DrawerScrollContext);
  if (!context) {
    throw new Error('useDrawerScroll must be used within a BottomDrawer');
  }
  return context;
};

interface BottomDrawerProps {
  children: React.ReactNode;
  title?: string;
  activityCount?: number;
  friendsCount?: number;
  onFilter?: () => void;
  onRefresh?: () => void;
}

export default function BottomDrawer({ 
  children, 
  title = "📍 Activity Around You",
  activityCount = 0,
  friendsCount = 0,
  onFilter,
  onRefresh
}: BottomDrawerProps) {
  const [drawerPosition, setDrawerPosition] = React.useState<'collapsed' | 'half' | 'full'>('collapsed');
  const translateY = useRef(new Animated.Value(DRAWER_HEIGHT - DRAWER_MIN_HEIGHT)).current;
  const [isScrolling, setIsScrolling] = React.useState(false);
  const [scrollOffset, setScrollOffset] = React.useState(0);
  const currentTranslateY = useRef(DRAWER_HEIGHT - DRAWER_MIN_HEIGHT);

  // Function to snap to specific position
  const snapToPosition = (position: 'collapsed' | 'half' | 'full') => {
    let targetValue;
    
    switch (position) {
      case 'collapsed':
        targetValue = DRAWER_HEIGHT - DRAWER_MIN_HEIGHT;
        break;
      case 'half':
        targetValue = DRAWER_HEIGHT - DRAWER_HALF_HEIGHT;
        break;
      case 'full':
        targetValue = 200;
        break;
    }
    
    currentTranslateY.current = targetValue;
    setDrawerPosition(position);
    Animated.spring(translateY, {
      toValue: targetValue,
      useNativeDriver: true,
      tension: 80, // Reduced tension to prevent overshooting
      friction: 10, // Increased friction for more control
    }).start();
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: (evt, gestureState) => {
      // Only handle pan if we're not scrolling content inside
      return !isScrolling;
    },
    onMoveShouldSetPanResponder: (evt, gestureState) => {
      // Only respond to vertical gestures and when not scrolling
      const { dx, dy } = gestureState;
      return Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10 && !isScrolling;
    },
    onPanResponderGrant: () => {
      // Stop any ongoing animation
      translateY.stopAnimation();
    },
    onPanResponderMove: (evt, gestureState) => {
      // Only allow dragging down when at top and scrolled to top, or when dragging up
      if (drawerPosition === 'full' && scrollOffset > 0 && gestureState.dy > 0) {
        return; // Don't drag drawer down if content is scrolled
      }
      
      // Calculate the new position based on current position + gesture
      const newValue = currentTranslateY.current + gestureState.dy;
      
      // Define the bounds: 0 (full up) to DRAWER_HEIGHT - DRAWER_MIN_HEIGHT (collapsed)
      const minPosition = 0; // Full height position
      const maxPosition = DRAWER_HEIGHT - DRAWER_MIN_HEIGHT; // Collapsed position
      
      // Clamp the value within bounds to prevent floating
      const clampedValue = Math.max(minPosition, Math.min(maxPosition, newValue));
      
      // Update the translateY directly with the clamped absolute value
      translateY.setValue(clampedValue);
    },
    onPanResponderRelease: (evt, gestureState) => {
      const { dy, vy } = gestureState;
      
      // Get the current position after the gesture
      let currentValue = currentTranslateY.current + dy;
      
      // Ensure currentValue is within bounds
      const minPosition = 0;
      const maxPosition = DRAWER_HEIGHT - DRAWER_MIN_HEIGHT;
      currentValue = Math.max(minPosition, Math.min(maxPosition, currentValue));
      
      // Update our tracking value
      currentTranslateY.current = currentValue;
      
      // Determine target position based on gesture
      let targetPosition: 'collapsed' | 'half' | 'full' = drawerPosition;
      
      // Fast swipe detection
      if (Math.abs(vy) > 0.8) {
        if (vy > 0) {
          // Fast swipe down
          if (drawerPosition === 'full') {
            targetPosition = 'half';
          } else if (drawerPosition === 'half') {
            targetPosition = 'collapsed';
          }
        } else {
          // Fast swipe up
          if (drawerPosition === 'collapsed') {
            targetPosition = 'half';
          } else if (drawerPosition === 'half') {
            targetPosition = 'full';
          }
        }
      } else {
        // Slow drag - snap to nearest position based on distance
        const collapsedPos = DRAWER_HEIGHT - DRAWER_MIN_HEIGHT;
        const halfPos = DRAWER_HEIGHT - DRAWER_HALF_HEIGHT;
        const fullPos = 0;
        
        const distanceToCollapsed = Math.abs(currentValue - collapsedPos);
        const distanceToHalf = Math.abs(currentValue - halfPos);
        const distanceToFull = Math.abs(currentValue - fullPos);
        
        if (distanceToCollapsed <= distanceToHalf && distanceToCollapsed <= distanceToFull) {
          targetPosition = 'collapsed';
        } else if (distanceToHalf <= distanceToFull) {
          targetPosition = 'half';
        } else {
          targetPosition = 'full';
        }
      }
      
      snapToPosition(targetPosition);
    },
  });

  // Handle scroll events for the content inside
  const handleScrollBeginDrag = () => {
    setIsScrolling(true);
  };

  const handleScrollEndDrag = () => {
    setIsScrolling(false);
  };

  const handleScroll = (event: any) => {
    setScrollOffset(event.nativeEvent.contentOffset.y);
  };

  // Handle tap on handle to toggle drawer
  const handleHandleTap = () => {
    if (drawerPosition === 'collapsed') {
      snapToPosition('half');
    } else if (drawerPosition === 'half') {
      snapToPosition('full');
    } else {
      snapToPosition('collapsed');
    }
  };

  return (
    <Animated.View
      style={[
        styles.drawer,
        {
          transform: [{ translateY }],
        },
      ]}
    >
      {/* Drawer Handle - This should always be draggable */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleHandleTap}
        className="items-center py-3"
        {...panResponder.panHandlers}
      >
        <View className="w-10 h-1 bg-gray-100 rounded-full" />
      </TouchableOpacity>

      {/* Drawer Header - This should also be draggable */}
      <View 
        className="px-4 pb-4"
        {...panResponder.panHandlers}
      >
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-white text-xl font-psemibold">
            {title}
          </Text>
          <View className="flex-row items-center space-x-2">
            <TouchableOpacity 
              className="bg-primary-100 p-2 rounded-lg"
              onPress={onFilter}
            >
              <Icons name="filter-outline" size={18} color="#5edcd9" />
            </TouchableOpacity>
            <TouchableOpacity 
              className="bg-primary-100 p-2 rounded-lg"
              onPress={onRefresh}
            >
              <Icons name="refresh-outline" size={18} color="#5edcd9" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Stats */}
        <View className="flex-row space-x-4">
          {activityCount > 0 && (
            <View className="bg-secondary-600/20 px-3 py-2 rounded-lg">
              <Text className="text-secondary-600 font-pmedium text-sm">
                {activityCount} activities
              </Text>
            </View>
          )}
          {friendsCount > 0 && (
            <View className="bg-green-600/20 px-3 py-2 rounded-lg">
              <Text className="text-green-400 font-pmedium text-sm">
                {friendsCount} friends nearby
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Drawer Content */}
      <View style={styles.scrollContent}>
        <DrawerScrollContext.Provider
          value={{
            onScrollBeginDrag: handleScrollBeginDrag,
            onScrollEndDrag: handleScrollEndDrag,
            onScroll: handleScroll,
          }}
        >
          {children}
        </DrawerScrollContext.Provider>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  drawer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    height: DRAWER_HEIGHT,
    backgroundColor: '#141f2a',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 16,
  },
  scrollContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
});
