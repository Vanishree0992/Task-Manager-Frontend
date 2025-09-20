export default function Footer() {
  return (
    <footer className="bg-blue-50 text-blue-700 py-6 mt-10 shadow-inner">
      <div className="max-w-4xl mx-auto text-center text-sm">
        &copy; {new Date().getFullYear()} Task Manager. Made with ❤️ using React & Django.
      </div>
    </footer>
  );
}
