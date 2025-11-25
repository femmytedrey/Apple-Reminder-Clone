import {
  ActivityIndicator,
  Alert,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React, { useEffect, useLayoutEffect, useState } from "react";
import {
  router,
  Stack,
  useLocalSearchParams,
  useNavigation,
} from "expo-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  createReminder,
  deleteReminder,
  getReminder,
  updateReminder,
} from "@/services/reminderService";
import { InsertReminder } from "@/types/reminder.type";
import { queryClient } from "@/lib/utils";

const CreateUpdateReminder = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const reminderId = parseInt(id);
  const [reminder, setReminder] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const navigation = useNavigation();

  const { data, isLoading, error } = useQuery({
    queryKey: ["reminders", reminderId],
    queryFn: () => getReminder(reminderId),
    enabled: !!reminderId,
  });

  const { mutate: saveReminder, isPending } = useMutation({
    mutationFn: () => {
      let newReminder: InsertReminder = {
        reminder,
        userId: 1,
      };

      if (notes) {
        newReminder.notes = notes;
      }
      return createReminder(newReminder);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reminders"] });
      router.back();
    },
    onError: (error) => {
      Alert.alert("Error", error.message);
    },
  });

  const { mutate: updateData, isPending: isUpdating } = useMutation({
    mutationFn: () => {
      const newReminder = {
        reminder,
        notes: notes ? notes : null,
      };

      return updateReminder(reminderId, newReminder);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reminders"] });
      router.back();
    },
    onError: (error) => {
      Alert.alert("Error", error.message);
    },
  });

  const { mutate: deleteItem, isPending: isDeleting } = useMutation({
    mutationFn: () => deleteReminder(reminderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reminders"] });
      router.back();
    },
    onError: (error) => {
      Alert.alert("Error", error.message);
    },
  });

  const onDonePressed = () => {
    reminderId ? updateData() : saveReminder();
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Text
          style={{
            color: reminder.trim() && !isPending ? "#0E7AFE" : "#A0A0A0",
            fontSize: 16,
          }}
          onPress={
            reminder.trim() && !isPending ? () => onDonePressed() : undefined
          }
        >
          Done
        </Text>
      ),
    });
  }, [navigation, reminder, notes]);

  useEffect(() => {
    if (data) {
      setReminder(data.reminder);
      setNotes(data.notes);
    }
  }, [data]);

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
    <View style={{ flex: 1 }}>
      <View style={styles.inputBox}>
        <TextInput
          value={reminder}
          onChangeText={setReminder}
          placeholder="Title"
          multiline
          placeholderTextColor="lightgrey"
        />
        <View style={styles.divider} />
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Notes"
          multiline
          placeholderTextColor="lightgrey"
        />
      </View>
      {reminderId && (
        <Pressable onPress={() => deleteItem()} style={styles.inputBox}>
          <Text style={{ color: "crimson", textAlign: "center" }}>
            {isDeleting ? "Deleting..." : "Delete"}
          </Text>
        </Pressable>
      )}
    </View>
  );
};

export default CreateUpdateReminder;

const styles = StyleSheet.create({
  divider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "lightgrey",
  },
  inputBox: {
    backgroundColor: "white",
    marginHorizontal: 15,
    marginTop: 20,
    borderRadius: 10,
    padding: 10,
    gap: 10,
  },
});
