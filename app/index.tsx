import { CircleQuestionMark } from "lucide-react-native";
import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

export default function Index() {
  const [itemsGridCount, setItemsGridCount] = useState<number>(4);
  const [tiles, setTiles] = useState<{ id: number; value: number }[]>([]);
  const [items, setItems] = useState<{ id: number; value: number }[]>([]);

  const generateTiles = () => {
    const newTiles = [];
    for (let i = 0; i < itemsGridCount * itemsGridCount; i++) {
      newTiles.push({
        id: i,
        value: i,
      });
    }
    setTiles(newTiles);
  };

  useEffect(() => {
    generateTiles();
  }, []);

  const renderItem = ({ item }: { item: { id: number; value: number } }) => {
    return (
      <View className="flex-1 p-4 bg-blue-500 rounded-xl items-center justify-center gap-2">
        <Text className="text-white font-bold">{item.value}</Text>
        <CircleQuestionMark color="white" size={28} />
      </View>
    );
  };

  return (
    <View className="w-full items-center p-4 gap-8">
      <View className=" flex-row items-center justify-between gap-4 mt-8">
        <View className="flex-1 h-20 bg-red-500 rounded-lg items-center justify-center">
          <Text>Card</Text>
        </View>
        <View className="flex-1 h-20 bg-red-500 rounded-lg items-center justify-center">
          <Text>Card</Text>
        </View>
        <View className="flex-1 h-20 bg-red-500 rounded-lg items-center justify-center">
          <Text>Card</Text>
        </View>
      </View>
      <FlatList
        data={tiles}
        numColumns={4}
        keyExtractor={(item) => item.toString()}
        columnWrapperStyle={{ gap: 8 }}
        contentContainerStyle={{ gap: 8, paddingBottom: 16 }}
        className="w-full mt-8"
        renderItem={renderItem}
      />
      <View className="w-full h-20 bg-blue-700 rounded-lg items-center justify-center">
        <Text className="text-white text-2xl font-bold">New Game</Text>
      </View>
    </View>
  );
}
