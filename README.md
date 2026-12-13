# OpenArms

## 1. Project Overview
- What is OpenArms?
    OpenArms is a web application that centralizes resources and help available into one easy to navigate website.
- What problem does it address?
    Often times people who are in need of help do not know what resources are available to them, let alone how to access them
- Why was it created?
    OpenArms was created so that people can easily access information about who has their arms wide open to help the people around them.
- Who is the intended audience?.
    The intended audience is anyone who would benefit from having access to the information available on our page

## 2. Objectives
- Primary project objective.
    The Primary objective of OpenArms is to simplify the process of getting access to the help that you need.
- Secondary objectives.
    The secondary objective is to promote informed decision making and provide users with  a valid and trustworthy collection of information
- Intended impact.
    Our intended impact is to help users realise all the help that is available to them and to remind them that these resources exist specifically to help individuals such as themselves.

## 3. Features

### Resource Discovery
- Keyword search.
- Category-based browsing.
- Resource filtering.

### Resource Information
- Individual resource detail pages.
- Eligibility requirements.
- Contact information.
- Location and application instructions.
- External website links.

### User Accounts
- User registration.
- User login and logout.
- User profiles.
- Persistent authentication sessions.

### Saved Resources
- Save resources.
- View saved resources.
- Remove saved resources.

## 4. Technologies Used
| Technology | Purpose |
|---|---|
| React | Frontend development |
| JavaScript | Application logic |
| CSS | Styling and layout |
| Supabase | Backend and database |
| PostgreSQL | Database management |
| Git and GitHub | Version control |

## 5. Functional Requirements

### Resource Discovery
- The system must allow visitors to browse available resources without requiring an account.
- The system must provide keyword-based search functionality.
- The system must display relevant search results based on user input.
- The system must allow users to explore resources through predefined categories.
- The system must allow users to filter resources according to their categories.

### Resource Information
- The system must provide an individual details page for each resource.
- The system must display the resource's name, description and category.
- The system must display available eligibility requirements.
- The system must provide available contact information, including email addresses and telephone numbers.
- The system must display location information where available.
- The system must provide application instructions where available.
- The system must provide external links to the relevant organisations' websites where available.

### User Authentication
- The system must allow new users to register using the required account information.
- The system must validate registration inputs.
- The system must allow registered users to log in using their credentials.
- The system must provide users with the ability to log out.
- The system must maintain authenticated sessions.
- The system must prevent unauthenticated users from accessing protected functionality.

### User Profiles
- The system must associate registered users with individual profile records.
- The system must retrieve the authenticated user's profile information.
- The system must restrict access to personal profile information according to the user's permissions.

### Saved Resources
- The system must allow authenticated users to save resources.
- The system must allow users to view their saved resources.
- The system must allow users to remove previously saved resources.
- The system must associate saved resources with the account that created them.
- The system must ensure that users cannot access or modify another user's saved resources.

## 6. Non-Functional Requirements
- Usability.
- Accessibility.
- Responsiveness.
- Performance.
- Security.
- Reliability.

## 7. Limitations
- OpenArms currently relies on external sources of information hence information could change without the resource information being updated
- External reliation also means that we can only use information that is publicly available leading to gaps in our data
- An internet connection is required to access the web application
- Searches are based of the information in our database and the aplication's search implementation, this leads to unrelated terms, synonyms, and alternate descriptions rendering the search useless

## 8. Future Improvements
- Implement more sophisticated search functionality that supports synonyms, related terms and natural-language queries
- Continue expanding the resource database to include additional organisations, support services and opportunities across different categories and geographical regions.
- Introduce a resource verification and updating process to improve the accuracy and reliability of published information
- Allow organisations to submit their services and update their information through a dedicated submission process, subject to verification.

