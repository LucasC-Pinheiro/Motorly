import "../../global.css"
import React from "react"

import { StatusBar, View, Text } from "react-native"
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context'

import { Slot } from "expo-router"
import { Stack } from "expo-router"

import { AuthProvider } from "../context/authContext"
import { LinearGradient } from "expo-linear-gradient"



export default function RootLayout() {
  return (
    <>

    <StatusBar 
      barStyle="light-content"
      translucent={true}
      backgroundColor="transparent"
    />

    <SafeAreaProvider>
      <AuthProvider>

      <Stack screenOptions={{
        headerTransparent: true,
        // Header customizado: SafeAreaView transparente (respeita notch) e faixa azul abaixo
        header: () => (
          <SafeAreaView edges={["top"]} style={{ backgroundColor: 'transparent' }}>

            <LinearGradient
              colors={["#1e3a8a", "#0404e2"]}
              start={[0, 0]}
              end={[1, 0]}
              style={{
                height: 50,
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%'
              }}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>
                CarExplorer
              </Text>
            </LinearGradient>
            <View style={{
              height: 28,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'transparent'
            }}>
            </View>
          </SafeAreaView>
        ),
      }}>
        <Slot />
      </Stack>
      </AuthProvider>
    </SafeAreaProvider>
    </>
  )
}
