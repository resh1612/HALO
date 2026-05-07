import 'package:flutter/material.dart';

class StateCard extends StatelessWidget {
  final String title;
  final String value;
  final IconData icon;

  const StateCard({
    super.key,
    required this.title,
    required this.value,
    required this.icon,
  });

  @override
  Widget build(BuildContext context) {

    return Card(
      elevation: 3,
      child: ListTile(
        leading: Icon(icon, size: 30, color: Colors.blue),
        title: Text(title),
        subtitle: Text(value),
      ),
    );
  }
}