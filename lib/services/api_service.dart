import 'dart:convert';
import 'package:http/http.dart' as http;

class ApiService {

  static const String baseUrl = "http://your-ip:5000/api";

  static Future login(String email, String password) async {
    var response = await http.post(
      Uri.parse("$baseUrl/login"),
      body: {
        "email": email,
        "password": password
      },
    );

    return jsonDecode(response.body);
  }

}