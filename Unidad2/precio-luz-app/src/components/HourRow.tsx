import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { IHourPrice } from '@/data/prices'
import { formatHour, formatPrice, priceColor } from '@/utils/format'
import { Colors, Radius, Spacing } from '@/constants/theme'
import Ionicons from '@react-native-vector-icons/ionicons'

interface IPropsHourRow {
    item: IHourPrice,
    maxPrice: number,
    isNow: boolean,
    isCheapest: boolean,
    onPress: () => void;

}
export default function HourRow({ item, maxPrice, isNow, isCheapest, onPress }: IPropsHourRow) {
    const width = (item.price / maxPrice) * 100

    return (
        <Pressable style={styles.card}
        onPress={onPress}>
            
            <Text>{formatHour(item.hour)}</Text>

            <View style={styles.track}>
                {isNow && <Text style={styles.isNow}>AHORA</Text>}

                <View style={[styles.barra, { width: `${width}%`, backgroundColor: Colors[priceColor(item.price)] }]}></View>
            </View>

            <Text style={[styles.text, { color: Colors[priceColor(item.price)] }]}
            >{formatPrice(item.price)}</Text>
            {isCheapest && <Ionicons style={styles.isCheapest} name="star"></Ionicons>}
        </Pressable>
    )
}

const styles = StyleSheet.create({
    card: {
        // flex: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: Spacing.sm,
        margin: Spacing.md
    },
    barra: {
        backgroundColor: Colors.medium,
        borderRadius: Radius.lg,
        height: 20,
    },
    track: {
        flex: 1,
        borderRadius: Radius.lg,
        height: 20,
        backgroundColor: Colors.track,
    },
    isNow: {
        position: "absolute",
        top: -20,
        left: -20,
        //color: Colors.white,
        backgroundColor: Colors.card
    },
    isCheapest: {
        position: "absolute",
        top: -8,
        left: 350,
        color: Colors.star
    },
    text: {
        fontWeight: "bold"
    }
})