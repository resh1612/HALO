import 'package:flutter/material.dart';
import 'user_info_screen.dart';

class OTPScreen extends StatelessWidget {
  final String phone;
  OTPScreen({super.key, required this.phone});

  final TextEditingController otpController = TextEditingController();

  void verifyOTP(BuildContext context) {
    if (otpController.text == "123456") {
      Navigator.push(
        context,
        MaterialPageRoute(builder: (_) => UserInfoScreen()),
      );
    } else {
      print("Wrong OTP");
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("OTP Verification")),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            Text("OTP sent to $phone"),
            TextField(
              controller: otpController,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(labelText: "Enter OTP"),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: () => verifyOTP(context),
              child: const Text("Verify"),
            )
          ],
        ),
      ),
    );
  }
}