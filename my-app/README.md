# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Creation of a react app
npm create vite@latest project name --

## where to run npm commands
- npm runs  where the package 
- cd into project
- npm intsall - to install dependencies
- npm run dev - start the server

## Component Tree
- decription of the component merged for the interface
                            navbar
Sid menu (aside)                main content                content
                                footer
App (grid layout / flexbox layout) - datacan flow in a undirectional manner(fetch data - using props - drill down the info to the other componens)
|
Navbar (user) - searchForm - component
|
SideMenu 
|
Main Content (user)
|
Footer

## React communication
1. Parent to child component - unidirectional data flow - props
2. Child back to parent - callback functions

## Building a team card gallery
Header -  banner detail
Teamcard -  showcase of a team member
Team list  -  list showcase of team members
Footer 

## Styling Approaches in React
- Global CSS : index.css : global resers, fonts/base styles 
- CSS files per component: App.css