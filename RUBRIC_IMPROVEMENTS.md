# Rubric improvement map

This work targets the evaluator feedback supplied with the project. It does not guarantee a score because the evaluator's hidden checks and weighting are unknown.

| Feedback in score report | Changes made | Evidence to run/check |
|---|---|---|
| No automated tests | Added 8 unittest cases | `python -m unittest discover -s tests -v` |
| FSSAI verification was only a boolean | Database now stores explicit `fssai_status`; seeded examples remain `unverified` rather than claiming certification | `GET /api/vendors` |
| Frontend-only JSON/localStorage data | Added Flask REST API and normalized SQLite tables for users, vendors, reviews | `GET /api/health`, `/api/vendors`, `/api/reviews` |
| No scalable data design | Added relational keys, constraints, indexes, aggregate SQL query and paginated/limited review retrieval | Inspect `app.py` schema and query |
| Authentication simulated with mock tokens | Added server-side sessions, password hashing, duplicate account checks and authenticated review endpoint | Register, log in, post review; inspect test suite |
| Validation only in browser | API validates email, password, role, vendor ID, rating ranges and comment length | Invalid-input tests |
| Low technical depth | Added weighted scoring, aggregate review calculation, REST separation, database persistence and regression tests | Run tests and inspect API |

## Remaining work for a real production service

A genuine FSSAI verification process requires licence-number capture, authoritative verification, evidence retention, review by an authorized person, and audit history. This project does not claim to have completed those external checks. Production deployment also needs HTTPS, rate limiting, email verification, password reset delivery, moderation, backups and monitoring.
