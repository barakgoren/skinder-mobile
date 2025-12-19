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

function Home() {

  return (
    <ScrollView className="bg-primary h-full" showsVerticalScrollIndicator={false}>
      <SafeAreaView className="px-4 pb-6">
       
      </SafeAreaView>
    </ScrollView>
  );
}

export default Home;
