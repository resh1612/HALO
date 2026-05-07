import 'package:flutter/material.dart';
import 'home_screen.dart';

class UserInfoScreen extends StatelessWidget {
  UserInfoScreen({super.key});

  final nameController = TextEditingController();

  void goToHome(BuildContext context) {
    Navigator.pushReplacement(
      context,
      MaterialPageRoute(builder: (_) => HomeScreen()),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("User Info")),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            TextField(
              controller: nameController,
              decoration: const InputDecoration(labelText: "Name"),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: () => goToHome(context),
              child: const Text("Continue"),
            )
          ],
        ),
      ),
    );
  }
}