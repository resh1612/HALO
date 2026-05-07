import 'package:flutter/material.dart';
import 'screens/login_screen.dart';

void main() {
  runApp(const HaloApp());
}

class HaloApp extends StatelessWidget {
  const HaloApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: "HALO App",
      home: LoginScreen(),
    );
  }
}