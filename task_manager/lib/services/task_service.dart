import 'dart:convert';
import 'dart:io';
import 'package:http/http.dart' as http;
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class TaskService {
  final storage = FlutterSecureStorage();
  final baseUrl = 'http://10.0.2.2:5000/api/tasks';

  Future<List<dynamic>> fetchTasks() async {
    final token = await storage.read(key: 'token');
    final response = await http.get(
      Uri.parse(baseUrl),
      headers: {'Authorization': token ?? ''},
    );
    return response.statusCode == 200
        ? List.from(jsonDecode(response.body))
        : [];
  }

  Future<bool> createTask(String title, String description, File? file) async {
    final token = await storage.read(key: 'token');

    var request = http.MultipartRequest('POST', Uri.parse(baseUrl));
    request.headers['Authorization'] = token ?? '';

    request.fields['title'] = title;
    request.fields['description'] = description;

    if (file != null) {
      request.files.add(await http.MultipartFile.fromPath('file', file.path));
    }

    final streamedResponse = await request.send();
    return streamedResponse.statusCode == 200;
  }
}
