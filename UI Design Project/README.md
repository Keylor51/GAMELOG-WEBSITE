# GameLog

## Implemented Screens

- Homepage
- Browse / Filter
- Search Results
- Dashboard
- User Profile
- Game Detail
- Login
- Register
- Developer Login
- Developer Dashboard
- Developer Add Game
- Admin Login
- Admin Dashboard
- Admin Manage Reviews

The screens are based on the provided GameLog Figma frames and implemented in one vanilla frontend project.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript

## Features Implemented

- Dark GameLog visual style matching the Figma frames
- Homepage header with search, Login, and Register actions
- Homepage hero section and dynamically rendered top-rated game cards with game-art styled posters
- Browse screen with filters for genre, rating, and release year
- Search Results screen opened from the search bar
- Dashboard screen shown after successful login
- User Profile screen with banner, avatar, stats, and favorite games
- Game Detail page with poster art, screenshot panels, title, rating, description, comments, and add-comment form
- Login screen with split purple intro panel and sign-in form
- Register screen with split purple intro panel, account type controls, and create-account form
- Developer login screen
- Developer dashboard with game status list
- Developer add-game form
- Admin login screen
- Admin dashboard with statistics and recent activity
- Admin manage-reviews screen with search, ban, and delete actions
- Responsive layout for smaller screens
- Hover states for buttons and cards
- Focus states for inputs, selects, and textareas
- Error states for invalid fields

## Validation Behavior

Login:

- Email is required.
- Email must use a valid email format.
- Password is required.
- Password must be at least 6 characters.

Register:

- Username is required.
- Email is required and must be valid.
- Password is required and must be at least 6 characters.
- Account type is required.

Comment form:

- Rating is required.
- Comment text is required.

Developer add-game form:

- Game title is required.
- Description is required.
- Genre is required.

Invalid fields show a red border and a clear error message.

## Dynamic Behavior

- Homepage game cards are rendered from a JavaScript array after a loading state.
- Search renders matching games on the Search Results screen.
- Browse filters update the game grid dynamically.
- Clicking a game card opens the Game Detail screen.
- Login and Register forms show loading and success states after valid submission.
- Successful login opens the Dashboard screen.
- Developer login opens the Developer Dashboard.
- Admin login opens the Admin Dashboard.
- Developer Add Game inserts a new game into the developer list.
- Admin Manage Reviews can search, ban, and delete demo reviews.
- Game Detail comments are rendered from a JavaScript array.
- New comments can be added from the comment form.

## How to Run

Open `index.html` directly in a web browser. No server or dependency installation is required.

## Assignment Note

This is an Assignment 3 starter implementation for CMPE 372 User Interface Design using only vanilla HTML, CSS, and JavaScript.
