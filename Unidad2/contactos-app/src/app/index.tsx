import { getUsers } from "@/api/user";
import ContactCard from "@/components/ContactCard";
import InfoRow from "@/components/InfoRow";
import { Colors, Spacing } from "@/constants/theme";
import { IUser } from "@/types/user";
import { useEffect, useState } from "react";
import { Text, View, StyleSheet, FlatList, ActivityIndicator } from "react-native";

export default function Index() {
  const [users, setUsers] = useState<IUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try{

        const data = await getUsers();
        setUsers(data);
      }catch(error){
        setError("Error al carar los usuarios");
      }finally{
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  if (loading) {
    return (
      <View >
        <ActivityIndicator size="large" />
        <Text>Cargando precios...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View>
        <Text>{error}</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <View>
      <Text>Contactos</Text>
      <Text>{loading === false && error === ""   &&  users.length}</Text>
      </View>
      <FlatList data={users}
        renderItem={({ item }) => (

          // <InfoRow icon="mail-outline" text={item.email} />
          <ContactCard user={item} />
        )}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}>
      </FlatList>
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.background,
    padding: Spacing.md
  },
});
