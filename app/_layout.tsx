// app/_layout.tsx (atualizado — 4 abas)
import { MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: "#272727ff",
        },
        headerTintColor: "#FFF",
        headerTitleAlign: "center",
        tabBarActiveTintColor: "#4144f1ff",
        tabBarInactiveTintColor: "#94a3b8",
        tabBarStyle: {
          backgroundColor: "#272727ff",
          borderTopWidth: 0,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: "500", marginBottom: 2 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="sobre/index"
        options={{
          title: "Sobre",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="person-4" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="experiencia/index"
        options={{
          title: "Experiência",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons
              name="home-repair-service"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="projetos/index"
        options={{
          title: "Projetos",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="code" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="funcionalidadeExtra/index"
        options={{
          title: "GitHub",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="book" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
