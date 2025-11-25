import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getReminders } from "@/services/reminderService";
import ReminderListItem from "@/components/reminder-list";
import { SafeAreaView } from "react-native-safe-area-context";
import { Entypo } from "@expo/vector-icons";
import { Link } from "expo-router";

const HomeScreen = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["reminders"],
    queryFn: () => getReminders(),
  });

  if (isLoading) {
    return <ActivityIndicator size="large" style={{ marginTop: 20 }} />;
  }

  if (error) {
    return (
      <Text style={{ marginTop: 20, fontWeight: "bold", alignSelf: "center" }}>
        {error.message}
      </Text>
    );
  }

  return (
    <SafeAreaView style={{ marginHorizontal: 20, flex: 1 }}>
      <FlatList
        data={data}
        renderItem={({ item }) => <ReminderListItem reminderItem={item} />}
        ListHeaderComponent={
          <Text
            style={{
              fontSize: 27,
              fontWeight: "bold",
              letterSpacing: 0.5,
              color: "#FF8C00",
              marginBottom: 15,
              marginTop: 25,
            }}
          >
            Reminders
          </Text>
        }
        showsVerticalScrollIndicator={false}
      />

      <Link href={"CreateUpdateReminder" as any} asChild>
        <Pressable
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 5,
            marginTop: 10,
          }}
        >
          <Entypo name="circle-with-plus" size={24} color="#FF8C00" />
          <Text style={{ fontWeight: "600", color: "#FF8C00", fontSize: 16 }}>
            New reminder
          </Text>
        </Pressable>
      </Link>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
