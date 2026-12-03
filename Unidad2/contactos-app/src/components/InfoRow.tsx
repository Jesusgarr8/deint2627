import { StyleSheet, Text, View } from 'react-native'
import React, { ComponentProps } from 'react'
import {Ionicons} from "@react-native-vector-icons/ionicons"
import { Colors, FontSize } from '@/constants/theme';

type IconName = ComponentProps<typeof Ionicons>["name"];
interface IPropsInfoRow{
    icon: IconName,
    text: string

}
export default function InfoRow({icon, text}: IPropsInfoRow) {
  return (
    <View style={styles.container}>
        <Ionicons name={icon} style={styles.texto}/>
      <Text style={styles.texto}> {text}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    texto:{
        color: Colors.primary,
        fontSize: FontSize.md,
    },
    container:{
        flexDirection: "row",
        gap:2
    }
})