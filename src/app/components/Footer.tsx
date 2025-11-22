export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-12">
      <div className="mx-auto max-w-6xl p-4 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Tailwind Refresher. All rights reserved.
      </div>
    </footer>
  )
}