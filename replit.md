# Shape Match Adventure

## Overview

Shape Match Adventure is an educational children's game built with React, Three.js, and Express. The application teaches young learners about shapes through an interactive 3D matching game with German language support. Players drag and drop colorful 3D shapes (circles, squares, triangles, and stars) into matching drop zones, progressing through 10 levels of increasing complexity.

The game features:
- Interactive 3D graphics using React Three Fiber
- Progressive difficulty across 10 levels
- Audio feedback and German text-to-speech
- Responsive design for desktop and mobile
- Colorful, child-friendly UI with animations

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Stack:**
- React 18 with TypeScript for component architecture
- Vite as the build tool and dev server
- React Three Fiber (@react-three/fiber) for 3D rendering
- React Three Drei for 3D helpers and utilities
- React Three Postprocessing for visual effects

**State Management:**
- Zustand with subscribeWithSelector middleware for global state
- Separate stores for game logic (`useShapeGame`), audio (`useAudio`), and general game state (`useGame`)
- Store-based architecture keeps game state, audio state, and UI state isolated

**UI Framework:**
- Tailwind CSS for styling with custom design tokens
- Radix UI components for accessible, headless UI primitives
- Custom component library in `client/src/components/ui/`
- CSS variables for theming (primary, secondary, accent colors defined in HTML)

**3D Rendering:**
- Three.js scene rendered via React Three Fiber Canvas
- Custom 3D shape components (Shape, DropZone) with animated interactions
- GLSL shader support via vite-plugin-glsl
- Support for 3D model formats (.gltf, .glb) and audio files

**Game Logic:**
- Progressive level system (10 levels total)
- Shape complexity increases with levels:
  - Levels 1-2: 2 shapes (circle, square)
  - Levels 3-4: 3 shapes (adds triangle)
  - Levels 5+: 4 shapes (adds star)
- Drag-and-drop mechanics with raycasting for 3D object interaction
- Match validation system in `gameHelpers.ts`

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- ESM module system throughout
- Development uses tsx for hot reloading
- Production uses esbuild bundling

**Development Setup:**
- Vite middleware integration for HMR in development
- Custom error overlay via @replit/vite-plugin-runtime-error-modal
- Separate build outputs: frontend to `dist/public`, backend to `dist/`

**API Structure:**
- RESTful API pattern with routes prefixed with `/api`
- Route registration in `server/routes.ts`
- Storage abstraction layer via `IStorage` interface
- Currently implements in-memory storage (`MemStorage`) for user data

**Session Management:**
- Express session support infrastructure present
- connect-pg-simple for PostgreSQL session store (configured but not actively used)

### Data Storage

**Database Configuration:**
- PostgreSQL via Neon serverless (@neondatabase/serverless)
- Drizzle ORM for type-safe database queries
- Schema definitions in `shared/schema.ts` using pg-core
- Migrations managed by Drizzle Kit (output to `./migrations`)

**Current Schema:**
- Users table with id, username, password fields
- Zod schemas for validation (insertUserSchema)
- Type inference for TypeScript integration

**Storage Pattern:**
- Abstract storage interface (`IStorage`) allows swapping implementations
- In-memory implementation (`MemStorage`) currently active
- Database credentials via `DATABASE_URL` environment variable

### External Dependencies

**Third-Party Services:**
- Neon Database (PostgreSQL) - serverless database platform
- Google Fonts - Comic Neue and Nunito fonts for child-friendly typography

**Key Libraries:**
- @tanstack/react-query for async state management (configured but minimal usage)
- TanStack Query with custom fetch wrapper in `queryClient.ts`
- date-fns for date manipulation
- nanoid for unique ID generation

**Audio System:**
- HTML5 Audio API for sound effects
- Web Speech API (SpeechSynthesis) for German text-to-speech
- Preloaded audio files: hit.mp3, success.mp3, background.mp3
- Audio state managed via Zustand store with mute toggle

**Development Tools:**
- TypeScript strict mode enabled
- Path aliases: `@/` for client source, `@shared/` for shared code
- PostCSS with Tailwind and Autoprefixer
- Custom Vite logger with process exit on error

**Asset Pipeline:**
- Support for large 3D models and audio files
- Asset types: .gltf, .glb, .mp3, .ogg, .wav
- Client root in `client/` directory, build output to `dist/public`