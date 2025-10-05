# DHARK-SITE
Hello thear im HIDDEN and i one.a build a most power full sass website ai fechers databas and realtime project create and others daboloper realtime maseging sistem 




 quickest way to create this Next.js wev is using create-next-app, which sets up everything automatically for you. To create a project, run:
 
         npx create-next-app@latest

         
Router uses the React version you install in package.json.

Then, add the following scripts to your package.json file:
         {
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  }
}



Create an app folder. Then, inside app, create a layout.tsx file. This file is the root layout. It's required and must contain the <html> and <body> tags.

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}



Create a home page app/page.tsx with some initial content:

export default function Page() {
  return <h1>HIDDEN-GOOD, Next.js!</h1>
}



Run the development server
Run npm run dev to start the development server.
Visit http://localhost:3000 to view your application.
Edit the app/page.tsx file and save it to see the updated result in your browser.
