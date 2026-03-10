import { StyleSheet, Image, View, Text, Pressable } from "react-native";
import React from "react";
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={styles.homeCantainer}>
      <Image
        source={require("../assets/images/quiz.png")}
        style={styles.QuizImg}
      />

      <Pressable
        style={styles.startBtn}
        onPress={() => router.push("/Screens/categories")}
      >
        <Text style={styles.startText}>START</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  homeCantainer: {
    flex: 1,
    backgroundColor: "#4083cbff",
    justifyContent: "center",
    alignItems: "center",
  },

  QuizImg: {
    width: "100%",
    height: 450,
    resizeMode: "contain",
  },

  startBtn: {
    backgroundColor: "#fff",
    borderRadius: 25,
    marginTop: 160,
    width: 250,
    height: 70,
    justifyContent: "center",
    alignItems: "center",
  },

  startText: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#000",
    letterSpacing: 1,
  },
});
