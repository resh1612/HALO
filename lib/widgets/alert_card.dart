import 'package:flutter/material.dart';

class AlertCard extends StatelessWidget {

  final String message;

  const AlertCard({super.key, required this.message});

  @override
  Widget build(BuildContext context) {

    return Card(
      color: Colors.red.shade100,

      child: ListTile(
        leading: const Icon(
          Icons.warning,
          color: Colors.red,
        ),

        title: Text(message),
      ),
    );
  }
}