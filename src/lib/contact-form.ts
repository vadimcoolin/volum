export const contactTopics = ['Deal', 'Integration', 'Internal change', 'Volum Network', 'Other'];

export const contactFieldNames = ['name', 'company', 'email', 'topic', 'message'] as const;
export type ContactField = typeof contactFieldNames[number];
export type ContactDetails = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export function validateContact(details: ContactDetails): ContactErrors {
  const errors: ContactErrors = {};
  const { name, company, email, topic, message } = details;

  if (!name) errors.name = 'Enter your name.';
  else if (!/\p{L}/u.test(name) || /\p{N}/u.test(name)) {
    errors.name = 'Enter a name with letters and no numbers.';
  } else if (name.length > 120) errors.name = 'Use 120 characters or fewer.';

  if (company.length > 160) errors.company = 'Use 160 characters or fewer.';

  if (!email) errors.email = 'Enter your email address.';
  else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email)) {
    errors.email = 'Enter an email address in the format name@example.com.';
  }

  if (!contactTopics.includes(topic)) errors.topic = 'Choose a topic.';

  if (!message) errors.message = 'Enter a message.';
  else if (message.length > 2000) errors.message = 'Use 2,000 characters or fewer.';

  return errors;
}
