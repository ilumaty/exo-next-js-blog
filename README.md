# Next.js Blog Exercise

This project is a simple blog application built with Next.js.

## Project goal

The goal of this exercise is to practice the basic features of Next.js, including:

* App Router
* Dynamic routes
* API routes
* Components
* Props
* Image optimization with `next/image`
* Navigation with `next/link`

## Features

The project includes:

* A homepage
* A blog page displaying multiple articles
* Dynamic article pages using slugs
* A reusable `PostCard` component
* A like button component using React state
* API routes to retrieve all posts or one specific post

## Routes

Main pages:

```txt
/                 Homepage
/blog             Blog page
/blog/[slug]      Dynamic article page
```

API routes:

```txt
/api/posts        Returns all posts
/api/posts/[slug] Returns one post by slug
```

## Technologies used

* Next.js
* React
* TypeScript
* Tailwind CSS

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open the project in your browser:

```txt
http://localhost:3000
```

## Author

Max
