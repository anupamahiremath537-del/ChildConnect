export const isEmail = (value) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
export const isPhone = (value) => /^(\+?[0-9]{7,10})$/.test(value);
export const required = (value) => value !== undefined && value !== null && String(value).trim() !== '';
export const minLength = (value, len) => String(value).trim().length >= len;
export const numeric = (value) => /^\d+$/.test(String(value));

export function validateMissingReport(fields) {
  const errors = {};
  if (!required(fields.name)) errors.name = 'Name is required';
  if (!required(fields.age) || !numeric(fields.age)) errors.age = 'Valid age required';
  if (!required(fields.gender)) errors.gender = 'Gender required';
  if (!required(fields.lastSeenLocation)) errors.lastSeenLocation = 'Location required';
  if (!required(fields.lastSeenDate)) errors.lastSeenDate = 'Date required';
  if (!minLength(fields.description, 10)) errors.description = 'Description must be at least 10 chars';
  if (!required(fields.guardianContact)) {
    errors.guardianContact = 'Guardian contact is required';
  } else if (!isPhone(fields.guardianContact) && !isEmail(fields.guardianContact)) {
    errors.guardianContact = 'Provide a valid phone number (7-10 digits) or email address';
  }
  return errors;
}

export function validateFoundReport(fields) {
  const errors = {};
  if (!required(fields.currentLocation)) errors.currentLocation = 'Current location required';
  if (!minLength(fields.description, 10)) errors.description = 'Description must be at least 10 chars';
  if (fields.reporterContact && !isPhone(fields.reporterContact) && !isEmail(fields.reporterContact)) {
    errors.reporterContact = 'Contact must be phone or email format';
  }
  return errors;
}
