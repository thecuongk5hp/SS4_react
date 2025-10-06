import TodoItem from "@/components/TodoItem";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Job = {
  id: number;
  name: string;
};

export default function Bai6() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [input, setInput] = useState("");

  const addJob = () => {
    if (input.trim() === "") return;
    const newJob: Job = {
      id: Date.now(),
      name: input,
    };
    setJobs([...jobs, newJob]);
    setInput("");
  };

  const deleteJob = (id: number) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ứng dụng Ghi chú</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Nhập ghi chú..."
        />
        <TouchableOpacity style={styles.button} onPress={addJob}>
          <Text style={styles.buttonText}>Thêm</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <TodoItem job={item} onDelete={deleteJob} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
  },
  button: {
    marginLeft: 10,
    backgroundColor: "#007bff",
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRadius: 6,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
