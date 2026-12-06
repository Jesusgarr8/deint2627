import { getUsers } from "@/api/user";
import ContactCard from "@/components/ContactCard";
import InfoRow from "@/components/InfoRow";
import { Colors, FontSize, Spacing } from "@/constants/theme";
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
        <Text style={styles.loading}>Cargando precios...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <View style={styles.header}>
      <Text style={styles.title}>Contactos</Text>
      <Text>{loading === false && error === ""   &&  users.length} contactos</Text>
      </View>

      <FlatList data={users}
        renderItem={({ item }) => ( 
          <ContactCard user={item} />
        )}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
        contentContainerStyle={{ paddingBottom: Spacing.xl }}>
      </FlatList>
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: Colors.background,
    padding: Spacing.md
  },
  title:{
    fontSize: FontSize.title,
    fontWeight: "bold",
    color: Colors.text,
  },
  count:{
    fontSize: FontSize.sm,
    color: Colors.muted,
  },
  header:{
    alignItems: "flex-start",
    justifyContent: "flex-start",
    margin: Spacing.md,
  },
  error:{
    color: Colors.error,
  },
  loading:{
    color: Colors.primary,
  }
});
