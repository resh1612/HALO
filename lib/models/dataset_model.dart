class UserModel {
  String name;
  int age;
  double weight;
  String medicalHistory;
  String emergencyContact;
  String address;
  String phone;

  UserModel({
    required this.name,
    required this.age,
    required this.weight,
    required this.medicalHistory,
    required this.emergencyContact,
    required this.address,
    required this.phone,
  });

  Map<String, dynamic> toJson() {
    return {
      'name': name,
      'age': age,
      'weight': weight,
      'medicalHistory': medicalHistory,
      'emergencyContact': emergencyContact,
      'address': address,
      'phone': phone,
    };
  }

  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      name: json['name'],
      age: json['age'],
      weight: json['weight'],
      medicalHistory: json['medicalHistory'],
      emergencyContact: json['emergencyContact'],
      address: json['address'],
      phone: json['phone'],
    );
  }
}