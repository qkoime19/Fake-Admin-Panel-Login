# Fake Admin Panel Login

Mini project from Day 2 practice.

## Login data

- Username: `admin`
- Password: `1234`

## Implemented levels

- Base Version: username field, password field, Login button and result message.
- Level 1: green success message and red error message.
- Level 2: hacker theme with black background and green terminal styling.
- Level 3: after 3 wrong attempts the form is locked.
- Level 4: wrong login shows a random security message.
- Level 5 / Challenges: loading scan, fingerprint animation, CAPS LOCK warning, password strength meter and random IP trace.

## Code explanation

- `index.html` contains the page structure and form elements.
- `style.css` contains the layout, hacker theme, colors and animations.
- `script.js` contains the login logic.

Important variables in `script.js`:

- `correctUsername` and `correctPassword` store the accepted login data.
- `wrongAttempts` counts failed logins.
- `maxAttempts` controls how many wrong attempts are allowed.
- `securityMessages` stores the random denial messages.

Important functions:

- `showResult()` changes the result text and color class.
- `updateAttemptsInfo()` shows how many attempts remain.
- `lockSystem()` disables the form after too many failed attempts.
- `getRandomSecurityMessage()` chooses a random message.
- `updatePasswordStrength()` updates the strength meter.
- `generateRandomIp()` creates a fake IP address.
