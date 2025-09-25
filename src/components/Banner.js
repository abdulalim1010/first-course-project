"use client";
import Link from "next/link";

export default function Banner() {
  return (
    <section className="relative bg-gray-100">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('banner.avif')", // place your banner image in public/images/
        }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 "></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 flex flex-col items-center text-center text-blue-600">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Discover Your Next Favorite Book
        </h1>
        <p className="text-lg md:text-2xl mb-8">
          Explore thousands of books across all genres and authors.
        </p>
        <Link
          href="/shop"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
