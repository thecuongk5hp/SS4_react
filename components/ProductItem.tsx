import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Product = {
  name: string;
  price: string;
};

type Props = {
  product: Product;
  addToCart: () => void;
};

export default function ProductItem({ product, addToCart }: Props) {
  return (
    <View style={styles.product}>
      <Text>
        {product.name} - {product.price}
      </Text>
      <TouchableOpacity style={styles.button} onPress={addToCart}>
        <Text style={styles.buttonText}>Thêm vào giỏ</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  product: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
