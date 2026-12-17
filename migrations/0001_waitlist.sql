-- Waitlist applications. position is the place in line: the database hands them out, so two at once never share one.
CREATE TABLE applications (
  position INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT '',
  docs TEXT NOT NULL DEFAULT '',
  volume TEXT NOT NULL DEFAULT '',
  company TEXT NOT NULL DEFAULT '',
  use TEXT NOT NULL,
  places TEXT NOT NULL DEFAULT '[]',
  kind TEXT NOT NULL DEFAULT 'company',
  at TEXT NOT NULL
);
