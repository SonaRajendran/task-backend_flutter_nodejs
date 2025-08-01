import 'package:flutter/material.dart';
import 'package:task_manager/screens/create_task_screen.dart';
import 'package:task_manager/screens/register_screen.dart';
import 'package:task_manager/screens/task_list_screen.dart';
import 'screens/login_screen.dart';

void main() {
  runApp(TaskManagerApp());
}

class TaskManagerApp extends StatelessWidget {
  const TaskManagerApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Smart Medical App',
      debugShowCheckedModeBanner: false,
      initialRoute: '/', // This is the first screen
      routes: {
        '/': (context) => const LoginScreen(),
        '/register': (context) => const RegisterScreen(),
        '/task_list': (context) => const TaskListScreen(),
        '/create_task': (context) => const CreateTaskScreen(),
      },
    );
  }
}
