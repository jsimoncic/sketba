import { StyleSheet, ImageBackground, Dimensions, ScrollView, View, Text, TouchableOpacity, Icon } from 'react-native'
import React from 'react'
const mapca = require("@/assets/images/mapca.png")

const { width, height } = Dimensions.get("window");

const app = () => {
  return (
    <View>
      
    <ScrollView
      horizontal
      style={{ height }} // Set height to screen height
    >
      <ScrollView>
        <ImageBackground style={styles.image} source={mapca} />
      </ScrollView>
    </ScrollView>
    </View>
  )
}

export default app

const styles = StyleSheet.create({
  image: {
    width: width * 2.5,
    height: height *  2,
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "black",
    borderRadius: 20,
    height: 60,
    paddingHorizontal: 20,
  },
});