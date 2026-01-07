import { Text } from "@repo/shared-ui/components";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm dark:bg-gray-800 sticky top-0 w-full z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between">
          <div className="flex items-center">
            <Text size="lg" weight="bold" className="text-gray-900 dark:text-white">
              SSE Chat AI
            </Text>
          </div>
        </div>
      </div>
    </nav>
  );
}
