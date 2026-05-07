import 'package:flutter/material.dart';

class RecommendationCard extends StatelessWidget {

  final String message;

  const RecommendationCard({
    super.key,
    required this.message,
  });

  @override
  Widget build(BuildContext context) {

    return Card(
      color: Colors.green.shade100,

      child: ListTile(
        leading: const Icon(
          Icons.health_and_safety,
          color: Colors.green,
        ),

        title: Text(message),
      ),
    );
  }
}