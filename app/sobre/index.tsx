import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Sobre() {
  const sections = [
    {
      title: "Tecnologias Utilizadas",
      items: [
        "React Native",
        "Expo",
        "React Native Paper como UI-Kit",
        "Api do GitHub",
      ],
    },
    {
      title: "Funcionalidade Extra",
      content: [
        "Integração com a API do GitHub",
        "Listar os meus repositórios ",
        "Se eu criar um repositório novo ele será aparecerá na tela",
      ],
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Sobre esse aplicativo</Text>
      <Text style={styles.subtitle}>
        Esse aplicativo foi feito na intenção de mostrar quem eu sou e no que eu
        posso fazer.
      </Text>

      {sections.map((section, i) => (
        <View key={i} style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          {section.items ? (
            <View>
              {section.items.map((item, j) => (
                <Text key={j} style={styles.listItem}>
                  • {item}
                </Text>
              ))}
            </View>
          ) : section.content ? (
            <View>
              {section.content.map((line, j) => (
                <Text key={j} style={styles.listItem}>
                  {line}
                </Text>
              ))}
            </View>
          ) : null}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#333333",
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
  sectionCard: {
    marginBottom: 24,
    backgroundColor: "#f5f5f5",
    borderRadius: 4,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },

  listItem: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 8,
    lineHeight: 18,
  },
  tipBox: {
    backgroundColor: "#e0f2fe",
    borderLeftWidth: 4,
    borderLeftColor: "#0ea5e9",
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    padding: 20,
    marginTop: 24,
  },
  tipTitle: {
    fontWeight: "600",
    color: "#0c4a6e",
  },
  tipText: {
    fontSize: 14,
    color: "#1f2937",
    marginTop: 4,
    lineHeight: 18,
  },
});
