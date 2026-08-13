# Privacy

MIND stores personal psychological conversations. That data is not a product feature to mine.

## What we store

- Account email, display name, hashed password, session metadata
- Conversations, insights, experiments, and learned patterns the person creates
- Security events (sign-in, reset, deletion) without conversation content

## What we do not put in email or logs

- Message bodies
- Passwords, reset tokens, session tokens
- Recovery codes after the one-time display

`LOG_CONVERSATION_CONTENT` remains off by default.

## Export

Settings → Privacy → Download my data. Requires recent re-authentication. Generated on the server and returned only to that session.

## Deletion

Settings → Privacy → Delete account. Requires re-authentication, password, and typing `DELETE`. Conversations, insights, experiments, memories, and saved concepts are removed. The account is soft-deleted and the email is replaced. This is not a hidden archive of the conversations.

Scientific library content (concepts, papers) is not personal data and is retained.
