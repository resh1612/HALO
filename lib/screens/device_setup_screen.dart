import 'package:flutter/material.dart';

class DeviceSetupScreen extends StatelessWidget {
  DeviceSetupScreen({super.key});

  final ssidController = TextEditingController();
  final passController = TextEditingController();

  void connectDevice() {
    print("Connecting to HALO device...");
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Device Setup")),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            const Text("Connect HALO Device (Demo)"),
            TextField(
              controller: ssidController,
              decoration: const InputDecoration(labelText: "Wi-Fi Name"),
            ),
            TextField(
              controller: passController,
              decoration: const InputDecoration(labelText: "Wi-Fi Password"),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: connectDevice,
              child: const Text("Send to Device"),
            )
          ],
        ),
      ),
    );
  }
}