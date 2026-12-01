import { Text, View, StyleSheet, StatusBar, FlatList, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { FontSize } from "@/constants/theme";
import NowCard from "@/components/NowCard";
import { prices } from "@/data/prices";
import HourRow from "@/components/HourRow";
import SortChip from "@/components/SortChip";


export default function Index() {
  const currentHour = new Date().getHours();
  const cheapestPrice = prices.reduce((minimo, precio) => {
    if (precio.price < minimo.price) {
      minimo = precio
    }
    return minimo
  }, prices[0])

  const maxPrice = Math.max(...prices.map((item) => item.price));
  const totalPrice = prices.reduce((total, precio) => {
    return total + precio.price;
  }, 0)
  const averagePrice = totalPrice / 24;
  return (
    <SafeAreaView  style={styles.container}>
      <StatusBar barStyle="dark-content"></StatusBar>
      <Text>Precios por hora de hoy</Text>

      <View style={styles.flexTitle}>
        <Ionicons style={styles.title} name="flash-outline"></Ionicons>
        <Text style={styles.title}>Luz barata</Text>
      </View>

      <NowCard now={prices[currentHour]} cheapest={cheapestPrice} average={averagePrice} />

      <SortChip label="Mas barata" active={true} onPress={}/>


      <FlatList data={prices}
        renderItem={({ item }) => (
          <HourRow item={item} maxPrice={maxPrice} isNow={item.hour === currentHour} isCheapest={item.hour  ===  cheapestPrice.hour}/>
      )}
        keyExtractor={(item) => item.hour.toString()} />


    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: FontSize.xl

  },
  flexTitle: {
    //flex: 1,
    flexDirection: "row"
  }
});
