import { StyleSheet, ImageBackground, Dimensions, ScrollView } from 'react-native'
import React from 'react'
const mapca = require("@/assets/images/mapca.png")

const { width, height } = Dimensions.get("window");

const app = () => {
  return (
    <ScrollView
      horizontal
      style={{ height }} // Set height to screen height
    >
      <ScrollView
        contentContainerStyle={styles.contentContainer}
      >
        <ImageBackground style={styles.image} source={mapca} />
      </ScrollView>
    </ScrollView>
  )
}

export default app

const styles = StyleSheet.create({
  contentContainer: {
  },
  image: {
    width: width * 2.5,
    height: height * 2,
  },
})