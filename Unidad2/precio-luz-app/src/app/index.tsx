import { Text, View, StyleSheet, StatusBar, FlatList, ActivityIndicator, Alert, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Colors, FontSize, Spacing } from "@/constants/theme";
import NowCard from "@/components/NowCard";
import HourRow from "@/components/HourRow";
import SortChip from "@/components/SortChip";
import CheapChip from "@/components/CheapChip";
import { useState } from "react";
import { IHourPrice, prices as initialPrices } from "@/data/prices";
import React from "react";
import { formatHour, priceColor } from "@/utils/format";

export default function Index() {
  type SortOption = 'hour' | 'price-asc' | 'price-desc';
  const [sortBy, setSortBy] = useState<SortOption>('hour');
  const [cheapBy, setCheapBy] = useState(false);
  const [prices] = useState<IHourPrice[]>(initialPrices);


  const currentHour = new Date().getHours();
  const currentDay = new Date().getDate();
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();


  const fecha = currentDay.toString;
  const cheapestPrice = prices.reduce((minimo, precio) => {
    if (precio.price < minimo.price) {
      minimo = precio
    }
    return minimo
  }, prices[0])


  const expensivePrice = prices.reduce((maximo, precio) => {
    if (precio.price > maximo.price) {
      maximo = precio
    }
    return maximo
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


  const sortedPrices = sortBy === "price-asc" ? [...prices].sort((a, b) => a.price - b.price)
    : sortBy === "price-desc" ? [...prices].sort((a, b) => b.price - a.price) : prices;

  const cheapPrice = [...sortedPrices].filter((a) => a.price < 0.12);

  const handleCheapChange = () => {

    setCheapBy(!cheapBy);
  };

  const finalPrices = cheapBy === true ? cheapPrice : sortedPrices;

  const onAlert = (hour: any, price: any) => {
    Alert.alert(`Lavadora a las ${formatHour(hour)}`, `La lavadora gasta 2kWh: costaría  ${price * 2} €`);
  }


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content"></StatusBar>
      <Text style={styles.subtitle}>Precios por hora de {currentDay}/{currentMonth + 1}/{currentYear}</Text>

      <View style={styles.flexTitle}>
        <Ionicons style={styles.title} name="flash-outline"></Ionicons>
        <Text style={styles.title}>Luz barata</Text>
      </View>

      <NowCard now={prices[currentHour]} cheapest={cheapestPrice} average={averagePrice} expensive={expensivePrice} />

      <View style={styles.chipsContainer}>
        <SortChip label={"Por hora"} active={sortBy === 'hour'} onPress={() => handleSortChange('hour')} />
        <SortChip label={"Mas barata primero"} active={sortBy === 'price-asc'} onPress={() => handleSortChange('price-asc')} />
      </View>

      <View style={styles.chipsContainer}>
        <SortChip label={"Mas cara primero"} active={sortBy === 'price-desc'} onPress={() => handleSortChange('price-desc')} />
        <CheapChip label={"Solo baratas"} active={cheapBy === true} onPress={() => handleCheapChange()} />
      </View>


      <FlatList data={finalPrices}
        renderItem={({ item }) => (
          <HourRow item={item} maxPrice={maxPrice} isNow={item.hour === currentHour} isCheapest={item.hour === cheapestPrice.hour} onPress={() => onAlert(item.hour, item.price)} />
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
    flexDirection: "row",
    gap: 8,
    marginVertical: Spacing.sm,
    paddingLeft: Spacing.md
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
    , gap: 8
  },
  subtitle: {
    fontSize: FontSize.sm,
    margin: Spacing.md,
    color: Colors.muted,
    fontWeight: "bold"
  }
});