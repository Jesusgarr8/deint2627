import { Colors, FontSize } from '@/constants/theme';
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { ComponentProps } from 'react';
import { StyleSheet, Text, View } from 'react-native';

type IconName = ComponentProps<typeof Ionicons>["name"];
interface IPropsInfoRow{
    icon: IconName,
    text: string

}
export default function InfoRow({icon, text}: IPropsInfoRow) {
  return (
    <View style={styles.container}>
        <Ionicons name={icon} style={styles.icon}/>
      <Text style={styles.text}> {text}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    icon:{
        color: Colors.primary,
        fontSize: FontSize.md,
    },
    container:{
        flexDirection: "row",
        gap:2
    },
    text:{
      color: Colors.text,
    }
})