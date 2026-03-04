import { StyleSheet, Tabs, Icon } from 'react-native'
import React from 'react'
import { Stack, NativeTabs } from 'expo-router'

const RootLayout = () => {
  return (
    <Tabs screenOptions = {{headerShown: false}}>
      <Icon sf={{ default: "house", selected: "house.fill" }} drawable="custom_home_drawable" />
    </Tabs>
    
  )
}

export default RootLayout

const styles = StyleSheet.create({})