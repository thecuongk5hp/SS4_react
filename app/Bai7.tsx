import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Bai7() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const [success, setSuccess] = useState(false);

  const validateField = (field: string, value: string) => {
    let message = "";
    switch (field) {
      case "fullName":
        if (!value.trim()) {
          message = "Họ và tên không được bỏ trống";
        }
        break;
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) {
          message = "Email không được bỏ trống";
        } else if (!emailRegex.test(value)) {
          message = "Email không đúng định dạng";
        }
        break;
      case "password":
        if (!value.trim()) {
          message = "Mật khẩu không được bỏ trống";
        } else if (value.length < 6) {
          message = "Mật khẩu phải có ít nhất 6 ký tự";
        }
        break;
      case "confirmPassword":
        if (!value.trim()) {
          message = "Vui lòng nhập lại mật khẩu";
        } else if (value !== form.password) {
          message = "Mật khẩu không khớp";
        }
        break;
    }
    setErrors((prev) => ({ ...prev, [field]: message }));
  };

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const submit = () => {
    Object.keys(form).forEach((field) =>
      validateField(field, (form as any)[field])
    );

    const hasError = Object.values(errors).some((err) => err && err.length > 0);
    const hasEmpty = Object.values(form).some((val) => !val);

    if (!hasError && !hasEmpty) {
      setSuccess(true);
    } else {
      setSuccess(false);
    }
  };

  const isFormValid =
    Object.values(errors).every((e) => !e) &&
    Object.values(form).every((v) => v.trim() !== "");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tạo tài khoản</Text>

      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, errors.fullName && styles.inputError]}
          placeholder="Họ và tên"
          value={form.fullName}
          onChangeText={(val) => handleChange("fullName", val)}
          onBlur={() => validateField("fullName", form.fullName)}
        />
        {errors.fullName && (
          <Text style={styles.errorText}>{errors.fullName}</Text>
        )}
      </View>

      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, errors.email && styles.inputError]}
          placeholder="Email"
          value={form.email}
          onChangeText={(val) => handleChange("email", val)}
          onBlur={() => validateField("email", form.email)}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
      </View>

      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, errors.password && styles.inputError]}
          placeholder="Mật khẩu"
          secureTextEntry
          value={form.password}
          onChangeText={(val) => handleChange("password", val)}
          onBlur={() => validateField("password", form.password)}
        />
        {errors.password && (
          <Text style={styles.errorText}>{errors.password}</Text>
        )}
      </View>

      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, errors.confirmPassword && styles.inputError]}
          placeholder="Xác nhận mật khẩu"
          secureTextEntry
          value={form.confirmPassword}
          onChangeText={(val) => handleChange("confirmPassword", val)}
          onBlur={() => validateField("confirmPassword", form.confirmPassword)}
        />
        {errors.confirmPassword && (
          <Text style={styles.errorText}>{errors.confirmPassword}</Text>
        )}
      </View>

      <TouchableOpacity
        style={[styles.button, success && styles.buttonDisabled]}
        onPress={submit}
        disabled={success}
      >
        <Text style={styles.buttonText}>ĐĂNG KÝ</Text>
      </TouchableOpacity>

      {success && (
        <View style={styles.successBox}>
          <Text style={styles.successText}>Đăng kí thành công!</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f8f8f8",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  inputWrapper: { marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
  },
  inputError: { borderColor: "red" },
  errorText: { color: "red", fontSize: 13, marginTop: 6 },
  button: {
    backgroundColor: "#007bff",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  buttonDisabled: {
    backgroundColor: "#9ad0ff",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  successBox: { marginTop: 16, alignItems: "center" },
  successText: { color: "green", fontSize: 16, fontWeight: "600" },
});
