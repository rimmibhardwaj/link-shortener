import Link from "next/link";
import { TypographyH1, TypographyH2, TypographyP } from "@/components/ui/typography";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Link2, BarChart3, Zap, Lock } from "lucide-react";
import SignedInRedirect from "@/components/signed-in-redirect";

export default function Home() {
  return (
    <>
      <SignedInRedirect />
      <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 to-slate-800 dark:from-black dark:to-slate-950 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <TypographyH1 className="text-5xl sm:text-6xl font-bold mb-6 text-white">
            Shorten Your Links, Expand Your Reach
          </TypographyH1>
          <TypographyP className="text-xl sm:text-2xl mb-8 text-slate-200 max-w-2xl mx-auto">
            Create short, memorable URLs and track every click with powerful analytics. Perfect for marketing campaigns, social media, and more.
          </TypographyP>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <SignUpButton mode="redirect" forceRedirectUrl="/dashboard">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                Get Started Free
              </Button>
            </SignUpButton>
            <SignInButton mode="redirect" forceRedirectUrl="/dashboard">
              <Button size="lg" variant="outline" className="border-slate-400 text-white hover:bg-slate-700">
                Sign In
              </Button>
            </SignInButton>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <Link
              href="/shorten"
              className="inline-block text-4xl font-bold mb-4 text-slate-900 dark:text-white hover:text-blue-600 transition"
            >
              <TypographyH2 className="m-0">
                Powerful Features
              </TypographyH2>
            </Link>
            <TypographyP className="text-lg text-slate-600 dark:text-slate-400">
              Everything you need to manage and optimize your links
            </TypographyP>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
              <Link2 className="w-12 h-12 text-blue-600 mb-4" />
              <TypographyH2 className="text-2xl font-semibold mb-3 text-slate-900 dark:text-white">
                Instant URL Shortening
              </TypographyH2>
              <TypographyP className="text-slate-600 dark:text-slate-400">
                Convert long, complex URLs into short, shareable links in seconds. No technical knowledge required.
              </TypographyP>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
              <BarChart3 className="w-12 h-12 text-green-600 mb-4" />
              <TypographyH2 className="text-2xl font-semibold mb-3 text-slate-900 dark:text-white">
                Click Analytics
              </TypographyH2>
              <TypographyP className="text-slate-600 dark:text-slate-400">
                Track clicks in real-time. See where your traffic comes from, when people click, and device information.
              </TypographyP>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
              <Zap className="w-12 h-12 text-yellow-600 mb-4" />
              <TypographyH2 className="text-2xl font-semibold mb-3 text-slate-900 dark:text-white">
                Custom Aliases
              </TypographyH2>
              <TypographyP className="text-slate-600 dark:text-slate-400">
                Create memorable custom short links that match your brand. Make your URLs more professional and recognizable.
              </TypographyP>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
              <Lock className="w-12 h-12 text-purple-600 mb-4" />
              <TypographyH2 className="text-2xl font-semibold mb-3 text-slate-900 dark:text-white">
                Secure & Private
              </TypographyH2>
              <TypographyP className="text-slate-600 dark:text-slate-400">
                Your links are encrypted and protected. Manage privacy settings and control who can access your data.
              </TypographyP>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-blue-600 dark:bg-blue-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <TypographyH2 className="text-4xl font-bold mb-6 text-white">
            Ready to Shorten Your Links?
          </TypographyH2>
          <TypographyP className="text-xl mb-8 text-blue-50 max-w-xl mx-auto">
            Join thousands of users who are already using our platform to manage their links and analytics.
          </TypographyP>
          <SignUpButton mode="redirect" forceRedirectUrl="/dashboard">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 font-semibold">
              Start for Free
            </Button>
          </SignUpButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-8 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-slate-900 text-center text-slate-600 dark:text-slate-400">
        <TypographyP>
          © 2024 LinkShortener. All rights reserved. | Built with Next.js
        </TypographyP>
      </footer>
    </div>
    </>
  );
}
