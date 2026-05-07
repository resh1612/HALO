import 'package:flutter/material.dart';
import 'otp_screen.dart';

class LoginScreen extends StatelessWidget {
  LoginScreen({super.key});

  final TextEditingController phoneController = TextEditingController();

  void sendOTP(BuildContext context) {
    if (phoneController.text.length == 10) {
      Navigator.push(
        context,
        MaterialPageRoute(
          builder: (_) => OTPScreen(phone: phoneController.text),
        ),
      );
    } else {
      print("Invalid phone number");
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Login")),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            TextField(
              controller: phoneController,
              keyboardType: TextInputType.phone,
              decoration: const InputDecoration(labelText: "Mobile Number"),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: () => sendOTP(context),
              child: const Text("Send OTP"),
            )
          ],
        ),
      ),
    );
  }
}