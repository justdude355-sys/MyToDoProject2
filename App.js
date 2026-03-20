import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');

  const addTask = () => {
    if (text.trim() === '') return;
    setTasks([...tasks, { id: Date.now().toString(), text }]);
    setText('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id) => {
    const task = tasks.find(t => t.id === id);
    Alert.prompt(
      'Редактировать задачу',
      '',
      [
        {
          text: 'Отмена',
          style: 'cancel'
        },
        {
          text: 'Сохранить',
          onPress: (newText) => {
            setTasks(tasks.map(t => t.id === id ? { ...t, text: newText } : t));
          }
        }
      ],
      'plain-text',
      task.text
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ToDo</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Новая задача"
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskRow}>
            <Text style={styles.taskText}>{item.text}</Text>
            <View style={styles.buttons}>
              <TouchableOpacity onPress={() => editTask(item.id)}>
                <Text style={styles.edit}>✎</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteTask(item.id)}>
                <Text style={styles.delete}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFE6DE',
    paddingTop: 50,
    paddingHorizontal: 20
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#DD3A44',
    marginBottom: 20,
    alignSelf: 'center'
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 20
  },
  input: {
    flex: 1,
    borderColor: '#DD3A44',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
    backgroundColor: '#fff'
  },
  addButton: {
    marginLeft: 10,
    backgroundColor: '#DD3A44',
    borderRadius: 8,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center'
  },
  addButtonText: {
    color: '#EFE6DE',
    fontSize: 24,
    fontWeight: 'bold'
  },
  taskRow: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },
  taskText: {
    flex: 1,
    fontSize: 16,
    color: '#333'
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  edit: {
    fontSize: 18,
    color: '#DD3A44',
    marginRight: 10
  },
  delete: {
    fontSize: 18,
    color: '#DD3A44'
  }
});