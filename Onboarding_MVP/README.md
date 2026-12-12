
# Onboarding — Minimum Viable Product (MVP)

**Developer:** Zipporah Najar  
**Institution:** New York University, School of Professional Studies  
**Program:** B.S. in Information Systems Management  
**Project:** Undergraduate Thesis  
**Semester:** Fall 2026  
**Version:** 1.0 — Primary MVP

## Project Overview

Onboarding is a mobile-first, browser-based workplace readiness application designed to prepare college students and early-career professionals for the interpersonal and professional expectations of the workplace.

The application combines educational micro-lessons with interactive, role-playing scenarios that allow learners to explore workplace situations, make decisions, receive feedback, and reflect on the potential consequences of their choices.

The objective is to bridge the gap between academic preparation and practical workplace readiness through an accessible, engaging, and interactive learning experience.

## MVP Features

- Mobile-first user interface
- Introductory learner onboarding experience
- Personalized learner dashboard
- Workplace learning pathways
- Educational micro-lessons
- Interactive branching scenarios
- Decision-specific feedback
- Learner progress tracking
- Chapter-based learning structure

## Learning Pathways

The primary learning pathway implemented in this MVP is My First Job, which consists of three chapters:

1. Workplace Expectations
2. Coworker Relationships
3. Feedback and Accountability

The application also introduces additional pathways intended for future development:

- Retail
- Corporate America
- New Leader

These additional pathways are not fully implemented in the current MVP.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface and application components |
| TypeScript | Application logic and type checking |
| CSS | Visual styling and responsive layouts |
| Tailwind CSS | Utility-based styling |
| Vite | Development server and production build |
| Framer Motion | Interface animations |
| Lucide React | Interface icons |
| Node.js | Development runtime |
| npm | Dependency management |

MagicPath was used during the initial interface design and prototyping process. The exported application was subsequently developed and modified within a local development environment.


## 7. Application Evaluation

The recommended evaluation process is to:

1. Launch the application.
2. Select "Let's get started."
3. Complete the introductory learner experience.
4. Explore the learner dashboard.
5. Select the My First Job pathway.
6. Complete the available micro-lessons.
7. Participate in the interactive workplace scenarios.
8. Review decision-specific feedback.
9. Observe learner progress and chapter progression.
10. Explore the application's navigation and responsive interface.

## 8. Authentication and Supplementary Development

During the development process, a separate authentication implementation was explored using Supabase.

This development was intended to incorporate concepts from concurrent coursework in cybersecurity and networking security, including identity management, authentication, and secure application configuration.

The authentication implementation remains a work in progress and requires additional email delivery configuration, passwordless OTP implementation, and end-to-end testing.

To preserve the accessibility and functionality of the primary MVP, authentication was removed from this version. The preliminary authentication implementation is included as a separate supplementary project submission.

## 9. Current Limitations

This application represents an undergraduate thesis MVP rather than a commercially deployed product.

Current limitations include:

- Limited learning content and workplace scenarios
- Additional learning pathways remain under development
- No production-ready user authentication
- No centralized database for user-specific progress
- No cross-device synchronization
- No completed cinematic video integration
- Dependency security findings requiring further review

## 10. Future Development

Future development opportunities include:

- Email-based passwordless authentication
- Secure user profiles and persistent progress tracking
- Database integration and access control policies
- Expanded workplace learning pathways
- Additional branching scenarios and outcomes
- Cinematic and multimedia learning experiences
- Expanded accessibility and usability testing
- Dependency security remediation
- Production deployment

## 11. Build Verification

The restored MVP successfully completed the Vite production build and launched through the local production preview.

A successful build confirms that the application can be compiled and served locally. Additional functional, usability, and security testing is necessary before public deployment.

## 12. Academic Context

Onboarding was developed as part of the undergraduate Information Systems Management thesis at New York University.

The project integrates user experience design, application development, interactive learning, systems thinking, and foundational information security considerations to address a practical workplace readiness challenge.
