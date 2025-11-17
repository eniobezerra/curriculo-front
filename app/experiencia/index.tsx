import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Experiencias() {
  return (
    <SafeAreaView edges={["top", "bottom"]} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        style={styles.scrollView}
      >
        <Text style={styles.title}>Experiências</Text>
        <Text style={styles.subtitle}>
          Formação acadêmica e trajetória profissional.
        </Text>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Acadêmica</Text>
          </View>

          <View style={[styles.card, { marginBottom: 24 }]}>
            <Text style={styles.cardTitle}>
              Universidade Católica de Pernambuco - UNICAP
            </Text>
            <Text style={styles.cardSubtitle}>
              Sistemas para Internet — Tecnólogo
            </Text>
            <View style={styles.list}>
              <Text style={styles.listItem}>• 4º período (2025.1)</Text>
              <Text style={styles.listItem}>
                • Desenvolvimento mobile e web
              </Text>
              <Text style={styles.listItem}>
                • Projetos Integradores voltados a soluções práticas e impacto
                social
              </Text>
            </View>
          </View>

          <View style={[styles.card, { marginBottom: 24 }]}>
            <Text style={styles.cardTitle}>
              Universidade Católica de Pernambuco - UNICAP
            </Text>

            <Text style={styles.cardSubtitle}>
              Tecnólogo em jogos digitais 2017
            </Text>
            <View style={styles.list}>
              <Text style={styles.listItem}>
                • Desenvolvimento de jogos 3D e 2D
              </Text>
              <Text style={styles.listItem}>
                • Projetos interdisciplinares com foco em multiplos segmentos de
                mercado
              </Text>
            </View>
          </View>
        </View>

        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Profissional</Text>
          </View>

          <View style={[styles.card, { marginBottom: 24 }]}>
            <Text style={[styles.text, { marginTop: 12 }]}>
              Trabalho com manutenção de câmeras , catracas de acesso ,
              impressoras laser
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#333333",
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 24,
    lineHeight: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  icon: {
    fontSize: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffffff",
  },
  card: {
    backgroundColor: "#f9fafb",
    borderRadius: 16,
    padding: 24,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
  cardSubtitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
    marginTop: 4,
  },
  list: {
    marginTop: 12,
  },
  listItem: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
    marginBottom: 6,
  },
  sectionSubtitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  checkItem: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
    marginBottom: 8,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  checkmark: {
    color: "#10b981",
    marginRight: 8,
    fontWeight: "bold",
  },
  text: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
  },
});
