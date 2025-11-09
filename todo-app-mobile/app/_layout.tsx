import { TodoProvider } from '@/context/TodoContext'
import { Slot } from 'expo-router'
import React from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

const RootLayout = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TodoProvider>
        <Slot />
      </TodoProvider>
    </GestureHandlerRootView>
  )
}

export default RootLayout