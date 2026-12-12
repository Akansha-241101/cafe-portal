# Design Document

## Page Layout
Single-page layout with two main sections:
1. **Contact Form** (top) - Input fields and buttons
2. **Contacts List** (bottom) - Display all saved contacts

## Input Fields and Buttons
- **Name Input**: Text field, required, placeholder "Enter name"
- **Phone Number Input**: Text field, required, placeholder "Enter phone number"
- **Add Contact Button**: Primary action, creates new contact
- **Update Contact Button**: Shown during edit mode, saves changes
- **Cancel Button**: Shown during edit mode, exits edit mode

## Contacts List
- Vertical list of contact cards
- Each card shows: Name, Phone Number
- Each card has: Edit button, Delete button
- Empty state message when no contacts exist

## Edit and Delete Interactions
- **Edit**: Clicking edit pre-fills form with contact data, switches to update mode, shows Cancel button
- **Delete**: Clicking delete removes contact immediately after confirmation (or direct with visual feedback)

## Basic Styling
- **Colors**: Neutral grays, blue for primary actions, red for delete
- **Spacing**: Consistent padding (16px), gap (12px) between elements
- **Typography**: System font stack, readable sizes (16px base)
- **Borders**: Subtle borders on cards and inputs
- **Responsive**: Stacks vertically on mobile, max-width container centered

## Responsive Behavior
- Mobile-first: single column layout
- Form inputs full width
- Contact cards full width
- Buttons full width on small screens
- Container max-width 600px centered on larger screens

## States
- **Empty**: "No contacts yet. Add your first contact!"
- **Loading**: Brief spinner or disabled state during fetch
- **Success**: Brief toast/message "Contact added/updated/deleted"
- **Error**: Red message "Failed to load contacts" or "Name and number required"