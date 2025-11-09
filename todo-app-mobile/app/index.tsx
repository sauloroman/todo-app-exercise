import { Redirect } from 'expo-router'
import React from 'react'

const TodoApp = () => {
  return (
    <Redirect href={'/list-todos'} />
  )
}

export default TodoApp