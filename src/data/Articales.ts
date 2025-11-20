export interface Article {
  id: number;
  title: string;
  date: string;
  content: string;
}
export const articles: Article[]  = [
  {
    id: 1,
    title: "Understanding the difference between grid-template and grid-auto",
    date: "Oct 09, 2018",
    content:
      "With all the new properties related to CSS Grid Layout, one of the distinctions that confused me was the difference between the grid-template-* and grid-auto-* properties."
  },
  {
    id: 2,
    title: "CSS Grid vs Flexbox",
    date: "Aug 15, 2020",
    content:
      "CSS Grid is great for 2D layouts, while Flexbox is best for 1D layouts. Knowing when to use which will make your layouts simpler."
  },

  {
    id: 3,
    title: "Using React Hooks effectively",
    date: "Aug 02, 2020",
    content:
      "React Hooks let you use state and lifecycle features without writing a class. Understanding useState, useEffect, and custom hooks will help you create clean and reusable components."
  },
  {
    id: 4,
    title: "CSS Grid vs Flexbox: When to use which?",
    date: "Dec 22, 2021",
    content:
      "CSS Grid and Flexbox are both powerful layout techniques. Grid is best for two-dimensional layouts, while Flexbox excels at one-dimensional positioning. Choosing the right one helps create efficient and clean UI structures."
  },
  {
    id: 5,
    title: "Optimizing images for the web",
    date: "Jun 11, 2019",
    content:
      "Optimizing images can drastically improve page load speeds. Techniques include compression, lazy loading, using responsive image formats, and reducing unnecessary metadata."
  },
  {
    id: 6,
    title: "Understanding JavaScript event bubbling",
    date: "May 03, 2018",
    content:
      "Event bubbling happens when an event starts at the deepest element and propagates upward through parent elements. Knowing how bubbling works helps in managing event delegation."
  },
  {
    id: 7,
    title: "Dark mode design principles",
    date: "Nov 10, 2022",
    content:
      "Dark mode is now a common UI expectation. Proper contrast, desaturated colors, and correct elevation shadows are essential to maintain readability and accessibility."
  },
  {
    id: 8,
    title: "Improving Lighthouse performance scores",
    date: "Feb 17, 2023",
    content:
      "Improving Lighthouse scores requires a combination of reducing JavaScript bundle size, optimizing fonts, compressing images, and leveraging browser caching and CDN strategies."
  },
  {
    id: 9,
    title: "The importance of semantic HTML",
    date: "Jul 08, 2021",
    content:
      "Semantic HTML improves accessibility, SEO, and code maintainability. Using tags like <header>, <main>, <article>, and <footer> helps browsers and assistive technologies understand page structure."
  },
  {
    id: 10,
    title: "How to use Tailwind CSS effectively",
    date: "Apr 04, 2022",
    content:
      "Tailwind is a utility-first CSS framework that enables rapid UI development. Understanding how to customize themes, use responsive utilities, and compose components leads to cleaner and scalable design systems."
  }

];
