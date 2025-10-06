import { Lightbulb, LightbulbOff } from "lucide-react-native";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Bai3() {
  const [status, setStatus] = useState<boolean>(false);
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <View>
        {status ? (
          <Lightbulb color="yellow" size={120} />
        ) : (
          <LightbulbOff color="gray" size={120} />
        )}
      </View>

      <TouchableOpacity
        style={{
          marginTop: 20,
          backgroundColor: status ? "yellow" : "gray",
          paddingVertical: 12,
          paddingHorizontal: 24,
          borderRadius: 8,
        }}
        onPress={() => setStatus(!status)}
      >
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>
          {status ? "Tắt Đèn" : "Bật Đèn"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
