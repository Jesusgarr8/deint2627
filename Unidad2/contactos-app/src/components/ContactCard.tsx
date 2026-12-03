import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { IUser } from '@/types/user'
import { Colors, Radius } from '@/constants/theme'
import InfoRow from './InfoRow'

interface IPropsContactCard{
    user: IUser
}
export default function ContactCard({user}: IPropsContactCard) {
  return (
    <View  style={styles.circle}>
      <Text>{user.name.split(" ").map((w) => w[0]).slice(0,2).join("")}</Text>
      <InfoRow icon={'mail-outline'} text={user.email}/>
      <InfoRow icon={'call-outline'} text={user.phone}/>
       {/* <InfoRow icon={'location-outline'} text={user.addres.city}/>  */}
    </View>
  )
}

const styles = StyleSheet.create({
    circle:{
        height: 56,
        width: 56,
        borderRadius: Radius.lg,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: Colors.avatar
    }
})