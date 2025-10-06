import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Job = {
  id: number;
  name: string;
};

type Props = {
  job: Job;
  onDelete: (id: number) => void;
};

export default function TodoItem({ job, onDelete }: Props) {
  return (
    <View style={styles.item}>
      <Text style={styles.text}>{job.name}</Text>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(job.id)}
      >
        <Text style={styles.deleteText}>Xóa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 6,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  text: {
    fontSize: 16,
  },
  deleteButton: {
    backgroundColor: "#dc3545",
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  deleteText: {
    color: "#fff",
    fontWeight: "600",
  },
});
