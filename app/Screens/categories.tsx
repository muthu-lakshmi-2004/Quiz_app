import { StyleSheet, Image, View, Pressable } from 'react-native'
import React from 'react'
import { router } from 'expo-router'

const categories = () => {
  return (
      <View style={styles.homeCantainer}>
            <Image
              source={require("../../assets/images/categories.png")}
              style={styles.QuizImg}
            />
            <View style={styles.categoriesCantainer}>
  <Pressable onPress={() => router.push("Screens/Question?category=html")}>
              <Image
              source={require("../../assets/images/html.png")}
              style={styles.htmlImg}
              />
              </Pressable>
  <Pressable onPress={() => router.push("Screens/Question?category=css")}>
              <Image
              source={require("../../assets/images/css.png")}
              style={styles.htmlImg}
              />
              </Pressable>
            </View>
            <View style={styles.categoriesCantainer}>
  <Pressable onPress={() => router.push("Screens/Question?category=javascript")}>
              <Image
              source={require("../../assets/images/javascript.png")}
              style={styles.htmlImg}
              /></Pressable>

  <Pressable onPress={() => router.push("Screens/Question?category=react")}>
              <Image
              source={require("../../assets/images/react.png")}
              style={styles.htmlImg}
              />
               </Pressable>
            </View>
           
    
      </View>
    
  )
}

export default categories

const styles = StyleSheet.create({
 homeCantainer: {
    flex:1,
    alignItems:"center",
    backgroundColor:"#4083cbff",
    
  },
  QuizImg:{
    width:"100%",
    height:300,
    marginTop:90,
    backgroundColor:"#4083cbff"
  },
  htmlImg:{
    width: 170,
    height:170,
    backgroundColor:"#176cebff",
    borderRadius:18,

  },
  categoriesCantainer:{
    flexDirection:"row",
    gap:60,
    marginTop:70,
    
  }

 
})