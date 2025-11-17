import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <View>
        <View style={styles.avatarContainer}>
          <Text style={styles.nameText}>Enio Ramos Bezerra</Text>
          <Text style={styles.roleText}>
            Dev Full-Stack e Técnico de informática
          </Text>
        </View>
      </View>

      <View style={styles.aboutContainer}>
        <Text style={styles.sectionTitle}>Um pouco sobre mim</Text>
        <Text style={styles.aboutText}>
          Olá seja bem vindo ao meu portifólio. Me chamo Enio Ramos Bezerra,
          tenho 64 anos, atualmente estou cursando Sistemas para Internet na
          Universidade Católica de Pernambuco(UNICAP) e cursei Jogos Digitais
          também na Universidade Católica de Pernambuco em 2017.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#333333",
    paddingTop: 48,
  },
  avatarContainer: {
    width: "100%",
    height: 112,
    backgroundColor: "#3817ceff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  nameText: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#ffffffff",
    textAlign: "center",
  },
  roleText: {
    fontSize: 18,
    color: "#ffffffff",
    marginTop: 8,
    textAlign: "center",
  },
  aboutContainer: {
    marginTop: 8,
    paddingVertical: 24,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 24,
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#fff",
  },
});
