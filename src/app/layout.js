export const metadata = {
  title: "Alumni Network",
  description: "Alumni portal powered by Supabase + Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Arial, sans-serif", margin: 0 }}>
        <nav style={{ padding: "12px 16px", borderBottom: "1px solid #eee" }}>
          <a href="/" style={{ marginRight: 12 }}>Home</a>
          <a href="/directory" style={{ marginRight: 12 }}>Directory</a>
          <a href="/admin" style={{ marginRight: 12 }}>Admin</a>
          <a href="/login" style={{ marginRight: 12 }}>Login</a>
          <a href="/register">Register</a>
        </nav>

        <div style={{ padding: 16 }}>
          {children}
        </div>
      </body>
    </html>
  );
}
