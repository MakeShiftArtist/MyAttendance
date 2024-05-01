# MyAttendance

MyAttendance is an attendance tracking software for instructors to manage their students attendance.

This application is not designed to be used in production, it was built as a school project to learn new technologies and challenge myself to build a fullstack web application for a real world problem.

## Authors

-   [@MakeShiftArtist](https://www.github.com/MakeShiftArtist)

## Features

-   Manage Students
-   Manage Classes
-   Manage Attendance
-   Row Level Security
-   Email Confirmation on Sign Up
-   Self Contained Application
-   Advanced Authentication and Authorization
-   Cross platform

## Tech Stack

**Client:** Solid.js, Tauri, Supabase.js, Rust, Vite

**Server:** PostgreSQL, Supabase

## Environment Variables

To run this project, you will need to add the following environment variables to your .env file

-   `VITE_SUPABASE_KEY`

-   `VITE_SUPABASE_URL`

## Running Locally: Quick Setup Guide

To run this project locally on your machine, follow these steps:

1. Install System Dependencies
   Ensure you have all the necessary system dependencies installed. Refer to the [Guide](https://tauri.app/v1/guides/getting-started/prerequisites/) for detailed instructions.

2. Install Rustup
   Rustup is a toolchain manager for Rust programming language. Install it from [rustup.rs](https://rustup.rs/) following the provided instructions.

3. Install Node/NPM
   If you haven't already, install Node.js and npm. Instructions can be found [here](https://tauri.app/v1/guides/getting-started/prerequisites/#nodejs).

4. Clone Repository
   Clone the repository to your local machine by running the following command in your terminal:

```bash
git clone https://github.com/makeshiftartist/myattendance && cd MyAttendance
```

5. Install Dependencies
   Once inside the project directory, install the required dependencies using npm:

```bash
npm install
```

6. Install Tauri-CLI (Optional)
   Tauri-CLI is an optional tool used for Tauri framework development. You can install it either via Cargo or npm:

With Cargo (Recommended):

```bash
cargo install tauri-cli
```

```bash
npm install --save-dev @tauri-apps/cli
```

### With these steps completed, you're ready to run the project locally on your machine.

```bash
npm run tauri dev
```

Or with cargo

```bash
cargo tauri dev
```
