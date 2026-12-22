/// Age in full years on [day]. `web/birthday.js` has the same rule for the visitor's date.
int ageOn(DateTime dob, DateTime day) {
  final before = day.month < dob.month || (day.month == dob.month && day.day < dob.day);
  return day.year - dob.year - (before ? 1 : 0);
}
