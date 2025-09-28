Akan Name Generator

A web-based application that calculates a user's Akan name based on their date of birth and gender.  
Akan names originate from Ghanaian culture and are assigned according to the day of the week a person is born.

---
Author
Jeremy  
GitHub Repository: [Akan_byte](https://github.com/sphynixx-pixel/Akan_byte.git)

---
 Project Description

This application allows users to:

- Enter their birthdate
- Select their gender
- Get an Akan name based on Ghanaian cultural naming conventions

The logic for determining the day of birth is implemented using a mathematical formula rather than JavaScript's built-in `Date()` object, as per traditional coding requirements.

---

## Setup Instructions

1. Clone or download this repository:

```bash
git clone https://github.com/sphynixx-pixel/Akan_byte.git
Open the project folder.

Launch index.html in any modern browser.

Technologies Used
HTML
CSS 
JavaScript

Behavior-Driven Development 
User Action	Expected Behavior
User enters valid birthdate and selects gender	Displays the correct Akan name
User submits without entering anything	Shows an alert requesting input
User enters invalid month/day	Shows an alert indicating invalid date
User selects gender only but no date	Shows an alert for missing date
User enters date only but no gender	Shows an alert for missing gender
User clicks "Clear" button Form resets to empty

Deployment
Once pushed to GitHub:

Go to Repository Settings
Scroll to GitHub Pages
Set Source to main or master branch
