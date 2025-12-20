# Admin User Guide - Divya Yatra

Complete guide for administrators to manage the Divya Yatra platform.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Website Manager](#website-manager)
3. [Trip Management](#trip-management)
4. [Booking Management](#booking-management)
5. [Payment Management](#payment-management)
6. [User Management](#user-management)
7. [Calendar Management](#calendar-management)

---

## Getting Started

### Accessing Admin Dashboard

1. Login with your admin account at `/auth/login`
2. You'll be automatically redirected to `/admin/dashboard`
3. The dashboard shows overview statistics and quick links

### Dashboard Overview

The admin dashboard displays:

- **Total Users**: Number of registered users
- **Total Trips**: All trips created
- **Pending Approvals**: Bookings awaiting review
- **Approved Bookings**: Confirmed bookings
- **Recent Bookings**: Latest 5 booking requests

---

## Website Manager

**Location**: Admin Dashboard → Website Manager

### Purpose

Control all public-facing website content without touching code.

### What You Can Manage

#### Homepage Section

- **Hero Title**: Main headline on homepage
- **Hero Subtitle**: Supporting text under title
- **About Title**: About section heading
- **About Content**: Description of your services

**How to Update**:

1. Go to Website Manager
2. Click "Homepage" tab
3. Edit desired fields
4. Click "Save Changes"

#### Contact Information

- Email address
- Phone number
- Office address

**Steps**:

1. Click "Contact" tab
2. Update fields
3. Save changes
4. Contact page and footer will update automatically

#### SEO Settings

- Page title (appears in browser tab)
- Meta description (for Google search results)

**Best Practices**:

- Keep title under 60 characters
- Keep description 150-160 characters
- Include keywords like "pilgrimage", "holy places", etc.

#### Branding

- Site logo URL
- Footer copyright text

**Note**: Upload images to Supabase Storage first, then paste the URL here.

---

## Trip Management

**Location**: Admin Dashboard → Trip Manager

### Creating a New Trip

1. Click "Create Trip" button
2. Fill in required information:

   - **Title**: e.g., "Char Dham Yatra 2024"
   - **Holy Place**: e.g., "Uttarakhand (4 Dhams)"
   - **Description**: Brief overview
   - **Start Date**: Journey begins
   - **End Date**: Journey ends
   - **Duration**: Number of days (auto-calculate from dates)
   - **Price**: Per person cost in ₹
   - **Seat Limit**: Maximum capacity
   - **Seats Available**: Initially same as limit
   - **Thumbnail URL**: Trip image (optional)
   - **Status**: Upcoming/Ongoing/Completed/Cancelled
   - **Registration Open**: Yes/No

3. Click "Create Trip"

### Adding Itinerary

After creating a trip:

1. Note the Trip ID
2. Go to Supabase Dashboard → Table Editor → itinerary
3. Add day-wise schedule:
   - Day 1: Travel to destination
   - Day 2: Temple visits
   - Day 3: Local sightseeing
   - etc.

### Adding Pickup Points

In Supabase → pickup_points table:

1. Add entry for each pickup location
2. Link to trip_id
3. Set location name and time
4. Add address details

### Editing a Trip

1. In Trip Manager, find the trip
2. Click Edit icon
3. Modify any field
4. Click "Update Trip"

### Deleting a Trip

1. Click Delete icon
2. Confirm deletion
3. **Warning**: This deletes all related bookings

### Opening/Closing Registration

Edit the trip and toggle "Registration Open" field.

---

## Booking Management

**Location**: Admin Dashboard → Booking Manager

### Reviewing Bookings

#### View All Bookings

- **All Bookings** tab: Complete list
- **Pending** tab: Needs your review
- **Approved** tab: Confirmed bookings
- **Rejected** tab: Declined bookings

#### Booking Details

Click "View" icon to see:

- User information (name, email, phone)
- Trip details
- Number of seats booked
- Total amount paid
- Payment proof screenshot
- Transaction ID
- Additional notes

### Approving a Booking

1. Go to "Pending" tab
2. Click on a booking to view details
3. Verify payment proof screenshot
4. Check transaction ID if provided
5. Click "Approve" button

**What Happens**:

- Booking status → Approved
- Seats are deducted from trip availability
- User can now access group chat
- User sees confirmation in their dashboard

### Rejecting a Booking

1. View booking details
2. If payment proof is invalid or unclear
3. Click "Reject" button

**What Happens**:

- Booking status → Rejected
- Seats NOT deducted
- User can resubmit with correct proof

### Best Practices

- Review bookings within 24 hours
- Verify payment proof carefully
- Contact user if proof is unclear
- Keep communication professional

---

## Payment Management

**Location**: Admin Dashboard → Payment Manager

### Uploading Payment QR Code

1. Create your payment QR code using:

   - Google Pay
   - PhonePe
   - Paytm
   - Any UPI app

2. Take a clear screenshot

3. In Payment Manager:

   - Click "Upload New QR Code"
   - Select your QR image file
   - Wait for upload to complete

4. QR code now appears on all booking forms

### Updating Payment Instructions

1. Go to Payment Manager
2. Click "Payment Instructions" section
3. Write clear instructions, e.g.:

```
1. Scan the QR code above
2. Pay the total amount shown
3. Take a screenshot of successful payment
4. Upload the screenshot below
5. Enter transaction ID
6. Submit for approval

Note: Approval takes 24-48 hours
For issues: contact us at +91 98765 43210
```

4. Click "Update Instructions"

### QR Code Guidelines

- Use high resolution (minimum 500x500px)
- Test QR code before uploading
- Ensure it's clearly scannable
- Include payment details if needed
- Keep QR code active and valid

---

## User Management

**Location**: Admin Dashboard → User Manager

### Viewing Users

See all registered users with:

- Name
- Email
- Phone number
- Role (User/Admin)
- Join date

### Promoting to Admin

To make someone an administrator:

1. Find the user in the list
2. Click "Make Admin" button
3. Confirm the action

**Warning**: Admins have full access. Only promote trusted individuals.

### Demoting Admin

1. Find the admin user
2. Click "Make User" button
3. They lose admin privileges immediately

### User Statistics

View:

- Total registered users
- Number of admins
- Number of regular users

---

## Calendar Management

**Location**: Admin Dashboard → Calendar Manager

### Viewing Schedule

- See all trips for current month
- Color-coded by status
- Shows seat availability
- Quick stats on sidebar

### Planning Trips

**Best Practices**:

- Don't schedule overlapping trips
- Leave buffer time between trips
- Consider seasonal factors
- Plan 3-6 months ahead

### Calendar Features

- Visual monthly view
- Trip duration displayed
- Seat availability shown
- Status indicators
- Quick access to trip details

---

## Common Admin Tasks

### Starting Your Day

1. Check pending booking approvals
2. Review yesterday's bookings
3. Check seat availability for popular trips
4. Respond to any user queries

### Weekly Tasks

1. Create new trips for upcoming months
2. Update homepage content if needed
3. Review user registrations
4. Check payment QR code is working

### Monthly Tasks

1. Review completed trips
2. Update trip statuses
3. Export booking data for records
4. Plan next quarter's trips

---

## Troubleshooting

### Can't Login to Admin

- Verify your email is set as admin in database
- Clear browser cache and cookies
- Try incognito/private mode

### Booking Approvals Not Working

- Check internet connection
- Refresh the page
- Verify you have admin role

### QR Code Not Uploading

- Check file size (max 2MB)
- Use JPG or PNG format
- Verify Supabase storage is accessible

### Trip Not Appearing

- Verify status is "Upcoming"
- Check start date is in future
- Ensure registration is open

---

## Support & Help

For technical issues:

1. Check this guide first
2. Review database schema documentation
3. Check Supabase logs
4. Contact technical support

---

**Remember**: You have complete control over the platform. Take your time, test changes, and keep backups of important information!

---

_Last Updated: December 2024_
