# React — lesson 13: Routing, nested layouts, and URL parameters

React itself does not choose a routing system. React Router’s declarative mode maps locations to elements. A nested route renders through its parent Outlet, and useParams reads matched dynamic segments. Keep navigation in links so keyboard users and browser history have normal semantics.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

In the Vite scaffold run npm install react-router@7, replace src/App.jsx, then npm run dev.

## Expected result

Home and Modules navigate without a full document reload; /lessons/modules displays Lesson: modules.

## Exercise

Add a nested lesson index and a link from that index to the detail route.

## Check your approach

Add a lessons route with an Outlet, an index child listing links, and a :id child for details.

## Watch for this

Production hosting must serve the SPA entry for valid client routes. A direct deep-link refresh otherwise may be handled as a server 404.
