import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type TodoItem = {
  id: string;
  text: string;
  done: boolean;
  completedAt: number | null;
};

export default function App() {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState<TodoItem[]>([]);

  const addTodo = () => {
    const value = text.trim();
    if (!value) return;
    const newTodo: TodoItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      text: value,
      done: false,
      completedAt: null,
    };
    setTodos((prev) => [newTodo, ...prev]);
    setText('');
  };

  const toggleDone = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              done: !todo.done,
              completedAt: todo.done ? null : Date.now(),
            }
          : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}> Todo List</Text>

        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Type a task"
          style={styles.input}
          returnKeyType="done"
          onSubmitEditing={addTodo}
        />

        <View style={styles.buttonWrap}>
          <Button title="Add" onPress={addTodo} />
        </View>

        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={[styles.itemText, item.done && styles.itemTextDone]}>
                {item.text}
              </Text>
              {item.done && item.completedAt ? (
                <Text style={styles.completedAtText}>
                  Completed: {new Date(item.completedAt).toLocaleString()}
                </Text>
              ) : null}
              <View style={styles.actions}>
                <Pressable
                  onPress={() => toggleDone(item.id)}
                  style={({ pressed }) => [
                    styles.actionButton,
                    styles.doneButton,
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <Text style={styles.actionButtonText}>
                    {item.done ? 'Undo' : 'Done'}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => deleteTodo(item.id)}
                  style={({ pressed }) => [
                    styles.actionButton,
                    styles.deleteButton,
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <Text style={styles.actionButtonText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No tasks yet. Add your first todo.</Text>
          }
        />
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f4f4',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cfcfcf',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  buttonWrap: {
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
  item: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  itemText: {
    fontSize: 16,
    marginBottom: 10,
  },
  itemTextDone: {
    textDecorationLine: 'line-through',
    color: '#7f7f7f',
  },
  completedAtText: {
    fontSize: 12,
    color: '#4f4f4f',
    marginBottom: 10,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  doneButton: {
    backgroundColor: '#2f8f46',
  },
  deleteButton: {
    backgroundColor: '#b83b3b',
  },
  actionButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  emptyText: {
    color: '#666666',
    textAlign: 'center',
    marginTop: 12,
  },
});
