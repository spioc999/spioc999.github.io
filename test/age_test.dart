import 'package:spioc_portfolio/content/age.dart';
import 'package:test/test.dart';

void main() {
  test('the age changes on the birthday, not before', () {
    final dob = DateTime(1999, 10, 20);
    expect(ageOn(dob, DateTime(2026, 10, 19)), 26);
    expect(ageOn(dob, DateTime(2026, 10, 20)), 27);
    expect(ageOn(dob, DateTime(2027, 1, 1)), 27);
  });
}
