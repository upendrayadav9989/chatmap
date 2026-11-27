# ChaatMap testing checklist

## Automated tests

Run after installing `requirements.txt`:

```bash
python -m unittest discover -s tests -v
```

Coverage includes API health, initial vendor dataset, password hashing, duplicate account rejection, invalid login, review authentication, score validation, database persistence, duplicate review rejection, FSSAI request authentication, and the pending-until-approved verification rule.

## Manual browser tests

- [ ] Start the Flask server and open `http://127.0.0.1:5000`.
- [ ] Search by vendor name, food, and neighbourhood.
- [ ] Change area and food filters; test sorting and reset.
- [ ] Open a vendor from the list and from a map marker.
- [ ] Confirm sample FSSAI statuses show as unverified until approved.
- [ ] Register a new account and confirm duplicate email is rejected.
- [ ] Sign out / sign in using the registered account.
- [ ] Submit a hygiene review while signed in.
- [ ] Refresh the page and confirm the review remains in the shared SQLite database.
- [ ] Try to review the same vendor twice from one account; confirm the server rejects it.
- [ ] Try invalid ratings and an invalid FSSAI number; confirm server-side validation.
- [ ] Test at mobile width and with keyboard navigation.
- [ ] Disable network access to map tiles and confirm the map fallback is usable.

## Demo data disclaimer

The 20 vendor listings and their initial coordinates, prices, opening hours and hygiene observations are sample data. They must be verified before real-world use. FSSAI approval requires manual licence validation; this project does not connect to an official FSSAI verification service.
