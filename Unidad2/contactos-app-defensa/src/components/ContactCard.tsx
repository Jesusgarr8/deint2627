import { Colors, FontSize, Radius, Spacing } from '@/constants/theme'
import { IUser } from '@/types/user'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import InfoRow from './InfoRow'
import { ITodos } from '@/types/todos'
import { useState } from 'react'

interface IPropsContactCard {
  user: IUser,
  
}
export default function ContactCard({ user }: IPropsContactCard) {
  const [pressed, setPressed] = useState(false);
 // const [maxPressed, setMaxPressed] = useState(false);
 
  const onPressCard = () => {
      setPressed(!pressed)
    
  }

  const street = user.address.street;
  const suite = user.address.suite;
  const city = user.address.city;
  const adres = street + ', ' + suite + ' - ' + city;
  return (
    <Pressable onPress={onPressCard} style={styles.container}>

      <View style={styles.banner}>

        <View style={styles.circle}>
          <Text style={styles.initials}>{user.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</Text>
        </View>

        <View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.username}>@{user.username}</Text>
          <Text style={styles.companyName}>{user.company.name}</Text>
        </View>

      </View>

      <View style={!pressed && styles.hideInfo}>
        <InfoRow icon={'mail-outline'} text={user.email} />
        <InfoRow icon={'call-outline'} text={user.phone} />
        <InfoRow icon={'location-outline'} text={adres} />
        <InfoRow icon={'globe-outline'} text={user.website} />
        <InfoRow icon={'checkbox-outline'} text={user.numTareas.toString() + ' tareas pendientes'}/>
        <Text style={styles.catchphrase}>{user.company.catchPhrase}</Text>
        

      </View>

    </Pressable>
  )
}

const styles = StyleSheet.create({
  circle: {
    height: 56,
    width: 56,
    borderRadius: Radius.lg,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.avatar,
    marginRight: Spacing.md,
    marginBottom: Spacing.sm,
  },
  banner: {
    flexDirection: "row",
  },
  container: {
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    padding: Spacing.lg,
  },
  name: {
    fontSize: FontSize.lg,
    fontWeight: "bold",
  },
  companyName: {
    fontSize: FontSize.sm,
    color: Colors.muted,
  },
  initials: {
    fontSize: FontSize.lg,
    fontWeight: "bold",
    color: Colors.primary
  },
  username: {
    color: Colors.primary,
  },
  catchphrase: {
    color: Colors.muted,
    fontStyle: "italic"
  },
  hideInfo: {
    opacity: 0,
    overflow: "hidden", //no me fuunciona
    textOverflow: "hidden",
  }
})