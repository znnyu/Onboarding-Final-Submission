
# Onboarding — Authentication Prototype

**Developer:** Zipporah Najar  
**Institution:** New York University, School of Professional Studies  
**Program:** B.S. in Information Systems Management  
**Semester:** Fall 2026  
**Submission Type:** Supplementary Technical Development

## Overview

This version of Onboarding represents an extension of the primary MVP, exploring the integration of user authentication and cloud-based backend services.

The additional development was undertaken to strengthen the technical component of the project while incorporating concepts from concurrent coursework in Foundations of Cybersecurity and Networking Security and Privacy Issues.

## Technical Development

- Supabase project configuration
- Supabase JavaScript SDK integration
- Authentication interface development
- Environment variable configuration
- Authentication session management exploration
- Email-based authentication configuration
- SMTP email delivery exploration

## Authentication Design

The intended authentication model is passwordless authentication using an email-based One-Time Password (OTP).

Rather than requiring users to create and maintain permanent passwords, the proposed system would allow learners to authenticate using a temporary verification code delivered to their email address.

## Technology Stack

React, TypeScript, CSS, Tailwind CSS, Vite, Framer Motion, Lucide React, Node.js, npm, and Supabase.

## Current Development Status

The preliminary authentication interface and Supabase integration were implemented. However, the transition to passwordless OTP authentication, email delivery configuration, and end-to-end authentication testing remain incomplete.

This version is submitted as supplementary evidence of technical exploration and development rather than as a fully functional authentication system.

## Environment Configuration

The Supabase integration requires the following environment variables:

- VITE_SUPABASE_URL
- VITE_SUPABASE_PUBLISHABLE_KEY

The original environment configuration is excluded from the submission as a precautionary security measure.

## Future Development

- Complete passwordless OTP authentication
- Configure and verify email delivery
- Implement secure session management
- Establish user-specific database records
- Implement Row-Level Security and access control policies
- Enable persistent learner progress across devices
- Conduct authentication and security testing
- Review and remediate dependency vulnerabilities

## Relationship to the Primary MVP

The primary MVP is submitted separately without an authentication requirement to ensure that the core educational functionality remains accessible for evaluation.

This supplementary version preserves the additional technical development undertaken during the authentication integration process.
