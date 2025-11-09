import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import React from 'react'

const TodosLayout = () => {
  return (
    <Tabs screenOptions={{ 
      headerShown: true,
        headerStyle: {
          backgroundColor: '#007BFF', 
        },
        headerTintColor: '#fff', 
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        tabBarActiveTintColor: '#007BFF', 
        tabBarInactiveTintColor: '#888',
    }}>
      <Tabs.Screen
        name='list-todos/index'
        options={{
          title: 'Lista de todos',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="list-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name='create-todo/index'
        options={{
          title: 'Nuevo Todo',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="document-text-outline" color={color} />,
        }}
      />
    </Tabs>

  )
}

export default TodosLayout