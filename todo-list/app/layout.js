import "./globals.css";

export const metadata = {
  title: "Todo-List",
  description: "A basic todo-list where you can add and delete the task",
  authers: [{ name: "Raman-Sagar", url: "https://www.github.com/raman-sagar" }],
  keywords: ["todo-list", "todo", "todo-items"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-600">{children}</body>
    </html>
  );
}
