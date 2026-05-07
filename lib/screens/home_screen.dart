import 'dart:async';
import 'dart:math';
import 'package:flutter/material.dart';
import 'device_setup_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  double temperature = 36.5;
  String status = "Safe";

  @override
  void initState() {
    super.initState();
    startSimulation();
  }

  void startSimulation() {
    Timer.periodic(const Duration(seconds: 2), (timer) {
      setState(() {
        temperature = 36 + Random().nextDouble() * 5;

        if (temperature < 37.5) {
          status = "Safe";
        } else if (temperature < 39) {
          status = "Warning";
        } else {
          status = "Critical";
          showAlert(); // trigger alert
        }
      });
    });
  }

  Color getColor() {
    if (status == "Safe") return Colors.green;
    if (status == "Warning") return Colors.orange;
    return Colors.red;
  }

  void showAlert() {
    Future.delayed(Duration.zero, () {
      showDialog(
        context: context,
        builder: (_) => AlertDialog(
          title: const Text("⚠️ Heat Alert"),
          content: const Text("Critical temperature detected!"),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: const Text("OK"),
            )
          ],
        ),
      );
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("HALO Dashboard")),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            Text(
              "${temperature.toStringAsFixed(1)} °C",
              style: const TextStyle(fontSize: 40),
            ),
            const SizedBox(height: 10),
            Text(
              status,
              style: TextStyle(fontSize: 25, color: getColor()),
            ),
            const SizedBox(height: 30),
            ElevatedButton(
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(
                      builder: (_) => DeviceSetupScreen()),
                );
              },
              child: const Text("Connect Device"),
            )
          ],
        ),
      ),
    );
  }
}