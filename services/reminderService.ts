import { InsertReminder, UpdateReminder } from "@/types/reminder.type";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL;
export const getReminders = async () => {
  try {
    const response = await fetch(`${BASE_URL}/reminders`);

    if (!response.ok) {
      throw new Error("Failed to get reminders");
    }

    return response.json();
  } catch (error) {
    console.error(error);
  }
};

export const getReminder = async (id: number) => {
  try {
    const response = await fetch(`${BASE_URL}/reminders/${id}`);

    if (!response.ok) {
      throw new Error("Failed to get reminder");
    }

    return response.json();
  } catch (error) {
    console.error(error);
  }
};

export const completeReminder = async (id: number, isCompleted: boolean) => {
  try {
    const response = await fetch(`${BASE_URL}/reminders/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed: !isCompleted }),
    });

    if (!response.ok) {
      console.log(response);
      throw new Error("Failed to update reminder");
    }

    return response.json();
  } catch (error) {
    console.error(error);
  }
};

export const createReminder = async (newReminder: InsertReminder) => {
  const response = await fetch(`${BASE_URL}/reminders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newReminder),
  });

  if (!response.ok) {
    console.log(response);
    throw new Error("Failed to create a reminder");
  }

  return response.json();
};

export const updateReminder = async (
  id: number,
  updatedReminder: UpdateReminder
) => {
  const response = await fetch(`${BASE_URL}/reminders/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedReminder),
  });

  if (!response.ok) {
    console.log(response);
    throw new Error("Failed to update a reminder");
  }

  return response.json();
};

export const deleteReminder = async (id: number) => {
  console.log("🗑️ Deleting reminder:", id);
  
  const response = await fetch(`${BASE_URL}/reminders/${id}`, {
    method: "DELETE",
  });

  console.log("Response status:", response.status);
  console.log("Response ok:", response.ok);

  if (!response.ok) {
    const errorData = await response.json();
    console.log("Error response:", errorData);
    throw new Error(errorData.message || "Failed to delete a reminder");
  }

  const data = await response.json();
  console.log("Delete response:", data);
  return data;
};