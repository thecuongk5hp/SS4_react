import UserInfoCard from "@/components/UserInfoCard";
import React from "react";
import { Text, View } from "react-native";

export default function Bai1() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginBottom: 12,
          textAlign: "center",
        }}
      >
        Danh sách người dùng
      </Text>

      <View style={{ gap: 12 }}>
        <UserInfoCard
          name="Trần Văn An"
          avatarUrl="https://i.pravatar.cc/300"
          email="tran.an@example.com"
        />
        <UserInfoCard
          name="Lý Thị Bình"
          avatarUrl="https://i.pravatar.cc/301"
          email="ly.binh@example.com"
        />
      </View>
    </View>
  );
}
