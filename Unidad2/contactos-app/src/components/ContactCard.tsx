import { Colors, FontSize, Radius, Spacing } from '@/constants/theme'
import { IUser } from '@/types/user'
import { StyleSheet, Text, View } from 'react-native'
import InfoRow from './InfoRow'

interface IPropsContactCard{
    user: IUser
}
export default function ContactCard({user}: IPropsContactCard) {
  return (
    <View style={styles.container}>

    <View style={styles.banner}>
      
    <View  style={styles.circle}>
      <Text style={styles.initials}>{user.name.split(" ").map((w) => w[0]).slice(0,2).join("")}</Text>
    </View>

    <View>
    <Text style={styles.name}>{user.name}</Text>
    <Text style={styles.companyName}>{user.company.name}</Text>
    </View>

    </View>
    <InfoRow icon={'mail-outline'} text={user.email}/>
      <InfoRow icon={'call-outline'} text={user.phone}/>
       <InfoRow icon={'location-outline'} text={user.address.city}/> 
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
        backgroundColor: Colors.avatar,
        marginRight: Spacing.md,
        marginBottom: Spacing.sm,
    },
    banner:{
      flexDirection: "row",
    },
    container:{
      backgroundColor: Colors.card,
      borderRadius: Radius.md,
      padding: Spacing.lg,
    },
    name:{
      fontSize: FontSize.lg,
      fontWeight: "bold",
    },
    companyName:{
      fontSize: FontSize.sm,
      color: Colors.muted,
    },
    initials:{
      fontSize: FontSize.lg,
      fontWeight: "bold",
      color: Colors.primary
    }
})