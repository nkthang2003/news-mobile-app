import type {
  ArticleListItem,
  Author,
  Category,
  Comment,
  User,
} from "../types";

// Mock Authors
export const mockAuthors: Author[] = [
  {
    id: "1",
    name: "John Smith",
    avatar: "https://i.pravatar.cc/150?img=1",
    bio: "Senior Technology Reporter",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    avatar: "https://i.pravatar.cc/150?img=2",
    bio: "Business & Finance Editor",
  },
  {
    id: "3",
    name: "Mike Chen",
    avatar: "https://i.pravatar.cc/150?img=3",
    bio: "Sports Correspondent",
  },
  {
    id: "4",
    name: "Emily Davis",
    avatar: "https://i.pravatar.cc/150?img=4",
    bio: "Entertainment Writer",
  },
  {
    id: "5",
    name: "David Wilson",
    avatar: "https://i.pravatar.cc/150?img=5",
    bio: "Health & Science Reporter",
  },
];

// Mock Categories
export const mockCategories: Category[] = [
  {
    id: "1",
    name: "Technology",
    slug: "technology",
    description: "Latest tech news and innovations",
    icon: "hardware-chip-outline",
    color: "#3B82F6",
  },
  {
    id: "2",
    name: "Business",
    slug: "business",
    description: "Business and financial news",
    icon: "briefcase-outline",
    color: "#10B981",
  },
  {
    id: "3",
    name: "Sports",
    slug: "sports",
    description: "Sports news and updates",
    icon: "football-outline",
    color: "#F59E0B",
  },
  {
    id: "4",
    name: "Entertainment",
    slug: "entertainment",
    description: "Movies, music, and celebrity news",
    icon: "film-outline",
    color: "#EC4899",
  },
  {
    id: "5",
    name: "Health",
    slug: "health",
    description: "Health and wellness news",
    icon: "heart-outline",
    color: "#EF4444",
  },
  {
    id: "6",
    name: "Science",
    slug: "science",
    description: "Scientific discoveries and research",
    icon: "flask-outline",
    color: "#8B5CF6",
  },
  {
    id: "7",
    name: "World",
    slug: "world",
    description: "International news",
    icon: "globe-outline",
    color: "#14B8A6",
  },
];

// Mock Articles
export const mockArticles: ArticleListItem[] = [
  {
    id: "1",
    title: "Apple Unveils Revolutionary AI Features in Latest iOS Update",
    slug: "apple-ai-features-ios",
    summary:
      "Apple has announced groundbreaking AI capabilities that will transform how users interact with their devices, including advanced Siri improvements and on-device machine learning.",
    thumbnail: "https://picsum.photos/seed/tech1/800/600",
    author: mockAuthors[0],
    category: mockCategories[0],
    publishedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    readTime: 5,
    isFeatured: true,
  },
  {
    id: "2",
    title: "Global Markets Rally as Fed Signals Rate Cuts",
    slug: "global-markets-fed-rate-cuts",
    summary:
      "Stock markets worldwide surged following Federal Reserve hints at potential interest rate reductions in the coming months.",
    thumbnail: "https://picsum.photos/seed/business1/800/600",
    author: mockAuthors[1],
    category: mockCategories[1],
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    readTime: 4,
    isFeatured: true,
  },
  {
    id: "3",
    title: "Champions League Final: Historic Victory for Underdog Team",
    slug: "champions-league-final-victory",
    summary:
      "In a stunning upset, the underdog team clinched the Champions League title with a dramatic last-minute goal.",
    thumbnail: "https://picsum.photos/seed/sports1/800/600",
    author: mockAuthors[2],
    category: mockCategories[2],
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
    readTime: 6,
    isFeatured: true,
  },
  {
    id: "4",
    title: "New Blockbuster Movie Breaks Box Office Records",
    slug: "blockbuster-movie-records",
    summary:
      "The highly anticipated sequel has shattered opening weekend records, earning over $500 million globally.",
    thumbnail: "https://picsum.photos/seed/entertainment1/800/600",
    author: mockAuthors[3],
    category: mockCategories[3],
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(), // 8 hours ago
    readTime: 3,
    isFeatured: false,
  },
  {
    id: "5",
    title: "Breakthrough in Cancer Research Shows Promising Results",
    slug: "cancer-research-breakthrough",
    summary:
      "Scientists have developed a new treatment approach that shows remarkable effectiveness in early clinical trials.",
    thumbnail: "https://picsum.photos/seed/health1/800/600",
    author: mockAuthors[4],
    category: mockCategories[4],
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(), // 12 hours ago
    readTime: 7,
    isFeatured: false,
  },
  {
    id: "6",
    title: "NASA Discovers New Earth-Like Planet in Habitable Zone",
    slug: "nasa-earth-like-planet",
    summary:
      "Astronomers have identified a potentially habitable exoplanet just 40 light-years away from Earth.",
    thumbnail: "https://picsum.photos/seed/science1/800/600",
    author: mockAuthors[4],
    category: mockCategories[5],
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    readTime: 8,
    isFeatured: false,
  },
  {
    id: "7",
    title: "Electric Vehicle Sales Surge as Battery Technology Improves",
    slug: "ev-sales-surge",
    summary:
      "The electric vehicle market continues to grow rapidly as new battery innovations extend range and reduce costs.",
    thumbnail: "https://picsum.photos/seed/tech2/800/600",
    author: mockAuthors[0],
    category: mockCategories[0],
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(), // 1.5 days ago
    readTime: 5,
    isFeatured: false,
  },
  {
    id: "8",
    title: "Startup Raises $100M to Revolutionize Remote Work",
    slug: "startup-remote-work-funding",
    summary:
      "A promising tech startup has secured major funding to develop next-generation collaboration tools.",
    thumbnail: "https://picsum.photos/seed/business2/800/600",
    author: mockAuthors[1],
    category: mockCategories[1],
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    readTime: 4,
    isFeatured: false,
  },
  {
    id: "9",
    title: "Olympic Committee Announces New Sports for 2028 Games",
    slug: "olympics-2028-new-sports",
    summary:
      "The International Olympic Committee has revealed exciting additions to the 2028 Los Angeles Olympics lineup.",
    thumbnail: "https://picsum.photos/seed/sports2/800/600",
    author: mockAuthors[2],
    category: mockCategories[2],
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3 days ago
    readTime: 4,
    isFeatured: false,
  },
  {
    id: "10",
    title: "Climate Summit Reaches Historic Agreement on Emissions",
    slug: "climate-summit-agreement",
    summary:
      "World leaders have committed to ambitious new targets for reducing greenhouse gas emissions by 2030.",
    thumbnail: "https://picsum.photos/seed/world1/800/600",
    author: mockAuthors[4],
    category: mockCategories[6],
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(), // 4 days ago
    readTime: 6,
    isFeatured: false,
  },
];

// Mock article content (HTML)
export const mockArticleContent = `
<h2>Introduction</h2>
<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>

<p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>

<h2>Key Highlights</h2>
<ul>
  <li>First important point about the topic</li>
  <li>Second key insight from experts</li>
  <li>Third significant development</li>
  <li>Fourth notable observation</li>
</ul>

<p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>

<h2>Expert Analysis</h2>
<blockquote>
  <p>"This represents a significant shift in how we approach the industry. The implications are far-reaching and will affect millions of people worldwide."</p>
</blockquote>

<p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>

<h2>What's Next</h2>
<p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>

<p>Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.</p>
`;

// Mock User
export const mockUser: User = {
  id: "1",
  email: "user@example.com",
  username: "johndoe",
  avatar: "https://i.pravatar.cc/150?img=8",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

// Mock Comments
export const mockComments: Comment[] = [
  {
    id: "1",
    content: "Great article! Very informative and well-written.",
    userId: "2",
    user: {
      id: "2",
      email: "jane@example.com",
      username: "janedoe",
      avatar: "https://i.pravatar.cc/150?img=9",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    articleId: "1",
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
  {
    id: "2",
    content: "I have been following this topic closely. Thanks for the update!",
    userId: "3",
    user: {
      id: "3",
      email: "bob@example.com",
      username: "bobsmith",
      avatar: "https://i.pravatar.cc/150?img=10",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    articleId: "1",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
];

// Helper function to get article by ID
export function getMockArticleById(id: string) {
  const article = mockArticles.find((a) => a.id === id);
  if (!article) return null;

  return {
    ...article,
    content: mockArticleContent,
    viewCount: Math.floor(Math.random() * 10000) + 1000,
    createdAt: article.publishedAt,
    updatedAt: article.publishedAt,
  };
}

// Helper function to get articles by category
export function getMockArticlesByCategory(categoryId: string) {
  return mockArticles.filter((a) => a.category.id === categoryId);
}

// Helper function to search articles
export function searchMockArticles(query: string) {
  const lowerQuery = query.toLowerCase();
  return mockArticles.filter(
    (a) =>
      a.title.toLowerCase().includes(lowerQuery) ||
      a.summary.toLowerCase().includes(lowerQuery) ||
      a.category.name.toLowerCase().includes(lowerQuery)
  );
}

// Helper function to get featured articles
export function getMockFeaturedArticles() {
  return mockArticles.filter((a) => a.isFeatured);
}
