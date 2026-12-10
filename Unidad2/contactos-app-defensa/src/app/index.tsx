import { getTodos, getUsers } from "@/api/user";
import ContactCard from "@/components/ContactCard";
import { Colors, FontSize, Spacing } from "@/constants/theme";
import { ITodos } from "@/types/todos";
import { IUser } from "@/types/user";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useEffect, useState } from "react";
import { Text, View, StyleSheet, FlatList, ActivityIndicator } from "react-native";

export default function Index() {
  const [users, setUsers] = useState<IUser[]>([]);
  const [todos, setTodos] = useState<ITodos[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingTodos, setLoadingTodos] = useState(true);
  const [error, setError] = useState("");
  const [errorTodos, setErrorTodos] = useState("");
  const [sort, setSort]= useState(false);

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

  useEffect(() => {
    const loadTodos = async () => {
      try{

        const dataTodos = await getTodos();
        setTodos(dataTodos);
      }catch(error){
        setErrorTodos("Error al cargar las tareas");
      }finally{
        setLoadingTodos(false);
      }
    };
    loadTodos();
  }, []);

  if (loading ||  loadingTodos) {
    return (
      <View >
        <ActivityIndicator size="large" />
        <Text style={styles.loading}>Cargando contactos...</Text>
      </View>
    );
  }

  if (error || errorTodos) {
    return (
      <View>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  
 const onPressFlecha  = () => {
    setSort(!sort);
 }

const sortedContacts = sort === true ? [...users].sort((a, b) =>  a.name.localeCompare(b.name)) : users;
let totalTareas = 0;
todos.forEach((a) => a.id && !a.completed);{
  totalTareas++;
}
sortedContacts.forEach((a) => a.numTareas = totalTareas)


  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.viewFecha}>
      <Text style={styles.title}>Contactos</Text>
      <Ionicons name="swap-vertical-outline"style={[sort ? styles.flechaActive : styles.flechaInactive, styles.flecha]} onPress={onPressFlecha} />
        </View>
      <Text>{loading === false && error === ""   &&  users.length} contactos</Text>
      </View>

      <FlatList data={sortedContacts}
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
    margin: Spacing.md,
    marginTop: Spacing.xl
  },
  error:{
    color: Colors.error,
  },
  loading:{
    color: Colors.primary,
  },
  viewFecha:{
    flexDirection: "row",
    gap: Spacing.lg,
    justifyContent: "space-around",
  },
  flecha:{
    fontSize: FontSize.title
  },
  flechaActive:{
    color: Colors.primary
  },
  flechaInactive:{
    color: Colors.muted
  }
});
