import ProductItem from "@/components/ProductItem";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Bai8() {
  const [cart, setCart] = useState(0);
  const products = [
    { name: "iPhone", price: "30 triệu" },
    { name: "Samsung", price: "25 triệu" },
    { name: "MacBook", price: "26 triệu" },
  ];

  const addToCart = () => {
    setCart(cart + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.counter}>Số mặt hàng trong giỏ: {cart}</Text>

      {products.map((product, index) => (
        <ProductItem key={index} product={product} addToCart={addToCart} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  counter: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
