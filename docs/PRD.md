# Product Requirements Document (PRD)

## Project Goals
Build a simple, one-page Contacts Manager that allows users to manage their contacts with basic CRUD operations.

## Main Features
1. Add a new contact (name and phone number)
2. View all saved contacts
3. Edit an existing contact
4. Delete a contact

## User Stories
- As a user, I want to add a contact so I can save their information.
- As a user, I want to see all my contacts in a list so I can find them easily.
- As a user, I want to edit a contact so I can update their information.
- As a user, I want to delete a contact so I can remove unwanted entries.

## Functional Requirements
- Input validation for name and phone number (required fields)
- Display success/error messages for user actions
- Handle empty contacts list state
- Data persists in Neon PostgreSQL database
- Data remains after page refresh

## Project Scope
- Single-page application
- No authentication or user accounts
- No search, filtering, or pagination
- No contact categories or favorites

## Acceptance Criteria
- User can add a contact with name and number
- User can view all contacts in a list
- User can edit a contact (pre-fills form, shows cancel option)
- User can delete a contact
- Empty inputs show validation errors
- API errors are displayed to user
- Contacts persist after page reload