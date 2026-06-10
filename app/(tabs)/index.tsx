import Clima from "@/components/clima";
import EventoItem from "../../components/evento-item";
import { useRouter } from "expo-router";
import { Plus } from "lucide-react-native";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { fileURLToPathBuffer } from "url";

export default function HomeScreen() {
  return (

    <SafeAreaView> style={styles.container}>
        <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.7}
        onPress={onPress}
      >
        <Plus size={24} color='white' />
      </TouchableOpacity>
      <Clima />
      <Text style={styles.titulo}>Próximos eventos</Text>

      <View style={styles.container}>
        <EventoItem />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginLeft: 8,
    marginRight: 8,
    flex: 1,
    backgroundColor: #fff;

  },
  titulo{
    marginTop: 40,
    fontSize: 32,
    fontWeight: 700,
  },
  fab: {
    position: "absolute",
    widht: 56,
    height: 56,
    alingItems: "center",
    justifyContent: "center",
    right: 20,
    bottom: 20,
    backgroundColor: #007AFF,
    borderRadius: 28,
    elevation: 8,
    shadowColor: #000,
    shadowOffset: { width 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});