import { Text, View, StyleSheet, StatusBar, FlatList, ActivityIndicator, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { FontSize } from "@/constants/theme";
import NowCard from "@/components/NowCard";
import HourRow from "@/components/HourRow";
import SortChip from "@/components/SortChip";
import { useEffect, useMemo, useState } from "react";
import { getPrices } from "@/api/prices";
import { IHourPrice, prices as initialPrices } from "@/data/prices";
import * as Haptics from 'expo-haptics';

export default function Index() {
  type SortOption = 'hour' | 'price';
  const [sortBy, setSortBy] = useState<SortOption>('hour');
  const [prices] = useState<IHourPrice[]>(initialPrices);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState("");

  // useEffect(() => {
  //   const loadPrices = async () => {
  //     try {
  //       const data = await getPrices();
  //       setPrices(data);
  //     } catch (err) {
  //       setError("No se han podido cargar los precios de hoy. Revisa tu conexión.");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   loadPrices();
  // }, []);

  // if (loading) {
  //   return (
  //     <View style={styles.center}>
  //       <ActivityIndicator size="large" />
  //       <Text>Cargando precios...</Text>
  //     </View>
  //   );
  // }

  // if (error) {
  //   return (
  //     <View style={styles.center}>
  //       <Text>{error}</Text>
  //     </View>
  //   );
  // }
  const currentHour = new Date().getHours();
 // const now = prices.find((item) => item.hour === currentHour) ?? prices[0];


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

  const handleSortChange = (option: SortOption) => {
    if (option === sortBy) return;
    setSortBy(option);
  };

  const sortedPrices = sortBy === "price" ? [...prices].sort((a, b) => a.price - b.price) : prices;


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content"></StatusBar>
      <Text>Precios por hora de hoy</Text>

      <View style={styles.flexTitle}>
        <Ionicons style={styles.title} name="flash-outline"></Ionicons>
        <Text style={styles.title}>Luz barata</Text>
      </View>

      <NowCard now={prices[currentHour]} cheapest={cheapestPrice} average={averagePrice} />

      <View style={styles.chipsContainer}>
        <SortChip label={"Por hora"} active={sortBy === 'hour'} onPress={() => handleSortChange('hour')} />
        <SortChip label={"Mas barata primero"} active={sortBy === 'price'} onPress={() => handleSortChange('price')} />
      </View>


      <FlatList data={sortedPrices}
        renderItem={({ item }) => (
          <HourRow item={item} maxPrice={maxPrice} isNow={item.hour === currentHour} isCheapest={item.hour === cheapestPrice.hour} />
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
    flexDirection: "row"
  },
  chipsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 12,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
    , gap: 8
  },
});