import CurrencyInput from "@/components/CurrencyInput";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Bai5() {
  const [vnd, setVnd] = useState("");
  const [usd, setUsd] = useState("");
  const rate = 25000;

  const handleVndChange = (value: string) => {
    setVnd(value);
    const number = parseFloat(value);
    if (!isNaN(number)) {
      setUsd((number / rate).toFixed(2));
    } else {
      setUsd("");
    }
  };

  const handleUsdChange = (value: string) => {
    setUsd(value);
    const number = parseFloat(value);
    if (!isNaN(number)) {
      setVnd((number * rate).toFixed(0));
    } else {
      setVnd("");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chuyển đổi tiền tệ</Text>

      <CurrencyInput
        label="Số tiền (VND)"
        value={vnd}
        onChange={handleVndChange}
        placeholder="Nhập số tiền VND"
      />

      <CurrencyInput
        label="Số tiền (USD)"
        value={usd}
        onChange={handleUsdChange}
        placeholder="Nhập số tiền USD"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 30,
  },
});
